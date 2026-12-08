import * as React from "react";
import { useState } from "react";
import Products from "./pages/Products";
import News from "./pages/News";
import Settings from "./pages/Settings";
import Analytics from "./pages/Analytics";
import Orders from "./pages/Orders";
import Users from "./pages/Users";
import Dashboard from "./pages/Dashboard";
import Filaments from "./pages/Filaments";
import Promos from "./pages/Promos";

const S = {
  layout: { display: "flex", minHeight: "100vh", fontFamily: "'Inter', system-ui, sans-serif", background: "#f8fafc" } as React.CSSProperties,
  sidebar: { width: 250, background: "#0f172a", color: "#fff", padding: "24px 0", display: "flex", flexDirection: "column" as const, boxShadow: "4px 0 24px rgba(0,0,0,0.05)", zIndex: 10 },
  logo: { fontSize: 20, fontWeight: 800, padding: "0 24px", marginBottom: 32, color: "#fff", letterSpacing: "-0.5px" },
  navItem: (a: boolean): React.CSSProperties => ({ padding: "12px 24px", cursor: "pointer", background: a ? "#1e293b" : "transparent", color: a ? "#fff" : "#94a3b8", fontWeight: a ? 600 : 500, transition: "all 0.2s", borderRight: a ? "3px solid #4f46e5" : "3px solid transparent", fontSize: 14 }),
  main: { flex: 1, padding: 40, overflowY: "auto" as const, maxHeight: "100vh" },
  btn: { padding: "10px 20px", border: 0, borderRadius: 8, background: "#4f46e5", color: "#fff", cursor: "pointer", fontWeight: 600, fontSize: 14, transition: "background 0.2s" } as React.CSSProperties,
  btnDanger: { padding: "10px 20px", border: 0, borderRadius: 8, background: "#ef4444", color: "#fff", cursor: "pointer", fontWeight: 600, fontSize: 14 } as React.CSSProperties,
  card: { background: "#fff", padding: 24, borderRadius: 16, boxShadow: "0 1px 3px rgba(0,0,0,0.05), 0 1px 2px rgba(0,0,0,0.03)", marginBottom: 20 } as React.CSSProperties,
  input: { width: "100%", padding: 12, border: "1px solid #e2e8f0", borderRadius: 8, marginBottom: 12, boxSizing: "border-box" as const, fontSize: 14, outline: "none" },
  table: { width: "100%", borderCollapse: "collapse" as const },
  th: { textAlign: "left" as const, padding: "16px", borderBottom: "1px solid #e2e8f0", color: "#64748b", fontSize: 13, fontWeight: 600, textTransform: "uppercase" as const, letterSpacing: "0.5px" },
  td: { padding: "16px", borderBottom: "1px solid #e2e8f0", fontSize: 14, color: "#334155" },
  badge: (color: string): React.CSSProperties => ({ background: color, color: "#fff", padding: "4px 10px", borderRadius: 6, fontSize: 11, fontWeight: 700 })
};

export default function App() {
  const [auth, setAuth] = useState(!!localStorage.getItem("adminSecret"));
  const [key, setKey] = useState("");
  const [tab, setTab] = useState("dashboard");

  if (!auth) return (
    <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh", background: "#f1f5f9" }}>
      <div style={{ ...S.card, width: 380, textAlign: "center", padding: 40 }}>
        <h2 style={{ marginBottom: 24, color: "#0f172a" }}>Вход в 3D Shop</h2>
        <input placeholder="Секретный ключ" value={key} onChange={e => setKey(e.target.value)} style={S.input} type="password" />
        <button onClick={() => { localStorage.setItem("adminSecret", key); setAuth(true); }} style={{ ...S.btn, width: "100%", padding: 14, marginTop: 10 }}>Войти</button>
      </div>
    </div>
  );

  const menu = [
    { k: "dashboard", l: "Дашборд" }, { k: "orders", l: "Заказы" }, { k: "products", l: "Товары" },
    { k: "users", l: "Клиенты" }, { k: "filaments", l: "Филамент" }, { k: "promos", l: "Промокоды" },
    { k: "settings", l: "Настройки" }, { k: "news", l: "Новости" }, { k: "analytics", l: "Аналитика" }
  ];

  return (
    <div style={S.layout}>
      <div style={S.sidebar}>
        <div style={S.logo}>3D Shop Admin</div>
        {menu.map(m => (
          <div key={m.k} onClick={() => setTab(m.k)} style={S.navItem(tab === m.k)}>{m.l}</div>
        ))}
        <div style={{ marginTop: "auto", padding: 24 }}>
          <button onClick={() => { localStorage.removeItem("adminSecret"); setAuth(false); }} style={{ ...S.btnDanger, width: "100%", background: "#334155" }}>Выйти</button>
        </div>
      </div>
      <div style={S.main}>
        {tab === "dashboard" && <Dashboard S={S} />}
        {tab === "orders" && <Orders S={S} />}
        {tab === "products" && <Products S={S} />}
        {tab === "users" && <Users S={S} />}
        {tab === "filaments" && <Filaments S={S} />}
        {tab === "promos" && <Promos S={S} />}
        {tab === "settings" && <Settings S={S} />}
        {tab === "news" && <News S={S} />}
        {tab === "analytics" && <Analytics S={S} />}
      </div>
    </div>
  );
}
