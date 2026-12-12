import type { CrmUser, Filament, NewsItem, Order, Product, PromoCode, StoreSetting } from "./types";
const API_BASE = "https://threed-shop-backend.onrender.com";
function getSecret(): string { return localStorage.getItem("adminSecret") || ""; }
async function req<T>(path: string, init: RequestInit = {}): Promise<T> {
  const isFormData = typeof FormData !== "undefined" && init.body instanceof FormData;
  const headers: Record<string, string> = { "X-Admin-Secret": getSecret(), ...(isFormData ? {} : { "Content-Type": "application/json" }), ...(init.headers as Record<string, string> | undefined) };
  const controller = new AbortController();
  // The backend can take a while to wake after inactivity; don't abort news/settings writes early.
  const timeout = window.setTimeout(() => controller.abort(), 60000);
  let res: Response;
  try {
    res = await fetch(`${API_BASE}${path}`, { ...init, headers, signal: controller.signal });
  } catch (error) {
    if (controller.signal.aborted) throw new Error("Сервер долго не отвечает. Нажмите «Обновить» через минуту.");
    throw new Error("Не удалось связаться с сервером. Проверьте подключение и попробуйте ещё раз.");
  } finally {
    window.clearTimeout(timeout);
  }
  if (res.status === 401 || res.status === 403) { localStorage.removeItem("adminSecret"); window.location.reload(); throw new Error("Ошибка авторизации"); }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data?.detail || `Ошибка (${res.status})`);
  return data as T;
}
export const adminApi = {
  products: () => req<Product[]>("/api/admin/products"),
  createProduct: (payload: Omit<Product, "id">) => req<Product>("/api/admin/products", { method: "POST", body: JSON.stringify(payload) }),
  updateProduct: (id: number, payload: Omit<Product, "id">) => req<Product>(`/api/admin/products/${id}`, { method: "PUT", body: JSON.stringify(payload) }),
  deleteProduct: (id: number) => req<{ ok: boolean }>(`/api/admin/products/${id}`, { method: "DELETE" }),
  uploadImage: async (file: File): Promise<string> => { const fd = new FormData(); fd.append("file", file); const out = await req<{ url: string }>("/api/admin/products/upload", { method: "POST", body: fd }); return out.url; },
  orders: () => req<Order[]>("/api/admin/orders"),
  updateOrder: (id: number, payload: { status?: string; print_cost?: number; priority?: string }) => req<{ ok: boolean }>(`/api/admin/orders/${id}`, { method: "PUT", body: JSON.stringify(payload) }),
  cancelOrder: (id: number) => req<{ ok: boolean }>(`/api/admin/orders/${id}/cancel`, { method: "PUT" }),
  users: () => req<CrmUser[]>("/api/admin/users"),
  clearOrderHistory: () => req<{ ok: boolean; deleted_orders: number }>("/api/admin/maintenance/order-history", { method: "POST", body: JSON.stringify({ confirmation: "CLEAR_ORDER_HISTORY" }) }),
  clearCustomers: () => req<{ ok: boolean; deleted_customers: number; deleted_orders: number }>("/api/admin/maintenance/customers", { method: "POST", body: JSON.stringify({ confirmation: "DELETE_CUSTOMERS_AND_ORDERS" }) }),
  updateUser: (id: number, payload: { rating?: number; notes?: string; tags?: string }) => req<{ ok: boolean }>(`/api/admin/users/${id}`, { method: "PUT", body: JSON.stringify(payload) }),
  filaments: () => req<Filament[]>("/api/admin/filaments"),
  createFilament: (payload: { color: string; material: string; grams_total: number; grams_left: number; cost_per_gram: number }) => req<{ merged: boolean; filament: Filament }>("/api/admin/filaments", { method: "POST", body: JSON.stringify(payload) }),
  deleteFilament: (id: number) => req<{ ok: boolean }>(`/api/admin/filaments/${id}`, { method: "DELETE" }),
  promos: () => req<PromoCode[]>("/api/admin/promos"),
  createPromo: (payload: { code: string; discount_percent: number; max_uses: number }) => req<PromoCode>("/api/admin/promos", { method: "POST", body: JSON.stringify(payload) }),
  updatePromo: (id: number, payload: { code: string; discount_percent: number; max_uses: number }) => req<PromoCode>(`/api/admin/promos/${id}`, { method: "PUT", body: JSON.stringify(payload) }),
  deletePromo: (id: number) => req<{ ok: boolean }>(`/api/admin/promos/${id}`, { method: "DELETE" }),
  news: () => req<NewsItem[]>("/api/admin/news"),
  publishedNews: () => req<NewsItem[]>("/api/products/meta/news"),
  createNews: (payload: { title: string; body: string; is_published: boolean }) => req<NewsItem>("/api/admin/news", { method: "POST", body: JSON.stringify(payload) }),
  updateNews: (id: number, payload: { title: string; body: string; is_published: boolean }) => req<NewsItem>(`/api/admin/news/${id}`, { method: "PUT", body: JSON.stringify(payload) }),
  deleteNews: (id: number) => req<{ ok: boolean }>(`/api/admin/news/${id}`, { method: "DELETE" }),
  getSettings: () => req<StoreSetting>("/api/admin/settings"),
  updateSettings: (payload: StoreSetting) => req<StoreSetting>("/api/admin/settings", { method: "PUT", body: JSON.stringify(payload) }),
  dashboard: () => req<Record<string, number>>("/api/admin/dashboard"),
  analytics: () => req<{ total_orders: number; total_revenue: number; new_orders: number; top_products: Array<{ id: number; title: string; sales: number; currency: string }> }>("/api/admin/analytics"),
  chart: () => req<Array<{ date: string; revenue: number }>>("/api/admin/chart"),
  exportOrders: async (): Promise<Blob> => { const controller = new AbortController(); const timer = window.setTimeout(() => controller.abort(), 20000); try { const response = await fetch(`${API_BASE}/api/admin/export/orders`, { headers: { "X-Admin-Secret": getSecret() }, signal: controller.signal }); if (!response.ok) { const body = await response.json().catch(() => ({})); throw new Error(body?.detail || `Ошибка (${response.status})`); } return await response.blob(); } finally { window.clearTimeout(timer); } },
};
