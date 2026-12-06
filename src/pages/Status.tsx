import { useEffect, useState } from "react";
import { adminApi } from "../api";
export default function Status() {
  const [open, setOpen] = useState(true);
  const [msg, setMsg] = useState("");
  useEffect(() => { fetch(`${import.meta.env.VITE_API_BASE}/api/products/meta/status`).then(r=>r.json()).then(d=>setOpen(d.orders_open)); }, []);
  async function toggle() {
    try { const r = await adminApi.setStatus(!open); setOpen(r.orders_open); setMsg("Обновлено"); setTimeout(()=>setMsg(""), 1500); }
    catch(e:any){ setMsg("Ошибка: " + e.message); }
  }
  return (
    <div>
      <h3>Приём заказов</h3>
      <div style={{padding:20, background: open ? "#e8f8e8" : "#ffe8e8", borderRadius:8}}>
        <div style={{fontSize: 20, fontWeight: 600, marginBottom: 12}}>{open ? "ОТКРЫТ" : "ЗАКРЫТ"}</div>
        <button onClick={toggle} style={{padding: "10px 20px", cursor:"pointer"}}>{open ? "Закрыть приём заказов" : "Открыть приём заказов"}</button>
        {msg && <div style={{marginTop: 10}}>{msg}</div>}
      </div>
    </div>
  );
}
