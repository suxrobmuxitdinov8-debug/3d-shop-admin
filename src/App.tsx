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
  if (!auth) return (
    <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh", background: "#f1f5f9" }}>
      <div style={{ background: "#fff", padding: 40, borderRadius: 16, textAlign: "center", width: 360 }}>
        <h2>Вход</h2>
        <input type="password" value={key} onChange={e => setKey(e.target.value)} style={{ width: "100%", padding: 12, border: "1px solid #e2e8f0", borderRadius: 8, marginBottom: 12 }} />
        <button onClick={() => { localStorage.setItem("adminSecret", key); setAuth(true); }} style={{ width: "100%", padding: 12, background: "#4f46e5", color: "#fff", border: 0, borderRadius: 8, cursor: "pointer" }}>Войти</button>
      </div>
    </div>
  );
  return (
    <Layout tab={tab} setTab={setTab}>
      {tab === "dashboard" && <Dashboard />}
      {tab === "orders" && <Orders />}
      {tab === "products" && <Products />}
      {tab === "users" && <Users />}
      {tab === "inventory" && <Inventory />}
      {tab === "production" && <Production />}
      {tab === "finance" && <Finance />}
      {tab === "analytics" && <Analytics />}
      {tab === "promos" && <Promos />}
      {tab === "news" && <News />}
      {tab === "settings" && <Settings />}
    </Layout>
  );
}
