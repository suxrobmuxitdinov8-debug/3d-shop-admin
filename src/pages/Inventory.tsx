import React, { useEffect, useState } from "react";
import { adminApi } from "../api";
import Skeleton from "../components/Skeleton";
import type { Filament } from "../types";

const MATERIAL_HINTS: Record<string, string> = {
  PLA: "PLA (Классический) — легко печатается, подходит для фигурок, корпусов и декора.",
  ABS: "ABS (Прочный, дороже) — термостойкий и прочный пластик для нагруженных деталей.",
  PETG: "PETG (Гибкий) — ударопрочный и влагостойкий пластик для практичных изделий.",
};

function translateColor(hex: string): string {
  const clean = (hex || "").replace("#", "").toLowerCase();
  if (clean.length !== 6) return "Пользовательский / Maxsus";
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  if (r > 180 && g < 90 && b < 90) return "Красный / Qizil";
  if (b > 180 && r < 100) return "Синий / Ko'k";
  if (g > 160 && r < 110 && b < 110) return "Зелёный / Yashil";
  if (r > 190 && g > 170 && b < 90) return "Жёлтый / Sariq";
  if (r > 200 && g > 110 && b < 70) return "Оранжевый / To'q sariq";
  if (r > 210 && g > 210 && b > 210) return "Белый / Oq";
  if (r < 65 && g < 65 && b < 65) return "Чёрный / Qora";
  return "Серый / Kulrang";
}

