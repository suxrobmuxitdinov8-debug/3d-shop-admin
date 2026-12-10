import { useEffect, useState } from "react";
import { adminApi } from "../api";
export default function Analytics() {
  const [data, setData] = useState<any[]>([]);
  useEffect(() => { adminApi.chart().then(setData).catch(()=>{}); }, []);
  return (
    <div>
      <h1 style={{ marginBottom: 20 }}>Аналитика</h1>
      <div style={{ background: "#fff", padding: 20, borderRadius: 12 }}>
        <h3>Выручка за 7 дней</h3>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 8, height: 200, marginTop: 20 }}>
          {data.map((d, i) => (
            <div key={i} style={{ flex: 1, background: "#4f46e5", height: `${Math.min(100, (d.value / Math.max(...data.map((x:any) => x.value || 1))) * 100)}%`, borderRadius: 4, minHeight: 4 }} title={`${d.date}: ${d.value}`} />
          ))}
        </div>
      </div>
    </div>
  );
}
