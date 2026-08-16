import type { Metadata } from "next";
import { AboutSection } from "@/components/layout";

export const metadata: Metadata = {
  title: "قصتنا وعراقتنا",
  description:
    "تعرف على قصة تأسيس مطعم ميزون منذ 2016، رؤيتنا في دمج الأصالة بالابتكار، وفريق الطهاة المحترفين المكرسين لتقديم تجربة طعام استثنائية.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "قصتنا وعراقتنا | مطعم ميزون",
    description:
      "تاريخ ميزون وفلسفتنا في ابتكار تجارب طعام تلامس الحواس وتدوم في الذاكرة بأرقى معايير الضيافة.",
    url: "/about",
    images: [
      {
        url: "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?q=80&w=1200&auto=format&fit=crop",
        width: 1200,
        height: 630,
        alt: "قصة وعراقة مطعم ميزون",
      },
    ],
  },
};

export default function AboutPage() {
  return (
    <div className="pt-24 pb-16 min-h-screen">
      {/* Page Header Banner */}
      <div className="bg-surface/50 border-b border-border/40 py-12 mb-8 text-center">
        <div className="max-w-4xl mx-auto px-4">
          <span className="text-xs font-semibold text-primary tracking-widest uppercase">
            عن ميزون
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-foreground mt-2">
            عراقة الضيافة وأصالة المذاق
          </h1>
        </div>
      </div>

      {/* Story Section Component */}
      <AboutSection />
    </div>
  );
}
