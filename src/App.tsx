import { useState } from "react";
import Products from "./pages/Products";
import News from "./pages/News";
import Status from "./pages/Status";
import Analytics from "./pages/Analytics";
const S = {
  wrap: { fontFamily: "system-ui,sans-serif", maxWidth: 960, margin: "0 auto", padding: 20 } as React.CSSProperties,
  tabs: { display: "flex", gap: 8, marginBottom: 20 } as React.CSSProperties,
  tab: (a: boolean): React.CSSProperties => ({ padding: "10px 16px", border: 0, borderRadius: 8, cursor: "pointer", background: a ? "#007aff" : "#eee", color: a ? "#fff" : "#111", fontWeight: 600 }),
};
export default function App() {
  const [auth, setAuth] = useState(!!localStorage.getItem("adminSecret"));
  const [key, setKey] = useState("");
  const [tab, setTab] = useState("products");
  if (!auth) return (
    <div style={S.wrap}>
      <h2>Admin login</h2>
      <input placeholder="ADMIN_SECRET" value={key} onChange={e=>setKey(e.target.value)} style={{padding: 10, width: 400, maxWidth: "100%", fontSize: 15}} />
      <button onClick={()=>{ localStorage.setItem("adminSecret", key); setAuth(true); }} style={{padding: "10px 20px", marginLeft: 8, cursor: "pointer"}}>Войти</button>
    </div>
  );
  return (
    <div style={S.wrap}>
      <div style={{display: "flex", justifyContent: "space-between", alignItems: "center"}}>
        <h1>Админ-панель</h1>
        <button onClick={()=>{ localStorage.removeItem("adminSecret"); setAuth(false); }} style={{cursor: "pointer", padding: "6px 12px"}}>Выйти</button>
      </div>
      <div style={S.tabs}>
        {["products","news","status","analytics"].map(t => <button key={t} style={S.tab(tab===t)} onClick={()=>setTab(t)}>{t}</button>)}
      </div>
      {tab==="products" && <Products />}
      {tab==="news" && <News />}
      {tab==="status" && <Status />}
      {tab==="analytics" && <Analytics />}
    </div>
  );
}
