"use client";

import { useState } from "react";
import Image from "next/image";
import { restaurantConfig } from "@/config/restaurant";

export function GoogleMap() {
  const [isLoaded, setIsLoaded] = useState<boolean>(false);

  // Zamalek, Nile Corniche, Cairo Google Maps embed URL
  const embedUrl = "https://maps.google.com/maps?q=30.0599,31.2223&t=&z=15&ie=UTF8&iwloc=&output=embed";

  return (
    <div className="space-y-4">
      
      {/* Map Container Card */}
      <div className="relative w-full h-[380px] sm:h-[450px] rounded-3xl overflow-hidden border border-border/80 bg-surface shadow-2xl">
        
        {isLoaded ? (
          <iframe
            src={embedUrl}
            title="خريطة موقع مطعم ميزون"
            loading="lazy"
            aria-label="خريطة التفاعل المباشر لموقع المطعم"
            className="w-full h-full border-0 rounded-3xl animate-in fade-in duration-500"
            allowFullScreen
          />
        ) : (
          /* Click-to-Load Performance Placeholder */
          <div className="relative w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-surface via-background to-surface">
            
            {/* Background Graphic */}
            <Image
              src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?q=80&w=1000&auto=format&fit=crop"
              alt="صورة تعبيرية لموقع مطعم ميزون على الخريطة"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center opacity-20 filter blur-xs"
            />

            {/* Overlay Content */}
            <div className="relative z-10 space-y-4 max-w-sm">
              <div className="w-14 h-14 rounded-2xl bg-primary/20 border border-primary/30 text-primary flex items-center justify-center mx-auto shadow-lg backdrop-blur-md">
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>

              <div className="space-y-1">
                <h3 className="text-lg font-bold text-foreground">موقع المطعم التفاعلي</h3>
                <p className="text-xs text-muted leading-relaxed">
                  {restaurantConfig.address}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setIsLoaded(true)}
                className="w-full px-6 py-3.5 rounded-xl text-sm font-bold bg-primary text-background hover:bg-primary/95 hover:shadow-lg hover:shadow-primary/20 transition-all duration-300 active:scale-[0.98] shadow-md"
              >
                عرض الخريطة التفاعلية
              </button>
            </div>

          </div>
        )}

      </div>

      {/* Get Directions External Button */}
      <div className="text-center sm:text-right">
        <a
          href={restaurantConfig.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center px-6 py-3 rounded-xl text-xs sm:text-sm font-bold bg-surface/80 hover:bg-surface text-foreground border border-border/80 hover:border-primary/50 transition-all backdrop-blur-sm active:scale-[0.98] space-x-2 space-x-reverse"
        >
          <span>افتح في تطبيق Google Maps للحصول على الاتجاهات</span>
          <span>↗</span>
        </a>
      </div>

    </div>
  );
}
