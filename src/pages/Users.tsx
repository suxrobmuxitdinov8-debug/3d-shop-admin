import { useEffect, useState } from "react";
import { adminApi } from "../api";
import Modal from "../components/Modal";

export default function Users({ S }: any) {
  const [users, setUsers] = useState<any[]>([]);
  const [selected, setSelected] = useState<any>(null);
  const [note, setNote] = useState("");
  const load = () => adminApi.users().then(setUsers);
  useEffect(() => { load(); }, []);
  
  const rate = async (id: number, r: number) => { await adminApi.updateUser(id, { rating: r }); load(); setSelected({...selected, rating: r}); };
  const saveNote = async () => { await adminApi.updateUser(selected.id, { notes: note }); load(); setSelected({...selected, notes: note}); };

  return (
    <div>
      <h1 style={{ marginBottom: 20, color: "#0f172a" }}>Клиенты (CRM)</h1>
      <div style={S.card}>
        <table style={S.table}>
          <thead style={{ background: "#f8fafc" }}><tr><th style={S.th}>Клиент</th><th style={S.th}>Заказы</th><th style={S.th}>Сумма</th><th style={S.th}>Рейтинг</th></tr></thead>
          <tbody>
            {users.map(u => (
              <tr key={u.id} onClick={() => { setSelected(u); setNote(u.notes || ""); }} style={{ cursor: "pointer" }}>
                <td style={S.td}><b>{u.first_name || "Без имени"}</b><br/><span style={{color:"#64748b", fontSize:12}}>@{u.username || u.telegram_id}</span></td>
                <td style={S.td}>{u.orders_count}</td>
                <td style={S.td}>{u.total_spent} сум</td>
                <td style={S.td}>{[1,2,3,4,5].map(star => <span key={star} style={{ color: star <= u.rating ? "#fbbf24" : "#cbd5e1" }}>★</span>)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {selected && (
        <Modal title="Профиль клиента" onClose={() => setSelected(null)}>
          <div style={{ fontSize: 20, fontWeight: 700, marginBottom: 10 }}>{selected.first_name}</div>
          <div style={{ color: "#64748b", marginBottom: 20 }}>ID: {selected.telegram_id} | @{selected.username || "нет"}</div>
          <div style={{ marginBottom: 20 }}>
            <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 8 }}>Рейтинг</div>
            {[1,2,3,4,5].map(star => <span key={star} onClick={() => rate(selected.id, star)} style={{ cursor: "pointer", fontSize: 28, color: star <= selected.rating ? "#fbbf24" : "#cbd5e1" }}>★</span>)}
          </div>
          <div style={{ marginBottom: 20 }}>
            <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 8 }}>Заметки</div>
            <textarea value={note} onChange={e => setNote(e.target.value)} style={{ ...S.input, height: 80 }} placeholder="Любит черный цвет..." />
            <button onClick={saveNote} style={{ ...S.btn, fontSize: 13 }}>Сохранить</button>
          </div>
        </Modal>
      )}
    </div>
  );
}
