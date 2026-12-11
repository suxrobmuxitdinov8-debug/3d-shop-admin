import { useState } from "react";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import Orders from "./pages/Orders";
import Products from "./pages/Products";
import Users from "./pages/Users";
import Inventory from "./pages/Inventory";
import Production from "./pages/Production";
import Finance from "./pages/Finance";
import Analytics from "./pages/Analytics";
import Promos from "./pages/Promos";
import News from "./pages/News";
import Settings from "./pages/Settings";

export default function App() {
  const [auth, setAuth] = useState(!!localStorage.getItem("adminSecret"));
  const [key, setKey] = useState("");
  const [tab, setTab] = useState("dashboard");
  const [toast, setToast] = useState<any>(null);

  const notify = (msg: string, type: "ok" | "err" = "ok") => { setToast({ msg, type }); setTimeout(() => setToast(null), 3000); };

  if (!auth) return (
    <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh", background: "#f9fafb" }}>
      <div style={{ background: "#fff", padding: 40, borderRadius: 12, textAlign: "center", width: 360, border: "1px solid #e5e7eb" }}>
        <h2 style={{ marginBottom: 24, fontSize: 20 }}>Вход в 3D Shop</h2>
        <input type="password" value={key} onChange={e => setKey(e.target.value)} style={{ width: "100%", padding: 12, border: "1px solid #d1d5db", borderRadius: 8, marginBottom: 12, boxSizing: "border-box" }} placeholder="Ключ" />
        <button onClick={() => { localStorage.setItem("adminSecret", key); setAuth(true); }} style={{ width: "100%", padding: 12, background: "#2563eb", color: "#fff", border: 0, borderRadius: 8, fontWeight: 600 }}>Войти</button>
      </div>
    </div>
  );

  return (
    <Layout tab={tab} setTab={setTab} toast={toast}>
      {tab === "dashboard" && <Dashboard />}
      {tab === "orders" && <Orders notify={notify} />}
      {tab === "products" && <Products notify={notify} />}
      {tab === "users" && <Users notify={notify} />}
      {tab === "inventory" && <Inventory notify={notify} />}
      {tab === "production" && <Production />}
      {tab === "finance" && <Finance />}
      {tab === "analytics" && <Analytics />}
      {tab === "promos" && <Promos notify={notify} />}
      {tab === "news" && <News notify={notify} />}
      {tab === "settings" && <Settings />}
    </Layout>
  );
}
