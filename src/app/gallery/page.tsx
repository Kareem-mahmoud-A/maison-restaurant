import type { Metadata } from "next";
import { galleryImages } from "@/data/gallery";
import { GalleryGrid } from "@/components/gallery";

export const metadata: Metadata = {
  title: "معرض الصور واللقطات الفاخرة",
  description:
    "تصفح معرض صور مطعم ميزون الفاخر بالزمالك. لقطات عالية الدقة للأطباق المبتكرة، صالات الطعام، فريق الطهاة، والتراس الخارجي.",
  alternates: {
    canonical: "/gallery",
  },
  openGraph: {
    title: "معرض الصور | مطعم ميزون الفاخر",
    description:
      "لقطات استثنائية تجسد أجواء الفخامة والطهي الرفيع داخل مطعم ميزون.",
    url: "/gallery",
    images: [
      {
        url: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1200&auto=format&fit=crop",
        width: 1200,
        height: 630,
        alt: "معرض صور مطعم ميزون الفاخر",
      },
    ],
  },
};

export default function GalleryPage() {
  return (
    <div className="pt-24 pb-20 min-h-screen">
      
      {/* Header Banner */}
      <div className="bg-surface/50 border-b border-border/40 py-12 sm:py-16 mb-10 text-center">
        <div className="max-w-4xl mx-auto px-4 space-y-3">
          <span className="text-xs sm:text-sm font-semibold text-primary tracking-widest uppercase">
            معرض ميزون
          </span>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-foreground tracking-tight">
            فنون الطهي وسحر الأجواء
          </h1>
          <p className="text-sm sm:text-base text-muted max-w-2xl mx-auto leading-relaxed">
            استمتع بتصفح أحدث لقطات أطباقنا الفاخرة، تصاميم الصالات الأنيقة، والأجواء الساحرة التي تنتظرك في ميزون.
          </p>
        </div>
      </div>

      {/* Main Interactive Gallery Grid with Lightbox */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <GalleryGrid images={galleryImages} />
      </div>

    </div>
  );
}
