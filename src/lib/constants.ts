export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/about", label: "About" },
  { href: "/gallery", label: "Gallery" },
  { href: "/reservation", label: "Reservations" },
  { href: "/contact", label: "Contact" },
] as const;

export const MENU_CATEGORIES = [
  { id: "all", name: "All" },
  { id: "starters", name: "Starters" },
  { id: "salads", name: "Salads" },
  { id: "mains", name: "Mains" },
  { id: "grills", name: "Grills" },
  { id: "pizza", name: "Pizza" },
  { id: "burgers", name: "Burgers" },
  { id: "desserts", name: "Desserts" },
  { id: "beverages", name: "Beverages" },
] as const;

export const UI_TRANSITIONS = {
  fast: "200ms",
  normal: "300ms",
  slow: "400ms",
} as const;

export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  "2xl": 1536,
} as const;

export const NAVBAR_HEIGHT = 80; // in px
