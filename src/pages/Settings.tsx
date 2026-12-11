import { useEffect, useState } from "react";
import { adminApi } from "../api";
import Skeleton from "../components/Skeleton";
export default function Settings({ notify }: any) {
  const [form, setForm] = useState<any>({ orders_open: true, cost_per_gram: 250, banner_text: "", banner_image: "", banner_active: false });
  const [loading, setLoading] = useState(true); const [busy, setBusy] = useState(false);
  useEffect(() => { adminApi.getSettings().then(s => { setForm(s); setLoading(false); }).catch(e => { notify(e?.message, "err"); setLoading(false); }); }, []);
  const save = async (e: any) => { e.preventDefault(); setBusy(true); try { await adminApi.updateSettings(form); notify("Сохранено"); } catch (e: any) { notify(e?.message, "err"); } finally { setBusy(false); } };
  if (loading) return <Skeleton rows={3} />;
  return (
    <div>
      <h1 style={{ marginBottom: 20, fontSize: 22, fontWeight: 700 }}>Настройки</h1>
      <form onSubmit={save} style={{ background: "#fff", padding: 20, borderRadius: 10, border: "1px solid #e5e7eb", maxWidth: 600, display: "flex", flexDirection: "column", gap: 14 }}>
        <label style={{ display: "flex", gap: 10, alignItems: "center" }}><input type="checkbox" checked={form.orders_open} onChange={e => setForm({...form, orders_open: e.target.checked})} /> Магазин открыт</label>
        <label style={{ display: "flex", gap: 10, alignItems: "center" }}><input type="checkbox" checked={form.banner_active} onChange={e => setForm({...form, banner_active: e.target.checked})} /> Показывать баннер</label>
        <input value={form.banner_text} onChange={e => setForm({...form, banner_text: e.target.value})} placeholder="Текст баннера" style={{ padding: 10, border: "1px solid #d1d5db", borderRadius: 8 }} />
        <button disabled={busy} type="submit" style={{ padding: "10px 18px", background: "#2563eb", color: "#fff", border: 0, borderRadius: 8, fontWeight: 600, alignSelf: "flex-start" }}>{busy ? "Загрузка..." : "Сохранить"}</button>
      </form>
    </div>
  );
}
