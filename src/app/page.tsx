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
  title: "Home | Maison",
  description:
    "Maison, fine dining in Zamalek, Cairo: a room built for long dinners, with an Eastern kitchen and French technique.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Maison | Fine dining in Cairo",
    description:
      "An evening that pairs an old palate with modern technique, in a warm room on the Nile in Zamalek.",
    url: "/",
    images: [
      {
        url: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1200&auto=format&fit=crop",
        width: 1200,
        height: 630,
        alt: "Maison, Zamalek",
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
    name: "Maison Fine Dining",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1200&auto=format&fit=crop",
    telephone: restaurantConfig.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Nile Corniche",
      addressLocality: "Zamalek",
      addressRegion: "Cairo",
      addressCountry: "EG",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 30.0599,
      longitude: 31.2223,
    },
    url: process.env.NEXT_PUBLIC_SITE_URL || "https://kareem-mahmoud-a.github.io/maison-restaurant",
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
