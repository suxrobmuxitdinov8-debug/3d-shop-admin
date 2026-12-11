import { useEffect, useState } from "react";
import { adminApi } from "../api";
import Skeleton from "../components/Skeleton";

type Data = { total_orders: number; total_revenue: number; new_orders: number; top_products: Array<{ id: number; title: string; sales: number; currency: string }> };
const fmt = (n: number) => Number(n || 0).toLocaleString("ru-RU");
export default function Analytics() {
  const [data, setData] = useState<Data | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const load = async () => { setLoading(true); setError(""); try { setData(await adminApi.analytics()); } catch (e) { setError(e instanceof Error ? e.message : "Не удалось загрузить аналитику"); } finally { setLoading(false); } };
  useEffect(() => { void load(); }, []);
  return <div>
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, marginBottom: 20 }}><h1 style={{ margin: 0, fontSize: 24 }}>Аналитика</h1><button type="button" disabled={loading} onClick={() => void load()}>{loading ? "Загрузка..." : "Обновить"}</button></div>
    {error && <div role="alert" style={{ padding: 14, borderRadius: 10, color: "#9d2727", background: "#fff0f0" }}>{error} <button onClick={() => void load()}>Повторить</button></div>}
    {loading ? <Skeleton rows={3} height={70} /> : data && <>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: 14, marginBottom: 16 }}>
        {[["Всего заказов", fmt(data.total_orders)], ["Новые заказы", fmt(data.new_orders)], ["Выручка всего", `${fmt(data.total_revenue)} сум`]].map(([title, value]) => <div key={title} style={{ padding: 20, background: "#fff", border: "1px solid #e7ebf2", borderRadius: 14 }}><div style={{ color: "#7a8597", fontSize: 12 }}>{title}</div><strong style={{ display: "block", marginTop: 10, fontSize: 24 }}>{value}</strong></div>)}
      </div>
      <section style={{ padding: 20, background: "#fff", border: "1px solid #e7ebf2", borderRadius: 14 }}><h2 style={{ margin: "0 0 12px", fontSize: 17 }}>Популярные товары</h2>{data.top_products.length ? data.top_products.map((product, index) => <div key={product.id} style={{ display: "flex", justifyContent: "space-between", gap: 12, padding: "12px 0", borderTop: "1px solid #eef1f5" }}><span><b style={{ color: "#3478f6", marginRight: 10 }}>{index + 1}</b>{product.title}</span><span>{product.sales} продаж</span></div>) : <p style={{ color: "#7a8597" }}>Пока нет продаж.</p>}</section>
    </>}
  </div>;
}
