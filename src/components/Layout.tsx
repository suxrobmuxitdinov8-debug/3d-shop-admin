import React from "react";
const S = {
  layout: { display: "flex", minHeight: "100vh", fontFamily: "'Inter', -apple-system, sans-serif", background: "#f9fafb" },
  sidebar: { width: 260, background: "#ffffff", borderRight: "1px solid #e5e7eb", padding: "24px 0", display: "flex", flexDirection: "column" as const, height: "100vh", position: "sticky" as const, top: 0 },
  logo: { fontSize: 20, fontWeight: 800, padding: "0 24px", marginBottom: 32, color: "#111827", letterSpacing: "-0.5px" },
  navItem: (a: boolean): React.CSSProperties => ({ padding: "10px 24px", cursor: "pointer", background: a ? "#eff6ff" : "transparent", color: a ? "#2563eb" : "#4b5563", borderRight: a ? "3px solid #2563eb" : "3px solid transparent", fontSize: 14, fontWeight: a ? 600 : 500, transition: "all 0.15s ease", display: "flex", alignItems: "center", gap: 12, margin: "2px 0" }),
  main: { flex: 1, padding: "40px", overflowY: "auto" as const, height: "100vh", boxSizing: "border-box" as const },
};
export default function Layout({ children, tab, setTab }: any) {
  const menu = [
    { k: "dashboard", l: "Дашборд" }, { k: "orders", l: "Заказы" }, { k: "products", l: "Товары" },
    { k: "users", l: "Клиенты" }, { k: "inventory", l: "Склад" }, { k: "production", l: "Производство" },
    { k: "finance", l: "Финансы" }, { k: "analytics", l: "Аналитика" }, { k: "promos", l: "Промокоды" },
    { k: "news", l: "Новости" }, { k: "settings", l: "Настройки" },
  ];
  return (
    <div style={S.layout}>
      <div style={S.sidebar}>
        <div style={S.logo}>3D SHOP</div>
        <div style={{ flex: 1 }}>
          {menu.map(m => <div key={m.k} onClick={() => setTab(m.k)} style={S.navItem(tab === m.k)}>{m.l}</div>)}
        </div>
        <div style={{ padding: "0 24px", marginTop: "auto" }}>
          <button onClick={() => { localStorage.removeItem("adminSecret"); window.location.reload(); }} style={{ width: "100%", padding: "10px", background: "#fef2f2", color: "#ef4444", border: "1px solid #fecaca", borderRadius: 6, cursor: "pointer", fontWeight: 600, fontSize: 13, transition: "0.2s" }} onMouseOver={e => e.currentTarget.style.background = "#fee2e2"} onMouseOut={e => e.currentTarget.style.background = "#fef2f2"}>Выйти</button>
        </div>
      </div>
      <div style={S.main}>{children}</div>
    </div>
  );
}
