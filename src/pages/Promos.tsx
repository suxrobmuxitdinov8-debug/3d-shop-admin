import { useEffect, useState } from "react";
import { adminApi } from "../api";
export default function Promos() {
  const [list, setList] = useState<any[]>([]);
  const [code, setCode] = useState(""); const [percent, setPercent] = useState(10);
  const load = () => adminApi.promos().then(setList);
  useEffect(() => { load(); }, []);
  const create = async () => { await adminApi.createPromo({ code, discount_percent: percent }); setCode(""); load(); };
  return (
    <div>
      <h1 style={{ marginBottom: 20 }}>Промокоды</h1>
      <div style={{ background: "#fff", padding: 20, borderRadius: 12, marginBottom: 20 }}>
        <input placeholder="КОД" value={code} onChange={e=>setCode(e.target.value.toUpperCase())} style={{ padding: 10, border: "1px solid #e2e8f0", borderRadius: 8, marginRight: 8 }} />
        <input type="number" placeholder="Скидка %" value={percent} onChange={e=>setPercent(+e.target.value)} style={{ padding: 10, border: "1px solid #e2e8f0", borderRadius: 8, marginRight: 8 }} />
        <button onClick={create} style={{ padding: 10, background: "#4f46e5", color: "#fff", border: 0, borderRadius: 8, cursor: "pointer" }}>Создать</button>
      </div>
      <div style={{ background: "#fff", borderRadius: 12, overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead style={{ background: "#f8fafc" }}><tr><th style={{ padding: 12 }}>Код</th><th style={{ padding: 12 }}>Скидка</th></tr></thead>
          <tbody>{list.map(p => <tr key={p.id} style={{ borderTop: "1px solid #e2e8f0" }}><td style={{ padding: 12 }}>{p.code}</td><td style={{ padding: 12 }}>{p.discount_percent}%</td></tr>)}</tbody>
        </table>
      </div>
    </div>
  );
}
