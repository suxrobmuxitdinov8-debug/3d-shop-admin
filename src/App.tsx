import { useCallback, useState } from "react";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import Orders from "./pages/Orders";
import Products from "./pages/Products";
import Users from "./pages/Users";
import Inventory from "./pages/Inventory";
import Promos from "./pages/Promos";
import News from "./pages/News";
import Settings from "./pages/Settings";
import Production from "./pages/Production";
import Finance from "./pages/Finance";
import Analytics from "./pages/Analytics";

export default function App() {
  const [authed, setAuthed] = useState(!!localStorage.getItem("adminSecret"));
  const [secretInput, setSecretInput] = useState("");
  const [activeTab, setActiveTab] = useState("orders");
  const [toast, setToast] = useState<any>(null);
  const notify = useCallback((msg: string, kind: "ok" | "err" = "ok") => { setToast({ msg, kind }); setTimeout(() => setToast(null), 3000); }, []);
  if (!authed) {
    return (
      <div className="login-screen">
        <form className="login-card" onSubmit={e => { e.preventDefault(); if (!secretInput.trim()) return; localStorage.setItem("adminSecret", secretInput.trim()); setAuthed(true); }}>
          <span className="login-mark">3D</span><span className="login-eyebrow">ПАНЕЛЬ УПРАВЛЕНИЯ</span>
          <h1>С возвращением</h1><p>Войдите, чтобы управлять магазином и заказами.</p>
          <label htmlFor="admin-secret">Ключ администратора</label>
          <input id="admin-secret" type="password" autoComplete="current-password" value={secretInput} onChange={e => setSecretInput(e.target.value)} placeholder="Введите ключ" />
          <button disabled={!secretInput.trim()} type="submit">Войти в панель</button>
        </form>
        <style>{`.login-screen{min-height:100vh;display:grid;place-items:center;padding:20px;background:radial-gradient(ellipse at 50% 0%,#e9f1ff 0,transparent 48%),#f5f7fb;font-family:Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;color:#172033}.login-card{width:min(420px,100%);display:flex;flex-direction:column;padding:36px;background:#fff;border:1px solid #e7ebf2;border-radius:20px;box-shadow:0 18px 50px #1720330d}.login-mark{width:48px;height:48px;display:grid;place-items:center;border-radius:14px;background:linear-gradient(145deg,#3478f6,#2154d8);color:#fff;font-weight:800}.login-eyebrow{margin-top:25px;color:#3478f6;font-size:10px;font-weight:800;letter-spacing:1.5px}.login-card h1{margin:8px 0;font-size:26px;letter-spacing:-.5px}.login-card p{margin:0 0 24px;color:#758198;font-size:13px;line-height:1.5}.login-card label{margin-bottom:7px;font-size:12px;font-weight:700}.login-card input{height:44px;padding:0 12px;border:1px solid #dce2ec;border-radius:9px;outline:none}.login-card input:focus{border-color:#3478f6;box-shadow:0 0 0 3px #3478f61c}.login-card button{height:44px;margin-top:14px;border:0;border-radius:9px;background:#2867e8;color:#fff;font-weight:750;cursor:pointer}.login-card button:disabled{background:#bac9e5;cursor:not-allowed}`}</style>
      </div>
    );
  }
  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab} toast={toast}>
      {activeTab === "dashboard" && <Dashboard />}
      {activeTab === "orders" && <Orders notify={notify} />}
      {activeTab === "products" && <Products notify={notify} />}
      {activeTab === "users" && <Users notify={notify} />}
      {activeTab === "inventory" && <Inventory notify={notify} />}
      {activeTab === "promos" && <Promos notify={notify} />}
      {activeTab === "news" && <News notify={notify} />}
      {activeTab === "settings" && <Settings notify={notify} />}
      {activeTab === "production" && <Production />}
      {activeTab === "finance" && <Finance />}
      {activeTab === "analytics" && <Analytics />}
    </Layout>
  );
}
