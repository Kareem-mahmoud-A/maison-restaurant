export function formatPrice(price: number, currency: string = "ج.م"): string {
  return `${price.toLocaleString("ar-EG")} ${currency}`;
}

export function cn(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(" ");
}
