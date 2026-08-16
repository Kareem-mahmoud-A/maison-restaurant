import type { Metadata } from "next";
import { ContactInfo, GoogleMap } from "@/components/contact";

export const metadata: Metadata = {
  title: "تواصل معنا وخريطة الموقع",
  description:
    "تواصل مع مطعم ميزون عبر الهاتف، الواتساب، أو زيارة موقعنا بالزمالك القاهرة. خريطة تفاعلية ومواعيد العمل الرسمية.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "تواصل معنا والموقع | مطعم ميزون",
    description:
      "معلومات التواصل المباشرة وخريطة موقع مطعم ميزون الفاخر في كورنيش النيل، الزمالك، القاهرة.",
    url: "/contact",
    images: [
      {
        url: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=1200&auto=format&fit=crop",
        width: 1200,
        height: 630,
        alt: "موقع وقنوات تواصل مطعم ميزون",
      },
    ],
  },
};

export default function ContactPage() {
  return (
    <div className="pt-24 pb-20 min-h-screen">
      
      {/* Header Banner */}
      <div className="bg-surface/50 border-b border-border/40 py-12 sm:py-16 mb-10 text-center">
        <div className="max-w-4xl mx-auto px-4 space-y-3">
          <span className="text-xs sm:text-sm font-semibold text-primary tracking-widest uppercase">
            قنوات التواصل والموقع
          </span>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-foreground tracking-tight">
            تواصل معنا وزرنا
          </h1>
          <p className="text-sm sm:text-base text-muted max-w-2xl mx-auto leading-relaxed">
            يسعدنا دائماً الإجابة على استفساراتكم وتنسيق زيارتكم القادمة لمطعم ميزون في كورنيش النيل، الزمالك.
          </p>
        </div>
      </div>

      {/* Main Two-Column Layout Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Contact Info Column (5 cols on Desktop) */}
          <div className="lg:col-span-5">
            <ContactInfo />
          </div>

          {/* Interactive Google Maps Column (7 cols on Desktop) */}
          <div className="lg:col-span-7">
            <GoogleMap />
          </div>

        </div>
      </div>

    </div>
  );
}
