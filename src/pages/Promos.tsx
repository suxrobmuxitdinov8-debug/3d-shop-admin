import { useEffect, useState } from "react";
import { adminApi } from "../api";
export default function Promos({ notify }: any) {
  const [list, setList] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [form, setForm] = useState({ code: "", discount_percent: "", max_uses: "" });
  const load = () => { setLoading(true); adminApi.promos().then(setList).finally(() => setLoading(false)); };
  useEffect(() => { load(); }, []);
  const create = async (e: any) => {
    e.preventDefault();
    if (busy) return;
    if (!form.code || !form.discount_percent || !form.max_uses) return alert("Заполните поля");
    setBusy(true);
    try { await adminApi.createPromo({ code: form.code.toUpperCase(), discount_percent: Number(form.discount_percent), max_uses: Number(form.max_uses) }); setForm({ code: "", discount_percent: "", max_uses: "" }); load(); }
    catch (e) { alert("Ошибка"); } finally { setBusy(false); }
  };
  return (
    <div>
      <h1 style={{ marginBottom: 24, fontSize: 24, fontWeight: 700 }}>Промокоды</h1>
      <form onSubmit={create} style={{ display: "flex", gap: 10, background: "#fff", padding: 16, borderRadius: 10, border: "1px solid #e5e7eb", marginBottom: 20 }}>
        <input value={form.code} onChange={e=>setForm({...form, code: e.target.value})} placeholder="Код (SALE10)" disabled={busy} style={{ padding: 10, border: "1px solid #d1d5db", borderRadius: 8 }} />
        <input type="number" value={form.discount_percent} onChange={e=>setForm({...form, discount_percent: e.target.value})} placeholder="Скидка (%)" disabled={busy} style={{ padding: 10, border: "1px solid #d1d5db", borderRadius: 8 }} />
        <input type="number" value={form.max_uses} onChange={e=>setForm({...form, max_uses: e.target.value})} placeholder="Лимит активаций (раз)" disabled={busy} style={{ padding: 10, border: "1px solid #d1d5db", borderRadius: 8 }} />
        <button type="submit" disabled={busy} style={{ padding: "10px 18px", background: busy ? "#93c5fd" : "#2563eb", color: "#fff", border: 0, borderRadius: 8, fontWeight: 600 }}>
          {busy ? "Загрузка..." : "Создать"}
        </button>
      </form>
      <div style={{ background: "#fff", borderRadius: 10, border: "1px solid #e5e7eb", overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead style={{ background: "#f9fafb" }}><tr>
            <th style={{ padding: 12, textAlign: "left" }}>Код</th>
            <th style={{ padding: 12, textAlign: "left" }}>Скидка (%)</th>
            <th style={{ padding: 12, textAlign: "left" }}>Активации</th>
          </tr></thead>
          <tbody>
            {loading ? <tr><td colSpan={3} style={{ padding: 20 }}>Загрузка...</td></tr> :
              list.map(p => (
              <tr key={p.id} style={{ borderTop: "1px solid #e5e7eb" }}>
                <td style={{ padding: 12, fontWeight: 700, color: "#2563eb" }}>{p.code}</td>
                <td style={{ padding: 12 }}>{p.discount_percent}%</td>
                <td style={{ padding: 12 }}>{p.current_uses || 0} / {p.max_uses || 0} раз</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
