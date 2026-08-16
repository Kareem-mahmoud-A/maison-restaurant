import type { Metadata } from "next";
import { menuItems } from "@/data/menu";
import { MenuCategoryTabs } from "@/components/menu";

export const metadata: Metadata = {
  title: "قائمة الطعام الفاخرة",
  description:
    "استكشف قائمة طعام مطعم ميزون الفاخرة التي تضم 40 طبقاً من الأطباق الرئيسية، واغيو ستيك، المشاوي، البيتزا، البرجر، والحلويات المبتكرة.",
  alternates: {
    canonical: "/menu",
  },
  openGraph: {
    title: "قائمة الطعام الفاخرة | مطعم ميزون",
    description:
      "استكشف تشكيلتنا الواسعة من الأطباق المبتكرة والمقبلات الفاخرة والمأكولات المجهزة بشغف وحرفية عالية.",
    url: "/menu",
    images: [
      {
        url: "https://images.unsplash.com/photo-1558030006-450675393462?q=80&w=1200&auto=format&fit=crop",
        width: 1200,
        height: 630,
        alt: "أطباق قائمة طعام ميزون الفاخرة",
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
            قائمة طعام ميزون
          </span>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-foreground tracking-tight">
            قائمة الطعام الفاخرة
          </h1>
          <p className="text-sm sm:text-base text-muted max-w-2xl mx-auto leading-relaxed">
            انغمس في رحلة حسية فريدة تضم أنقى الأطباق المبتكرة، المشاوي الفاخرة، والحلويات الاستثنائية التي يُعدها طهاتنا بشغف وحرفية.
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
