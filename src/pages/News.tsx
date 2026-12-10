import { useEffect, useState } from "react";
import { adminApi } from "../api";
export default function News() {
  const [list, setList] = useState<any[]>([]);
  const [form, setForm] = useState({ title: "", body: "" });
  const load = () => adminApi.news().then(setList);
  useEffect(() => { load(); }, []);
  const create = async () => { await adminApi.createNews(form); setForm({ title: "", body: "" }); load(); };
  return (
    <div>
      <h1 style={{ marginBottom: 20 }}>Новости</h1>
      <div style={{ background: "#fff", padding: 20, borderRadius: 12, marginBottom: 20 }}>
        <input placeholder="Заголовок" value={form.title} onChange={e=>setForm({...form, title: e.target.value})} style={{ padding: 10, border: "1px solid #e2e8f0", borderRadius: 8, width: "100%", marginBottom: 8 }} />
        <textarea placeholder="Текст" value={form.body} onChange={e=>setForm({...form, body: e.target.value})} style={{ padding: 10, border: "1px solid #e2e8f0", borderRadius: 8, width: "100%", height: 80, marginBottom: 8 }} />
        <button onClick={create} style={{ padding: 10, background: "#4f46e5", color: "#fff", border: 0, borderRadius: 8, cursor: "pointer" }}>Опубликовать</button>
      </div>
      <div style={{ background: "#fff", padding: 20, borderRadius: 12 }}>
        {list.map(n => <div key={n.id} style={{ borderBottom: "1px solid #e2e8f0", padding: 12 }}><b>{n.title}</b><p style={{ margin: "4px 0 0", color: "#64748b" }}>{n.body}</p></div>)}
      </div>
    </div>
  );
}
