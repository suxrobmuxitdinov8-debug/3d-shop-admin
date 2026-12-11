import React from "react";

const menu = [
  { k: "dashboard", l: "Дашборд" }, { k: "orders", l: "Заказы" }, { k: "products", l: "Товары" },
  { k: "users", l: "Клиенты" }, { k: "inventory", l: "Склад" }, { k: "production", l: "Производство" },
  { k: "finance", l: "Финансы" }, { k: "analytics", l: "Аналитика" }, { k: "promos", l: "Промокоды" },
  { k: "news", l: "Новости" }, { k: "settings", l: "Настройки" },
];
const primary = new Set(["dashboard", "orders", "products", "users"]);

export default function Layout({ children, activeTab, setActiveTab, toast }: any) {
  const activeLabel = menu.find(item => item.k === activeTab)?.l || "3D Shop";
  const select = (key: string) => setActiveTab(key);
  const logout = () => { localStorage.removeItem("adminSecret"); window.location.reload(); };
  const navButton = (item: typeof menu[number], mobile = false) => (
    <button key={`${item.k}-${mobile ? "m" : "d"}`} type="button" aria-current={activeTab === item.k ? "page" : undefined}
      className={`admin-nav-button${activeTab === item.k ? " active" : ""}`} onClick={() => select(item.k)}>
      <span className="admin-nav-dot" aria-hidden="true" />{item.l}
    </button>
  );
  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <div className="admin-brand"><span className="admin-brand-mark">3D</span><span><b>PRINT SHOP</b><small>Панель управления</small></span></div>
        <div className="admin-nav-label">РАБОЧЕЕ ПРОСТРАНСТВО</div>
        <nav className="admin-nav" aria-label="Разделы админки">{menu.map(item => navButton(item))}</nav>
        <div className="admin-sidebar-bottom"><span className="admin-status-dot" />Сервис доступен<button type="button" onClick={logout} className="admin-logout">Выйти из аккаунта</button></div>
      </aside>

      <header className="admin-mobile-header">
        <div className="admin-brand"><span className="admin-brand-mark">3D</span><span><b>PRINT SHOP</b><small>{activeLabel}</small></span></div>
        <button type="button" onClick={logout} className="admin-mobile-logout">Выйти</button>
      </header>

      <main className="admin-main">
        <div className="admin-content">{children}</div>
        {toast && <div role="status" className={`admin-toast ${toast.kind === "err" ? "error" : "success"}`}>{toast.msg}</div>}
      </main>

      <nav className="admin-mobile-nav" aria-label="Основные разделы">
        {menu.filter(item => primary.has(item.k)).map(item => navButton(item, true))}
        <details className="admin-more"><summary>Ещё</summary><div className="admin-more-menu">{menu.filter(item => !primary.has(item.k)).map(item => navButton(item, true))}</div></details>
      </nav>

      <style>{`
        *{box-sizing:border-box}.admin-shell{min-height:100vh;display:flex;background:#f5f7fb;color:#172033;font-family:Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}
        .admin-sidebar{width:252px;flex:0 0 252px;min-height:100vh;position:sticky;top:0;display:flex;flex-direction:column;padding:22px 14px 14px;background:#fff;border-right:1px solid #e8ecf3}
        .admin-brand{display:flex;align-items:center;gap:11px;padding:2px 10px 22px}.admin-brand-mark{width:40px;height:40px;display:grid;place-items:center;border-radius:12px;background:linear-gradient(145deg,#3478f6,#2154d8);color:#fff;font-size:15px;font-weight:800;letter-spacing:-.5px;box-shadow:0 5px 12px #2563eb30}.admin-brand b{display:block;font-size:14px;letter-spacing:.4px;color:#172033}.admin-brand small{display:block;margin-top:3px;font-size:11px;color:#8a94a6}
        .admin-nav-label{padding:0 12px 9px;font-size:10px;font-weight:750;letter-spacing:1px;color:#98a2b3}.admin-nav{display:grid;gap:4px}.admin-nav-button{display:flex;align-items:center;gap:11px;width:100%;min-height:42px;padding:9px 12px;border:0;border-radius:9px;background:transparent;text-align:left;color:#596579;font-size:13px;font-weight:550;cursor:pointer;transition:background .15s,color .15s}.admin-nav-button:hover{background:#f5f7fb;color:#1d2939}.admin-nav-button.active{background:#edf4ff;color:#2059ce;font-weight:700}.admin-nav-dot{width:7px;height:7px;border-radius:3px;background:#bdc6d4;flex:0 0 7px}.admin-nav-button.active .admin-nav-dot{background:#3478f6;box-shadow:0 0 0 3px #3478f61c}
        .admin-sidebar-bottom{margin-top:auto;display:grid;grid-template-columns:10px 1fr;align-items:center;gap:8px;padding:14px 11px 4px;border-top:1px solid #edf0f5;color:#7a8597;font-size:11px}.admin-status-dot{width:7px;height:7px;border-radius:50%;background:#21b575}.admin-logout{grid-column:1/3;margin-top:12px;padding:10px 12px;border:1px solid #e6eaf1;border-radius:9px;background:#fff;color:#596579;font-weight:600;text-align:left;cursor:pointer}.admin-logout:hover{background:#fff5f5;color:#bd3b3b;border-color:#f1d3d3}
        .admin-main{flex:1;min-width:0;min-height:100vh;padding:30px clamp(20px,3.5vw,48px);}.admin-content{width:100%;max-width:1440px;margin:0 auto}.admin-toast{position:fixed;right:22px;bottom:22px;z-index:40;max-width:min(400px,calc(100vw - 32px));padding:13px 17px;border-radius:12px;box-shadow:0 12px 32px #17203320;font-size:14px;font-weight:650}.admin-toast.success{color:#146c43;background:#e8f7ef;border:1px solid #c3ebd2}.admin-toast.error{color:#9d2727;background:#fff0f0;border:1px solid #f3cccc}.admin-mobile-header,.admin-mobile-nav{display:none}
        @media(max-width:760px){.admin-shell{display:block;padding-bottom:78px}.admin-sidebar{display:none}.admin-mobile-header{height:68px;position:sticky;top:0;z-index:15;display:flex;align-items:center;justify-content:space-between;padding:8px 14px;background:#fff;border-bottom:1px solid #e8ecf3}.admin-mobile-header .admin-brand{padding:0;gap:9px}.admin-mobile-header .admin-brand-mark{width:36px;height:36px;border-radius:10px}.admin-mobile-header .admin-brand small{font-size:10px}.admin-mobile-logout{border:1px solid #e5eaf2;border-radius:8px;padding:8px 10px;background:white;color:#526075;font-weight:600}.admin-main{min-height:calc(100vh - 68px);padding:20px 14px 32px}.admin-kanban{grid-template-columns:1fr!important}.admin-mobile-nav{display:flex;position:fixed;z-index:30;inset:auto 0 0;align-items:stretch;justify-content:space-around;gap:2px;padding:8px 5px calc(8px + env(safe-area-inset-bottom));background:#fff;border-top:1px solid #e6eaf1;box-shadow:0 -6px 20px #1720330a}.admin-mobile-nav>.admin-nav-button{min-height:50px;width:auto;flex:1;display:flex;flex-direction:column;justify-content:center;gap:5px;padding:5px 2px;border-radius:8px;text-align:center;font-size:9px;white-space:nowrap}.admin-mobile-nav .admin-nav-dot{width:6px;height:6px;flex-basis:6px}.admin-more{position:relative;flex:1;display:grid;place-items:center;color:#596579;font-size:9px}.admin-more summary{list-style:none;cursor:pointer;display:grid;place-items:center;gap:5px;padding:9px 4px}.admin-more summary::-webkit-details-marker{display:none}.admin-more summary:before{content:"···";font-weight:800;font-size:19px;line-height:13px}.admin-more-menu{position:absolute;right:4px;bottom:58px;width:190px;max-height:65vh;overflow:auto;padding:7px;background:#fff;border:1px solid #e5eaf2;border-radius:13px;box-shadow:0 12px 36px #17203324}.admin-more-menu .admin-nav-button{font-size:13px}.admin-more-menu .admin-nav-dot{display:none}}
      `}</style>
    </div>
  );
}
