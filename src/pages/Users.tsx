import { useEffect, useState } from "react";
import { adminApi } from "../api";
export default function Users({ S }: any) {
  const [users, setUsers] = useState<any[]>([]);
  const load = () => adminApi.users().then(setUsers);
  useEffect(() => { load(); }, []);
  const rate = async (id: number, r: number) => { await adminApi.rateUser(id, r); load(); };
  return (
    <div>
      <h1 style={{ marginBottom: 20 }}>Клиенты (CRM)</h1>
      <div style={S.card}>
        <table style={S.table}>
          <thead><tr><th style={S.th}>ID</th><th style={S.th}>Telegram</th><th style={S.th}>Имя</th><th style={S.th}>Рейтинг (1-5)</th></tr></thead>
          <tbody>
            {users.map(u => (
              <tr key={u.id}>
                <td style={S.td}>{u.id}</td>
                <td style={S.td}>@{u.username || "нет"}<br/>({u.telegram_id})</td>
                <td style={S.td}>{u.first_name || "-"}</td>
                <td style={S.td}>
                  {[1,2,3,4,5].map(star => (
                    <span key={star} onClick={() => rate(u.id, star)} style={{ cursor: "pointer", fontSize: 20, color: star <= u.rating ? "#fbbf24" : "#d1d5db" }}>★</span>
                  ))}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
