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
  layout: { display: "flex", minHeight: "100vh", fontFamily: "system-ui, sans-serif" } as React.CSSProperties,
  sidebar: { width: 240, background: "#1e1e2d", color: "#fff", padding: "20px 0", display: "flex", flexDirection: "column" as const },
  logo: { fontSize: 20, fontWeight: 700, padding: "0 20px", marginBottom: 30, color: "#fff" },
  navItem: (a: boolean): React.CSSProperties => ({ padding: "12px 20px", cursor: "pointer", background: a ? "#3b3b54" : "transparent", borderLeft: a ? "3px solid #4f46e5" : "3px solid transparent", color: a ? "#fff" : "#a0a0b0" }),
  main: { flex: 1, padding: 40, background: "#f3f4f6", overflowY: "auto" as const },
  btn: { padding: "10px 16px", border: 0, borderRadius: 6, background: "#4f46e5", color: "#fff", cursor: "pointer", fontWeight: 600 } as React.CSSProperties,
  btnDanger: { padding: "8px 12px", border: 0, borderRadius: 6, background: "#ef4444", color: "#fff", cursor: "pointer" } as React.CSSProperties,
  card: { background: "#fff", padding: 20, borderRadius: 10, boxShadow: "0 2px 4px rgba(0,0,0,0.05)", marginBottom: 20 } as React.CSSProperties,
  input: { width: "100%", padding: 10, border: "1px solid #d1d5db", borderRadius: 6, marginBottom: 10, boxSizing: "border-box" as const },
  table: { width: "100%", borderCollapse: "collapse" as const },
  th: { textAlign: "left" as const, padding: 12, borderBottom: "2px solid #e5e7eb", color: "#6b7280", fontSize: 14 },
  td: { padding: 12, borderBottom: "1px solid #e5e7eb", fontSize: 14 },
  badge: (color: string): React.CSSProperties => ({ background: color, color: "#fff", padding: "4px 8px", borderRadius: 4, fontSize: 12, fontWeight: 600 })
};

export default function App() {
  const [auth, setAuth] = useState(!!localStorage.getItem("adminSecret"));
  const [key, setKey] = useState("");
  const [tab, setTab] = useState("dashboard");

  if (!auth) return (
    <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh", background: "#f3f4f6" }}>
      <div style={{ ...S.card, width: 350, textAlign: "center" }}>
        <h2 style={{ marginBottom: 20 }}>Вход в админку</h2>
        <input placeholder="Секретный ключ" value={key} onChange={e => setKey(e.target.value)} style={S.input} type="password" />
        <button onClick={() => { localStorage.setItem("adminSecret", key); setAuth(true); }} style={{ ...S.btn, width: "100%" }}>Войти</button>
      </div>
    </div>
  );

  return (
    <div style={S.layout}>
      <div style={S.sidebar}>
        <div style={S.logo}>3D Shop Admin</div>
        {["dashboard", "orders", "products", "users", "filaments", "promos", "settings", "news", "analytics"].map(t => (
          <div key={t} onClick={() => setTab(t)} style={S.navItem(tab === t)}>
            {t === "dashboard" ? "Дашборд" : t === "orders" ? "Заказы" : t === "products" ? "Товары" : t === "users" ? "Клиенты" : t === "filaments" ? "Филамент" : t === "promos" ? "Промокоды" : t === "settings" ? "Настройки" : t === "news" ? "Новости" : "Аналитика"}
          </div>
        ))}
        <div style={{ marginTop: "auto", padding: 20 }}>
          <button onClick={() => { localStorage.removeItem("adminSecret"); setAuth(false); }} style={{ ...S.btnDanger, width: "100%" }}>Выйти</button>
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
