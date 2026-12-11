import React, { useEffect, useState } from "react";
import { adminApi } from "../api";
import Skeleton from "../components/Skeleton";
import type { PromoCode } from "../types";

export default function Promos({ notify }: { notify: (msg: string, kind?: "ok" | "err") => void }) {
  const [promos, setPromos] = useState<PromoCode[]>([]);
  const [loading, setLoading] = useState(true);
  const [code, setCode] = useState("");
  const [discountPercent, setDiscountPercent] = useState("");
  const [maxUses, setMaxUses] = useState("");
  const [creating, setCreating] = useState(false);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [editingId, setEditingId] = useState<number | null>(null);

  const load = async () => {
    setLoading(true);
    try {
      const data = await adminApi.promos();
      setPromos(Array.isArray(data) ? data : []);
    } catch (e: unknown) {
      notify(e instanceof Error ? e.message : "Ошибка загрузки промокодов", "err");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (creating) return;
    if (!code.trim() || !discountPercent || !maxUses) {
      notify("Заполните код, скидку (%) и лимит активаций", "err");
      return;
    }
    setCreating(true);
    try {
      const payload = {
        code: code.trim().toUpperCase(),
        discount_percent: Number(discountPercent),
        max_uses: Number(maxUses),
      };
      if (editingId !== null) {
        await adminApi.updatePromo(editingId, payload);
        notify("Промокод обновлён", "ok");
      } else {
        await adminApi.createPromo(payload);
        notify("Промокод создан", "ok");
      }
      setEditingId(null); setCode(""); setDiscountPercent(""); setMaxUses("");
      await load();
    } catch (e: unknown) {
      notify(e instanceof Error ? e.message : "Ошибка создания промокода", "err");
    } finally {
      setCreating(false);
    }
  };

  const handleDelete = async (id: number) => { if (deletingId !== null) return; setDeletingId(id); try { await adminApi.deletePromo(id); notify("Промокод удалён", "ok"); await load(); } catch (e) { notify(e instanceof Error ? e.message : "Ошибка удаления", "err"); } finally { setDeletingId(null); } };
  const startEdit = (promo: PromoCode) => { setEditingId(promo.id); setCode(promo.code); setDiscountPercent(String(promo.discount_percent)); setMaxUses(String(promo.max_uses)); window.scrollTo({ top: 0, behavior: "smooth" }); };

  return (
    <div>
      <h1 style={{ margin: "0 0 20px", fontSize: 22, fontWeight: 700, color: "#111827" }}>Промокоды</h1>
      <form onSubmit={handleCreate} style={{ display: "flex", gap: 10, flexWrap: "wrap", background: "#ffffff", border: "1px solid #e5e7eb", borderRadius: 10, padding: 16, marginBottom: 20 }}>
        <input value={code} disabled={creating} onChange={(e) => setCode(e.target.value)} placeholder="Код" style={{ padding: "10px 12px", borderRadius: 8, border: "1px solid #d1d5db" }} />
        <input type="number" value={discountPercent} disabled={creating} onChange={(e) => setDiscountPercent(e.target.value)} placeholder="Скидка (%)" style={{ width: 150, padding: "10px 12px", borderRadius: 8, border: "1px solid #d1d5db" }} />
        <input type="number" value={maxUses} disabled={creating} onChange={(e) => setMaxUses(e.target.value)} placeholder="Лимит активаций (раз)" style={{ width: 190, padding: "10px 12px", borderRadius: 8, border: "1px solid #d1d5db" }} />
        <button type="submit" disabled={creating} style={{ padding: "10px 18px", borderRadius: 8, border: 0, background: creating ? "#93c5fd" : "#2563eb", color: "#ffffff", fontWeight: 600, cursor: creating ? "not-allowed" : "pointer" }}>
          {creating ? "Загрузка..." : editingId !== null ? "Сохранить" : "Создать"}
        </button>
        {editingId !== null && <button type="button" disabled={creating} onClick={() => { setEditingId(null); setCode(""); setDiscountPercent(""); setMaxUses(""); }}>Отмена</button>}
      </form>
      {loading ? (
        <Skeleton rows={3} height={46} />
      ) : (
        <div style={{ background: "#ffffff", border: "1px solid #e5e7eb", borderRadius: 10, overflow: "hidden" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ background: "#f9fafb", borderBottom: "1px solid #e5e7eb" }}>
                <th style={{ padding: "12px 16px", textAlign: "left", fontSize: 12, color: "#4b5563" }}>Код</th>
                <th style={{ padding: "12px 16px", textAlign: "left", fontSize: 12, color: "#4b5563" }}>Скидка %</th>
                <th style={{ padding: "12px 16px", textAlign: "left", fontSize: 12, color: "#4b5563" }}>Использовано</th>
                <th style={{ padding: "12px 16px", textAlign: "right", fontSize: 12, color: "#4b5563" }}>Действие</th>
              </tr>
            </thead>
            <tbody>
              {promos.map((p) => (
                <tr key={p.id} style={{ borderTop: "1px solid #e5e7eb" }}>
                  <td style={{ padding: "12px 16px", fontWeight: 700, color: "#2563eb" }}>{p.code}</td>
                  <td style={{ padding: "12px 16px" }}>{p.discount_percent}%</td>
                  <td style={{ padding: "12px 16px" }}>{p.current_uses} из {p.max_uses}</td>
                  <td style={{ padding: "12px 16px", textAlign: "right", whiteSpace: "nowrap" }}><button type="button" disabled={deletingId !== null || creating} onClick={() => startEdit(p)} style={{ padding: "7px 10px", marginRight: 6, borderRadius: 8, border: "1px solid #dce6f8", background: "#fff", color: "#2059ce", fontWeight: 650 }}>Изменить</button><button type="button" disabled={deletingId !== null} onClick={() => void handleDelete(p.id)} style={{ padding: "7px 10px", borderRadius: 8, border: "1px solid #f1d3d3", background: "#fff", color: "#b33a3a", fontWeight: 650 }}>{deletingId === p.id ? "Загрузка..." : "Удалить"}</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
