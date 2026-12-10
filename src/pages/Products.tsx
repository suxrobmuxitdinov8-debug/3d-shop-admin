import { useEffect, useState } from "react";
import { adminApi } from "../api";
import Skeleton from "../components/Skeleton";
export default function Products() {
  const [list, setList] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ title: "", price: 0, stock: 0, image_url: "", weight_grams: 0 });
  const load = () => { setLoading(true); adminApi.products().then(setList).finally(() => setLoading(false)); };
  useEffect(() => { load(); }, []);
  const create = async () => { await adminApi.createProduct(form); setForm({ title: "", price: 0, stock: 0, image_url: "", weight_grams: 0 }); load(); };
  const del = async (id: number) => { if(confirm("Удалить товар?")) { await adminApi.deleteProduct(id); load(); } };
  return (
    <div>
      <h1 style={{ marginBottom: 24, fontSize: 24, fontWeight: 700, color: "#0f172a" }}>Товары</h1>
      <div style={{ background: "#fff", padding: 24, borderRadius: 12, marginBottom: 24, boxShadow: "0 1px 3px rgba(0,0,0,0.05)", border: "1px solid #e2e8f0" }}>
        <div style={{ fontSize: 16, fontWeight: 600, marginBottom: 16 }}>Добавить товар</div>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 2fr", gap: 12 }}>
          <input placeholder="Название" value={form.title} onChange={e => setForm({...form, title: e.target.value})} style={{ padding: 10, border: "1px solid #e2e8f0", borderRadius: 6, outline: "none" }} />
          <input type="number" placeholder="Цена" value={form.price} onChange={e => setForm({...form, price: +e.target.value})} style={{ padding: 10, border: "1px solid #e2e8f0", borderRadius: 6, outline: "none" }} />
          <input type="number" placeholder="Остаток" value={form.stock} onChange={e => setForm({...form, stock: +e.target.value})} style={{ padding: 10, border: "1px solid #e2e8f0", borderRadius: 6, outline: "none" }} />
          <input placeholder="URL картинки" value={form.image_url} onChange={e => setForm({...form, image_url: e.target.value})} style={{ padding: 10, border: "1px solid #e2e8f0", borderRadius: 6, outline: "none" }} />
        </div>
        <button onClick={create} style={{ marginTop: 16, padding: "10px 20px", background: "#2563eb", color: "#fff", border: 0, borderRadius: 6, cursor: "pointer", fontWeight: 500 }}>Добавить</button>
      </div>
      <div style={{ background: "#fff", borderRadius: 12, border: "1px solid #e2e8f0", overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead style={{ background: "#f8fafc" }}><tr>
            <th style={{ padding: "12px 16px", textAlign: "left", fontSize: 12, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px", fontWeight: 600 }}>Фото</th>
            <th style={{ padding: "12px 16px", textAlign: "left", fontSize: 12, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px", fontWeight: 600 }}>Название</th>
            <th style={{ padding: "12px 16px", textAlign: "left", fontSize: 12, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px", fontWeight: 600 }}>Цена</th>
            <th style={{ padding: "12px 16px", textAlign: "left", fontSize: 12, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px", fontWeight: 600 }}>Остаток</th>
            <th style={{ padding: "12px 16px" }}></th>
          </tr></thead>
          <tbody>
            {loading ? <tr><td colSpan={5} style={{ padding: 24 }}><Skeleton height={40} style={{ marginBottom: 12 }} /><Skeleton height={40} /></td></tr> :
              list.map(p => (
              <tr key={p.id} style={{ borderTop: "1px solid #e2e8f0" }}>
                <td style={{ padding: "12px 16px" }}>{p.image_url ? <img src={p.image_url} alt="" style={{ width: 40, height: 40, objectFit: "cover", borderRadius: 6, border: "1px solid #e2e8f0" }} /> : <div style={{ width: 40, height: 40, background: "#f1f5f9", borderRadius: 6 }} />}</td>
                <td style={{ padding: "12px 16px", fontWeight: 500, color: "#0f172a" }}>{p.title}</td>
                <td style={{ padding: "12px 16px", color: "#475569" }}>{p.price} сум</td>
                <td style={{ padding: "12px 16px", color: "#475569" }}>{p.stock}</td>
                <td style={{ padding: "12px 16px", textAlign: "right" }}><button onClick={() => del(p.id)} style={{ padding: "6px 12px", background: "#fee2e2", color: "#ef4444", border: 0, borderRadius: 6, cursor: "pointer", fontSize: 13, fontWeight: 500 }}>Удалить</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
