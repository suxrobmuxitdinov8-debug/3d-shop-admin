export type OrderStatusType = "new" | "confirmed" | "printing" | "shipped" | "done" | "cancelled";
export interface Product { id: number; title: string; price: number; image_url: string; creality_url: string; stock: number; weight_grams: number; }
export interface OrderItem { id: number; product_id: number | null; quantity: number; price: number; }
export interface Order { id: number; user_id: number | null; status: OrderStatusType; total: number; contact_name: string; contact_phone: string; address: string; custom_url: string; custom_weight: number; custom_color: string; print_cost: number; priority: string; promo_code: string; created_at: string; items: OrderItem[]; }
export interface CrmUser { id: number; telegram_id: number; username: string | null; first_name: string | null; created_at: string; rating: number; notes: string; tags: string; orders_count: number; cancelled_count: number; promos_count: number; total_spent: number; }
export interface Filament { id: number; color: string; material: string; grams_total: number; grams_left: number; cost_per_gram: number; }
export interface PromoCode { id: number; code: string; discount_percent: number; max_uses: number; current_uses: number; }
export interface NewsItem { id: number; title: string; body: string; is_published: boolean; }
export interface StoreSetting { orders_open: boolean; cost_per_gram: number; banner_text: string; banner_image: string; banner_active: boolean; }
