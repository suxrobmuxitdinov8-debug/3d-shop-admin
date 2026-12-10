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
  updateProduct: (id: number, b: any) => adminReq<any>(`/api/admin/products/${id}`, { method: "PUT", body: JSON.stringify(b) }),
  deleteProduct: (id: number) => adminReq<any>(`/api/admin/products/${id}`, { method: "DELETE" }),
  orders: () => adminReq<any[]>("/api/admin/orders"),
  updateOrder: (id: number, b: any) => adminReq<any>(`/api/admin/orders/${id}`, { method: "PUT", body: JSON.stringify(b) }),
  cancelOrder: (id: number) => adminReq(`/api/admin/orders/${id}/cancel`, { method: "PUT" }),
  users: () => adminReq<any[]>("/api/admin/users"),
  updateUser: (id: number, b: any) => adminReq(`/api/admin/users/${id}/rate`, { method: "POST", body: JSON.stringify(b) }),
  filaments: () => adminReq<any[]>("/api/admin/filaments"),
  createFilament: (b: any) => adminReq<any>("/api/admin/filaments", { method: "POST", body: JSON.stringify(b) }),
  deleteFilament: (id: number) => adminReq(`/api/admin/filaments/${id}`, { method: "DELETE" }),
  promos: () => adminReq<any[]>("/api/admin/promos"),
  createPromo: (b: any) => adminReq<any>("/api/admin/promos", { method: "POST", body: JSON.stringify(b) }),
  deletePromo: (id: number) => adminReq(`/api/admin/promos/${id}`, { method: "DELETE" }),
  news: () => adminReq<any[]>("/api/admin/news"),
  createNews: (b: any) => adminReq<any>("/api/admin/news", { method: "POST", body: JSON.stringify(b) }),
  deleteNews: (id: number) => adminReq(`/api/admin/news/${id}`, { method: "DELETE" }),
  getStatus: () => fetch(`${API}/api/products/meta/status`).then(r => r.json()),
  setStatus: (b: any) => adminReq("/api/admin/store-status", { method: "POST", body: JSON.stringify(b) }),
  dashboard: () => adminReq<any>("/api/admin/dashboard"),
  chart: () => adminReq<any[]>("/api/admin/chart"),
  analytics: () => adminReq<any>("/api/admin/analytics"),
};
