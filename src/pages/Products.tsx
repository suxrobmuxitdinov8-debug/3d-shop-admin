import { useEffect, useState } from "react";
import { adminApi } from "../api";
export default function Products() {
  const [list, setList] = useState<any[]>([]);
  const [form, setForm] = useState<any>({ title: "", description: "", price: "", currency: "UZS", image_url: "", creality_url: "", is_active: true, stock: 0 });
  const [err, setErr] = useState("");
  const load = () => adminApi.products().then(setList).catch(e=>setErr(e.message));
  useEffect(() => { load(); }, []);
  async function create() { try { await adminApi.createProduct({ ...form, price: Number(form.price), stock: Number(form.stock), image_url: form.image_url||null, creality_url: form.creality_url||null }); setForm({ title: "", description: "", price: "", currency: "UZS", image_url: "", creality_url: "", is_active: true, stock: 0 }); load(); } catch(e:any){ setErr(e.message); } }
  async function del(id: number) { if(!confirm("Удалить?")) return; await adminApi.deleteProduct(id); load(); }
  return (
    <div>
      {err && <div style={{color:"red"}}>{err}</div>}
      <div style={{background:"#f9f9f9", padding: 16, borderRadius: 8, marginBottom: 20}}>
        <h3>Новый товар</h3>
        <input placeholder="Название" value={form.title} onChange={e=>setForm({...form, title: e.target.value})} style={{padding:8, marginRight:8, marginBottom:8}} />
        <input placeholder="Цена" type="number" value={form.price} onChange={e=>setForm({...form, price: e.target.value})} style={{padding:8, marginRight:8}} />
        <input placeholder="Кол-во (шт)" type="number" value={form.stock} onChange={e=>setForm({...form, stock: Number(e.target.value)})} style={{padding:8, marginRight:8}} />
        <select value={form.currency} onChange={e=>setForm({...form, currency: e.target.value})} style={{padding:8, marginRight:8}}>
          <option value="UZS">UZS</option><option value="USD">USD</option>
        </select>
        <br/>
        <input placeholder="URL картинки" value={form.image_url} onChange={e=>setForm({...form, image_url: e.target.value})} style={{padding:8, width: 400, marginRight:8, marginBottom:8}} />
        <input placeholder="Creality URL" value={form.creality_url} onChange={e=>setForm({...form, creality_url: e.target.value})} style={{padding:8, width: 300, marginBottom:8}} />
        <br/>
        <textarea placeholder="Описание" value={form.description} onChange={e=>setForm({...form, description: e.target.value})} style={{padding:8, width:"100%", height:60, boxSizing:"border-box", marginBottom:8}} />
        <button onClick={create} style={{padding: "8px 16px", cursor:"pointer"}}>Добавить</button>
      </div>
      <h3>Все товары ({list.length})</h3>
      {list.map(p => (
        <div key={p.id} style={{padding: 12, border: "1px solid #ddd", borderRadius: 8, marginBottom: 8, display: "flex", justifyContent: "space-between"}}>
          <div>
            <b>{p.title}</b> — {Number(p.price).toLocaleString()} {p.currency} | Остаток: {p.stock} {p.is_active ? "" : "(скрыт)"}
          </div>
          <button onClick={()=>del(p.id)} style={{color:"red", cursor:"pointer"}}>Удалить</button>
        </div>
      ))}
    </div>
  );
}
