import { useCallback, useEffect, useState } from "react";
import { adminApi } from "../api";
import type { CrmUser } from "../types";
import Skeleton from "../components/Skeleton";

type Props = { notify: (msg: string, kind?: "ok" | "err") => void };

export default function Users({ notify }: Props) {
  const [users, setUsers] = useState<CrmUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notes, setNotes] = useState<Record<number, string>>({});
  const [savingId, setSavingId] = useState<number | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const result = await adminApi.users();
      setUsers(Array.isArray(result) ? result : []);
      setNotes(Object.fromEntries(result.map(user => [user.id, user.notes || ""])));
    } catch (e) {
      const message = e instanceof Error ? e.message : "Не удалось загрузить клиентов";
      setError(message);
      notify(message, "err");
    } finally {
      setLoading(false);
    }
  }, [notify]);

  useEffect(() => { void load(); }, [load]);

  const saveUser = async (user: CrmUser) => {
    if (savingId !== null) return;
    setSavingId(user.id);
    try {
      await adminApi.updateUser(user.id, { rating: user.rating, notes: notes[user.id] || "" });
      setUsers(current => current.map(item => item.id === user.id ? { ...item, notes: notes[user.id] || "" } : item));
      notify("Карточка клиента сохранена", "ok");
    } catch (e) {
      notify(e instanceof Error ? e.message : "Не удалось сохранить заметку", "err");
    } finally {
      setSavingId(null);
    }
  };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, marginBottom: 20 }}>
        <h1 style={{ margin: 0, fontSize: 24, fontWeight: 700 }}>Клиенты (CRM)</h1>
        <button type="button" disabled={loading} onClick={() => void load()} style={{ padding: "9px 14px", borderRadius: 9, border: "1px solid #d6dce8", background: "#fff", fontWeight: 600 }}>{loading ? "Загрузка..." : "Обновить"}</button>
      </div>
      {error && <div role="alert" style={{ marginBottom: 16, padding: 14, borderRadius: 10, color: "#991b1b", background: "#fee2e2" }}>{error} <button type="button" onClick={() => void load()} style={{ marginLeft: 10 }}>Повторить</button></div>}
      {loading ? <Skeleton rows={4} height={58} /> : (
        <div style={{ overflowX: "auto", background: "#fff", border: "1px solid #e5e9f2", borderRadius: 14 }}>
          <table style={{ width: "100%", minWidth: 800, borderCollapse: "collapse" }}>
            <thead style={{ background: "#f7f8fc" }}><tr>
              {["Клиент", "Заказы", "Отмены", "Промокоды", "Рейтинг", "Сумма", "Заметка"].map(label => <th key={label} style={{ padding: 12, textAlign: "left", fontSize: 12, color: "#667085" }}>{label}</th>)}
            </tr></thead>
            <tbody>{users.map(user => (
              <tr key={user.id} style={{ borderTop: "1px solid #e5e9f2", verticalAlign: "top" }}>
                <td style={{ padding: 12 }}><b>{user.first_name || "Без имени"}</b><br /><span style={{ fontSize: 12, color: "#667085" }}>{user.username ? `@${user.username}` : `Без username · ID ${user.telegram_id}`}</span><br /><span style={{ fontSize: 11, color: "#98a2b3" }}>В базе с {new Date(user.created_at).toLocaleDateString("ru-RU")}</span></td>
                <td style={{ padding: 12 }}>{user.orders_count}</td>
                <td style={{ padding: 12 }}>{user.cancelled_count}</td>
                <td style={{ padding: 12 }}>{user.promos_count}</td>
                <td style={{ padding: 12 }}><select aria-label={`Рейтинг ${user.first_name || user.telegram_id}`} value={user.rating} onChange={e => setUsers(current => current.map(item => item.id === user.id ? { ...item, rating: Number(e.target.value) } : item))} style={{ padding: 7, borderRadius: 7, border: "1px solid #d6dce8", background: "#fff" }}>{[0,1,2,3,4,5].map(n => <option key={n} value={n}>{n === 0 ? "Без оценки" : `${n} / 5`}</option>)}</select></td>
                <td style={{ padding: 12, whiteSpace: "nowrap" }}>{Number(user.total_spent || 0).toLocaleString("ru-RU")} сум</td>
                <td style={{ padding: 12, minWidth: 240 }}><textarea value={notes[user.id] ?? ""} onChange={e => setNotes(current => ({ ...current, [user.id]: e.target.value }))} placeholder="Заметка о клиенте" rows={2} style={{ width: "100%", boxSizing: "border-box", border: "1px solid #d6dce8", borderRadius: 8, padding: 8, resize: "vertical" }} /><button type="button" disabled={savingId !== null} onClick={() => void saveUser(user)} style={{ marginTop: 6, padding: "7px 11px", border: 0, borderRadius: 7, background: savingId === user.id ? "#93c5fd" : "#2563eb", color: "white", fontWeight: 600 }}>{savingId === user.id ? "Загрузка..." : "Сохранить"}</button></td>
              </tr>
            ))}</tbody>
          </table>
          {!users.length && !error && <div style={{ padding: 18, color: "#667085" }}>Клиентов пока нет.</div>}
        </div>
      )}
    </div>
  );
}
