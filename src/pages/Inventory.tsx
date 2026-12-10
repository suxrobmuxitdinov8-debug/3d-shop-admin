import { useEffect, useState } from "react";
import { adminApi } from "../api";
export default function Inventory() {
  const [list, setList] = useState<any[]>([]);
  const [form, setForm] = useState({ color: "", material: "PLA", grams_total: 1000, grams_left: 1000, cost_per_gram: 500 });
  const load = () => adminApi.filaments().then(setList);
  useEffect(() => { load(); }, []);
  const create = async () => { await adminApi.createFilament(form); setForm({ color: "", material: "PLA", grams_total: 1000, grams_left: 1000, cost_per_gram: 500 }); load(); };
  return (
    <div>
      <h1 style={{ marginBottom: 20 }}>Склад филамента</h1>
      <div style={{ background: "#fff", padding: 20, borderRadius: 12, marginBottom: 20 }}>
        <h3>Добавить катушку</h3>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
          <input placeholder="Цвет" value={form.color} onChange={e=>setForm({...form, color: e.target.value})} style={{ padding: 10, border: "1px solid #e2e8f0", borderRadius: 8 }} />
          <select value={form.material} onChange={e=>setForm({...form, material: e.target.value})} style={{ padding: 10, border: "1px solid #e2e8f0", borderRadius: 8 }}>
            <option>PLA</option><option>PETG</option><option>ABS</option><option>TPU</option>
          </select>
          <input type="number" placeholder="Вес (г)" value={form.grams_total} onChange={e=>setForm({...form, grams_total: +e.target.value})} style={{ padding: 10, border: "1px solid #e2e8f0", borderRadius: 8 }} />
        </div>
        <button onClick={create} style={{ marginTop: 10, padding: 10, background: "#4f46e5", color: "#fff", border: 0, borderRadius: 8, cursor: "pointer" }}>Добавить</button>
      </div>
      <div style={{ background: "#fff", borderRadius: 12, overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead style={{ background: "#f8fafc" }}><tr><th style={{ padding: 12 }}>Цвет</th><th style={{ padding: 12 }}>Материал</th><th style={{ padding: 12 }}>Остаток</th><th style={{ padding: 12 }}>Цена/г</th></tr></thead>
          <tbody>
            {list.map(f => (
              <tr key={f.id} style={{ borderTop: "1px solid #e2e8f0" }}>
                <td style={{ padding: 12 }}>{f.color}</td>
                <td style={{ padding: 12 }}>{f.material}</td>
                <td style={{ padding: 12 }}><span style={{ background: f.grams_left < 200 ? "#ef4444" : "#22c55e", color: "#fff", padding: "2px 8px", borderRadius: 4 }}>{f.grams_left} г</span></td>
                <td style={{ padding: 12 }}>{f.cost_per_gram} сум</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
