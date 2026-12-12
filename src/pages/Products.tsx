import { useEffect, useState } from "react";
import { adminApi } from "../api";
import Skeleton from "../components/Skeleton";
import type { Product } from "../types";
export default function Products({ notify }: { notify: (msg: string, kind?: "ok" | "err") => void }) {
  const [products, setProducts] = useState<Product[]>([]); const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState(""); const [price, setPrice] = useState(""); const [stock, setStock] = useState(""); const [weightGrams, setWeightGrams] = useState("50"); const [crealityUrl, setCrealityUrl] = useState(""); const [imageUrl, setImageUrl] = useState("");
  const [uploading, setUploading] = useState(false); const [creating, setCreating] = useState(false); const [deletingId, setDeletingId] = useState<number | null>(null);
  const [editingId, setEditingId] = useState<number | null>(null);
  const load = async () => { setLoading(true); try { const data = await adminApi.products(); setProducts(Array.isArray(data) ? data : []); } catch (e: any) { notify(e?.message || "Ошибка", "err"); } finally { setLoading(false); } };
  useEffect(() => { load(); }, []);
  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => { const file = e.target.files?.[0]; if (!file || uploading) return; setUploading(true); try { const url = await adminApi.uploadImage(file); setImageUrl(url); notify("Фото загружено", "ok"); } catch (err: any) { notify(err?.message || "Ошибка загрузки фото", "err"); } finally { setUploading(false); e.target.value = ""; } };
  const resetForm = () => { setEditingId(null); setTitle(""); setPrice(""); setStock(""); setWeightGrams("50"); setCrealityUrl(""); setImageUrl(""); };
  const handleCreate = async (e: React.FormEvent) => { e.preventDefault(); if (creating || uploading) return; if (!title.trim() || price === "" || stock === "" || Number(price) <= 0 || Number(stock) < 0) { notify("Введите название, цену больше нуля и остаток от нуля", "err"); return; } setCreating(true); try { const payload = { title: title.trim(), price: Number(price), stock: Number(stock), weight_grams: Number(weightGrams || 50), creality_url: crealityUrl.trim(), image_url: imageUrl.trim() }; if (editingId !== null) { await adminApi.updateProduct(editingId, payload); notify("Товар обновлён", "ok"); } else { await adminApi.createProduct(payload); notify("Товар создан", "ok"); } resetForm(); await load(); } catch (err: any) { notify(err?.message || "Ошибка", "err"); } finally { setCreating(false); } };
  const startEdit = (p: Product) => { setEditingId(p.id); setTitle(p.title); setPrice(String(p.price)); setStock(String(p.stock)); setWeightGrams(String(p.weight_grams || 50)); setCrealityUrl(p.creality_url || ""); setImageUrl(p.image_url || ""); window.scrollTo({ top: 0, behavior: "smooth" }); };
  const handleDelete = async (id: number) => { if (deletingId !== null) return; setDeletingId(id); try { await adminApi.deleteProduct(id); notify("Товар удалён", "ok"); await load(); } catch (err: any) { notify(err?.message || "Ошибка", "err"); } finally { setDeletingId(null); } };
  return (
    <div>
      <h1 style={{ margin: "0 0 20px", fontSize: 22, fontWeight: 700, color: "#111827" }}>Товары</h1>
      <form onSubmit={handleCreate} style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 10, background: "#ffffff", border: "1px solid #e5e7eb", borderRadius: 10, padding: 16, marginBottom: 20 }}>
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Название" disabled={creating} style={{ padding: "10px 12px", borderRadius: 8, border: "1px solid #d1d5db", background: "#ffffff" }} />
        <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} placeholder="Цена (сум)" disabled={creating} style={{ padding: "10px 12px", borderRadius: 8, border: "1px solid #d1d5db", background: "#ffffff" }} />
        <input type="number" value={stock} onChange={(e) => setStock(e.target.value)} placeholder="Остаток (шт)" disabled={creating} style={{ padding: "10px 12px", borderRadius: 8, border: "1px solid #d1d5db", background: "#ffffff" }} />
        <input type="number" value={weightGrams} onChange={(e) => setWeightGrams(e.target.value)} placeholder="Вес (граммы)" disabled={creating} style={{ padding: "10px 12px", borderRadius: 8, border: "1px solid #d1d5db", background: "#ffffff" }} />
        <input value={crealityUrl} onChange={(e) => setCrealityUrl(e.target.value)} placeholder="Ссылка на Creality" disabled={creating} style={{ padding: "10px 12px", borderRadius: 8, border: "1px solid #d1d5db", background: "#ffffff" }} />
        <label style={{ display: "flex", alignItems: "center", justifyContent: "center", padding: "10px 12px", borderRadius: 8, border: "1px dashed #9ca3af", background: "#f9fafb", color: "#374151", fontSize: 13, fontWeight: 600, cursor: uploading ? "not-allowed" : "pointer" }}>
          {uploading ? "Загрузка..." : imageUrl ? (editingId !== null ? "Заменить фото" : "Фото загружено") : "Загрузить фото"}
          <input type="file" accept="image/jpeg,image/png,image/webp,image/gif" onChange={handleFileChange} disabled={uploading || creating} style={{ display: "none" }} />
        </label>
        <button type="submit" disabled={creating || uploading} style={{ padding: "10px 16px", borderRadius: 8, border: 0, background: creating || uploading ? "#93c5fd" : "#2563eb", color: "#ffffff", fontWeight: 600, cursor: creating || uploading ? "not-allowed" : "pointer" }}>{creating ? "Загрузка..." : editingId !== null ? "Сохранить товар" : "Добавить"}</button>
        {editingId !== null && <button type="button" disabled={creating} onClick={resetForm} style={{ padding: "10px 16px", borderRadius: 8, border: "1px solid #dce2ec", background: "#fff", color: "#596579", fontWeight: 600 }}>Отмена</button>}
      </form>
      {imageUrl && <div style={{ display: "flex", alignItems: "center", gap: 12, padding: 12, marginBottom: 16, border: "1px solid #dce6f8", borderRadius: 10, background: "#fff" }}><img src={imageUrl} alt="Предпросмотр фото товара" style={{ width: 76, height: 76, objectFit: "cover", borderRadius: 9 }} /><span style={{ color: "#536079", fontSize: 13 }}>Предпросмотр выбранного фото. Оно сохранится вместе с товаром.</span><button type="button" onClick={() => setImageUrl("")} style={{ marginLeft: "auto", padding: "7px 10px", border: "1px solid #fecaca", borderRadius: 8, background: "#fff", color: "#b42318" }}>Убрать фото</button></div>}
      {loading ? <Skeleton rows={4} height={48} /> : (
        <div style={{ background: "#ffffff", border: "1px solid #e5e7eb", borderRadius: 10, overflow: "hidden" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead><tr style={{ background: "#f9fafb", borderBottom: "1px solid #e5e7eb" }}><th style={{ padding: "12px 16px", textAlign: "left", fontSize: 12, color: "#4b5563" }}>Фото</th><th style={{ padding: "12px 16px", textAlign: "left", fontSize: 12, color: "#4b5563" }}>Товар</th><th style={{ padding: "12px 16px", textAlign: "left", fontSize: 12, color: "#4b5563" }}>Цена (сум)</th><th style={{ padding: "12px 16px", textAlign: "left", fontSize: 12, color: "#4b5563" }}>Остаток (шт)</th><th style={{ padding: "12px 16px", textAlign: "left", fontSize: 12, color: "#4b5563" }}>Creality</th><th style={{ padding: "12px 16px", textAlign: "right", fontSize: 12, color: "#4b5563" }}>Действие</th></tr></thead>
            <tbody>
              {products.map((p) => {
                const isDel = deletingId === p.id;
                return (
                  <tr key={p.id} style={{ borderTop: "1px solid #e5e7eb" }}>
                    <td style={{ padding: "12px 16px" }}>{p.image_url ? <img src={p.image_url} alt={p.title} style={{ width: 52, height: 52, objectFit: "cover", borderRadius: 8 }} /> : "—"}</td><td style={{ padding: "12px 16px", fontWeight: 600, color: "#111827" }}>{p.title}</td>
                    <td style={{ padding: "12px 16px" }}>{Number(p.price || 0).toLocaleString("ru-RU")} сум</td>
                    <td style={{ padding: "12px 16px" }}>{p.stock} шт</td>
                    <td style={{ padding: "12px 16px", fontSize: 12, color: "#2563eb" }}>{p.creality_url ? <a href={p.creality_url} target="_blank" rel="noreferrer" style={{ color: "#2563eb" }}>Открыть модель</a> : "—"}</td>
                    <td style={{ padding: "12px 16px", textAlign: "right", whiteSpace: "nowrap" }}><button type="button" disabled={isDel || creating} onClick={() => startEdit(p)} style={{ padding: "7px 10px", marginRight: 6, borderRadius: 8, border: "1px solid #dce6f8", background: "#fff", color: "#2059ce", fontWeight: 600, fontSize: 12 }}>Изменить</button><button type="button" disabled={isDel || creating} onClick={() => handleDelete(p.id)} style={{ padding: "7px 10px", borderRadius: 8, border: "1px solid #fecaca", background: "#ffffff", color: "#dc2626", fontWeight: 600, fontSize: 12, cursor: isDel ? "not-allowed" : "pointer" }}>{isDel ? "Загрузка..." : "Удалить"}</button></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
