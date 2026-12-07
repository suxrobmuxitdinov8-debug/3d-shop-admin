import { useEffect, useState } from "react";
import { adminApi } from "../api";
export default function Orders({ S }: any) {
  const [orders, setOrders] = useState<any[]>([]);
  const [err, setErr] = useState("");
  const load = () => adminApi.orders().then(setOrders).catch(e => setErr(e.message));
  useEffect(() => { load(); }, []);
  const cancel = async (id: number) => {
    if (!confirm("Отменить заказ?")) return;
    try { await adminApi.cancelOrder(id); load(); } catch (e: any) { alert(e.message); }
  };
  return (
    <div>
      <h1 style={{ marginBottom: 20 }}>Заказы</h1>
      {err && <div style={{ color: "red", marginBottom: 20 }}>{err}</div>}
      <div style={S.card}>
        <table style={S.table}>
          <thead><tr><th style={S.th}>ID</th><th style={S.th}>Дата</th><th style={S.th}>Клиент</th><th style={S.th}>Товары / Детали</th><th style={S.th}>Сумма</th><th style={S.th}>Действие</th></tr></thead>
          <tbody>
            {orders.map(o => (
              <tr key={o.id}>
                <td style={S.td}>#{o.id}</td>
                <td style={S.td}>{new Date(o.created_at).toLocaleString("ru-RU")}</td>
                <td style={S.td}><b>{o.contact_name}</b><br/>{o.contact_phone}</td>
                <td style={S.td}>
                  {o.items.map((i: any) => <div key={i.product_id}>Товар ID {i.product_id} × {i.quantity}</div>)}
                  {o.custom_url && <div style={{ color: "#4f46e5", marginTop: 4 }}>Кастом: <a href={o.custom_url} target="_blank">Ссылка</a>, {o.custom_weight}г, {o.custom_color}</div>}
                </td>
                <td style={S.td}><b>{o.total} сум</b><br/><span style={{ color: o.status === "cancelled" ? "red" : "green" }}>{o.status}</span></td>
                <td style={S.td}>
                  {o.status === "new" && <button onClick={() => cancel(o.id)} style={S.btnDanger}>Отменить</button>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
