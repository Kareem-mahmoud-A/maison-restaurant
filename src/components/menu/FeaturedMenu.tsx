import Link from "next/link";
import { menuItems } from "@/data/menu";
import { MenuCard } from "./MenuCard";

export function FeaturedMenu() {
  const featuredItems = menuItems.filter((item) => item.featured);

  return (
    <section className="py-16 sm:py-24 bg-background relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16 space-y-3">
          <span className="text-xs sm:text-sm font-semibold text-primary tracking-widest uppercase">
            قائمة الطعام
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground tracking-tight">
            اختياراتنا المميزة
          </h2>
          <p className="text-sm sm:text-base text-muted font-normal leading-relaxed">
            تذوق أشهر أطباقنا الفاخرة المعدة يدويًا بأيدي أمهر الطهاة لتقديم تجربة طعام تليق بضيوفنا.
          </p>
        </div>

        {/* Grid Layout (1 col Mobile, 2 cols Tablet, 3 cols Desktop) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {featuredItems.map((item) => (
            <MenuCard key={item.id} item={item} />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 sm:mt-16 text-center">
          <Link
            href="/menu"
            className="inline-flex items-center justify-center px-8 py-3.5 rounded-xl text-base font-bold bg-surface hover:bg-surface/80 text-foreground border border-border/80 hover:border-primary/50 transition-all duration-300 shadow-md active:scale-[0.98]"
          >
            استكشف القائمة الكاملة
          </Link>
        </div>

      </div>
    </section>
  );
}
