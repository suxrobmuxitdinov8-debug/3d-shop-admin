import { useEffect, useState } from "react";
import { adminApi } from "../api";
import Modal from "../components/Modal";
import Skeleton from "../components/Skeleton";
const STATUSES = [
  { k: "new", label: "Новые", color: "#3b82f6" }, { k: "confirmed", label: "В работе", color: "#eab308" },
  { k: "printing", label: "В печати", color: "#a855f7" }, { k: "shipped", label: "Отправлены", color: "#06b6d4" },
  { k: "done", label: "Выполнены", color: "#22c55e" }, { k: "cancelled", label: "Отменены", color: "#ef4444" },
];
export default function Orders() {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<any>(null);
  const load = () => { setLoading(true); adminApi.orders().then(setOrders).finally(() => setLoading(false)); };
  useEffect(() => { load(); }, []);
  const update = async (id: number, data: any) => { await adminApi.updateOrder(id, data); load(); setSelected(null); };
  const cancel = async (id: number) => { if(confirm("Отменить?")) { await adminApi.cancelOrder(id); load(); setSelected(null); } };
  return (
    <div>
      <h1 style={{ marginBottom: 24, fontSize: 24, fontWeight: 700, color: "#0f172a" }}>Заказы (Канбан)</h1>
      <div style={{ display: "flex", gap: 16, overflowX: "auto", paddingBottom: 20 }}>
        {STATUSES.map(st => {
          const list = orders.filter(o => o.status === st.k);
          return (
            <div key={st.k} style={{ minWidth: 280, background: "#f8fafc", padding: 16, borderRadius: 12, border: "1px solid #e2e8f0" }}>
              <h3 style={{ fontSize: 14, marginBottom: 16, color: "#334155", display: "flex", justifyContent: "space-between", alignItems: "center", fontWeight: 600 }}>
                {st.label} <span style={{ background: st.color, color: "#fff", padding: "2px 8px", borderRadius: 12, fontSize: 12 }}>{list.length}</span>
              </h3>
              {loading ? <Skeleton height={80} style={{ marginBottom: 12 }} /> : list.map(o => (
                <div key={o.id} onClick={() => setSelected(o)} style={{ background: "#fff", padding: 16, marginBottom: 12, borderRadius: 8, cursor: "pointer", boxShadow: "0 1px 2px rgba(0,0,0,0.05)", borderLeft: `4px solid ${st.color}`, transition: "transform 0.1s" }} onMouseOver={e => e.currentTarget.style.transform = "translateY(-2px)"} onMouseOut={e => e.currentTarget.style.transform = "none"}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "#64748b", marginBottom: 8 }}><b>#{o.id}</b> <span>{new Date(o.created_at).toLocaleDateString()}</span></div>
                  <div style={{ fontWeight: 600, color: "#0f172a", fontSize: 14, marginBottom: 4 }}>{o.contact_name}</div>
                  <div style={{ fontSize: 13, color: "#475569" }}>{o.total} сум</div>
                </div>
              ))}
            </div>
          );
        })}
      </div>
      {selected && (
        <Modal title={`Детали заказа #${selected.id}`} onClose={() => setSelected(null)}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 24 }}>
            <div><div style={{ fontSize: 12, color: "#64748b", marginBottom: 4 }}>Клиент</div><div style={{ fontWeight: 600 }}>{selected.contact_name}</div></div>
            <div><div style={{ fontSize: 12, color: "#64748b", marginBottom: 4 }}>Телефон</div><div style={{ fontWeight: 600 }}>{selected.contact_phone}</div></div>
            <div><div style={{ fontSize: 12, color: "#64748b", marginBottom: 4 }}>Сумма</div><div style={{ fontWeight: 600, color: "#2563eb" }}>{selected.total} сум</div></div>
            <div><div style={{ fontSize: 12, color: "#64748b", marginBottom: 4 }}>Дата</div><div style={{ fontWeight: 600 }}>{new Date(selected.created_at).toLocaleString()}</div></div>
          </div>
          <div style={{ display: "flex", gap: 12, marginTop: 24 }}>
            {selected.status !== "done" && selected.status !== "cancelled" && <button onClick={() => update(selected.id, { status: "done" })} style={{ padding: "10px 20px", background: "#22c55e", color: "#fff", border: 0, borderRadius: 6, cursor: "pointer", fontWeight: 600 }}>Выполнить</button>}
            <button onClick={() => cancel(selected.id)} style={{ padding: "10px 20px", background: "#ef4444", color: "#fff", border: 0, borderRadius: 6, cursor: "pointer", fontWeight: 600 }}>Отменить</button>
          </div>
        </Modal>
      )}
    </div>
  );
}
