import { useEffect, useState } from "react";
import { adminApi } from "../api";
export default function Settings({ S }: any) {
  const [st, setSt] = useState<any>({ orders_open: true, available_colors: "", cost_per_gram: 500, banner_text: "", banner_image: "", banner_active: false });
  const [msg, setMsg] = useState("");
  useEffect(() => { adminApi.getStatus().then(d => setSt({ ...st, ...d })); }, []);
  const save = async () => { try { await adminApi.setStatus(st); setMsg("Сохранено!"); setTimeout(() => setMsg(""), 2000); } catch (e: any) { setMsg(e.message); } };
  return (
    <div>
      <h1 style={{ marginBottom: 24, color: "#111827", fontSize: 28, fontWeight: 800 }}>Настройки магазина</h1>
      <div style={S.card}>
        <h3>Статус приема заказов</h3>
        <label style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24, fontSize: 16, cursor: "pointer" }}><input type="checkbox" checked={st.orders_open} onChange={e => setSt({...st, orders_open: e.target.checked})} style={{width: 20, height: 20}} /> {st.orders_open ? "🟢 Магазин открыт" : "🔴 Магазин закрыт"}</label>
        <h3>Доступные цвета (через запятую)</h3><input value={st.available_colors} onChange={e => setSt({...st, available_colors: e.target.value})} style={S.input} placeholder="Черный, Белый, Серый" />
        <h3>Цена печати (за 1 грамм)</h3><input type="number" value={st.cost_per_gram} onChange={e => setSt({...st, cost_per_gram: Number(e.target.value)})} style={S.input} />
        <button onClick={save} style={S.btn}>Сохранить настройки</button>
        {msg && <div style={{ marginTop: 12, color: "#16a34a", fontWeight: 600 }}>{msg}</div>}
      </div>
    </div>
  );
}
