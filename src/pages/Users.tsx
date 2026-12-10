import { useEffect, useState } from "react";
import { adminApi } from "../api";
import Modal from "../components/Modal";
export default function Users() {
  const [users, setUsers] = useState<any[]>([]);
  const [selected, setSelected] = useState<any>(null);
  const [note, setNote] = useState("");
  const load = () => adminApi.users().then(setUsers);
  useEffect(() => { load(); }, []);
  const rate = async (id: number, r: number) => { await adminApi.updateUser(id, { rating: r }); load(); setSelected({...selected, rating: r}); };
  const saveNote = async () => { await adminApi.updateUser(selected.id, { notes: note }); load(); setSelected({...selected, notes: note}); };
  return (
    <div>
      <h1 style={{ marginBottom: 20 }}>Клиенты</h1>
      <div style={{ background: "#fff", borderRadius: 12, overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead style={{ background: "#f8fafc" }}><tr><th style={{ padding: 12, textAlign: "left" }}>Клиент</th><th style={{ padding: 12, textAlign: "left" }}>Сегмент</th><th style={{ padding: 12, textAlign: "left" }}>Заказы</th><th style={{ padding: 12, textAlign: "left" }}>Сумма</th><th style={{ padding: 12 }}></th></tr></thead>
          <tbody>
            {users.map(u => (
              <tr key={u.id} onClick={() => { setSelected(u); setNote(u.notes || ""); }} style={{ borderTop: "1px solid #e2e8f0", cursor: "pointer" }}>
                <td style={{ padding: 12 }}><b>{u.first_name || "Без имени"}</b><br/><span style={{ fontSize: 12, color: "#64748b" }}>@{u.username || u.telegram_id}</span></td>
                <td style={{ padding: 12 }}><span style={{ background: u.segment === "vip" ? "#f59e0b" : "#3b82f6", color: "#fff", padding: "2px 8px", borderRadius: 4, fontSize: 12 }}>{u.segment?.toUpperCase()}</span></td>
                <td style={{ padding: 12 }}>{u.orders_count}</td>
                <td style={{ padding: 12 }}>{u.total_spent} сум</td>
                <td style={{ padding: 12, textAlign: "right" }}>→</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {selected && (
        <Modal title="Профиль клиента" onClose={() => setSelected(null)}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginBottom: 16 }}>
            <div style={{ background: "#f8fafc", padding: 12, borderRadius: 8 }}><div style={{ fontSize: 12, color: "#64748b" }}>Заказов</div><div style={{ fontSize: 20, fontWeight: 700 }}>{selected.orders_count}</div></div>
            <div style={{ background: "#f8fafc", padding: 12, borderRadius: 8 }}><div style={{ fontSize: 12, color: "#64748b" }}>Сумма</div><div style={{ fontSize: 20, fontWeight: 700 }}>{selected.total_spent}</div></div>
            <div style={{ background: "#f8fafc", padding: 12, borderRadius: 8 }}><div style={{ fontSize: 12, color: "#64748b" }}>Отмен</div><div style={{ fontSize: 20, fontWeight: 700 }}>{selected.cancellations}</div></div>
          </div>
          <div style={{ marginBottom: 16 }}>
            <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 8 }}>Рейтинг</div>
            {[1,2,3,4,5].map(star => <span key={star} onClick={() => rate(selected.id, star)} style={{ cursor: "pointer", fontSize: 24, color: star <= selected.rating ? "#fbbf24" : "#cbd5e1" }}>★</span>)}
          </div>
          <div>
            <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 8 }}>Заметка</div>
            <textarea value={note} onChange={e => setNote(e.target.value)} style={{ width: "100%", padding: 10, border: "1px solid #e2e8f0", borderRadius: 8, height: 80 }} />
            <button onClick={saveNote} style={{ marginTop: 8, padding: "8px 16px", background: "#4f46e5", color: "#fff", border: 0, borderRadius: 8, cursor: "pointer" }}>Сохранить</button>
          </div>
        </Modal>
      )}
    </div>
  );
}
