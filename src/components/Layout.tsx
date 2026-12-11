import React from "react";
const S = {
  layout: { display: "flex", minHeight: "100vh", fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif", background: "#f4f6fb", color: "#172033" },
  sidebar: { width: 248, flex: "0 0 248px", background: "#111a2e", padding: "24px 14px", display: "flex", flexDirection: "column" as const, minHeight: "100vh", boxSizing: "border-box" as const },
  logo: { fontSize: 19, fontWeight: 800, padding: "4px 14px", marginBottom: 28, color: "#ffffff", letterSpacing: "-0.4px" },
  navItem: (a: boolean): React.CSSProperties => ({ width: "100%", boxSizing: "border-box", textAlign: "left", padding: "11px 14px", cursor: "pointer", background: a ? "#253452" : "transparent", color: a ? "#ffffff" : "#aab6ca", border: 0, borderRadius: 9, fontSize: 14, fontWeight: a ? 650 : 500, transition: "all 0.15s ease", display: "flex", alignItems: "center", gap: 12, margin: "2px 0" }),
  main: { flex: 1, minWidth: 0, padding: "32px clamp(18px, 4vw, 52px)", overflowY: "auto" as const, minHeight: "100vh", boxSizing: "border-box" as const },
};
export default function Layout({ children, activeTab, setActiveTab, toast }: any) {
  const menu = [
    { k: "dashboard", l: "Дашборд" }, { k: "orders", l: "Заказы" }, { k: "products", l: "Товары" },
    { k: "users", l: "Клиенты" }, { k: "inventory", l: "Склад" }, { k: "production", l: "Производство" },
    { k: "finance", l: "Финансы" }, { k: "analytics", l: "Аналитика" }, { k: "promos", l: "Промокоды" },
    { k: "news", l: "Новости" }, { k: "settings", l: "Настройки" },
  ];
  return (
    <div className="admin-shell" style={S.layout}>
      <div className="admin-sidebar" style={S.sidebar}>
        <div style={S.logo}>3D SHOP</div>
        <nav style={{ flex: 1 }} aria-label="Разделы админки">
          {menu.map(m => <button key={m.k} type="button" aria-current={activeTab === m.k ? "page" : undefined} onClick={() => setActiveTab(m.k)} style={S.navItem(activeTab === m.k)}>{m.l}</button>)}
        </nav>
        <div style={{ padding: "0 24px", marginTop: "auto" }}>
          <button onClick={() => { localStorage.removeItem("adminSecret"); window.location.reload(); }} style={{ width: "100%", padding: "10px", background: "#fef2f2", color: "#ef4444", border: "1px solid #fecaca", borderRadius: 6, cursor: "pointer", fontWeight: 600, fontSize: 13, transition: "0.2s" }} onMouseOver={e => e.currentTarget.style.background = "#fee2e2"} onMouseOut={e => e.currentTarget.style.background = "#fef2f2"}>Выйти</button>
        </div>
      </div>
      <main className="admin-main" style={S.main}>
        {children}
        {toast && <div role="status" style={{ position: "fixed", right: 22, bottom: 22, zIndex: 20, maxWidth: 360, padding: "13px 18px", borderRadius: 12, color: toast.kind === "err" ? "#991b1b" : "#14532d", background: toast.kind === "err" ? "#fee2e2" : "#dcfce7", boxShadow: "0 8px 28px #11182720", fontSize: 14, fontWeight: 600 }}>{toast.msg}</div>}
      </main>
      <style>{`@media(max-width:760px){.admin-shell{display:block!important}.admin-sidebar{width:100%!important;min-height:0!important;padding:14px 12px!important}.admin-sidebar nav{display:flex;overflow-x:auto;gap:6px}.admin-sidebar nav button{white-space:nowrap;width:auto}.admin-main{min-height:calc(100vh - 110px)!important;padding:22px 16px!important}}`}</style>
    </div>
  );
}
