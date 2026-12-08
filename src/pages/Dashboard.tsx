import { useEffect, useState } from "react";
import { adminApi } from "../api";
export default function Dashboard({ S }: any) {
  const [stats, setStats] = useState<any>(null);
  const [chart, setChart] = useState<any[]>([]);
  useEffect(() => { adminApi.dashboard().then(setStats); adminApi.chart().then(setChart); }, []);
  if (!stats) return <div>Загрузка...</div>;
  const maxRev = Math.max(...chart.map(c => c.revenue), 1);
  return (
    <div>
      <h1 style={{ marginBottom: 20 }}>Дашборд</h1>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 30 }}>
        <div style={{ ...S.card, padding: 20, borderLeft: "4px solid #4f46e5" }}><div style={{ fontSize: 13, color: "#666" }}>Заказов сегодня</div><div style={{ fontSize: 28, fontWeight: 700 }}>{stats.orders_today}</div></div>
        <div style={{ ...S.card, padding: 20, borderLeft: "4px solid #10b981" }}><div style={{ fontSize: 13, color: "#666" }}>Выручка сегодня</div><div style={{ fontSize: 28, fontWeight: 700 }}>{stats.revenue_today.toLocaleString()} сум</div></div>
        <div style={{ ...S.card, padding: 20, borderLeft: "4px solid #f59e0b" }}><div style={{ fontSize: 13, color: "#666" }}>Новых клиентов</div><div style={{ fontSize: 28, fontWeight: 700 }}>{stats.new_clients}</div></div>
        <div style={{ ...S.card, padding: 20, borderLeft: "4px solid #ef4444" }}><div style={{ fontSize: 13, color: "#666" }}>В печати</div><div style={{ fontSize: 28, fontWeight: 700 }}>{stats.in_printing}</div></div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 20 }}>
        <div style={S.card}>
          <h3>Выручка за 7 дней</h3>
          <div style={{ display: "flex", alignItems: "flex-end", height: 200, gap: 10, paddingTop: 20 }}>
            {chart.map((c, i) => (
              <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 5 }}>
                <div style={{ fontSize: 11, color: "#666" }}>{c.revenue > 0 ? c.revenue : ""}</div>
                <div style={{ width: "100%", background: "#4f46e5", height: `${(c.revenue / maxRev) * 150}px`, borderRadius: "4px 4px 0 0", minHeight: 2 }}></div>
                <div style={{ fontSize: 12, color: "#888" }}>{c.date}</div>
              </div>
            ))}
          </div>
        </div>
        <div style={S.card}>
          <h3>Средний чек</h3>
          <div style={{ fontSize: 36, fontWeight: 700, color: "#4f46e5", marginTop: 20 }}>{stats.aov.toLocaleString()} <span style={{ fontSize: 16, color: "#888" }}>сум</span></div>
          <p style={{ color: "#666", fontSize: 13, marginTop: 10 }}>Средняя сумма одного заказа за всё время.</p>
        </div>
      </div>
      <div style={{ marginTop: 20 }}><a href={adminApi.exportOrders()} target="_blank" style={{ ...S.btn, textDecoration: "none", display: "inline-block" }}>Экспорт заказов в CSV</a></div>
    </div>
  );
}
