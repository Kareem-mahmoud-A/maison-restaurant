export const NAV_LINKS = [
  { href: "/", label: "الرئيسية" },
  { href: "/menu", label: "قائمة الطعام" },
  { href: "/about", label: "عن المطعم" },
  { href: "/gallery", label: "معرض الصور" },
  { href: "/reservation", label: "الحجز" },
  { href: "/contact", label: "اتصل بنا" },
] as const;

export const MENU_CATEGORIES = [
  { id: "all", name: "الكل" },
  { id: "starters", name: "المقبلات" },
  { id: "salads", name: "السلطات" },
  { id: "mains", name: "الأطباق الرئيسية" },
  { id: "grills", name: "المشاوي" },
  { id: "pizza", name: "البيتزا" },
  { id: "burgers", name: "البرجر" },
  { id: "desserts", name: "الحلويات" },
  { id: "beverages", name: "المشروبات" },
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
