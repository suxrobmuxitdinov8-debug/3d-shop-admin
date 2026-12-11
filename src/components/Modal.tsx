import { useEffect } from "react";
export default function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: React.ReactNode }) {
  useEffect(() => { const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); }; window.addEventListener("keydown", onKey); return () => window.removeEventListener("keydown", onKey); }, [onClose]);
  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, background: "rgba(17, 24, 39, 0.35)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000, padding: 16 }}>
      <div onClick={(e) => e.stopPropagation()} style={{ width: "100%", maxWidth: 560, maxHeight: "90vh", overflowY: "auto", background: "#ffffff", border: "1px solid #e5e7eb", borderRadius: 12, padding: 24, color: "#111827", boxShadow: "0 20px 35px rgba(17, 24, 39, 0.12)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
          <h2 style={{ margin: 0, fontSize: 18, fontWeight: 700, color: "#111827" }}>{title}</h2>
          <button type="button" onClick={onClose} style={{ background: "#f9fafb", border: "1px solid #e5e7eb", color: "#374151", width: 32, height: 32, borderRadius: 8, cursor: "pointer", fontWeight: 600 }}>✕</button>
        </div>
        {children}
      </div>
    </div>
  );
}
