import { useEffect, useState } from "react";
import { adminApi } from "../api";
import Skeleton from "../components/Skeleton";
export default function News() {
  const [list, setList] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ title: "", body: "" });
  const load = () => { setLoading(true); adminApi.news().then(setList).finally(() => setLoading(false)); };
  useEffect(() => { load(); }, []);
  const create = async () => { await adminApi.createNews(form); setForm({ title: "", body: "" }); load(); };
  const del = async (id: number) => { if(confirm("Удалить новость?")) { await adminApi.deleteNews(id); load(); } };
  return (
    <div>
      <h1 style={{ marginBottom: 24, fontSize: 24, fontWeight: 700, color: "#0f172a" }}>Новости</h1>
      <div style={{ background: "#fff", padding: 24, borderRadius: 12, marginBottom: 24, boxShadow: "0 1px 3px rgba(0,0,0,0.05)", border: "1px solid #e2e8f0" }}>
        <div style={{ fontSize: 16, fontWeight: 600, marginBottom: 16 }}>Создать новость</div>
        <input placeholder="Заголовок" value={form.title} onChange={e=>setForm({...form, title: e.target.value})} style={{ padding: 12, border: "1px solid #e2e8f0", borderRadius: 6, width: "100%", marginBottom: 12, boxSizing: "border-box", outline: "none" }} />
        <textarea placeholder="Текст новости" value={form.body} onChange={e=>setForm({...form, body: e.target.value})} style={{ padding: 12, border: "1px solid #e2e8f0", borderRadius: 6, width: "100%", height: 100, marginBottom: 12, boxSizing: "border-box", resize: "vertical", outline: "none" }} />
        <button onClick={create} style={{ padding: "10px 20px", background: "#2563eb", color: "#fff", border: 0, borderRadius: 6, cursor: "pointer", fontWeight: 500, fontSize: 14 }}>Опубликовать</button>
      </div>
      <div style={{ background: "#fff", borderRadius: 12, border: "1px solid #e2e8f0", overflow: "hidden" }}>
        {loading ? <div style={{ padding: 24 }}><Skeleton height={40} style={{ marginBottom: 16 }} /><Skeleton height={40} style={{ marginBottom: 16 }} /><Skeleton height={40} /></div> : 
          list.length === 0 ? <div style={{ padding: 40, textAlign: "center", color: "#64748b" }}>Новостей пока нет</div> :
          list.map(n => (
            <div key={n.id} style={{ padding: 20, borderBottom: "1px solid #e2e8f0", display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div>
                <div style={{ fontWeight: 600, fontSize: 16, color: "#0f172a", marginBottom: 4 }}>{n.title}</div>
                <div style={{ color: "#475569", fontSize: 14, whiteSpace: "pre-wrap" }}>{n.body}</div>
              </div>
              <button onClick={() => del(n.id)} style={{ padding: "6px 12px", background: "#fee2e2", color: "#ef4444", border: 0, borderRadius: 6, cursor: "pointer", fontSize: 13, fontWeight: 500 }}>Удалить</button>
            </div>
          ))
        }
      </div>
    </div>
  );
}
