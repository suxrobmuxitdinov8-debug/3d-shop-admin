import { useEffect, useState } from "react";
import { adminApi } from "../api";
import Modal from "../components/Modal";
import Skeleton from "../components/Skeleton";
export default function Users() {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<any>(null);
  const [note, setNote] = useState("");
  const load = () => { setLoading(true); adminApi.users().then(setUsers).finally(() => setLoading(false)); };
  useEffect(() => { load(); }, []);
  const rate = async (id: number, r: number) => { await adminApi.updateUser(id, { rating: r }); load(); setSelected({...selected, rating: r}); };
  const saveNote = async () => { await adminApi.updateUser(selected.id, { notes: note }); load(); setSelected({...selected, notes: note}); };
  return (
    <div>
      <h1 style={{ marginBottom: 24, fontSize: 24, fontWeight: 700, color: "#0f172a" }}>Клиенты (CRM)</h1>
      <div style={{ background: "#fff", borderRadius: 12, border: "1px solid #e2e8f0", overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead style={{ background: "#f8fafc" }}><tr>
            <th style={{ padding: "12px 16px", textAlign: "left", fontSize: 12, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px", fontWeight: 600 }}>Клиент</th>
            <th style={{ padding: "12px 16px", textAlign: "left", fontSize: 12, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px", fontWeight: 600 }}>Сегмент</th>
            <th style={{ padding: "12px 16px", textAlign: "left", fontSize: 12, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px", fontWeight: 600 }}>Заказы</th>
            <th style={{ padding: "12px 16px", textAlign: "left", fontSize: 12, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px", fontWeight: 600 }}>Сумма</th>
          </tr></thead>
          <tbody>
            {loading ? <tr><td colSpan={4} style={{ padding: 24 }}><Skeleton height={40} style={{ marginBottom: 12 }} /><Skeleton height={40} /></td></tr> :
              users.map(u => (
              <tr key={u.id} onClick={() => { setSelected(u); setNote(u.notes || ""); }} style={{ borderTop: "1px solid #e2e8f0", cursor: "pointer", transition: "background 0.15s" }} onMouseOver={e => e.currentTarget.style.background = "#f8fafc"} onMouseOut={e => e.currentTarget.style.background = "#fff"}>
                <td style={{ padding: "12px 16px" }}><b style={{ color: "#0f172a", fontWeight: 600 }}>{u.first_name || "Без имени"}</b><br/><span style={{ fontSize: 13, color: "#64748b" }}>@{u.username || u.telegram_id}</span></td>
                <td style={{ padding: "12px 16px" }}><span style={{ background: u.segment === "vip" ? "#f59e0b" : "#3b82f6", color: "#fff", padding: "2px 8px", borderRadius: 4, fontSize: 11, fontWeight: 600 }}>{u.segment?.toUpperCase()}</span></td>
                <td style={{ padding: "12px 16px", color: "#475569" }}>{u.orders_count}</td>
                <td style={{ padding: "12px 16px", color: "#475569" }}>{u.total_spent} сум</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {selected && (
        <Modal title="Профиль клиента" onClose={() => setSelected(null)}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginBottom: 24 }}>
            <div style={{ background: "#f8fafc", padding: 16, borderRadius: 8, border: "1px solid #e2e8f0" }}><div style={{ fontSize: 12, color: "#64748b", marginBottom: 4 }}>Заказов</div><div style={{ fontSize: 20, fontWeight: 700, color: "#0f172a" }}>{selected.orders_count}</div></div>
            <div style={{ background: "#f8fafc", padding: 16, borderRadius: 8, border: "1px solid #e2e8f0" }}><div style={{ fontSize: 12, color: "#64748b", marginBottom: 4 }}>Сумма</div><div style={{ fontSize: 20, fontWeight: 700, color: "#0f172a" }}>{selected.total_spent}</div></div>
            <div style={{ background: "#f8fafc", padding: 16, borderRadius: 8, border: "1px solid #e2e8f0" }}><div style={{ fontSize: 12, color: "#64748b", marginBottom: 4 }}>Отмен</div><div style={{ fontSize: 20, fontWeight: 700, color: "#0f172a" }}>{selected.cancellations}</div></div>
          </div>
          <div style={{ marginBottom: 24 }}>
            <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 8, color: "#0f172a" }}>Рейтинг надежности</div>
            {[1,2,3,4,5].map(star => <span key={star} onClick={() => rate(selected.id, star)} style={{ cursor: "pointer", fontSize: 28, color: star <= selected.rating ? "#fbbf24" : "#cbd5e1" }}>★</span>)}
          </div>
          <div>
            <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 8, color: "#0f172a" }}>Заметки (видны только вам)</div>
            <textarea value={note} onChange={e => setNote(e.target.value)} style={{ width: "100%", padding: 12, border: "1px solid #e2e8f0", borderRadius: 6, height: 100, boxSizing: "border-box", resize: "vertical", outline: "none" }} />
            <button onClick={saveNote} style={{ marginTop: 12, padding: "10px 20px", background: "#2563eb", color: "#fff", border: 0, borderRadius: 6, cursor: "pointer", fontWeight: 600 }}>Сохранить заметку</button>
          </div>
        </Modal>
      )}
    </div>
  );
}
