"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import { GalleryImage } from "@/types";

const DynamicLightbox = dynamic(
  () => import("./Lightbox").then((mod) => mod.Lightbox),
  { ssr: false }
);

interface GalleryGridProps {
  images: GalleryImage[];
}

const CATEGORY_FILTERS = [
  { id: "all", label: "الكل" },
  { id: "food", label: "الأطباق" },
  { id: "interior", label: "الأجواء الداخلية" },
  { id: "chef", label: "الشيف" },
  { id: "customers", label: "الضيوف" },
  { id: "exterior", label: "الواجهة الخارجية" },
] as const;

export function GalleryGrid({ images }: GalleryGridProps) {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [lightboxOpen, setLightboxOpen] = useState<boolean>(false);
  const [lightboxIndex, setLightboxIndex] = useState<number>(0);

  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const lastTriggerIndex = useRef<number | null>(null);

  // Filter images based on selected category
  const filteredImages =
    activeCategory === "all"
      ? images
      : images.filter((img) => img.category === activeCategory);

  // Open Lightbox and save originating button index for focus restoration
  const handleOpenLightbox = (index: number) => {
    lastTriggerIndex.current = index;
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  // Close Lightbox and restore focus to originating button
  const handleCloseLightbox = () => {
    setLightboxOpen(false);
    if (lastTriggerIndex.current !== null) {
      setTimeout(() => {
        buttonRefs.current[lastTriggerIndex.current || 0]?.focus();
      }, 50);
    }
  };

  return (
    <div className="space-y-10">
      
      {/* Category Filter Tabs */}
      <div className="flex items-center justify-center overflow-x-auto pb-2 scrollbar-none">
        <div className="inline-flex items-center p-1.5 rounded-2xl bg-surface/90 border border-border/80 shadow-inner space-x-1.5 space-x-reverse min-w-max">
          {CATEGORY_FILTERS.map((cat) => {
            const isActive = activeCategory === cat.id;

            return (
              <button
                key={cat.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all duration-300 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                  isActive
                    ? "bg-primary text-background shadow-md shadow-primary/20 scale-[1.02]"
                    : "text-muted hover:text-foreground hover:bg-background/50"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Counter Info */}
      <div className="flex items-center justify-between px-2 text-xs sm:text-sm text-muted border-b border-border/40 pb-4">
        <span>
          عرض <strong className="text-primary font-bold">{filteredImages.length}</strong> صورة
        </span>
        <span className="hidden sm:inline">
          {activeCategory === "all"
            ? "جميع المعروضات"
            : `فئة: ${
                CATEGORY_FILTERS.find((c) => c.id === activeCategory)?.label
              }`}
        </span>
      </div>

      {/* Bento / Grid Gallery Items */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 auto-rows-[220px] sm:auto-rows-[250px]">
        {filteredImages.map((image, idx) => {
          // Bento feature spans for dynamic luxury layout
          const isFeatured = idx % 5 === 0;

          return (
            <button
              key={image.id}
              ref={(el) => {
                buttonRefs.current[idx] = el;
              }}
              type="button"
              onClick={() => handleOpenLightbox(idx)}
              aria-label={`فتح صورة: ${image.alt}`}
              className={`relative overflow-hidden rounded-2xl border border-border/60 shadow-lg group bg-surface text-right focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                isFeatured
                  ? "sm:col-span-2 sm:row-span-2 min-h-[300px] sm:min-h-[510px]"
                  : "col-span-1 row-span-1"
              }`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes={
                  isFeatured
                    ? "(max-width: 768px) 100vw, 50vw"
                    : "(max-width: 768px) 50vw, 25vw"
                }
                className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                loading="lazy"
              />

              {/* Hover Zoom Icon & Caption Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-4">
                <div className="flex justify-end">
                  <span className="p-2 rounded-full bg-primary/20 backdrop-blur-md border border-primary/30 text-primary">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m3-3H7" />
                    </svg>
                  </span>
                </div>

                <div>
                  <span className="text-[10px] font-semibold text-primary uppercase tracking-wider block">
                    {CATEGORY_FILTERS.find((c) => c.id === image.category)?.label || image.category}
                  </span>
                  <p className="text-xs sm:text-sm font-medium text-foreground line-clamp-1">
                    {image.alt}
                  </p>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Dynamically Loaded Lightbox Component */}
      {lightboxOpen && (
        <DynamicLightbox
          images={filteredImages}
          currentIndex={lightboxIndex}
          isOpen={lightboxOpen}
          onClose={handleCloseLightbox}
          onNavigate={(newIndex) => setLightboxIndex(newIndex)}
        />
      )}

    </div>
  );
}
