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

export default function Orders({ S }: any) {
  const [orders, setOrders] = useState<any[]>([]);
  const [selected, setSelected] = useState<any>(null);
  const load = () => adminApi.orders().then(setOrders);
  useEffect(() => { load(); }, []);

  const update = async (id: number, data: any) => { await adminApi.updateOrder(id, data); load(); setSelected(null); };
  const cancel = async (id: number) => { if(confirm("Отменить?")) { await adminApi.cancelOrder(id); load(); setSelected(null); } };

  return (
    <div>
      <h1 style={{ marginBottom: 20, color: "#0f172a" }}>Заказы</h1>
      <div style={{ display: "flex", gap: 16, overflowX: "auto", paddingBottom: 20 }}>
        {STATUSES.map(st => {
          const list = orders.filter(o => o.status === st.k);
          return (
            <div key={st.k} style={{ minWidth: 300, background: "#f1f5f9", padding: 12, borderRadius: 12 }}>
              <h3 style={{ fontSize: 14, marginBottom: 10, color: "#475569", display: "flex", justifyContent: "space-between" }}>
                {st.label} <span style={{ background: st.color, color: "#fff", padding: "2px 8px", borderRadius: 10, fontSize: 12 }}>{list.length}</span>
              </h3>
              {list.map(o => (
                <div key={o.id} onClick={() => setSelected(o)} style={{ background: "#fff", padding: 16, marginBottom: 10, borderRadius: 10, cursor: "pointer", boxShadow: "0 1px 3px rgba(0,0,0,0.1)", borderLeft: `4px solid ${st.color}` }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8, fontSize: 12, color: "#64748b" }}>
                    <b>#{o.id}</b> <span>{new Date(o.created_at).toLocaleDateString()}</span>
                  </div>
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
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 20 }}>
            <div><div style={{ fontSize: 12, color: "#64748b" }}>Клиент</div><div style={{ fontWeight: 600 }}>{selected.contact_name}</div></div>
            <div><div style={{ fontSize: 12, color: "#64748b" }}>Телефон</div><div style={{ fontWeight: 600 }}>{selected.contact_phone}</div></div>
            <div><div style={{ fontSize: 12, color: "#64748b" }}>Сумма</div><div style={{ fontWeight: 600, color: "#4f46e5" }}>{selected.total} сум</div></div>
            <div><div style={{ fontSize: 12, color: "#64748b" }}>Дата</div><div style={{ fontWeight: 600 }}>{new Date(selected.created_at).toLocaleString()}</div></div>
          </div>
          {selected.address && <div style={{ marginBottom: 10 }}><div style={{ fontSize: 12, color: "#64748b" }}>Адрес</div>{selected.address}</div>}
          {selected.items?.length > 0 && (
            <div style={{ background: "#f8fafc", padding: 12, borderRadius: 8, marginBottom: 20 }}>
              <div style={{ fontSize: 12, color: "#64748b", marginBottom: 8 }}>Товары</div>
              {selected.items.map((i:any) => <div key={i.product_id} style={{ fontSize: 14 }}>Товар ID {i.product_id} × {i.quantity} = {i.price} сум</div>)}
            </div>
          )}
          {selected.custom_url && (
            <div style={{ background: "#f8fafc", padding: 12, borderRadius: 8, marginBottom: 20 }}>
              <div style={{ fontSize: 12, color: "#64748b", marginBottom: 8 }}>Печать на заказ</div>
              <div><a href={selected.custom_url} target="_blank">Ссылка на модель</a></div>
              <div>Вес: {selected.custom_weight} г, Цвет: {selected.custom_color}</div>
            </div>
          )}
          <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
            {selected.status !== "done" && selected.status !== "cancelled" && (
              <button onClick={() => update(selected.id, { status: "done" })} style={{ ...S.btn, background: "#22c55e" }}>Завершить</button>
            )}
            <button onClick={() => cancel(selected.id)} style={{ ...S.btnDanger }}>Отменить заказ</button>
          </div>
        </Modal>
      )}
    </div>
  );
}
