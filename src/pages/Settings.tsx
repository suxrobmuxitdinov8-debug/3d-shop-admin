import { useEffect, useState } from "react";
import { adminApi } from "../api";
export default function Settings() {
  const [st, setSt] = useState<any>({ orders_open: true, available_colors: "", cost_per_gram: 500, banner_text: "", banner_image: "", banner_active: false });
  const [msg, setMsg] = useState("");
  useEffect(() => { adminApi.getStatus().then(d => setSt({ ...st, ...d })).catch(()=>{}); }, []);
  const save = async () => { try { await adminApi.setStatus(st); setMsg("Сохранено!"); setTimeout(() => setMsg(""), 2000); } catch (e: any) { setMsg(e.message); } };
  return (
    <div>
      <h1 style={{ marginBottom: 20 }}>Настройки</h1>
      <div style={{ background: "#fff", padding: 20, borderRadius: 12, marginBottom: 16 }}>
        <h3>Магазин</h3>
        <label style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
          <input type="checkbox" checked={st.orders_open} onChange={e => setSt({...st, orders_open: e.target.checked})} />
          <span>{st.orders_open ? "Открыт" : "Закрыт"}</span>
        </label>
        <h3>Цвета (через запятую)</h3>
        <input value={st.available_colors} onChange={e => setSt({...st, available_colors: e.target.value})} style={{ width: "100%", padding: 10, border: "1px solid #e2e8f0", borderRadius: 8, marginBottom: 12 }} />
        <h3>Стоимость печати (1 г)</h3>
        <input type="number" value={st.cost_per_gram} onChange={e => setSt({...st, cost_per_gram: +e.target.value})} style={{ width: "100%", padding: 10, border: "1px solid #e2e8f0", borderRadius: 8, marginBottom: 12 }} />
        <h3>Баннер</h3>
        <input placeholder="Текст" value={st.banner_text} onChange={e => setSt({...st, banner_text: e.target.value})} style={{ width: "100%", padding: 10, border: "1px solid #e2e8f0", borderRadius: 8, marginBottom: 8 }} />
        <input placeholder="URL картинки" value={st.banner_image || ""} onChange={e => setSt({...st, banner_image: e.target.value})} style={{ width: "100%", padding: 10, border: "1px solid #e2e8f0", borderRadius: 8, marginBottom: 8 }} />
        <label style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
          <input type="checkbox" checked={st.banner_active} onChange={e => setSt({...st, banner_active: e.target.checked})} />
          <span>Показывать баннер</span>
        </label>
        <button onClick={save} style={{ padding: 10, background: "#4f46e5", color: "#fff", border: 0, borderRadius: 8, cursor: "pointer" }}>Сохранить</button>
        {msg && <div style={{ marginTop: 8, color: "#22c55e" }}>{msg}</div>}
      </div>
    </div>
  );
}
