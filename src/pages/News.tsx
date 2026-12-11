import { useEffect, useState } from "react";
import { adminApi } from "../api";

export default function News({ notify }: any) {
  const [list, setList] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [creating, setCreating] = useState(false);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const toast = (m: string, t: "ok" | "err" = "ok") => { if(notify) notify(m, t); else alert(m); };
  const load = async () => {
    setLoading(true);
    try { const data = await adminApi.news(); setList(Array.isArray(data) ? data : []); }
    catch(e:any) { toast(e?.message || "Ошибка загрузки", "err"); } finally { setLoading(false); }
  };
  useEffect(() => { load(); }, []);

  const create = async (e: any) => {
    e.preventDefault();
    if (creating || !title.trim()) return;
    setCreating(true);
    try {
      await adminApi.createNews({ title: title.trim(), body: body.trim() });
      setTitle(""); setBody(""); toast("Новость создана"); await load();
    } catch(e:any) { toast(e?.message || "Ошибка", "err"); } finally { setCreating(false); }
  };

  const del = async (id: number) => {
    if (deletingId !== null) return;
    setDeletingId(id);
    try { await adminApi.deleteNews(id); toast("Новость удалена"); await load(); }
    catch(e:any) { toast(e?.message || "Ошибка удаления", "err"); } finally { setDeletingId(null); }
  };

  return (
    <div>
      <h1 style={{ marginBottom: 24, fontSize: 24, fontWeight: 700, color: "#111827" }}>Новости</h1>
      <form onSubmit={create} style={{ display: "flex", gap: 10, background: "#fff", border: "1px solid #e5e7eb", borderRadius: 10, padding: 16, marginBottom: 20 }}>
        <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Заголовок" disabled={creating} style={{ flex: 1, padding: 10, border: "1px solid #d1d5db", borderRadius: 8 }} />
        <input value={body} onChange={e=>setBody(e.target.value)} placeholder="Текст новости" disabled={creating} style={{ flex: 2, padding: 10, border: "1px solid #d1d5db", borderRadius: 8 }} />
        <button type="submit" disabled={creating} style={{ padding: "10px 18px", background: creating ? "#93c5fd" : "#2563eb", color: "#fff", border: 0, borderRadius: 8, fontWeight: 600, cursor: creating ? "not-allowed" : "pointer" }}>
          {creating ? "Загрузка..." : "Опубликовать"}
        </button>
      </form>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {loading ? <div style={{ padding: 20, background: "#fff", border: "1px solid #e5e7eb", borderRadius: 10 }}>Загрузка...</div> : 
          list.map(n => (
          <div key={n.id} style={{ display: "flex", justifyContent: "space-between", background: "#fff", border: "1px solid #e5e7eb", borderRadius: 10, padding: 16 }}>
            <div>
              <div style={{ fontWeight: 700 }}>{n.title}</div>
              {n.body && <div style={{ fontSize: 13, color: "#4b5563", marginTop: 4 }}>{n.body}</div>}
            </div>
            <button disabled={deletingId === n.id} onClick={() => del(n.id)} style={{ padding: "8px 14px", background: "#fef2f2", color: "#b91c1c", border: "1px solid #fecaca", borderRadius: 8, fontWeight: 600, fontSize: 12, cursor: deletingId === n.id ? "not-allowed" : "pointer" }}>
              {deletingId === n.id ? "Загрузка..." : "Удалить"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
