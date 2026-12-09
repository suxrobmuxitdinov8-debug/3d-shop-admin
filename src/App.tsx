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
  layout: { display: "flex", minHeight: "100vh", fontFamily: "'Inter', system-ui, sans-serif", background: "#f9fafb" } as React.CSSProperties,
  sidebar: { width: 260, background: "#111827", color: "#fff", padding: "24px 0", display: "flex", flexDirection: "column" as const },
  logo: { fontSize: 22, fontWeight: 800, padding: "0 24px", marginBottom: 32, color: "#fff", letterSpacing: "-0.5px" },
  navItem: (a: boolean): React.CSSProperties => ({ padding: "14px 24px", cursor: "pointer", background: a ? "#1f2937" : "transparent", color: a ? "#fff" : "#9ca3af", fontSize: 15, fontWeight: a ? 600 : 500, transition: "all 0.2s", borderLeft: a ? "4px solid #4f46e5" : "4px solid transparent", display: "flex", alignItems: "center", gap: 12 }),
  main: { flex: 1, padding: "40px", overflowY: "auto" as const, maxHeight: "100vh" },
  btn: { padding: "12px 24px", border: 0, borderRadius: 8, background: "#4f46e5", color: "#fff", cursor: "pointer", fontWeight: 600, fontSize: 14, transition: "background 0.2s" } as React.CSSProperties,
  btnDanger: { padding: "10px 20px", border: 0, borderRadius: 8, background: "#ef4444", color: "#fff", cursor: "pointer", fontWeight: 600, fontSize: 14 } as React.CSSProperties,
  card: { background: "#fff", padding: 24, borderRadius: 12, boxShadow: "0 1px 3px rgba(0,0,0,0.05), 0 1px 2px rgba(0,0,0,0.03)", marginBottom: 24 } as React.CSSProperties,
  input: { width: "100%", padding: 12, border: "1px solid #d1d5db", borderRadius: 8, marginBottom: 16, boxSizing: "border-box" as const, fontSize: 14, outline: "none" },
  table: { width: "100%", borderCollapse: "collapse" as const },
  th: { textAlign: "left" as const, padding: "16px", borderBottom: "1px solid #e5e7eb", color: "#6b7280", fontSize: 13, fontWeight: 600, textTransform: "uppercase" as const },
  td: { padding: "16px", borderBottom: "1px solid #e5e7eb", fontSize: 14, color: "#111827" }
};

export default function App() {
  const [auth, setAuth] = useState(!!localStorage.getItem("adminSecret"));
  const [key, setKey] = useState("");
  const [tab, setTab] = useState("dashboard");
  
  if (!auth) return (
    <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh", background: "#f3f4f6" }}>
      <div style={{ ...S.card, width: 400, textAlign: "center", padding: 40 }}>
        <h2 style={{ marginBottom: 24, color: "#111827" }}>Вход в 3D Shop</h2>
        <input placeholder="Секретный ключ" value={key} onChange={e => setKey(e.target.value)} style={S.input} type="password" />
        <button onClick={() => { localStorage.setItem("adminSecret", key); setAuth(true); }} style={{ ...S.btn, width: "100%", padding: 14 }}>Войти в панель</button>
      </div>
    </div>
  );

  const menu = [
    { k: "dashboard", l: "📊 Дашборд" }, { k: "orders", l: "📦 Заказы" }, { k: "products", l: "🛍 Товары" },
    { k: "users", l: "👥 Клиенты" }, { k: "filaments", l: "🧵 Филамент" }, { k: "promos", l: "🏷 Промокоды" },
    { k: "settings", l: "⚙️ Настройки" }
  ];

  return (
    <div style={S.layout}>
      <div style={S.sidebar}>
        <div style={S.logo}>3D Shop Admin</div>
        {menu.map(m => <div key={m.k} onClick={() => setTab(m.k)} style={S.navItem(tab === m.k)}>{m.l}</div>)}
        <div style={{ marginTop: "auto", padding: 24 }}>
          <button onClick={() => { localStorage.removeItem("adminSecret"); setAuth(false); }} style={{ ...S.btnDanger, width: "100%", background: "#374151" }}>Выйти</button>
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
      </div>
    </div>
  );
}
