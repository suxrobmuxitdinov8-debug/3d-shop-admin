import { useEffect, useState } from "react";
import { adminApi } from "../api";
export default function Users({ S }: any) {
  const [users, setUsers] = useState<any[]>([]);
  const load = () => adminApi.users().then(setUsers);
  useEffect(() => { load(); }, []);
  const rate = async (id: number, r: number) => { await adminApi.updateUser(id, { rating: r }); load(); };
  const addNote = async (id: number, note: string) => { await adminApi.updateUser(id, { notes: note }); load(); };

  return (
    <div>
      <h1 style={{ marginBottom: 20 }}>Клиенты (CRM)</h1>
      <div style={S.card}>
        <table style={S.table}>
          <thead><tr>
            <th style={S.th}>Клиент</th><th style={S.th}>Сегмент</th><th style={S.th}>Заказы</th><th style={S.th}>Сумма</th><th style={S.th}>Отмены</th><th style={S.th}>Рейтинг</th><th style={S.th}>Заметки</th>
          </tr></thead>
          <tbody>
            {users.map(u => (
              <tr key={u.id}>
                <td style={S.td}>
                  <b>{u.first_name || "Без имени"}</b><br/>
                  {u.username ? `@${u.username}` : u.telegram_id}
                </td>
                <td style={S.td}>
                  <span style={S.badge(u.segment === "vip" ? "#f59e0b" : u.segment === "problem" ? "#ef4444" : u.segment === "new" ? "#3b82f6" : "#6b7280")}>{u.segment.toUpperCase()}</span>
                </td>
                <td style={S.td}>{u.orders_count}</td>
                <td style={S.td}>{u.total_spent} сум</td>
                <td style={S.td}>{u.cancellations > 0 ? <span style={{color:"red"}}>{u.cancellations}</span> : "0"}</td>
                <td style={S.td}>
                  {[1,2,3,4,5].map(star => (
                    <span key={star} onClick={() => rate(u.id, star)} style={{ cursor: "pointer", fontSize: 18, color: star <= u.rating ? "#fbbf24" : "#d1d5db" }}>★</span>
                  ))}
                </td>
                <td style={S.td}>
                  <button onClick={() => { const n = prompt("Заметка:", u.notes); if(n!==null) addNote(u.id, n); }} style={{...S.btn, padding: "4px 8px", fontSize: 12}}>📝 Заметка</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
