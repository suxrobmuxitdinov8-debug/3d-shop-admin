import { useEffect, useState } from "react";
import { adminApi } from "../api";
export default function Products() {
  const [list, setList] = useState<any[]>([]);
  const [form, setForm] = useState({ title: "", price: 0, stock: 0, image_url: "", weight_grams: 0 });
  const load = () => adminApi.products().then(setList);
  useEffect(() => { load(); }, []);
  const create = async () => { await adminApi.createProduct(form); setForm({ title: "", price: 0, stock: 0, image_url: "", weight_grams: 0 }); load(); };
  const del = async (id: number) => { if(confirm("Удалить?")) { await adminApi.deleteProduct(id); load(); } };
  return (
    <div>
      <h1 style={{ marginBottom: 20 }}>Товары</h1>
      <div style={{ background: "#fff", padding: 20, borderRadius: 12, marginBottom: 20 }}>
        <h3>Добавить товар</h3>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 2fr", gap: 8 }}>
          <input placeholder="Название" value={form.title} onChange={e => setForm({...form, title: e.target.value})} style={{ padding: 10, border: "1px solid #e2e8f0", borderRadius: 8 }} />
          <input type="number" placeholder="Цена" value={form.price} onChange={e => setForm({...form, price: +e.target.value})} style={{ padding: 10, border: "1px solid #e2e8f0", borderRadius: 8 }} />
          <input type="number" placeholder="Остаток" value={form.stock} onChange={e => setForm({...form, stock: +e.target.value})} style={{ padding: 10, border: "1px solid #e2e8f0", borderRadius: 8 }} />
          <input placeholder="URL картинки" value={form.image_url} onChange={e => setForm({...form, image_url: e.target.value})} style={{ padding: 10, border: "1px solid #e2e8f0", borderRadius: 8 }} />
        </div>
        <button onClick={create} style={{ marginTop: 10, padding: 10, background: "#4f46e5", color: "#fff", border: 0, borderRadius: 8, cursor: "pointer" }}>Добавить</button>
      </div>
      <div style={{ background: "#fff", borderRadius: 12, overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead style={{ background: "#f8fafc" }}><tr><th style={{ padding: 12, textAlign: "left" }}>Фото</th><th style={{ padding: 12, textAlign: "left" }}>Название</th><th style={{ padding: 12, textAlign: "left" }}>Цена</th><th style={{ padding: 12, textAlign: "left" }}>Остаток</th><th style={{ padding: 12 }}></th></tr></thead>
          <tbody>
            {list.map(p => (
              <tr key={p.id} style={{ borderTop: "1px solid #e2e8f0" }}>
                <td style={{ padding: 12 }}><img src={p.image_url} alt="" style={{ width: 40, height: 40, objectFit: "cover", borderRadius: 6 }} /></td>
                <td style={{ padding: 12, fontWeight: 600 }}>{p.title}</td>
                <td style={{ padding: 12 }}>{p.price} сум</td>
                <td style={{ padding: 12 }}>{p.stock}</td>
                <td style={{ padding: 12, textAlign: "right" }}><button onClick={() => del(p.id)} style={{ padding: "6px 12px", background: "#fee2e2", color: "#ef4444", border: 0, borderRadius: 6, cursor: "pointer" }}>Удалить</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
