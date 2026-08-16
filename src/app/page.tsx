import type { Metadata } from "next";
import { restaurantConfig } from "@/config/restaurant";
import { Hero } from "@/components/hero";
import {
  TrustSection,
  AboutSection,
  ChefSection,
  TestimonialsSection,
  FAQSection,
} from "@/components/layout";
import { FeaturedMenu } from "@/components/menu";
import { GalleryPreview } from "@/components/gallery";
import { ReservationCTA } from "@/components/reservation";
import { ContactSection } from "@/components/contact";

export const metadata: Metadata = {
  title: "الرئيسية | مطعم ميزون الفاخر",
  description:
    "الموقع الرسمي لمطعم ميزون الفاخر بالزمالك، القاهرة - انغمس في تجربة طعام استثنائية تجمع بين المذاق الأصيل والتقديم الرفيع.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "مطعم ميزون | تجربة طعام فاخرة في القاهرة",
    description:
      "انغمس في تجربة طعام استثنائية تجمع بين المذاق الأصيل وأشهر الأطباق العالمية المبتكرة في أجواء دافئة مفعمة بالفخامة.",
    url: "/",
    images: [
      {
        url: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1200&auto=format&fit=crop",
        width: 1200,
        height: 630,
        alt: "مطعم ميزون الفاخر بالزمالك",
      },
    ],
  },
};

export default function HomePage() {
  // JSON-LD Structured Data for Restaurant Schema
  // Explicit Rule: aggregateRating is omitted to ensure authentic non-misleading structured data.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: "ميزون | Maison Fine Dining",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1200&auto=format&fit=crop",
    telephone: restaurantConfig.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: "شارع كورنيش النيل",
      addressLocality: "الزمالك",
      addressRegion: "القاهرة",
      addressCountry: "EG",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 30.0599,
      longitude: 31.2223,
    },
    url: process.env.NEXT_PUBLIC_SITE_URL || "https://maison-restaurant.vercel.app",
    priceRange: "$$$",
    servesCuisine: ["Middle Eastern", "International", "Italian", "Grill"],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Saturday",
          "Sunday",
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
        ],
        opens: "12:00",
        closes: "00:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Friday"],
        opens: "13:00",
        closes: "01:00",
      },
    ],
    acceptsReservations: "True",
  };

  return (
    <>
      {/* Schema.org Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Hero />
      <TrustSection />
      <FeaturedMenu />
      <AboutSection />
      <ChefSection />
      <GalleryPreview />
      <TestimonialsSection />
      <FAQSection />
      <ReservationCTA />
      <ContactSection />
    </>
  );
}
