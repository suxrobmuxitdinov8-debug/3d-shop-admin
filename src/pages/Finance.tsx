import { useEffect, useState } from "react";
import { adminApi } from "../api";
export default function Finance() {
  const [data, setData] = useState<any>(null);
  useEffect(() => { adminApi.analytics().then(setData).catch(()=>{}); }, []);
  return (
    <div>
      <h1 style={{ marginBottom: 20 }}>Финансы</h1>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
        <div style={{ background: "#fff", padding: 20, borderRadius: 12 }}><div style={{ color: "#64748b" }}>Выручка</div><div style={{ fontSize: 24, fontWeight: 700 }}>{data?.revenue || 0} сум</div></div>
        <div style={{ background: "#fff", padding: 20, borderRadius: 12 }}><div style={{ color: "#64748b" }}>Средний чек</div><div style={{ fontSize: 24, fontWeight: 700 }}>{data?.avg_check || 0} сум</div></div>
        <div style={{ background: "#fff", padding: 20, borderRadius: 12 }}><div style={{ color: "#64748b" }}>Заказов</div><div style={{ fontSize: 24, fontWeight: 700 }}>{data?.total_orders || 0}</div></div>
      </div>
    </div>
  );
}
