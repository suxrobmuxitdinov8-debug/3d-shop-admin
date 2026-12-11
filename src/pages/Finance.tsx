import { useEffect, useState } from "react";
import { adminApi } from "../api";
import Skeleton from "../components/Skeleton";

type Summary = { orders_today: number; revenue_today: number; new_clients: number; in_printing: number; aov: number };
type Point = { date: string; revenue: number };
const card: React.CSSProperties = { padding: 20, background: "#fff", border: "1px solid #e7ebf2", borderRadius: 14 };
const money = (value: number) => `${Number(value || 0).toLocaleString("ru-RU")} сум`;

export default function Finance() {
  const [summary, setSummary] = useState<Summary | null>(null);
  const [chart, setChart] = useState<Point[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [exporting, setExporting] = useState(false);
  const load = async () => { setLoading(true); setError(""); try { const [s, c] = await Promise.all([adminApi.dashboard(), adminApi.chart()]); setSummary(s as Summary); setChart(c); } catch (e) { setError(e instanceof Error ? e.message : "Не удалось загрузить финансы"); } finally { setLoading(false); } };
  useEffect(() => { void load(); }, []);
  const exportOrders = async () => { if (exporting) return; setExporting(true); try { const blob = await adminApi.exportOrders(); const url = URL.createObjectURL(blob); const link = document.createElement("a"); link.href = url; link.download = "orders.csv"; link.click(); URL.revokeObjectURL(url); } catch (e) { setError(e instanceof Error ? e.message : "Не удалось выгрузить заказы"); } finally { setExporting(false); } };
  return <div>
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, marginBottom: 20, flexWrap: "wrap" }}><h1 style={{ margin: 0, fontSize: 24 }}>Финансы</h1><div style={{ display: "flex", gap: 8 }}><button type="button" disabled={loading} onClick={() => void load()}>{loading ? "Загрузка..." : "Обновить"}</button><button type="button" disabled={exporting} onClick={() => void exportOrders()}>{exporting ? "Готовим файл..." : "Скачать заказы CSV"}</button></div></div>
    {error && <div role="alert" style={{ ...card, color: "#9d2727", marginBottom: 16 }}>{error} <button onClick={() => void load()}>Повторить</button></div>}
    {loading ? <Skeleton rows={4} height={78} /> : summary && <>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: 14 }}>
        {[["Выручка сегодня", money(summary.revenue_today)], ["Заказов сегодня", summary.orders_today], ["Средний чек", money(summary.aov)], ["Новые клиенты", summary.new_clients]].map(([title, value]) => <div key={title} style={card}><div style={{ color: "#7a8597", fontSize: 12 }}>{title}</div><strong style={{ display: "block", marginTop: 10, fontSize: 24 }}>{value}</strong></div>)}
      </div>
      <section style={{ ...card, marginTop: 16 }}><h2 style={{ margin: "0 0 18px", fontSize: 17 }}>Выручка за 7 дней</h2><div style={{ display: "grid", gridTemplateColumns: `repeat(${Math.max(chart.length, 1)}, minmax(24px,1fr))`, gap: 10, alignItems: "end", minHeight: 210 }}>{chart.map(point => { const max = Math.max(...chart.map(p => p.revenue), 1); return <div key={point.date} style={{ height: 210, display: "flex", flexDirection: "column", justifyContent: "end", alignItems: "center", gap: 8 }}><span style={{ fontSize: 10, color: "#758198" }}>{point.revenue ? money(point.revenue) : "0"}</span><div title={`${point.date}: ${money(point.revenue)}`} style={{ width: "100%", maxWidth: 52, height: `${Math.max(point.revenue / max * 140, 4)}px`, background: "linear-gradient(180deg,#6da2ff,#3478f6)", borderRadius: "7px 7px 2px 2px" }} /><span style={{ fontSize: 11, color: "#758198" }}>{point.date}</span></div>; })}</div></section>
    </>}
  </div>;
}
