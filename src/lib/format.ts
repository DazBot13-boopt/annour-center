export function formatPrice(price: number): string {
  return `${new Intl.NumberFormat("fr-FR").format(price)} F`;
}

export const WHATSAPP_NUMBER = "22997947067";

export function whatsappLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
