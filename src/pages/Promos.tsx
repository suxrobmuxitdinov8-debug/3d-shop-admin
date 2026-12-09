import { useEffect, useState } from "react";
import { adminApi } from "../api";
export default function Promos({ S }: any) {
  const [list, setList] = useState<any[]>([]);
  const [code, setCode] = useState(""); const [percent, setPercent] = useState(10);
  const load = () => adminApi.promos().then(setList);
  useEffect(() => { load(); }, []);
  const create = async () => { await adminApi.createPromo({ code, discount_percent: percent }); setCode(""); load(); };
  return (
    <div>
      <h1 style={{ marginBottom: 24, color: "#111827", fontSize: 28, fontWeight: 800 }}>Промокоды</h1>
      <div style={S.card}>
        <h3>Новый промокод</h3>
        <div style={{display: "flex", gap: 12}}>
          <input placeholder="ПРОМОКОД" value={code} onChange={e=>setCode(e.target.value.toUpperCase())} style={S.input} />
          <input type="number" placeholder="Скидка %" value={percent} onChange={e=>setPercent(Number(e.target.value))} style={S.input} />
        </div>
        <button onClick={create} style={S.btn}>Создать код</button>
      </div>
      <div style={S.card}><table style={S.table}><thead><tr><th style={S.th}>Код</th><th style={S.th}>Скидка</th><th style={S.th}>Статус</th></tr></thead><tbody>{list.map(p => <tr key={p.id}><td style={S.td}><b style={{fontSize: 16}}>{p.code}</b></td><td style={S.td}>{p.discount_percent}%</td><td style={S.td}><span style={{color: "green"}}>Активен</span></td></tr>)}</tbody></table></div>
    </div>
  );
}
