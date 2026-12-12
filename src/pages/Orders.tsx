import { useEffect, useState } from "react";
import { adminApi } from "../api";
import Modal from "../components/Modal";
import Skeleton from "../components/Skeleton";
import type { Order } from "../types";
const KANBAN_COLS = [{ key: "new", title: "Новые" }, { key: "printing", title: "В печати" }, { key: "shipped", title: "Готовы к отправке" }, { key: "done", title: "Завершены" }] as const;
export default function Orders({ notify }: { notify: (msg: string, kind?: "ok" | "err") => void }) {
  const [orders, setOrders] = useState<Order[]>([]); const [loading, setLoading] = useState(true); const [selected, setSelected] = useState<Order | null>(null); const [submitting, setSubmitting] = useState(false);
  const load = async () => { setLoading(true); try { const data = await adminApi.orders(); setOrders(Array.isArray(data) ? data : []); } catch (e: any) { notify(e?.message || "Ошибка", "err"); } finally { setLoading(false); } };
  useEffect(() => { load(); }, []);
  const moveStatus = async (order: Order, nextStatus: string) => { if (submitting) return; setSubmitting(true); try { await adminApi.updateOrder(order.id, { status: nextStatus }); notify("Статус обновлён", "ok"); await load(); setSelected(null); } catch (e: any) { notify(e?.message || "Ошибка", "err"); } finally { setSubmitting(false); } };
  const cancelOrder = async (orderId: number) => { if (submitting) return; setSubmitting(true); try { await adminApi.cancelOrder(orderId); notify("Заказ отменён", "ok"); await load(); setSelected(null); } catch (e: any) { notify(e?.message || "Нельзя отменить", "err"); } finally { setSubmitting(false); } };
  const renderStageButton = (order: Order) => {
    if (order.status === "new" || order.status === "confirmed") return <button type="button" disabled={submitting} onClick={() => moveStatus(order, "printing")} style={{ padding: "9px 14px", borderRadius: 8, border: 0, background: submitting ? "#93c5fd" : "#2563eb", color: "#ffffff", fontWeight: 600, cursor: submitting ? "not-allowed" : "pointer" }}>{submitting ? "Загрузка..." : "Начать печать"}</button>;
    if (order.status === "printing") return <button type="button" disabled={submitting} onClick={() => moveStatus(order, "shipped")} style={{ padding: "9px 14px", borderRadius: 8, border: 0, background: submitting ? "#93c5fd" : "#2563eb", color: "#ffffff", fontWeight: 600, cursor: submitting ? "not-allowed" : "pointer" }}>{submitting ? "Загрузка..." : "Завершить печать"}</button>;
    if (order.status === "shipped") return <button type="button" disabled={submitting} onClick={() => moveStatus(order, "done")} style={{ padding: "9px 14px", borderRadius: 8, border: 0, background: submitting ? "#93c5fd" : "#2563eb", color: "#ffffff", fontWeight: 600, cursor: submitting ? "not-allowed" : "pointer" }}>{submitting ? "Загрузка..." : "Отправлено"}</button>;
    return null;
  };
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <h1 style={{ margin: 0, fontSize: 22, fontWeight: 700, color: "#111827" }}>Заказы</h1>
        <button type="button" disabled={loading} onClick={load} style={{ padding: "8px 14px", borderRadius: 8, border: "1px solid #d1d5db", background: "#ffffff", color: "#111827", fontWeight: 600, cursor: loading ? "not-allowed" : "pointer" }}>{loading ? "Загрузка..." : "Обновить"}</button>
      </div>
      {loading ? <Skeleton rows={3} height={140} /> : (
        <div className="admin-kanban" style={{ display: "grid", gridTemplateColumns: "repeat(4, minmax(220px, 1fr))", gap: 14, alignItems: "start" }}>
          {KANBAN_COLS.map((col) => {
            const list = orders.filter((o) => col.key === "new" ? o.status === "new" || o.status === "confirmed" : o.status === col.key);
            return (
              <div key={col.key} style={{ background: "#ffffff", border: "1px solid #e5e7eb", borderRadius: 10, padding: 14, minHeight: 260 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                  <span style={{ fontWeight: 700, fontSize: 13, color: "#111827" }}>{col.title}</span>
                  <span style={{ fontSize: 12, fontWeight: 600, color: "#2563eb", background: "#eff6ff", padding: "2px 8px", borderRadius: 999 }}>{list.length}</span>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {list.map((o) => (
                    <div key={o.id} onClick={() => setSelected(o)} style={{ background: "#f9fafb", border: "1px solid #e5e7eb", borderRadius: 8, padding: 12, cursor: "pointer" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 4 }}><strong style={{ color: "#2563eb" }}>#{o.id}</strong><span style={{ fontWeight: 700, color: "#111827" }}>{Number(o.total || 0).toLocaleString("ru-RU")} сум</span></div>
                      <div style={{ fontWeight: 600, fontSize: 13, color: "#111827" }}>{o.contact_name || "Клиент"}</div>
                      <div style={{ fontSize: 12, color: "#6b7280", marginTop: 2 }}>{o.contact_phone || "—"}</div>
                      <div style={{ marginTop: 10 }} onClick={e => e.stopPropagation()}>{renderStageButton(o)}</div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
      {selected && (
        <Modal title={`Детали заказа #${selected.id}`} onClose={() => setSelected(null)}>
          <div style={{ display: "flex", flexDirection: "column", gap: 8, fontSize: 13, marginBottom: 16 }}>
            <div><strong>Клиент:</strong> {selected.contact_name || "—"}</div>
            <div><strong>Телефон:</strong> {selected.contact_phone || "—"}</div>
            <div><strong>Адрес:</strong> {selected.address || "—"}</div>
            <div><strong>Сумма:</strong> {Number(selected.total || 0).toLocaleString("ru-RU")} сум</div>
            {selected.custom_url && (<div><strong>Модель Creality:</strong> {selected.custom_url} ({selected.custom_weight ? `${selected.custom_weight} г` : "вес уточнить"}, {selected.custom_color || "цвет не выбран"})</div>)}
            <div><strong>Товары:</strong> {selected.items?.length ? selected.items.map((it) => `#${it.product_id ?? "удалён"} × ${it.quantity}`).join(", ") : "Кастомная печать"}</div>
          </div>
          <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
            {renderStageButton(selected)}
            {selected.status === "new" && Date.now() - new Date(selected.created_at).getTime() <= 3 * 60 * 60 * 1000 && (
              <button type="button" disabled={submitting} onClick={() => cancelOrder(selected.id)} style={{ padding: "9px 14px", borderRadius: 8, border: "1px solid #fecaca", background: "#ffffff", color: "#dc2626", fontWeight: 600, cursor: submitting ? "not-allowed" : "pointer", marginLeft: "auto" }}>{submitting ? "Загрузка..." : "Отменить заказ"}</button>
            )}
          </div>
        </Modal>
      )}
    </div>
  );
}
