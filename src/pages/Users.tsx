import { useEffect, useState } from "react";
import { adminApi } from "../api";
export default function Users({ notify }: any) {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => { adminApi.users().then(d => setUsers(d)).catch(()=>{}).finally(() => setLoading(false)); }, []);
  return (
    <div>
      <h1 style={{ marginBottom: 24, fontSize: 24, fontWeight: 700 }}>Клиенты (CRM)</h1>
      <div style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 10, overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead style={{ background: "#f9fafb" }}><tr>
            <th style={{ padding: 12, textAlign: "left", fontSize: 12, color: "#6b7280" }}>Клиент</th>
            <th style={{ padding: 12, textAlign: "left", fontSize: 12, color: "#6b7280" }}>Заказы</th>
            <th style={{ padding: 12, textAlign: "left", fontSize: 12, color: "#6b7280" }}>Сумма</th>
          </tr></thead>
          <tbody>
            {loading ? <tr><td colSpan={3} style={{ padding: 20 }}>Загрузка...</td></tr> : 
              users.map(u => (
              <tr key={u.id} style={{ borderTop: "1px solid #e5e7eb" }}>
                <td style={{ padding: 12 }}><b>{u.first_name || "Без имени"}</b><br/><span style={{ fontSize: 12, color: "#6b7280" }}>@{u.username}</span></td>
                <td style={{ padding: 12 }}>{u.orders_count}</td>
                <td style={{ padding: 12 }}>{u.total_spent} сум</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
