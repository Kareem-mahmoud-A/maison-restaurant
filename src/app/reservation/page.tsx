import type { Metadata } from "next";
import { ReservationForm } from "@/components/reservation";

export const metadata: Metadata = {
  title: "حجز طاولة مسبق",
  description:
    "احجز طاولتك المفضل في مطعم ميزون بسهولة. تعبئة نموذج الحجز أو التواصل المباشر عبر الواتساب لتأكيد الضيافة الخاصة.",
  alternates: {
    canonical: "/reservation",
  },
  openGraph: {
    title: "حجز طاولة مسبق | مطعم ميزون",
    description:
      "احجز طاولتك المفضلة في مطعم ميزون الفاخر بالزمالك. استمتع بأجواء استثنائية وأشهر الأطباق المبتكرة.",
    url: "/reservation",
    images: [
      {
        url: "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?q=80&w=1200&auto=format&fit=crop",
        width: 1200,
        height: 630,
        alt: "حجز طاولة في مطعم ميزون الفاخر",
      },
    ],
  },
};

export default function ReservationPage() {
  return (
    <div className="pt-24 pb-20 min-h-screen">
      
      {/* Header Banner */}
      <div className="bg-surface/50 border-b border-border/40 py-12 sm:py-16 mb-10 text-center">
        <div className="max-w-4xl mx-auto px-4 space-y-3">
          <span className="text-xs sm:text-sm font-semibold text-primary tracking-widest uppercase">
            حجز طاولتك
          </span>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-foreground tracking-tight">
            احجز طاولتك في ميزون
          </h1>
          <p className="text-sm sm:text-base text-muted max-w-2xl mx-auto leading-relaxed">
            استمتع بأجواء الضيافة الرفيعة والأطباق المبتكرة. قُم بتعبئة بيانات الحجز أدناه وسيتم التواصل معكم سريعا لتأكيد الموعد.
          </p>
        </div>
      </div>

      {/* Main Reservation Form Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ReservationForm />
      </div>

    </div>
  );
}
