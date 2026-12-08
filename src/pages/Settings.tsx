import { useEffect, useState } from "react";
import { adminApi } from "../api";
export default function Settings({ S }: any) {
  const [st, setSt] = useState<any>({ orders_open: true, available_colors: "", cost_per_gram: 500, banner_text: "", banner_image: "", banner_active: false });
  const [msg, setMsg] = useState("");
  useEffect(() => { adminApi.getStatus().then(d => setSt({ ...st, ...d })); }, []);
  const save = async () => { try { await adminApi.setStatus(st); setMsg("Сохранено!"); setTimeout(() => setMsg(""), 2000); } catch (e: any) { setMsg(e.message); } };
  
  return (
    <div>
      <h1 style={{ marginBottom: 20 }}>Настройки</h1>
      <div style={S.card}>
        <h3>Статус магазина</h3>
        <label style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
          <input type="checkbox" checked={st.orders_open} onChange={e => setSt({...st, orders_open: e.target.checked})} style={{ width: 20, height: 20 }} />
          <span>{st.orders_open ? "Открыт" : "Закрыт"}</span>
        </label>

        <h3>Доступные цвета (через запятую)</h3>
        <input value={st.available_colors} onChange={e => setSt({...st, available_colors: e.target.value})} style={S.input} />

        <h3>Стоимость печати (за 1 грамм)</h3>
        <input type="number" value={st.cost_per_gram} onChange={e => setSt({...st, cost_per_gram: Number(e.target.value)})} style={S.input} />

        <h3>Баннер на главной (витрина)</h3>
        <input placeholder="Текст баннера" value={st.banner_text} onChange={e => setSt({...st, banner_text: e.target.value})} style={S.input} />
        <input placeholder="URL картинки" value={st.banner_image || ""} onChange={e => setSt({...st, banner_image: e.target.value})} style={S.input} />
        <label style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
          <input type="checkbox" checked={st.banner_active} onChange={e => setSt({...st, banner_active: e.target.checked})} />
          <span>Показывать баннер</span>
        </label>

        <button onClick={save} style={S.btn}>Сохранить</button>
        {msg && <div style={{ marginTop: 10, color: "green" }}>{msg}</div>}
      </div>
    </div>
  );
}
