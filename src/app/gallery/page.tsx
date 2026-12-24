import type { Metadata } from "next";
import { galleryImages } from "@/data/gallery";
import { GalleryGrid } from "@/components/gallery";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Photographs of Maison in Zamalek: the dishes, the rooms, the kitchen team and the terrace.",
  alternates: {
    canonical: "/gallery",
  },
  openGraph: {
    title: "Gallery | Maison",
    description:
      "The room, the plates and the light, as they are on a normal evening.",
    url: "/gallery",
    images: [
      {
        url: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1200&auto=format&fit=crop",
        width: 1200,
        height: 630,
        alt: "The Maison gallery",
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
            The Maison gallery
          </span>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-foreground tracking-tight">
            The plates, and the room they arrive in
          </h1>
          <p className="text-sm sm:text-base text-muted max-w-2xl mx-auto leading-relaxed">
            The dishes, the dining rooms, the kitchen at work and the terrace at night. Every photograph here is of this room.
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
