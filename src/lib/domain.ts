export const ORDER_STATUSES = ["NOUVELLE", "CONFIRMEE", "LIVREE", "ANNULEE"] as const;
export const TICKET_STATUSES = ["OUVERT", "EN_COURS", "RESOLU"] as const;
export const PRODUCT_CATEGORIES = ["YAOURT", "JUS", "SERVICE"] as const;

export type OrderStatus = (typeof ORDER_STATUSES)[number];
export type TicketStatus = (typeof TICKET_STATUSES)[number];
export type ProductCategory = (typeof PRODUCT_CATEGORIES)[number];

export type OrderableProduct = {
  id: string;
  name: string;
  price: number | null;
  unit?: string | null;
  category: ProductCategory | string;
};

export type SelectedOrderItem = {
  productId: string;
  name: string;
  price: number;
  quantity: number;
};

export function parseQuantity(value: unknown): number {
  if (typeof value !== "string" && typeof value !== "number") return 0;
  const raw = String(value).trim();
  if (!/^\d+$/.test(raw)) return 0;
  const quantity = Number(raw);
  if (!Number.isSafeInteger(quantity) || quantity <= 0) return 0;
  return Math.min(quantity, 999);
}

export function buildSelectedOrderItems(
  products: OrderableProduct[],
  quantities: Record<string, unknown>,
): SelectedOrderItem[] {
  return products.flatMap((product) => {
    const quantity = parseQuantity(quantities[product.id]);
    if (quantity === 0 || product.price === null || !Number.isSafeInteger(product.price) || product.price < 0) {
      return [];
    }
    return [{ productId: product.id, name: product.name, price: product.price, quantity }];
  });
}

export function calculateOrderTotal(items: Pick<SelectedOrderItem, "price" | "quantity">[]): number {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

export function isOrderStatus(value: string): value is OrderStatus {
  return (ORDER_STATUSES as readonly string[]).includes(value);
}

export function isTicketStatus(value: string): value is TicketStatus {
  return (TICKET_STATUSES as readonly string[]).includes(value);
}

export function isProductCategory(value: string): value is ProductCategory {
  return (PRODUCT_CATEGORIES as readonly string[]).includes(value);
}
