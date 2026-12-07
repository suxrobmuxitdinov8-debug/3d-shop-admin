import { useEffect, useState } from "react";
import { adminApi } from "../api";
export default function Analytics({ S }: any) {
  const [d, setD] = useState<any>(null);
  const [err, setErr] = useState("");
  useEffect(() => { adminApi.analytics().then(setD).catch(e=>setErr(e.message)); }, []);
  if (err) return <div style={{color:"red"}}>{err}</div>;
  if (!d) return <div>Загрузка...</div>;
  return (
    <div>
      <h1 style={{ marginBottom: 20 }}>Аналитика</h1>
      <div style={{display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:16, marginBottom:20}}>
        <div style={{...S.card, padding:20}}><div style={{fontSize:13, color:"#666"}}>Всего заказов</div><div style={{fontSize:28, fontWeight:700}}>{d.total_orders}</div></div>
        <div style={{...S.card, padding:20}}><div style={{fontSize:13, color:"#666"}}>Выручка (всего)</div><div style={{fontSize:28, fontWeight:700}}>{Number(d.total_revenue).toLocaleString()}</div></div>
        <div style={{...S.card, padding:20}}><div style={{fontSize:13, color:"#666"}}>Новых заказов</div><div style={{fontSize:28, fontWeight:700}}>{d.new_orders}</div></div>
      </div>
      <h3>Топ товаров</h3>
      <div style={S.card}>
        {d.top_products.map((p: any) => <div key={p.id} style={{padding:10, borderBottom:"1px solid #eee"}}>{p.title} — <b>{p.sales}</b> продаж ({p.currency})</div>)}
      </div>
    </div>
  );
}
