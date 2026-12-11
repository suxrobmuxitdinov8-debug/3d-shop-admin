import { useEffect, useState } from "react";
import { adminApi } from "../api";
import Modal from "../components/Modal";

const COLUMNS = [{ k: "new", l: "Ожидают" }, { k: "printing", l: "В печати" }, { k: "ready", l: "Готовы" }, { k: "done", l: "Завершены" }];

export default function Orders({ notify }: any) {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<any>(null);
  const [busy, setBusy] = useState(false);

  const toast = (m: string, t: "ok" | "err" = "ok") => { if(notify) notify(m, t); else alert(m); };
  const load = async () => {
    setLoading(true);
    try { const data = await adminApi.orders(); setOrders(Array.isArray(data) ? data : []); }
    catch(e:any) { toast(e?.message || "Ошибка", "err"); } finally { setLoading(false); }
  };
  useEffect(() => { load(); }, []);

  const advance = async (o: any) => {
    if (busy) return;
    let next = "";
    if (o.status === "new") next = "printing";
    else if (o.status === "printing") next = "ready";
    else if (o.status === "ready") next = "done";
    if (!next) return;
    setBusy(true);
    try { await adminApi.updateOrder(o.id, { status: next }); toast("Статус обновлен"); await load(); setSelected(null); }
    catch(e:any) { toast(e?.message || "Ошибка", "err"); } finally { setBusy(false); }
  };

  const cancel = async (id: number) => {
    if (busy) return;
    setBusy(true);
    try { await adminApi.cancelOrder(id); toast("Заказ отменен"); await load(); setSelected(null); }
    catch(e:any) { toast(e?.message || "Нельзя отменить", "err"); } finally { setBusy(false); }
  };

  return (
    <div>
      <h1 style={{ marginBottom: 24, fontSize: 24, fontWeight: 700, color: "#111827" }}>Заказы</h1>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14 }}>
        {COLUMNS.map(c => {
          const list = orders.filter(o => o.status === c.k || (c.k === "new" && o.status === "confirmed"));
          return (
            <div key={c.k} style={{ background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: 10, padding: 14 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
                <b style={{ fontSize: 14, color: "#334155" }}>{c.l}</b>
                <span style={{ background: "#e2e8f0", padding: "2px 8px", borderRadius: 10, fontSize: 12 }}>{list.length}</span>
              </div>
              {loading ? <div style={{ fontSize: 12, color: "#64748b" }}>Загрузка...</div> : 
                list.map(o => (
                <div key={o.id} onClick={() => setSelected(o)} style={{ background: "#fff", border: "1px solid #e2e8f0", padding: 12, borderRadius: 8, marginBottom: 8, cursor: "pointer" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 4 }}>
                    <b style={{ color: "#2563eb" }}>#{o.id}</b>
                    <b>{Number(o.total).toLocaleString()} сум</b>
                  </div>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>{o.contact_name}</div>
                  <div style={{ fontSize: 12, color: "#64748b" }}>{o.contact_phone}</div>
                </div>
              ))}
            </div>
          );
        })}
      </div>
      {selected && (
        <Modal title={`Заказ #${selected.id}`} onClose={() => setSelected(null)}>
          <div style={{ marginBottom: 20 }}>
            <div style={{ fontWeight: 700 }}>{selected.contact_name}</div>
            <div style={{ color: "#64748b", fontSize: 14 }}>{selected.contact_phone}</div>
            <div style={{ marginTop: 8, fontWeight: 600, color: "#2563eb" }}>{Number(selected.total).toLocaleString()} сум</div>
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            {selected.status !== "done" && selected.status !== "cancelled" && (
              <button onClick={() => advance(selected)} disabled={busy} style={{ padding: "10px 16px", background: "#2563eb", color: "#fff", border: 0, borderRadius: 8, fontWeight: 600 }}>
                {selected.status === "new" ? "Начать печать" : selected.status === "printing" ? "Завершить печать" : "Отправить"}
              </button>
            )}
            {selected.status !== "cancelled" && (
              <button onClick={() => cancel(selected.id)} disabled={busy} style={{ padding: "10px 16px", background: "#fef2f2", color: "#b91c1c", border: "1px solid #fecaca", borderRadius: 8, fontWeight: 600 }}>Отменить</button>
            )}
          </div>
        </Modal>
      )}
    </div>
  );
}
