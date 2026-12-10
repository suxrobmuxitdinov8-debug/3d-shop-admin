import { useEffect, useState } from "react";
import { adminApi } from "../api";
export default function Production() {
  const [orders, setOrders] = useState<any[]>([]);
  useEffect(() => { adminApi.orders().then(setOrders).catch(()=>{}); }, []);
  const printing = orders.filter(o => o.status === "printing");
  return (
    <div>
      <h1 style={{ marginBottom: 20 }}>Производство (Очередь печати)</h1>
      <div style={{ background: "#fff", padding: 20, borderRadius: 12 }}>
        <h3>Сейчас в печати ({printing.length})</h3>
        {printing.length === 0 && <p style={{ color: "#64748b" }}>Нет активных заданий</p>}
        {printing.map(o => (
          <div key={o.id} style={{ padding: 12, borderBottom: "1px solid #e2e8f0" }}>
            <b>Заказ #{o.id}</b> — {o.contact_name} — {o.total} сум
          </div>
        ))}
      </div>
    </div>
  );
}
