import { useEffect, useState } from "react";
import { adminApi } from "../api";
export default function Settings({ S }: any) {
  const [st, setSt] = useState<any>({ orders_open: true, available_colors: "", cost_per_gram: 500, banner_text: "", banner_image: "", banner_active: false });
  const [msg, setMsg] = useState("");
  useEffect(() => { adminApi.getStatus().then(d => setSt({ ...st, ...d })); }, []);
  const save = async () => { try { await adminApi.setStatus(st); setMsg("Сохранено!"); setTimeout(() => setMsg(""), 2000); } catch (e: any) { setMsg(e.message); } };
  return (
    <div>
      <h1 style={{ marginBottom: 20, color: "#0f172a" }}>Настройки</h1>
      <div style={S.card}>
        <h3>Статус магазина</h3>
        <label style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}><input type="checkbox" checked={st.orders_open} onChange={e => setSt({...st, orders_open: e.target.checked})} /> Открыт</label>
        <h3>Цвета (через запятую)</h3><input value={st.available_colors} onChange={e => setSt({...st, available_colors: e.target.value})} style={S.input} />
        <h3>Цена за 1г</h3><input type="number" value={st.cost_per_gram} onChange={e => setSt({...st, cost_per_gram: Number(e.target.value)})} style={S.input} />
        <button onClick={save} style={S.btn}>Сохранить</button>
        {msg && <div style={{ marginTop: 10, color: "green" }}>{msg}</div>}
      </div>
    </div>
  );
}
