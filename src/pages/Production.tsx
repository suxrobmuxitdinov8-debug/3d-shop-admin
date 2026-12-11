import { useEffect, useState } from "react";
import { adminApi } from "../api";
import Skeleton from "../components/Skeleton";
import type { Order } from "../types";

export default function Production() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const load = async () => { setLoading(true); setError(""); try { setOrders(await adminApi.orders()); } catch (e) { setError(e instanceof Error ? e.message : "Не удалось загрузить заказы"); } finally { setLoading(false); } };
  useEffect(() => { void load(); }, []);
  const printing = orders.filter(order => order.status === "printing");
  return <div>
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, marginBottom: 20 }}><h1 style={{ margin: 0, fontSize: 24 }}>Производство</h1><button type="button" disabled={loading} onClick={() => void load()}>{loading ? "Загрузка..." : "Обновить"}</button></div>
    {error && <div role="alert" style={{ padding: 14, borderRadius: 10, color: "#9d2727", background: "#fff0f0" }}>{error} <button onClick={() => void load()}>Повторить</button></div>}
    {loading ? <Skeleton rows={3} height={56} /> : <section style={{ background: "#fff", padding: 20, border: "1px solid #e7ebf2", borderRadius: 14 }}>
      <h2 style={{ margin: "0 0 14px", fontSize: 17 }}>В печати <span style={{ color: "#3478f6" }}>({printing.length})</span></h2>
      {!printing.length && <p style={{ color: "#758198" }}>Нет активных заданий.</p>}
      {printing.map(order => <div key={order.id} style={{ display: "flex", justifyContent: "space-between", gap: 12, padding: "13px 0", borderTop: "1px solid #eef1f5" }}><span><b>Заказ #{order.id}</b> · {order.contact_name}</span><b>{Number(order.total).toLocaleString("ru-RU")} сум</b></div>)}
    </section>}
  </div>;
}
