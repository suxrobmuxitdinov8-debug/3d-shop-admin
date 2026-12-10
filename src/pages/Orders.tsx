import { useEffect, useState } from "react";
import { adminApi } from "../api";
import Modal from "../components/Modal";
import Skeleton from "../components/Skeleton";

export default function Orders() {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<any>(null);

  const load = () => { setLoading(true); adminApi.orders().then(setOrders).finally(() => setLoading(false)); };
  useEffect(() => { load(); }, []);

  const update = async (id: number, data: any) => {
    try {
      await adminApi.updateOrder(id, data);
      load();
      setSelected(null);
    } catch (e: any) {
      alert("Ошибка при выполнении: " + e.message);
    }
  };

  const cancel = async (id: number) => {
    if(confirm("Отменить этот заказ?")) {
      try {
        await adminApi.cancelOrder(id);
        load();
        setSelected(null);
      } catch (e: any) {
        alert("Ошибка при отмене: " + e.message);
      }
    }
  };

  return (
    <div>
      <h1 style={{ marginBottom: 24, fontSize: 24, fontWeight: 700, color: "#111827" }}>Заказы</h1>
      <div style={{ background: "#fff", borderRadius: 8, border: "1px solid #e5e7eb", overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead style={{ background: "#f9fafb" }}><tr>
            <th style={{ padding: "12px 20px", textAlign: "left", fontSize: 12, color: "#6b7280", textTransform: "uppercase", fontWeight: 600 }}>Заказ</th>
            <th style={{ padding: "12px 20px", textAlign: "left", fontSize: 12, color: "#6b7280", textTransform: "uppercase", fontWeight: 600 }}>Клиент</th>
            <th style={{ padding: "12px 20px", textAlign: "left", fontSize: 12, color: "#6b7280", textTransform: "uppercase", fontWeight: 600 }}>Сумма</th>
            <th style={{ padding: "12px 20px", textAlign: "left", fontSize: 12, color: "#6b7280", textTransform: "uppercase", fontWeight: 600 }}>Статус</th>
            <th style={{ padding: "12px 20px", textAlign: "left", fontSize: 12, color: "#6b7280", textTransform: "uppercase", fontWeight: 600 }}>Дата</th>
          </tr></thead>
          <tbody>
            {loading ? <tr><td colSpan={5} style={{ padding: 24 }}><Skeleton height={40} /></td></tr> : 
              orders.map(o => (
              <tr key={o.id} onClick={() => setSelected(o)} style={{ borderTop: "1px solid #e5e7eb", cursor: "pointer", transition: "background 0.1s" }} onMouseOver={e => e.currentTarget.style.background = "#f9fafb"} onMouseOut={e => e.currentTarget.style.background = "#fff"}>
                <td style={{ padding: "12px 20px", fontWeight: 600, color: "#2563eb" }}>#{o.id}</td>
                <td style={{ padding: "12px 20px", color: "#111827" }}>{o.contact_name}<br/><span style={{fontSize: 12, color: "#6b7280"}}>{o.contact_phone}</span></td>
                <td style={{ padding: "12px 20px", fontWeight: 500, color: "#111827" }}>{o.total} сум</td>
                <td style={{ padding: "12px 20px" }}>
                   <span style={{ background: o.status === "new" ? "#dbeafe" : o.status === "done" ? "#dcfce7" : "#f3f4f6", color: o.status === "new" ? "#1e40af" : o.status === "done" ? "#166534" : "#374151", padding: "4px 8px", borderRadius: 4, fontSize: 12, fontWeight: 500 }}>{o.status.toUpperCase()}</span>
                </td>
                <td style={{ padding: "12px 20px", color: "#6b7280", fontSize: 13 }}>{new Date(o.created_at).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {selected && (
        <Modal title={`Детали заказа #${selected.id}`} onClose={() => setSelected(null)}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 24 }}>
            <div><div style={{ fontSize: 12, color: "#6b7280", marginBottom: 4 }}>Клиент</div><div style={{ fontWeight: 600, color: "#111827" }}>{selected.contact_name}</div></div>
            <div><div style={{ fontSize: 12, color: "#6b7280", marginBottom: 4 }}>Телефон</div><div style={{ fontWeight: 600, color: "#111827" }}>{selected.contact_phone}</div></div>
            <div><div style={{ fontSize: 12, color: "#6b7280", marginBottom: 4 }}>Сумма</div><div style={{ fontWeight: 600, color: "#2563eb" }}>{selected.total} сум</div></div>
            <div><div style={{ fontSize: 12, color: "#6b7280", marginBottom: 4 }}>Адрес</div><div style={{ fontWeight: 500, color: "#111827" }}>{selected.address || "Не указан"}</div></div>
          </div>
          <div style={{ display: "flex", gap: 12, marginTop: 24 }}>
            {selected.status !== "done" && selected.status !== "cancelled" && <button onClick={() => update(selected.id, { status: "done" })} style={{ padding: "10px 20px", background: "#10b981", color: "#fff", border: 0, borderRadius: 6, cursor: "pointer", fontWeight: 600 }}>Завершить заказ</button>}
            <button onClick={() => cancel(selected.id)} style={{ padding: "10px 20px", background: "#ef4444", color: "#fff", border: 0, borderRadius: 6, cursor: "pointer", fontWeight: 600 }}>Отменить</button>
          </div>
        </Modal>
      )}
    </div>
  );
}
