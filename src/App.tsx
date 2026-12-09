import * as React from "react";
import { useState } from "react";
import Dashboard from "./pages/Dashboard";
import Orders from "./pages/Orders";
import Products from "./pages/Products";
import Users from "./pages/Users";
import Filaments from "./pages/Filaments";
import Promos from "./pages/Promos";
import Settings from "./pages/Settings";

const S = {
  layout: { display: "flex", minHeight: "100vh", fontFamily: "system-ui, sans-serif", background: "#f8fafc" } as React.CSSProperties,
  sidebar: { width: 240, background: "#0f172a", color: "#fff", padding: "20px 0", display: "flex", flexDirection: "column" as const },
  logo: { fontSize: 18, fontWeight: 700, padding: "0 20px", marginBottom: 30 },
  navItem: (a: boolean): React.CSSProperties => ({ padding: "12px 20px", cursor: "pointer", background: a ? "#1e293b" : "transparent", color: a ? "#fff" : "#94a3b8", borderLeft: a ? "3px solid #4f46e5" : "3px solid transparent", fontSize: 14 }),
  main: { flex: 1, padding: 30, overflowY: "auto" as const },
  btn: { padding: "10px 16px", border: 0, borderRadius: 8, background: "#4f46e5", color: "#fff", cursor: "pointer", fontWeight: 600 } as React.CSSProperties,
  btnDanger: { padding: "8px 12px", border: 0, borderRadius: 8, background: "#ef4444", color: "#fff", cursor: "pointer", fontWeight: 600 } as React.CSSProperties,
  card: { background: "#fff", padding: 20, borderRadius: 12, boxShadow: "0 1px 3px rgba(0,0,0,0.1)", marginBottom: 20 } as React.CSSProperties,
  input: { width: "100%", padding: 10, border: "1px solid #e2e8f0", borderRadius: 8, marginBottom: 10, boxSizing: "border-box" as const },
  table: { width: "100%", borderCollapse: "collapse" as const },
  th: { textAlign: "left" as const, padding: 12, borderBottom: "1px solid #e2e8f0", fontSize: 13, color: "#64748b" },
  td: { padding: 12, borderBottom: "1px solid #e2e8f0", fontSize: 14 },
  badge: (c: string): React.CSSProperties => ({ background: c, color: "#fff", padding: "2px 8px", borderRadius: 4, fontSize: 12 })
};

export default function App() {
  const [auth, setAuth] = useState(!!localStorage.getItem("adminSecret"));
  const [key, setKey] = useState("");
  const [tab, setTab] = useState("dashboard");
  if (!auth) return (
    <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh" }}>
      <div style={S.card}><h2>Вход</h2><input type="password" value={key} onChange={e => setKey(e.target.value)} style={S.input} /><button onClick={() => { localStorage.setItem("adminSecret", key); setAuth(true); }} style={S.btn}>Войти</button></div>
    </div>
  );
  return (
    <div style={S.layout}>
      <div style={S.sidebar}>
        <div style={S.logo}>3D Admin</div>
        {["dashboard", "orders", "products", "users", "filaments", "promos", "settings"].map(t => <div key={t} onClick={() => setTab(t)} style={S.navItem(tab === t)}>{t}</div>)}
      </div>
      <div style={S.main}>
        {tab === "dashboard" && <Dashboard S={S} />}
        {tab === "orders" && <Orders S={S} />}
        {tab === "products" && <Products S={S} />}
        {tab === "users" && <Users S={S} />}
        {tab === "filaments" && <Filaments S={S} />}
        {tab === "promos" && <Promos S={S} />}
        {tab === "settings" && <Settings S={S} />}
      </div>
    </div>
  );
}
