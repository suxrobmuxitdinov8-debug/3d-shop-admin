import { useState } from "react";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import Orders from "./pages/Orders";
import Products from "./pages/Products";
import Users from "./pages/Users";
import Inventory from "./pages/Inventory";
import Promos from "./pages/Promos";
import News from "./pages/News";
import Settings from "./pages/Settings";

export default function App() {
  const [authed, setAuthed] = useState(!!localStorage.getItem("adminSecret"));
  const [secretInput, setSecretInput] = useState("");
  const [activeTab, setActiveTab] = useState("orders");
  const [toast, setToast] = useState<any>(null);
  const notify = (msg: string, kind: "ok" | "err" = "ok") => { setToast({ msg, kind }); setTimeout(() => setToast(null), 3000); };
  if (!authed) {
    return (
      <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#f9fafb" }}>
        <div style={{ width: 360, background: "#fff", padding: 24, borderRadius: 12, border: "1px solid #e5e7eb" }}>
          <h2 style={{ marginBottom: 14 }}>Вход в 3D-Shop</h2>
          <input type="password" value={secretInput} onChange={e => setSecretInput(e.target.value)} placeholder="X-Admin-Secret" style={{ width: "100%", padding: 10, border: "1px solid #d1d5db", borderRadius: 8, marginBottom: 12 }} />
          <button onClick={() => { localStorage.setItem("adminSecret", secretInput.trim()); setAuthed(true); }} style={{ width: "100%", padding: 10, background: "#2563eb", color: "#fff", border: 0, borderRadius: 8, fontWeight: 600 }}>Войти</button>
        </div>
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
      {["production", "finance", "analytics"].includes(activeTab) && <section style={{ padding: 28, background: "#fff", border: "1px solid #e5e9f2", borderRadius: 16 }}><h1 style={{ margin: "0 0 8px", fontSize: 22 }}>{({ production: "Производство", finance: "Финансы", analytics: "Аналитика" } as Record<string, string>)[activeTab]}</h1><p style={{ margin: 0, color: "#667085" }}>Этот раздел пока не подключён.</p></section>}
    </Layout>
  );
}
