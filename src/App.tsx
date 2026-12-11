import { useState } from "react";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import Orders from "./pages/Orders";
import Products from "./pages/Products";

export default function App() {
  const [authed, setAuthed] = useState(!!localStorage.getItem("adminSecret"));
  const [secretInput, setSecretInput] = useState("");
  const [activeTab, setActiveTab] = useState("orders");
  const [toast, setToast] = useState<{ msg: string; kind: "ok" | "err" } | null>(null);
  const notify = (msg: string, kind: "ok" | "err" = "ok") => { setToast({ msg, kind }); window.setTimeout(() => setToast(null), 3200); };
  if (!authed) {
    return (
      <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#f9fafb", fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif", padding: 16 }}>
        <div style={{ width: "100%", maxWidth: 360, background: "#ffffff", border: "1px solid #e5e7eb", borderRadius: 12, padding: 24 }}>
          <h2 style={{ margin: "0 0 14px", fontSize: 18, fontWeight: 700, color: "#111827" }}>Вход в 3D-Shop</h2>
          <input type="password" value={secretInput} onChange={(e) => setSecretInput(e.target.value)} placeholder="X-Admin-Secret" style={{ width: "100%", boxSizing: "border-box", padding: "10px 12px", borderRadius: 8, border: "1px solid #d1d5db", marginBottom: 12 }} />
          <button type="button" onClick={() => { localStorage.setItem("adminSecret", secretInput.trim()); setAuthed(true); }} style={{ width: "100%", padding: "10px 14px", borderRadius: 8, border: 0, background: "#2563eb", color: "#ffffff", fontWeight: 600, cursor: "pointer" }}>Войти</button>
        </div>
      </div>
    );
  }
  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab} toast={toast}>
      {activeTab === "dashboard" && <Dashboard />}
      {activeTab === "orders" && <Orders notify={notify} />}
      {activeTab === "products" && <Products notify={notify} />}
      <div style={{ padding: 20, background: "#fff", borderRadius: 10, border: "1px solid #e5e7eb" }}>Раздел {activeTab} в разработке</div>
    </Layout>
  );
}
