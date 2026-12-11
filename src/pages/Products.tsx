import { useEffect, useState } from "react";
import { adminApi } from "../api";
import Spinner from "../components/Spinner";

export default function Products({ notify }: any) {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [creating, setCreating] = useState(false);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const toast = (m: string, t: "ok" | "err" = "ok") => { if(notify) notify(m, t); else alert(m); };
  const load = async () => {
    setLoading(true);
    try { const data = await adminApi.products(); setItems(Array.isArray(data) ? data : []); }
    catch(e:any) { toast(e?.message || "Ошибка загрузки", "err"); } finally { setLoading(false); }
  };
  useEffect(() => { load(); }, []);

  const handleAdd = async (e: any) => {
    e.preventDefault();
    if (creating) return;
    if (!title.trim() || !price || !stock) return toast("Заполните все поля", "err");
    setCreating(true);
    try {
      await adminApi.createProduct({ title: title.trim(), price: Number(price), stock: Number(stock) });
      setTitle(""); setPrice(""); setStock(""); toast("Товар добавлен"); await load();
    } catch(e:any) { toast(e?.message || "Ошибка", "err"); } finally { setCreating(false); }
  };

  const handleDelete = async (id: number) => {
    if (deletingId !== null) return;
    setDeletingId(id);
    try { await adminApi.deleteProduct(id); toast("Товар удалён"); await load(); }
    catch(e:any) { toast(e?.message || "Ошибка удаления", "err"); } finally { setDeletingId(null); }
  };

  return (
    <div>
      <h1 style={{ marginBottom: 24, fontSize: 24, fontWeight: 700, color: "#111827" }}>Товары</h1>
      <form onSubmit={handleAdd} style={{ display: "flex", gap: 10, background: "#fff", border: "1px solid #e5e7eb", borderRadius: 10, padding: 16, marginBottom: 20 }}>
        <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Название" disabled={creating} style={{ flex: 1, padding: 10, border: "1px solid #d1d5db", borderRadius: 8 }} />
        <input type="number" value={price} onChange={e=>setPrice(e.target.value)} placeholder="Цена (сум)" disabled={creating} style={{ width: 150, padding: 10, border: "1px solid #d1d5db", borderRadius: 8 }} />
        <input type="number" value={stock} onChange={e=>setStock(e.target.value)} placeholder="Остаток (шт)" disabled={creating} style={{ width: 150, padding: 10, border: "1px solid #d1d5db", borderRadius: 8 }} />
        <button type="submit" disabled={creating} style={{ padding: "10px 18px", background: creating ? "#93c5fd" : "#2563eb", color: "#fff", border: 0, borderRadius: 8, fontWeight: 600, cursor: creating ? "not-allowed" : "pointer" }}>
          {creating && <Spinner size={14} />} {creating ? "Загрузка..." : "Добавить"}
        </button>
      </form>
      <div style={{ background: "#fff", borderRadius: 10, border: "1px solid #e5e7eb", overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead style={{ background: "#f9fafb" }}><tr>
            <th style={{ padding: 12, textAlign: "left", fontSize: 12, color: "#6b7280" }}>Название</th>
            <th style={{ padding: 12, textAlign: "left", fontSize: 12, color: "#6b7280" }}>Цена (сум)</th>
            <th style={{ padding: 12, textAlign: "left", fontSize: 12, color: "#6b7280" }}>Остаток (шт)</th>
            <th style={{ padding: 12, textAlign: "right", fontSize: 12, color: "#6b7280" }}>Действие</th>
          </tr></thead>
          <tbody>
            {loading ? <tr><td colSpan={4} style={{ padding: 20 }}><Spinner size={16} color="#2563eb" /> Загрузка...</td></tr> : 
              items.map(p => (
              <tr key={p.id} style={{ borderTop: "1px solid #e5e7eb" }}>
                <td style={{ padding: 12, fontWeight: 600 }}>{p.title}</td>
                <td style={{ padding: 12 }}>{Number(p.price).toLocaleString()} сум</td>
                <td style={{ padding: 12 }}>{p.stock} шт</td>
                <td style={{ padding: 12, textAlign: "right" }}>
                  <button disabled={deletingId === p.id} onClick={() => handleDelete(p.id)} style={{ padding: "6px 12px", background: "#fef2f2", color: "#b91c1c", border: "1px solid #fecaca", borderRadius: 6, fontSize: 12, fontWeight: 600 }}>
                    {deletingId === p.id ? "Загрузка..." : "Удалить"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
