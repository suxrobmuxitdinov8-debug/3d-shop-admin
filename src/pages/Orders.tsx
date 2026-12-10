import { useEffect, useState } from "react";
import { adminApi } from "../api";
import Modal from "../components/Modal";
const STATUSES = [
  { k: "new", label: "Новые", color: "#3b82f6" },
  { k: "confirmed", label: "Подтвержденные", color: "#eab308" },
  { k: "printing", label: "В печати", color: "#a855f7" },
  { k: "shipped", label: "Отправлены", color: "#06b6d4" },
  { k: "done", label: "Выполнены", color: "#22c55e" },
  { k: "cancelled", label: "Отменены", color: "#ef4444" },
];
export default function Orders() {
  const [orders, setOrders] = useState<any[]>([]);
  const [selected, setSelected] = useState<any>(null);
  const load = () => adminApi.orders().then(setOrders);
  useEffect(() => { load(); }, []);
  const update = async (id: number, data: any) => { await adminApi.updateOrder(id, data); load(); setSelected(null); };
  const cancel = async (id: number) => { if(confirm("Отменить?")) { await adminApi.cancelOrder(id); load(); setSelected(null); } };
  return (
    <div>
      <h1 style={{ marginBottom: 20 }}>Заказы</h1>
      <div style={{ display: "flex", gap: 16, overflowX: "auto", paddingBottom: 20 }}>
        {STATUSES.map(st => {
          const list = orders.filter(o => o.status === st.k);
          return (
            <div key={st.k} style={{ minWidth: 280, background: "#f1f5f9", padding: 12, borderRadius: 12 }}>
              <h3 style={{ fontSize: 14, marginBottom: 10, color: "#475569", display: "flex", justifyContent: "space-between" }}>{st.label} <span style={{ background: st.color, color: "#fff", padding: "2px 8px", borderRadius: 10, fontSize: 12 }}>{list.length}</span></h3>
              {list.map(o => (
                <div key={o.id} onClick={() => setSelected(o)} style={{ background: "#fff", padding: 12, marginBottom: 8, borderRadius: 8, cursor: "pointer", boxShadow: "0 1px 3px rgba(0,0,0,0.1)", borderLeft: `4px solid ${st.color}` }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "#64748b" }}><b>#{o.id}</b> <span>{new Date(o.created_at).toLocaleDateString()}</span></div>
                  <div style={{ fontWeight: 600, marginTop: 4 }}>{o.contact_name}</div>
                  <div style={{ fontSize: 13, color: "#475569", marginTop: 4 }}>{o.total} сум</div>
                </div>
              ))}
            </div>
          );
        })}
      </div>
      {selected && (
        <Modal title={`Заказ #${selected.id}`} onClose={() => setSelected(null)}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 16 }}>
            <div><div style={{ fontSize: 12, color: "#64748b" }}>Клиент</div><div style={{ fontWeight: 600 }}>{selected.contact_name}</div></div>
            <div><div style={{ fontSize: 12, color: "#64748b" }}>Телефон</div><div style={{ fontWeight: 600 }}>{selected.contact_phone}</div></div>
            <div><div style={{ fontSize: 12, color: "#64748b" }}>Сумма</div><div style={{ fontWeight: 600, color: "#4f46e5" }}>{selected.total} сум</div></div>
            <div><div style={{ fontSize: 12, color: "#64748b" }}>Дата</div><div style={{ fontWeight: 600 }}>{new Date(selected.created_at).toLocaleString()}</div></div>
          </div>
          <div style={{ display: "flex", gap: 8, marginTop: 16 }}>
            {selected.status !== "done" && selected.status !== "cancelled" && <button onClick={() => update(selected.id, { status: "done" })} style={{ padding: 10, background: "#22c55e", color: "#fff", border: 0, borderRadius: 8, cursor: "pointer" }}>Завершить</button>}
            <button onClick={() => cancel(selected.id)} style={{ padding: 10, background: "#ef4444", color: "#fff", border: 0, borderRadius: 8, cursor: "pointer" }}>Отменить</button>
          </div>
        </Modal>
      )}
    </div>
  );
}
