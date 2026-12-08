import { useEffect, useState } from "react";
import { adminApi } from "../api";
export default function Filaments({ S }: any) {
  const [list, setList] = useState<any[]>([]);
  const [form, setForm] = useState({ color: "", material: "PLA", grams_total: 1000, grams_left: 1000, cost_per_gram: 500 });
  const load = () => adminApi.filaments().then(setList);
  useEffect(() => { load(); }, []);
  const create = async () => { await adminApi.createFilament(form); setForm({ color: "", material: "PLA", grams_total: 1000, grams_left: 1000, cost_per_gram: 500 }); load(); };
  return (
    <div>
      <h1 style={{ marginBottom: 20 }}>Склад филамента</h1>
      <div style={S.card}>
        <h3>Добавить катушку</h3>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
          <input placeholder="Цвет" value={form.color} onChange={e=>setForm({...form, color: e.target.value})} style={S.input} />
          <select value={form.material} onChange={e=>setForm({...form, material: e.target.value})} style={S.input}>
            <option value="PLA">PLA</option><option value="PETG">PETG</option><option value="ABS">ABS</option><option value="TPU">TPU</option>
          </select>
          <input type="number" placeholder="Вес (г)" value={form.grams_total} onChange={e=>setForm({...form, grams_total: Number(e.target.value)})} style={S.input} />
        </div>
        <button onClick={create} style={S.btn}>Добавить</button>
      </div>
      <div style={S.card}>
        <table style={S.table}>
          <thead><tr><th style={S.th}>Цвет</th><th style={S.th}>Материал</th><th style={S.th}>Остаток</th><th style={S.th}>Цена/г</th></tr></thead>
          <tbody>
            {list.map(f => (
              <tr key={f.id}>
                <td style={S.td}><b>{f.color}</b></td>
                <td style={S.td}>{f.material}</td>
                <td style={S.td}><span style={S.badge(f.grams_left < 200 ? "#ef4444" : "#22c55e")}>{f.grams_left} г</span></td>
                <td style={S.td}>{f.cost_per_gram} сум</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
