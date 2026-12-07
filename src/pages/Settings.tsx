import { useEffect, useState } from "react";
import { adminApi } from "../api";
export default function Settings({ S }: any) {
  const [open, setOpen] = useState(true);
  const [colors, setColors] = useState("");
  const [msg, setMsg] = useState("");
  useEffect(() => { adminApi.getStatus().then(d => { setOpen(d.orders_open); setColors(d.available_colors || ""); }); }, []);
  const save = async () => {
    try { await adminApi.setStatus(open, colors); setMsg("Сохранено!"); setTimeout(() => setMsg(""), 2000); } catch (e: any) { setMsg(e.message); }
  };
  return (
    <div>
      <h1 style={{ marginBottom: 20 }}>Настройки магазина</h1>
      <div style={S.card}>
        <h3>Приём заказов</h3>
        <label style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
          <input type="checkbox" checked={open} onChange={e => setOpen(e.target.checked)} style={{ width: 20, height: 20 }} />
          <span>{open ? "Магазин открыт" : "Магазин закрыт"}</span>
        </label>
        <h3>Доступные цвета для печати</h3>
        <p style={{ color: "#666", fontSize: 13 }}>Напишите цвета через запятую (например: Черный, Белый, Серый)</p>
        <input value={colors} onChange={e => setColors(e.target.value)} style={S.input} />
        <button onClick={save} style={S.btn}>Сохранить</button>
        {msg && <div style={{ marginTop: 10, color: "green" }}>{msg}</div>}
      </div>
    </div>
  );
}
