import { useEffect, useState } from "react";
import { adminApi } from "../api";
import Skeleton from "../components/Skeleton";
export default function News({ notify }: any) {
  const [list, setList] = useState<any[]>([]); const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState(""); const [body, setBody] = useState(""); const [busy, setBusy] = useState(false);
  const load = async () => { setLoading(true); try { setList(await adminApi.news()); } catch (e: any) { notify(e?.message, "err"); } finally { setLoading(false); } };
  useEffect(() => { load(); }, []);
  const create = async (e: any) => { e.preventDefault(); if (busy || !title) return; setBusy(true); try { await adminApi.createNews({ title, body, is_published: true }); notify("Создано"); setTitle(""); setBody(""); load(); } catch (e: any) { notify(e?.message, "err"); } finally { setBusy(false); } };
  const del = async (id: number) => { try { await adminApi.deleteNews(id); notify("Удалено"); load(); } catch (e: any) { notify(e?.message, "err"); } };
  return (
    <div>
      <h1 style={{ marginBottom: 20, fontSize: 22, fontWeight: 700 }}>Новости</h1>
      <form onSubmit={create} style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 10, padding: 16, marginBottom: 20, display: "flex", gap: 10, flexWrap: "wrap" }}>
        <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Заголовок" style={{ padding: 10, border: "1px solid #d1d5db", borderRadius: 8 }} />
        <input value={body} onChange={e => setBody(e.target.value)} placeholder="Текст" style={{ padding: 10, border: "1px solid #d1d5db", borderRadius: 8, flex: 1 }} />
        <button disabled={busy} type="submit" style={{ padding: "10px 18px", background: "#2563eb", color: "#fff", border: 0, borderRadius: 8, fontWeight: 600 }}>{busy ? "Загрузка..." : "Создать"}</button>
      </form>
      {loading ? <Skeleton rows={3} height={40} /> : (
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {list.map(n => <div key={n.id} style={{ background: "#fff", padding: 16, borderRadius: 10, border: "1px solid #e5e7eb", display: "flex", justifyContent: "space-between" }}><div><b>{n.title}</b><br/>{n.body}</div><button onClick={() => del(n.id)} style={{ padding: "6px 12px", background: "#fef2f2", color: "#dc2626", border: "1px solid #fecaca", borderRadius: 8 }}>Удалить</button></div>)}
        </div>
      )}
    </div>
  );
}
