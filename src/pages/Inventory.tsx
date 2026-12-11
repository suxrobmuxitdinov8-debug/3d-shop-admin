import { useEffect, useState } from "react";
import { adminApi } from "../api";
import Spinner from "../components/Spinner";
export default function Inventory({ notify }: any) {
  const [list, setList] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [form, setForm] = useState({ color_name: "", material: "", grams_left: "", price_per_gram: "" });
  
  const load = () => { setLoading(true); adminApi.filaments().then(setList).finally(() => setLoading(false)); };
  useEffect(() => { load(); }, []);

  const create = async (e: any) => {
    e.preventDefault();
    if (busy) return;
    if (!form.color_name || !form.material || !form.grams_left || !form.price_per_gram) return alert("Заполните поля");
    setBusy(true);
    try { await adminApi.createFilament(form); setForm({ color_name: "", material: "", grams_left: "", price_per_gram: "" }); load(); }
    catch (e) { alert("Ошибка"); } finally { setBusy(false); }
  };

  return (
    <div>
      <h1 style={{ marginBottom: 24, fontSize: 24, fontWeight: 700 }}>Склад / Филамент</h1>
      <form onSubmit={create} style={{ display: "flex", gap: 10, background: "#fff", padding: 16, borderRadius: 10, border: "1px solid #e5e7eb", marginBottom: 20 }}>
        <input value={form.color_name} onChange={e=>setForm({...form, color_name: e.target.value})} placeholder="Цвет" disabled={busy} style={{ padding: 10, border: "1px solid #d1d5db", borderRadius: 8 }} />
        <input value={form.material} onChange={e=>setForm({...form, material: e.target.value})} placeholder="Материал" disabled={busy} style={{ padding: 10, border: "1px solid #d1d5db", borderRadius: 8 }} />
        <input type="number" value={form.grams_left} onChange={e=>setForm({...form, grams_left: e.target.value})} placeholder="Вес (граммы)" disabled={busy} style={{ padding: 10, border: "1px solid #d1d5db", borderRadius: 8 }} />
        <input type="number" value={form.price_per_gram} onChange={e=>setForm({...form, price_per_gram: e.target.value})} placeholder="Цена за 1г (сум)" disabled={busy} style={{ padding: 10, border: "1px solid #d1d5db", borderRadius: 8 }} />
        <button type="submit" disabled={busy} style={{ padding: "10px 18px", background: busy ? "#93c5fd" : "#2563eb", color: "#fff", border: 0, borderRadius: 8, fontWeight: 600 }}>
          {busy ? "Загрузка..." : "Сохранить"}
        </button>
      </form>
      <div style={{ background: "#fff", borderRadius: 10, border: "1px solid #e5e7eb", overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead style={{ background: "#f9fafb" }}><tr>
            <th style={{ padding: 12, textAlign: "left" }}>Цвет</th>
            <th style={{ padding: 12, textAlign: "left" }}>Материал</th>
            <th style={{ padding: 12, textAlign: "left" }}>Вес (граммы)</th>
            <th style={{ padding: 12, textAlign: "left" }}>Цена за 1г (сум)</th>
          </tr></thead>
          <tbody>
            {loading ? <tr><td colSpan={4} style={{ padding: 20 }}>Загрузка...</td></tr> :
              list.map(s => (
              <tr key={s.id} style={{ borderTop: "1px solid #e5e7eb" }}>
                <td style={{ padding: 12 }}>{s.color}</td>
                <td style={{ padding: 12 }}>{s.material}</td>
                <td style={{ padding: 12 }}>{s.grams_left} г</td>
                <td style={{ padding: 12 }}>{s.cost_per_gram} сум</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
