import { useEffect, useState } from "react";
import { adminApi } from "../api";
export default function Dashboard() {
  const [data, setData] = useState<any>(null);
  useEffect(() => { adminApi.dashboard().then(setData).catch(() => {}); }, []);
  if (!data) return <div>Загрузка...</div>;
  return (
    <div>
      <h1 style={{ marginBottom: 20 }}>Дашборд</h1>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16 }}>
        {[
          { label: "Заказов сегодня", value: data.orders_today || 0 },
          { label: "Выручка сегодня", value: `${data.revenue_today || 0} сум` },
          { label: "Новых клиентов", value: data.new_clients || 0 },
          { label: "В печати", value: data.printing || 0 },
        ].map(c => (
          <div key={c.label} style={{ background: "#fff", padding: 20, borderRadius: 12, boxShadow: "0 1px 3px rgba(0,0,0,0.1)" }}>
            <div style={{ fontSize: 12, color: "#64748b", marginBottom: 8 }}>{c.label}</div>
            <div style={{ fontSize: 24, fontWeight: 700 }}>{c.value}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
