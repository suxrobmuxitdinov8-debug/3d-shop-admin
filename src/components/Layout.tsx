import React from "react";
const S = {
  layout: { display: "flex", minHeight: "100vh", fontFamily: "'Inter', system-ui, -apple-system, sans-serif", background: "#f8fafc" },
  sidebar: { width: 250, background: "#0f172a", color: "#fff", padding: "24px 0", display: "flex", flexDirection: "column" as const, height: "100vh", position: "sticky" as const, top: 0 },
  logo: { fontSize: 18, fontWeight: 700, padding: "0 24px", marginBottom: 32, color: "#fff", letterSpacing: "-0.5px" },
  navItem: (a: boolean): React.CSSProperties => ({ padding: "10px 24px", cursor: "pointer", background: a ? "#1e293b" : "transparent", color: a ? "#fff" : "#94a3b8", borderLeft: a ? "3px solid #3b82f6" : "3px solid transparent", fontSize: 14, fontWeight: a ? 600 : 500, transition: "all 0.15s ease", display: "flex", alignItems: "center", gap: 10 }),
  main: { flex: 1, padding: "32px 40px", overflowY: "auto" as const, height: "100vh", boxSizing: "border-box" as const },
};
export default function Layout({ children, tab, setTab }: any) {
  const menu = [
    { k: "dashboard", l: "📊 Дашборд" }, { k: "orders", l: "📦 Заказы" }, { k: "products", l: "🛍 Товары" },
    { k: "users", l: "👥 Клиенты" }, { k: "inventory", l: "🧵 Склад" }, { k: "production", l: "🖨 Производство" },
    { k: "finance", l: "💰 Финансы" }, { k: "analytics", l: "📈 Аналитика" }, { k: "promos", l: "🏷 Промокоды" },
    { k: "news", l: "📰 Новости" }, { k: "settings", l: "⚙️ Настройки" },
  ];
  return (
    <div style={S.layout}>
      <style>{`@keyframes pulse { 0% { background-position: 200% 0; } 100% { background-position: -200% 0; } }`}</style>
      <div style={S.sidebar}>
        <div style={S.logo}>3D Shop Admin</div>
        <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
          {menu.map(m => <div key={m.k} onClick={() => setTab(m.k)} style={S.navItem(tab === m.k)}>{m.l}</div>)}
        </div>
        <div style={{ padding: "0 24px" }}>
          <button onClick={() => { localStorage.removeItem("adminSecret"); window.location.reload(); }} style={{ width: "100%", padding: "10px", background: "#1e293b", color: "#f87171", border: "1px solid #334155", borderRadius: 6, cursor: "pointer", fontWeight: 600, fontSize: 13, transition: "0.2s" }} onMouseOver={e => e.currentTarget.style.background = "#334155"} onMouseOut={e => e.currentTarget.style.background = "#1e293b"}>Выйти</button>
        </div>
      </div>
      <div style={S.main}>{children}</div>
    </div>
  );
}
