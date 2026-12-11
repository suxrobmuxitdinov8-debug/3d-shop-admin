import { useEffect, useState } from "react";
import { adminApi } from "../api";
import Skeleton from "../components/Skeleton";
import type { StoreSetting } from "../types";
type Props = { notify: (msg: string, kind?: "ok" | "err") => void };
const initial: StoreSetting = { orders_open: true, cost_per_gram: 250, banner_text: "", banner_image: "", banner_active: false };
export default function Settings({ notify }: Props) {
  const [form, setForm] = useState<StoreSetting>(initial);
  const [loading, setLoading] = useState(true); const [busy, setBusy] = useState(false); const [error, setError] = useState("");
  const load = async () => { setLoading(true); setError(""); try { setForm({ ...initial, ...await adminApi.getSettings() }); } catch (e) { const message = e instanceof Error ? e.message : "Не удалось загрузить настройки"; setError(message); notify(message, "err"); } finally { setLoading(false); } };
  useEffect(() => { void load(); }, []);
  const save = async (e: React.FormEvent) => { e.preventDefault(); if (busy) return; if (form.banner_active && !form.banner_text.trim() && !form.banner_image.trim()) { notify("Для показа баннера добавьте текст или ссылку на изображение", "err"); return; } setBusy(true); try { const saved = await adminApi.updateSettings(form); setForm({ ...initial, ...saved }); notify("Настройки сохранены", "ok"); } catch (e) { notify(e instanceof Error ? e.message : "Не удалось сохранить настройки", "err"); } finally { setBusy(false); } };
  if (loading) return <div><h1 style={{ fontSize: 24 }}>Настройки</h1><Skeleton rows={3} /></div>;
  return <div>
    <h1 style={{ margin: "0 0 20px", fontSize: 24 }}>Настройки магазина</h1>
    {error && <div role="alert" style={{ marginBottom: 14, padding: 13, borderRadius: 10, color: "#9d2727", background: "#fff0f0" }}>{error} <button type="button" onClick={() => void load()}>Повторить</button></div>}
    <form onSubmit={save} style={{ background: "#fff", padding: 22, borderRadius: 15, border: "1px solid #e7ebf2", maxWidth: 680, display: "grid", gap: 16 }}>
      <label style={{ display: "flex", gap: 10, alignItems: "center", fontWeight: 650 }}><input type="checkbox" checked={form.orders_open} disabled={busy} onChange={e => setForm({ ...form, orders_open: e.target.checked })} /> Принимать новые заказы</label>
      <label style={{ display: "grid", gap: 7, fontSize: 12, fontWeight: 700 }}>Цена печати за 1 грамм (сум)<input type="number" min="1" value={form.cost_per_gram} disabled={busy} onChange={e => setForm({ ...form, cost_per_gram: Number(e.target.value) })} style={{ padding: 11, border: "1px solid #dce2ec", borderRadius: 9 }} /></label>
      <label style={{ display: "flex", gap: 10, alignItems: "center", fontWeight: 650 }}><input type="checkbox" checked={form.banner_active} disabled={busy} onChange={e => setForm({ ...form, banner_active: e.target.checked })} /> Показывать баннер</label>
      <p style={{ margin: "-10px 0 0 26px", color: "#758198", fontSize: 12, lineHeight: 1.5 }}>Чтобы баннер появился, включите галочку и сохраните настройки. В поле изображения укажите прямую ссылку на файл картинки; ссылку на Creality Cloud посетители найдут в отдельном блоке витрины.</p>
      <label style={{ display: "grid", gap: 7, fontSize: 12, fontWeight: 700 }}>Текст баннера<textarea value={form.banner_text || ""} disabled={busy} onChange={e => setForm({ ...form, banner_text: e.target.value })} rows={3} style={{ padding: 11, border: "1px solid #dce2ec", borderRadius: 9, resize: "vertical" }} /></label>
      <label style={{ display: "grid", gap: 7, fontSize: 12, fontWeight: 700 }}>Ссылка на изображение баннера<input type="url" value={form.banner_image || ""} disabled={busy} onChange={e => setForm({ ...form, banner_image: e.target.value })} placeholder="https://..." style={{ padding: 11, border: "1px solid #dce2ec", borderRadius: 9 }} /></label>
      <button disabled={busy} type="submit" style={{ padding: "11px 16px", background: busy ? "#9cb8ef" : "#2867e8", color: "#fff", border: 0, borderRadius: 9, fontWeight: 700, cursor: busy ? "not-allowed" : "pointer", justifySelf: "start" }}>{busy ? "Загрузка..." : "Сохранить изменения"}</button>
    </form>
  </div>;
}
