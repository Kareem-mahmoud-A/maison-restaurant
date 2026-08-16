import Image from "next/image";
import Link from "next/link";
import { galleryImages } from "@/data/gallery";

export function GalleryPreview() {
  // Select first 7 curated images for homepage bento preview
  const previewImages = galleryImages.slice(0, 7);

  return (
    <section className="py-16 sm:py-24 bg-surface/30 relative z-10 border-t border-border/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16 space-y-2">
          <span className="text-xs sm:text-sm font-semibold text-primary tracking-widest uppercase">
            معرض الصور
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground tracking-tight">
            لمحة من أجوائنا
          </h2>
          <p className="text-sm sm:text-base text-muted font-normal leading-relaxed">
            استمتع بمشاهدة أجوائنا الساحرة، تفاصيل الديكور الراقية، ولحظات الطهي المميزة في ميزون.
          </p>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 auto-rows-[220px] sm:auto-rows-[240px]">
          {previewImages.map((image, index) => {
            // Give first image 2x2 span for Bento feature effect
            const isLarge = index === 0;

            return (
              <div
                key={image.id}
                className={`relative overflow-hidden rounded-2xl border border-border/60 shadow-lg group bg-surface ${
                  isLarge
                    ? "sm:col-span-2 sm:row-span-2 min-h-[300px] sm:min-h-[490px]"
                    : "col-span-1 row-span-1"
                }`}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes={
                    isLarge
                      ? "(max-width: 768px) 100vw, 50vw"
                      : "(max-width: 768px) 50vw, 25vw"
                  }
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                  loading="lazy"
                />

                {/* Subtle Hover Gradient & Caption Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                  <span className="text-[10px] font-semibold text-primary uppercase tracking-wider mb-0.5">
                    {image.category}
                  </span>
                  <p className="text-xs sm:text-sm font-medium text-foreground line-clamp-1">
                    {image.alt}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA Button */}
        <div className="mt-12 sm:mt-16 text-center">
          <Link
            href="/gallery"
            className="inline-flex items-center justify-center px-8 py-3.5 rounded-xl text-base font-bold bg-surface hover:bg-surface/80 text-foreground border border-border/80 hover:border-primary/50 transition-all duration-300 shadow-md active:scale-[0.98]"
          >
            استكشف المعرض الكامل
          </Link>
        </div>

      </div>
    </section>
  );
}
