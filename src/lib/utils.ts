export function formatPrice(price: number, currency: string = "EGP"): string {
  return `${price.toLocaleString("en-US")} ${currency}`;
}

export function cn(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(" ");
}
