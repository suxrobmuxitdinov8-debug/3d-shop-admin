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
      <h1 style={{ marginBottom: 24, color: "#111827", fontSize: 28, fontWeight: 800 }}>Клиенты</h1>
      <div style={S.card}>
        <table style={S.table}>
          <thead style={{ background: "#f9fafb" }}><tr><th style={S.th}>Клиент</th><th style={S.th}>Заказы</th><th style={S.th}>Сумма</th><th style={S.th}>Рейтинг</th></tr></thead>
          <tbody>
            {users.map(u => (
              <tr key={u.id} onClick={() => { setSelected(u); setNote(u.notes || ""); }} style={{ cursor: "pointer" }}>
                <td style={S.td}><b>{u.first_name || "Без имени"}</b><br/><span style={{color:"#6b7280", fontSize:12}}>@{u.username || u.telegram_id}</span></td>
                <td style={S.td}>{u.orders_count}</td>
                <td style={S.td}><b>{u.total_spent.toLocaleString()}</b> сум</td>
                <td style={S.td}>{[1,2,3,4,5].map(star => <span key={star} style={{ color: star <= u.rating ? "#fbbf24" : "#d1d5db", fontSize: 18 }}>★</span>)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {selected && (
        <Modal title="Профиль клиента" onClose={() => setSelected(null)}>
          <div style={{ fontSize: 22, fontWeight: 800, marginBottom: 8, color: "#111827" }}>{selected.first_name}</div>
          <div style={{ color: "#6b7280", marginBottom: 24 }}>ID: {selected.telegram_id} | @{selected.username || "нет"}</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 24 }}>
            <div style={{padding: 16, background: "#f9fafb", borderRadius: 8}}><div style={{fontSize: 12, color: "#6b7280"}}>Заказов</div><div style={{fontSize: 24, fontWeight: 700}}>{selected.orders_count}</div></div>
            <div style={{padding: 16, background: "#f9fafb", borderRadius: 8}}><div style={{fontSize: 12, color: "#6b7280"}}>Потрачено</div><div style={{fontSize: 24, fontWeight: 700}}>{selected.total_spent.toLocaleString()}</div></div>
          </div>
          <div style={{ marginBottom: 24 }}>
            <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 8 }}>Надежность</div>
            {[1,2,3,4,5].map(star => <span key={star} onClick={() => rate(selected.id, star)} style={{ cursor: "pointer", fontSize: 32, color: star <= selected.rating ? "#fbbf24" : "#d1d5db" }}>★</span>)}
          </div>
          <div style={{ marginBottom: 24 }}>
            <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 8 }}>Заметки (только для вас)</div>
            <textarea value={note} onChange={e => setNote(e.target.value)} style={{ ...S.input, height: 100, resize: "none" }} placeholder="Например: любит черный цвет..." />
            <button onClick={saveNote} style={S.btn}>Сохранить заметку</button>
          </div>
        </Modal>
      )}
    </div>
  );
}
