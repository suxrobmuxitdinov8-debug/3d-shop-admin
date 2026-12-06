import { useEffect, useState } from "react";
import { adminApi } from "../api";
export default function News() {
  const [list, setList] = useState<any[]>([]);
  const [title, setTitle] = useState(""); const [body, setBody] = useState("");
  const load = () => adminApi.news().then(setList);
  useEffect(() => { load(); }, []);
  async function create() { await adminApi.createNews({ title, body, is_published: true }); setTitle(""); setBody(""); load(); }
  return (
    <div>
      <div style={{background:"#f9f9f9", padding:16, borderRadius:8, marginBottom:20}}>
        <h3>Новая новость</h3>
        <input placeholder="Заголовок" value={title} onChange={e=>setTitle(e.target.value)} style={{padding:8, width:"100%", boxSizing:"border-box", marginBottom:8}} />
        <textarea placeholder="Текст" value={body} onChange={e=>setBody(e.target.value)} style={{padding:8, width:"100%", height:80, boxSizing:"border-box", marginBottom:8}} />
        <button onClick={create} style={{padding: "8px 16px", cursor:"pointer"}}>Опубликовать</button>
      </div>
      <h3>Все новости</h3>
      {list.map(n => <div key={n.id} style={{padding:12, border:"1px solid #ddd", borderRadius:8, marginBottom:8}}><b>{n.title}</b><div style={{color:"#666", fontSize:14}}>{n.body}</div></div>)}
    </div>
  );
}
