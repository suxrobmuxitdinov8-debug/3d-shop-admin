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
  const cancel = async (id: number) => { if(confirm("Отменить заказ?")) { await adminApi.cancelOrder(id); load(); setSelected(null); } };

  return (
    <div>
      <h1 style={{ marginBottom: 24, color: "#111827", fontSize: 28, fontWeight: 800 }}>Заказы</h1>
      <div style={{ display: "flex", gap: 16, overflowX: "auto", paddingBottom: 20, alignItems: "flex-start" }}>
        {STATUSES.map(st => {
          const list = orders.filter(o => o.status === st.k);
          return (
            <div key={st.k} onDragOver={e => e.preventDefault()} onDrop={(e) => { const id = e.dataTransfer.getData("id"); if(id) update(Number(id), st.k); }} style={{ minWidth: 300, background: "#f3f4f6", padding: 12, borderRadius: 12, minHeight: 200 }}>
              <h3 style={{ fontSize: 14, marginBottom: 12, color: "#4b5563", display: "flex", justifyContent: "space-between", fontWeight: 600 }}>
                {st.label} <span style={{ background: st.color, color: "#fff", padding: "2px 8px", borderRadius: 12, fontSize: 12 }}>{list.length}</span>
              </h3>
              {list.map(o => (
                <div key={o.id} draggable onDragStart={e => e.dataTransfer.setData("id", o.id)} onClick={() => setSelected(o)} style={{ background: "#fff", padding: 16, marginBottom: 10, borderRadius: 10, cursor: "grab", boxShadow: "0 1px 3px rgba(0,0,0,0.1)", borderLeft: `4px solid ${st.color}` }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8, fontSize: 12, color: "#6b7280", fontWeight: 600 }}><span>#{o.id}</span> <span>{new Date(o.created_at).toLocaleDateString("ru-RU")}</span></div>
                  <div style={{ fontWeight: 700, fontSize: 15, color: "#111827", marginBottom: 4 }}>{o.contact_name}</div>
                  <div style={{ fontSize: 14, color: "#4f46e5", fontWeight: 600 }}>{o.total.toLocaleString()} сум</div>
                </div>
              ))}
            </div>
          );
        })}
      </div>
      {selected && (
        <Modal title={`Заказ #${selected.id}`} onClose={() => setSelected(null)}>
          <div style={{ marginBottom: 24, lineHeight: 1.6, color: "#374151" }}>
            <div><b>Клиент:</b> {selected.contact_name} ({selected.contact_phone})</div>
            <div><b>Сумма:</b> <span style={{color: "#4f46e5", fontWeight: 700}}>{selected.total} {selected.currency}</span></div>
            <div><b>Дата:</b> {new Date(selected.created_at).toLocaleString("ru-RU")}</div>
            {selected.address && <div><b>Адрес:</b> {selected.address}</div>}
            {selected.comment && <div><b>Коммент:</b> {selected.comment}</div>}
            <div style={{marginTop: 12, padding: 12, background: "#f9fafb", borderRadius: 8}}>
              <b>Товары:</b>
              {selected.items && selected.items.map((i:any) => <div key={i.product_id}>Товар #{i.product_id} × {i.quantity} = {i.price} сум</div>)}
            </div>
            {selected.custom_url && <div style={{marginTop: 12, padding: 12, background: "#eff6ff", borderRadius: 8}}>🖨 <b>Кастом:</b> <a href={selected.custom_url} target="_blank">Ссылка</a>, {selected.custom_weight}г, {selected.custom_color}</div>}
          </div>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            {STATUSES.filter(s => s.k !== selected.status && s.k !== "cancelled").map(s => (
              <button key={s.k} onClick={() => update(selected.id, s.k)} style={{ ...S.btn, background: s.color, padding: "8px 14px", fontSize: 13 }}>{s.label}</button>
            ))}
            {selected.status !== "cancelled" && <button onClick={() => cancel(selected.id)} style={S.btnDanger}>Отменить</button>}
          </div>
        </Modal>
      )}
    </div>
  );
}