export default function Inventory({ notify }: { notify: (msg: string, kind?: "ok" | "err") => void }) {
  const [spools, setSpools] = useState<Filament[]>([]);
  const [loading, setLoading] = useState(true);
  const [colorHex, setColorHex] = useState("#ef4444");
  const [colorName, setColorName] = useState("Красный / Qizil");
  const [material, setMaterial] = useState("PLA");
  const [grams, setGrams] = useState("");
  const [costPerGram, setCostPerGram] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const load = async () => {
    setLoading(true);
    try {
      const data = await adminApi.filaments();
      setSpools(Array.isArray(data) ? data : []);
    } catch (e: unknown) {
      notify(e instanceof Error ? e.message : "Ошибка загрузки склада", "err");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    if (!colorName.trim() || !material.trim() || !grams || !costPerGram) {
      notify("Заполните цвет, материал, вес и цену за 1г", "err");
      return;
    }
    setSubmitting(true);
    try {
      const res = await adminApi.createFilament({
        color: colorName.trim(),
        material: material.trim(),
        grams_total: Number(grams),
        grams_left: Number(grams),
        cost_per_gram: Number(costPerGram),
      });
      setGrams("");
      setCostPerGram("");
      notify(res.merged ? "Граммы прибавлены к существующей катушке" : "Катушка добавлена", "ok");
      await load();
    } catch (e: unknown) {
      notify(e instanceof Error ? e.message : "Ошибка сохранения", "err");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (deletingId !== null) return;
    setDeletingId(id);
    try { await adminApi.deleteFilament(id); notify("Катушка удалена", "ok"); await load(); }
    catch (e) { notify(e instanceof Error ? e.message : "Не удалось удалить катушку", "err"); }
    finally { setDeletingId(null); }
  };

  return (
    <div>
      <h1 style={{ margin: "0 0 20px", fontSize: 22, fontWeight: 700, color: "#111827" }}>Склад</h1>
      <form onSubmit={handleAdd} style={{ background: "#ffffff", border: "1px solid #e5e7eb", borderRadius: 10, padding: 16, marginBottom: 20 }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 10, marginBottom: 10 }}>
          <div>
            <div style={{ fontSize: 12, fontWeight: 600, marginBottom: 4 }}>Цвет</div>
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <input
                type="color"
                value={colorHex}
                disabled={submitting}
                onChange={(e) => {
                  setColorHex(e.target.value);
                  setColorName(translateColor(e.target.value));
                }}
                style={{ width: 42, height: 38, padding: 0, border: "1px solid #d1d5db", borderRadius: 6 }}
              />
              <input
                value={colorName}
                disabled={submitting}
                onChange={(e) => setColorName(e.target.value)}
                placeholder="Цвет"
                style={{ flex: 1, padding: "9px 10px", borderRadius: 8, border: "1px solid #d1d5db" }}
              />
            </div>
          </div>
          <div>
            <div style={{ fontSize: 12, fontWeight: 600, marginBottom: 4 }}>Материал</div>
            <select
              value={material}
              disabled={submitting}
              onChange={(e) => setMaterial(e.target.value)}
              style={{ width: "100%", padding: "10px 12px", borderRadius: 8, border: "1px solid #d1d5db", background: "#fff" }}
            >
              <option value="PLA">PLA</option>
              <option value="ABS">ABS</option>
              <option value="PETG">PETG</option>
            </select>
          </div>
          <div>
            <div style={{ fontSize: 12, fontWeight: 600, marginBottom: 4 }}>Вес (граммы)</div>
            <input
              type="number"
              value={grams}
              disabled={submitting}
              onChange={(e) => setGrams(e.target.value)}
              placeholder="Вес (граммы)"
              style={{ width: "100%", boxSizing: "border-box", padding: "10px 12px", borderRadius: 8, border: "1px solid #d1d5db" }}
            />
          </div>
          <div>
            <div style={{ fontSize: 12, fontWeight: 600, marginBottom: 4 }}>Цена за 1г (сум)</div>
            <input
              type="number"
              value={costPerGram}
              disabled={submitting}
              onChange={(e) => setCostPerGram(e.target.value)}
              placeholder="Цена за 1г (сум)"
              style={{ width: "100%", boxSizing: "border-box", padding: "10px 12px", borderRadius: 8, border: "1px solid #d1d5db" }}
            />
          </div>
        </div>
        <div style={{ fontSize: 12, color: "#4b5563", background: "#f9fafb", border: "1px solid #e5e7eb", borderRadius: 8, padding: "8px 12px", marginBottom: 12 }}>
          {MATERIAL_HINTS[material] || "Выберите материал для печати."}
        </div>
        <button
          type="submit"
          disabled={submitting}
          style={{
            padding: "10px 18px",
            borderRadius: 8,
            border: 0,
            background: submitting ? "#93c5fd" : "#2563eb",
            color: "#ffffff",
            fontWeight: 600,
            cursor: submitting ? "not-allowed" : "pointer",
          }}
        >
          {submitting ? "Загрузка..." : "Добавить катушку"}
        </button>
      </form>
      {loading ? (
        <Skeleton rows={3} height={46} />
      ) : (
        <div style={{ background: "#ffffff", border: "1px solid #e5e7eb", borderRadius: 10, overflow: "hidden" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ background: "#f9fafb", borderBottom: "1px solid #e5e7eb" }}>
                <th style={{ padding: "12px 16px", textAlign: "left", fontSize: 12, color: "#4b5563" }}>Цвет</th>
                <th style={{ padding: "12px 16px", textAlign: "left", fontSize: 12, color: "#4b5563" }}>Материал</th>
                <th style={{ padding: "12px 16px", textAlign: "left", fontSize: 12, color: "#4b5563" }}>Остаток (г)</th>
                <th style={{ padding: "12px 16px", textAlign: "left", fontSize: 12, color: "#4b5563" }}>Цена за 1г (сум)</th>
                <th style={{ padding: "12px 16px", textAlign: "right", fontSize: 12, color: "#4b5563" }}>Действие</th>
              </tr>
            </thead>
            <tbody>
              {spools.map((s) => (
                <tr key={s.id} style={{ borderTop: "1px solid #e5e7eb" }}>
                  <td style={{ padding: "12px 16px", fontWeight: 600 }}>{s.color}</td>
                  <td style={{ padding: "12px 16px" }}>{s.material}</td>
                  <td style={{ padding: "12px 16px", fontWeight: 600 }}>{s.grams_left} г</td>
                  <td style={{ padding: "12px 16px" }}>{Number(s.cost_per_gram || 0).toLocaleString("ru-RU")} сум</td>
                  <td style={{ padding: "12px 16px", textAlign: "right" }}><button type="button" disabled={deletingId !== null} onClick={() => void handleDelete(s.id)} style={{ padding: "7px 10px", border: "1px solid #f1d3d3", borderRadius: 8, background: "#fff", color: "#b33a3a", fontWeight: 650 }}>{deletingId === s.id ? "Загрузка..." : "Удалить"}</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
