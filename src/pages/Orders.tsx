import { useEffect, useState } from "react";
import { adminApi } from "../api";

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
  const load = () => adminApi.orders().then(setOrders);
  useEffect(() => { load(); }, []);

  const update = async (id: number, data: any) => { await adminApi.updateOrder(id, data); load(); };
  const cancel = async (id: number) => { if(confirm("Отменить?")) { await adminApi.cancelOrder(id); load(); } };

  return (
    <div>
      <h1 style={{ marginBottom: 20 }}>Заказы (Канбан)</h1>
      <div style={{ display: "flex", gap: 16, overflowX: "auto", paddingBottom: 20 }}>
        {STATUSES.map(st => {
          const list = orders.filter(o => o.status === st.k);
          return (
            <div key={st.k} style={{ minWidth: 280, background: "#e5e7eb", padding: 12, borderRadius: 8 }}>
              <h3 style={{ fontSize: 15, marginBottom: 10, display: "flex", justifyContent: "space-between" }}>
                {st.label} <span style={S.badge(st.color)}>{list.length}</span>
              </h3>
              {list.map(o => (
                <div key={o.id} style={{ ...S.card, padding: 12, marginBottom: 10, fontSize: 13 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                    <b>#{o.id}</b>
                    <span>{new Date(o.created_at).toLocaleDateString()}</span>
                  </div>
                  <div><b>{o.contact_name}</b> ({o.contact_phone})</div>
                  <div style={{ marginTop: 5 }}>{o.items.map((i:any) => <div key={i.product_id}>Товар {i.product_id} × {i.quantity}</div>)}</div>
                  {o.custom_url && <div style={{ color: "#4f46e5" }}><a href={o.custom_url} target="_blank">Кастомная ссылка</a></div>}
                  <div style={{ fontWeight: 700, marginTop: 5 }}>{o.total} сум</div>
                  
                  {o.status !== "done" && o.status !== "cancelled" && (
                    <div style={{ marginTop: 10, display: "flex", gap: 5, flexWrap: "wrap" }}>
                      {st.k === "new" && <button onClick={() => update(o.id, { status: "confirmed" })} style={{ ...S.btn, padding: "4px 8px", fontSize: 12 }}>Подтвердить</button>}
                      {st.k === "confirmed" && <button onClick={() => update(o.id, { status: "printing" })} style={{ ...S.btn, padding: "4px 8px", fontSize: 12, background: "#a855f7" }}>В печать</button>}
                      {st.k === "printing" && <button onClick={() => update(o.id, { status: "shipped" })} style={{ ...S.btn, padding: "4px 8px", fontSize: 12, background: "#06b6d4" }}>Отправлено</button>}
                      {st.k === "shipped" && <button onClick={() => update(o.id, { status: "done" })} style={{ ...S.btn, padding: "4px 8px", fontSize: 12, background: "#22c55e" }}>Выполнено</button>}
                      <button onClick={() => cancel(o.id)} style={{ ...S.btnDanger, padding: "4px 8px", fontSize: 12 }}>Отмена</button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}
