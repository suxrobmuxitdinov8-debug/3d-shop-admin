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
      <h1 style={{ marginBottom: 20, color: "#0f172a" }}>Клиенты</h1>
      <div style={{ background: "#fff", borderRadius: 12, overflow: "hidden", boxShadow: "0 1px 3px rgba(0,0,0,0.1)" }}>
        <table style={S.table}>
          <thead style={{ background: "#f8fafc" }}><tr>
            <th style={S.th}>Клиент</th><th style={S.th}>Сегмент</th><th style={S.th}>Заказы</th><th style={S.th}>Сумма</th><th style={S.th}>Рейтинг</th>
          </tr></thead>
          <tbody>
            {users.map(u => (
              <tr key={u.id} onClick={() => { setSelected(u); setNote(u.notes || ""); }} style={{ cursor: "pointer", transition: "background 0.2s" }} onMouseOver={e => e.currentTarget.style.background = "#f8fafc"} onMouseOut={e => e.currentTarget.style.background = "transparent"}>
                <td style={S.td}><b>{u.first_name || "Без имени"}</b><br/><span style={{color:"#64748b", fontSize:12}}>@{u.username || u.telegram_id}</span></td>
                <td style={S.td}><span style={S.badge(u.segment === "vip" ? "#f59e0b" : u.segment === "problem" ? "#ef4444" : u.segment === "new" ? "#3b82f6" : "#64748b")}>{u.segment.toUpperCase()}</span></td>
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
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 20 }}>
            <div style={{ width: 60, height: 60, background: "#4f46e5", borderRadius: 30, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 24, fontWeight: 700 }}>{(selected.first_name || "?")[0]}</div>
            <div>
              <div style={{ fontSize: 20, fontWeight: 700 }}>{selected.first_name || "Без имени"}</div>
              <div style={{ color: "#64748b" }}>@{selected.username || "нет"} | ID: {selected.telegram_id}</div>
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginBottom: 20 }}>
            <div style={{ background: "#f8fafc", padding: 12, borderRadius: 8 }}><div style={{ fontSize: 11, color: "#64748b" }}>Заказов</div><div style={{ fontSize: 20, fontWeight: 700 }}>{selected.orders_count}</div></div>
            <div style={{ background: "#f8fafc", padding: 12, borderRadius: 8 }}><div style={{ fontSize: 11, color: "#64748b" }}>На сумму</div><div style={{ fontSize: 20, fontWeight: 700 }}>{selected.total_spent}</div></div>
            <div style={{ background: "#f8fafc", padding: 12, borderRadius: 8 }}><div style={{ fontSize: 11, color: "#64748b" }}>Отмен</div><div style={{ fontSize: 20, fontWeight: 700, color: selected.cancellations > 0 ? "red" : "inherit" }}>{selected.cancellations}</div></div>
          </div>
          <div style={{ marginBottom: 20 }}>
            <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 8 }}>Рейтинг надежности</div>
            {[1,2,3,4,5].map(star => <span key={star} onClick={() => rate(selected.id, star)} style={{ cursor: "pointer", fontSize: 28, color: star <= selected.rating ? "#fbbf24" : "#cbd5e1" }}>★</span>)}
          </div>
          <div style={{ marginBottom: 20 }}>
            <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 8 }}>Заметки (только для вас)</div>
            <textarea value={note} onChange={e => setNote(e.target.value)} style={{ ...S.input, height: 80 }} placeholder="Например: любит черный цвет, всегда просит скидку..." />
            <button onClick={saveNote} style={{ ...S.btn, fontSize: 13 }}>Сохранить заметку</button>
          </div>
        </Modal>
      )}
    </div>
  );
}
