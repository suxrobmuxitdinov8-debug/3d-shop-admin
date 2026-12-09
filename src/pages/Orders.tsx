import { useEffect, useState } from "react";
import { adminApi } from "../api";
import Modal from "../components/Modal";

const STATUSES = [
  { k: "new", label: "Новые", color: "#3b82f6" }, { k: "confirmed", label: "В работе", color: "#eab308" },
  { k: "printing", label: "Печать", color: "#a855f7" }, { k: "shipped", label: "Отправлены", color: "#06b6d4" },
  { k: "done", label: "Выполнены", color: "#22c55e" }, { k: "cancelled", label: "Отменены", color: "#ef4444" }
];

export default function Orders({ S }: any) {
  const [orders, setOrders] = useState<any[]>([]);
  const [selected, setSelected] = useState<any>(null);
  const load = () => adminApi.orders().then(setOrders);
  useEffect(() => { load(); }, []);

  const update = async (id: number, status: string) => { await adminApi.updateOrder(id, { status }); load(); setSelected(null); };
  const cancel = async (id: number) => { if(confirm("Отменить?")) { await adminApi.cancelOrder(id); load(); setSelected(null); } };

  return (
    <div>
      <h1 style={{ marginBottom: 20, color: "#0f172a" }}>Канбан Заказов</h1>
      <div style={{ display: "flex", gap: 16, overflowX: "auto", paddingBottom: 20, alignItems: "flex-start" }}>
        {STATUSES.map(st => {
          const list = orders.filter(o => o.status === st.k);
          return (
            <div key={st.k} onDragOver={e => e.preventDefault()} onDrop={(e) => { const id = e.dataTransfer.getData("id"); if(id) update(Number(id), st.k); }} style={{ minWidth: 280, background: "#f1f5f9", padding: 12, borderRadius: 12, minHeight: 200 }}>
              <h3 style={{ fontSize: 14, marginBottom: 10, color: "#475569", display: "flex", justifyContent: "space-between" }}>
                {st.label} <span style={{ background: st.color, color: "#fff", padding: "2px 8px", borderRadius: 10, fontSize: 12 }}>{list.length}</span>
              </h3>
              {list.map(o => (
                <div key={o.id} draggable onDragStart={e => e.dataTransfer.setData("id", o.id)} onClick={() => setSelected(o)} style={{ background: "#fff", padding: 16, marginBottom: 10, borderRadius: 10, cursor: "grab", boxShadow: "0 1px 3px rgba(0,0,0,0.1)", borderLeft: `4px solid ${st.color}` }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8, fontSize: 12, color: "#64748b" }}><b>#{o.id}</b> <span>{new Date(o.created_at).toLocaleDateString()}</span></div>
                  <div style={{ fontWeight: 600, fontSize: 14, color: "#0f172a", marginBottom: 4 }}>{o.contact_name}</div>
                  <div style={{ fontSize: 13, color: "#475569" }}>{o.total} сум</div>
                </div>
              ))}
            </div>
          );
        })}
      </div>
      {selected && (
        <Modal title={`Заказ #${selected.id}`} onClose={() => setSelected(null)}>
          <div style={{ marginBottom: 20 }}>
            <div><b>Клиент:</b> {selected.contact_name} ({selected.contact_phone})</div>
            <div><b>Сумма:</b> {selected.total} {selected.currency}</div>
            <div><b>Дата:</b> {new Date(selected.created_at).toLocaleString()}</div>
            {selected.address && <div><b>Адрес:</b> {selected.address}</div>}
            {selected.items && selected.items.map((i:any) => <div key={i.product_id}>Товар {i.product_id} × {i.quantity}</div>)}
            {selected.custom_url && <div style={{marginTop: 10, padding: 10, background: "#f8fafc"}}>Кастом: <a href={selected.custom_url}>Ссылка</a>, {selected.custom_weight}г, {selected.custom_color}</div>}
          </div>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            {STATUSES.filter(s => s.k !== selected.status && s.k !== "cancelled").map(s => (
              <button key={s.k} onClick={() => update(selected.id, s.k)} style={{ ...S.btn, background: s.color, padding: "6px 12px", fontSize: 12 }}>{s.label}</button>
            ))}
            {selected.status !== "cancelled" && <button onClick={() => cancel(selected.id)} style={S.btnDanger}>Отменить</button>}
          </div>
        </Modal>
      )}
    </div>
  );
}
