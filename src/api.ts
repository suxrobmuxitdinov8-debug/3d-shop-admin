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
  news: () => adminReq<any[]>("/api/admin/news"),
  createNews: (b: any) => adminReq<any>("/api/admin/news", { method: "POST", body: JSON.stringify(b) }),
  setStatus: (orders_open: boolean) => adminReq<{orders_open: boolean}>("/api/admin/store-status", { method: "POST", body: JSON.stringify({ orders_open }) }),
  analytics: () => adminReq<any>("/api/admin/analytics"),
};
