import { useEffect, useState } from "react";
import { adminApi } from "../api";
export default function News({ S }: any) {
  const [list, setList] = useState<any[]>([]);
  const [title, setTitle] = useState(""); const [body, setBody] = useState("");
  const load = () => adminApi.news().then(setList);
  useEffect(() => { load(); }, []);
  const create = async () => { await adminApi.createNews({ title, body, is_published: true }); setTitle(""); setBody(""); load(); };
  return (
    <div>
      <h1 style={{ marginBottom: 20 }}>Новости</h1>
      <div style={S.card}>
        <h3>Добавить новость</h3>
        <input placeholder="Заголовок" value={title} onChange={e=>setTitle(e.target.value)} style={S.input} />
        <textarea placeholder="Текст" value={body} onChange={e=>setBody(e.target.value)} style={{...S.input, height: 80}} />
        <button onClick={create} style={S.btn}>Опубликовать</button>
      </div>
      <div style={S.card}>
        {list.map(n => <div key={n.id} style={{ borderBottom: "1px solid #eee", paddingBottom: 10, marginBottom: 10 }}><b>{n.title}</b><div style={{ fontSize: 14, color: "#666" }}>{n.body}</div></div>)}
      </div>
    </div>
  );
}
