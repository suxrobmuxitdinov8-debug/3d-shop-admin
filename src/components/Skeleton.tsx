export default function Skeleton({ rows = 4, height = 44 }: { rows?: number; height?: number }) {
  return (<div style={{ display: "flex", flexDirection: "column", gap: 10 }}>{Array.from({ length: rows }).map((_, idx) => (<div key={idx} style={{ height, width: "100%", borderRadius: 8, background: "#f3f4f6", border: "1px solid #e5e7eb" }} />))}</div>);
}
