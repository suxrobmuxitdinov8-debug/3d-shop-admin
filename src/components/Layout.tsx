import React from "react";
const S = {
  sidebar: { width: 240, background: "#0f172a", color: "#fff", padding: "20px 0", display: "flex", flexDirection: "column" as const, height: "100vh", position: "sticky" as const, top: 0 },
  logo: { fontSize: 18, fontWeight: 700, padding: "0 20px", marginBottom: 30, color: "#fff" },
  navItem: (a: boolean): React.CSSProperties => ({ padding: "10px 20px", cursor: "pointer", background: a ? "#1e293b" : "transparent", color: a ? "#fff" : "#94a3b8", borderLeft: a ? "3px solid #4f46e5" : "3px solid transparent", fontSize: 14 }),
  main: { flex: 1, padding: 30, background: "#f8fafc", minHeight: "100vh", overflowY: "auto" as const },
};
export default function Layout({ children, tab, setTab }: any) {
  const menu = [
    { k: "dashboard", l: "📊 Дашборд" }, { k: "orders", l: "📦 Заказы" }, { k: "products", l: "🛍 Товары" },
    { k: "users", l: "👥 Клиенты" }, { k: "inventory", l: "🧵 Склад" }, { k: "production", l: "🖨 Производство" },
    { k: "finance", l: "💰 Финансы" }, { k: "analytics", l: "📈 Аналитика" }, { k: "promos", l: "🏷 Промокоды" },
    { k: "news", l: "📰 Новости" }, { k: "settings", l: "⚙️ Настройки" },
  ];
  return (
    <div style={{ display: "flex", minHeight: "100vh", fontFamily: "system-ui, sans-serif" }}>
      <div style={S.sidebar}>
        <div style={S.logo}>3D Shop Admin</div>
        {menu.map(m => <div key={m.k} onClick={() => setTab(m.k)} style={S.navItem(tab === m.k)}>{m.l}</div>)}
        <div style={{ marginTop: "auto", padding: 20 }}>
          <button onClick={() => { localStorage.removeItem("adminSecret"); window.location.reload(); }} style={{ width: "100%", padding: 10, background: "#ef4444", color: "#fff", border: 0, borderRadius: 8, cursor: "pointer" }}>Выйти</button>
        </div>
      </div>
      <div style={S.main}>{children}</div>
    </div>
  );
}
