import { useEffect, useState } from "react";
import { adminApi } from "../api";
import Skeleton from "../components/Skeleton";
import type { Filament, Order, Product } from "../types";
export default function Dashboard() {
  const [orders, setOrders] = useState<Order[]>([]); const [products, setProducts] = useState<Product[]>([]); const [filaments, setFilaments] = useState<Filament[]>([]); const [loading, setLoading] = useState(true);
  useEffect(() => { let active = true; Promise.all([adminApi.orders(), adminApi.products(), adminApi.filaments()]).then(([o, p, f]) => { if (!active) return; setOrders(Array.isArray(o) ? o : []); setProducts(Array.isArray(p) ? p : []); setFilaments(Array.isArray(f) ? f : []); }).finally(() => { if (active) setLoading(false); }); return () => { active = false; }; }, []);
  const revenue = orders.filter((o) => o.status !== "cancelled").reduce((acc, o) => acc + Number(o.total || 0), 0); const filamentGrams = filaments.reduce((acc, f) => acc + Number(f.grams_left || 0), 0);
  return (
    <div>
      <h1 style={{ margin: "0 0 20px", fontSize: 22, fontWeight: 700, color: "#111827" }}>Дашборд</h1>
      {loading ? <Skeleton rows={2} height={92} /> : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, minmax(180px, 1fr))", gap: 14 }}>
          <div style={{ background: "#ffffff", border: "1px solid #e5e7eb", borderRadius: 10, padding: 18 }}><div style={{ fontSize: 12, color: "#6b7280", marginBottom: 6 }}>Выручка</div><div style={{ fontSize: 20, fontWeight: 700, color: "#111827" }}>{revenue.toLocaleString("ru-RU")} сум</div></div>
          <div style={{ background: "#ffffff", border: "1px solid #e5e7eb", borderRadius: 10, padding: 18 }}><div style={{ fontSize: 12, color: "#6b7280", marginBottom: 6 }}>Всего заказов</div><div style={{ fontSize: 20, fontWeight: 700, color: "#2563eb" }}>{orders.length}</div></div>
          <div style={{ background: "#ffffff", border: "1px solid #e5e7eb", borderRadius: 10, padding: 18 }}><div style={{ fontSize: 12, color: "#6b7280", marginBottom: 6 }}>Товаров</div><div style={{ fontSize: 20, fontWeight: 700, color: "#111827" }}>{products.length}</div></div>
          <div style={{ background: "#ffffff", border: "1px solid #e5e7eb", borderRadius: 10, padding: 18 }}><div style={{ fontSize: 12, color: "#6b7280", marginBottom: 6 }}>Остаток филамента</div><div style={{ fontSize: 20, fontWeight: 700, color: "#111827" }}>{Math.round(filamentGrams)} г</div></div>
        </div>
      )}
    </div>
  );
}
