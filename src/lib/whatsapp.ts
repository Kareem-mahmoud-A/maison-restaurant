import { restaurantConfig } from "@/config/restaurant";

export function createWhatsAppUrl(message: string): string {
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${restaurantConfig.whatsapp}?text=${encodedMessage}`;
}
