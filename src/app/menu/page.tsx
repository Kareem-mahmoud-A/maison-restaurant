import type { Metadata } from "next";
import { menuItems } from "@/data/menu";
import { MenuCategoryTabs } from "@/components/menu";

export const metadata: Metadata = {
  title: "Menu",
  description:
    "The full Maison menu: starters, salads, wagyu steak, grills, pizza, burgers, desserts and drinks.",
  alternates: {
    canonical: "/menu",
  },
  openGraph: {
    title: "Menu | Maison",
    description:
      "Starters, salads, mains, grills, pizza, burgers, desserts and drinks, all cooked to order.",
    url: "/menu",
    images: [
      {
        url: "https://images.unsplash.com/photo-1558030006-450675393462?q=80&w=1200&auto=format&fit=crop",
        width: 1200,
        height: 630,
        alt: "Dishes from the Maison menu",
      },
    ],
  },
};

export default function MenuPage() {
  return (
    <div className="pt-24 pb-20 min-h-screen">
      
      {/* Header Banner */}
      <div className="bg-surface/50 border-b border-border/40 py-12 sm:py-16 mb-10 text-center">
        <div className="max-w-4xl mx-auto px-4 space-y-3">
          <span className="text-xs sm:text-sm font-semibold text-primary tracking-widest uppercase">
            The Maison menu
          </span>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-foreground tracking-tight">
            Menu
          </h1>
          <p className="text-sm sm:text-base text-muted max-w-2xl mx-auto leading-relaxed">
            Forty-one dishes in one kitchen: mezze and salads to open, steak and grills from the fire, pizza and burgers from the oven, and desserts made that morning.
          </p>
        </div>
      </div>

      {/* Main Menu Tabs & Grid Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <MenuCategoryTabs items={menuItems} />
      </div>

    </div>
  );
}
