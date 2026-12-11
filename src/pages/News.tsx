import { useEffect, useState } from "react";
import { adminApi } from "../api";
import Skeleton from "../components/Skeleton";
import type { NewsItem } from "../types";
type Props = { notify: (msg: string, kind?: "ok" | "err") => void };
export default function News({ notify }: Props) {
  const [list, setList] = useState<NewsItem[]>([]); const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState(""); const [body, setBody] = useState(""); const [busy, setBusy] = useState(false);
  const [deletingId, setDeletingId] = useState<number | null>(null); const [editingId, setEditingId] = useState<number | null>(null);
  const load = async () => { setLoading(true); try { const data = await adminApi.news(); setList(Array.isArray(data) ? data : []); } catch (e) { notify(e instanceof Error ? e.message : "Не удалось загрузить новости", "err"); } finally { setLoading(false); } };
  useEffect(() => { void load(); }, []);
  const reset = () => { setEditingId(null); setTitle(""); setBody(""); };
  const save = async (event: React.FormEvent) => { event.preventDefault(); if (busy || !title.trim()) return; setBusy(true); try { const payload = { title: title.trim(), body: body.trim(), is_published: true }; if (editingId !== null) { await adminApi.updateNews(editingId, payload); notify("Новость обновлена", "ok"); } else { await adminApi.createNews(payload); notify("Новость создана", "ok"); } reset(); await load(); } catch (e) { notify(e instanceof Error ? e.message : "Не удалось сохранить новость", "err"); } finally { setBusy(false); } };
  const remove = async (id: number) => { if (deletingId !== null) return; setDeletingId(id); try { await adminApi.deleteNews(id); notify("Новость удалена", "ok"); await load(); } catch (e) { notify(e instanceof Error ? e.message : "Не удалось удалить новость", "err"); } finally { setDeletingId(null); } };
  return <div>
    <h1 style={{ margin: "0 0 20px", fontSize: 24 }}>Новости</h1>
    <form onSubmit={save} style={{ display: "grid", gap: 10, background: "#fff", border: "1px solid #e7ebf2", borderRadius: 14, padding: 18, marginBottom: 18 }}>
      <input value={title} disabled={busy} onChange={e => setTitle(e.target.value)} placeholder="Заголовок новости" style={{ padding: 11, border: "1px solid #dce2ec", borderRadius: 9 }} />
      <textarea value={body} disabled={busy} onChange={e => setBody(e.target.value)} placeholder="Текст новости" rows={3} style={{ padding: 11, border: "1px solid #dce2ec", borderRadius: 9, resize: "vertical" }} />
      <div style={{ display: "flex", gap: 8 }}><button disabled={busy || !title.trim()} type="submit" style={{ padding: "10px 15px", background: busy ? "#9cb8ef" : "#2867e8", color: "#fff", border: 0, borderRadius: 9, fontWeight: 700 }}>{busy ? "Загрузка..." : editingId !== null ? "Сохранить" : "Опубликовать"}</button>{editingId !== null && <button type="button" disabled={busy} onClick={reset} style={{ padding: "10px 14px", border: "1px solid #dce2ec", borderRadius: 9, background: "#fff" }}>Отмена</button>}</div>
    </form>
    {loading ? <Skeleton rows={3} height={60} /> : <div style={{ display: "grid", gap: 10 }}>
      {list.map(item => <article key={item.id} style={{ display: "flex", justifyContent: "space-between", gap: 14, alignItems: "flex-start", padding: 16, background: "#fff", border: "1px solid #e7ebf2", borderRadius: 13 }}><div><b>{item.title}</b><p style={{ margin: "7px 0 0", color: "#667085", whiteSpace: "pre-wrap" }}>{item.body}</p></div><div style={{ display: "flex", gap: 6, flexShrink: 0 }}><button type="button" disabled={busy || deletingId !== null} onClick={() => { setEditingId(item.id); setTitle(item.title); setBody(item.body); window.scrollTo({ top: 0, behavior: "smooth" }); }} style={{ padding: "7px 10px", border: "1px solid #dce6f8", borderRadius: 8, background: "#fff", color: "#2059ce" }}>Изменить</button><button type="button" disabled={deletingId !== null} onClick={() => void remove(item.id)} style={{ padding: "7px 10px", border: "1px solid #f1d3d3", borderRadius: 8, background: "#fff", color: "#b33a3a", fontWeight: 650 }}>{deletingId === item.id ? "Загрузка..." : "Удалить"}</button></div></article>)}
      {!list.length && <div style={{ padding: 18, color: "#758198", background: "#fff", borderRadius: 12 }}>Новостей пока нет.</div>}
    </div>}
  </div>;
}
