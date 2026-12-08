const API = import.meta.env.VITE_API_BASE;
const getKey = () => localStorage.getItem("adminSecret") || "";
export async function adminReq<T>(path: string, opts: RequestInit = {}): Promise<T> {
  const r = await fetch(`${API}${path}`, { ...opts, headers: { "Content-Type": "application/json", "X-Admin-Secret": getKey(), ...(opts.headers || {}) } });
  if (!r.ok) throw new Error(await r.text());
  return r.json();
}
export const adminApi = {
  products: () => adminReq<any[]>("/api/admin/products"),
  createProduct: (b: any) => adminReq<any>("/api/admin/products", { method: "POST", body: JSON.stringify(b) }),
  deleteProduct: (id: number) => adminReq<any>(`/api/admin/products/${id}`, { method: "DELETE" }),
  news: () => adminReq<any[]>("/api/admin/news"),
  createNews: (b: any) => adminReq<any>("/api/admin/news", { method: "POST", body: JSON.stringify(b) }),
  orders: () => adminReq<any[]>("/api/admin/orders"),
  cancelOrder: (id: number) => adminReq(`/api/admin/orders/${id}/cancel`, { method: "PUT" }),
  users: () => adminReq<any[]>("/api/admin/users"),
  rateUser: (id: number, rating: number) => adminReq(`/api/admin/users/${id}/rate`, { method: "POST", body: JSON.stringify({ rating }) }),
  getStatus: () => fetch(`${API}/api/products/meta/status`).then(r => r.json()),
  setStatus: (orders_open: boolean, available_colors: string) => adminReq("/api/admin/store-status", { method: "POST", body: JSON.stringify({ orders_open, available_colors }) }),
  dashboard: () => adminReq<any>("/api/admin/dashboard"),
  analytics: () => adminReq<any>("/api/admin/analytics"),
  chart: () => adminReq<any[]>("/api/admin/chart"),
  exportOrders: () => `${API}/api/admin/export/orders`
};
