export default function Spinner({ size = 16, color = "#ffffff" }: any) {
  return <span style={{ display: "inline-block", width: size, height: size, border: `2px solid ${color}`, borderTopColor: "transparent", borderRadius: "50%", verticalAlign: "middle", marginRight: 6, animation: "spin 1s linear infinite" }} />;
}
