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
      <h1 style={{ marginBottom: 24, color: "#111827", fontSize: 28, fontWeight: 800 }}>Обзор</h1>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20, marginBottom: 30 }}>
        <div style={{ ...S.card, borderLeft: "4px solid #4f46e5" }}><div style={{ fontSize: 14, color: "#6b7280" }}>Заказов сегодня</div><div style={{ fontSize: 32, fontWeight: 800, color: "#111827" }}>{stats.orders_today}</div></div>
        <div style={{ ...S.card, borderLeft: "4px solid #10b981" }}><div style={{ fontSize: 14, color: "#6b7280" }}>Выручка сегодня</div><div style={{ fontSize: 32, fontWeight: 800, color: "#111827" }}>{stats.revenue_today.toLocaleString()} <span style={{fontSize: 16}}>сум</span></div></div>
        <div style={{ ...S.card, borderLeft: "4px solid #f59e0b" }}><div style={{ fontSize: 14, color: "#6b7280" }}>Новых клиентов</div><div style={{ fontSize: 32, fontWeight: 800, color: "#111827" }}>{stats.new_clients}</div></div>
        <div style={{ ...S.card, borderLeft: "4px solid #ef4444" }}><div style={{ fontSize: 14, color: "#6b7280" }}>В печати</div><div style={{ fontSize: 32, fontWeight: 800, color: "#111827" }}>{stats.in_printing}</div></div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 20 }}>
        <div style={S.card}>
          <h3 style={{marginTop:0}}>Выручка за 7 дней</h3>
          <div style={{ display: "flex", alignItems: "flex-end", height: 180, gap: 12, paddingTop: 20 }}>
            {chart.map((c, i) => <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}><div style={{ width: "100%", background: "#4f46e5", height: `${(c.revenue / maxRev) * 120}px`, borderRadius: "4px 4px 0 0", minHeight: 4 }}></div><div style={{ fontSize: 12, color: "#9ca3af" }}>{c.date}</div></div>)}
          </div>
        </div>
        <div style={{...S.card, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center"}}>
          <h3 style={{marginTop:0, color:"#6b7280", fontWeight:500}}>Средний чек</h3>
          <div style={{ fontSize: 42, fontWeight: 800, color: "#4f46e5" }}>{stats.aov.toLocaleString()} <span style={{fontSize:16}}>сум</span></div>
        </div>
      </div>
      <div style={{ marginTop: 24 }}><a href={adminApi.exportOrders()} target="_blank" style={{ ...S.btn, textDecoration: "none", display: "inline-block" }}>📥 Экспорт заказов в CSV</a></div>
    </div>
  );
}
