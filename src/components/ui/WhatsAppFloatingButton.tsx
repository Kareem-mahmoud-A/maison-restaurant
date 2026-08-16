"use client";

import { useState } from "react";
import { createWhatsAppUrl } from "@/lib/whatsapp";

export function WhatsAppFloatingButton() {
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const whatsappUrl = createWhatsAppUrl("مرحباً، أريد التواصل والاستفسار من موقع مطعم ميزون");

  return (
    <div className="fixed bottom-6 left-6 z-40 flex items-center space-x-3 space-x-reverse">
      
      {/* Hover Tooltip Box */}
      <div
        className={`hidden sm:block px-3.5 py-2 rounded-xl bg-surface/95 border border-border/80 text-foreground text-xs font-bold shadow-xl backdrop-blur-md transition-all duration-300 pointer-events-none ${
          isHovered
            ? "opacity-100 translate-x-0"
            : "opacity-0 translate-x-2"
        }`}
      >
        <span>تواصل معنا مباشرة عبر الواتساب</span>
      </div>

      {/* Floating Action Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="تواصل معنا عبر الواتساب"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="w-14 h-14 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white shadow-xl shadow-emerald-500/25 flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95 border-2 border-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
      >
        {/* WhatsApp Icon */}
        <svg
          className="w-7 h-7 fill-current"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c0-5.445 4.43-9.875 9.877-9.875 2.637 0 5.116 1.028 6.98 2.894 1.864 1.865 2.89 4.344 2.889 6.983 0 5.447-4.431 9.878-9.88 9.878m0-18.064c-5.918 0-10.734 4.816-10.734 10.734 0 1.892.494 3.739 1.433 5.367l-1.523 5.56 5.69-1.492c1.57.857 3.344 1.309 5.129 1.31h.005c5.917 0 10.733-4.816 10.734-10.735 0-2.865-1.116-5.558-3.143-7.586-2.027-2.028-4.72-3.143-7.591-3.143" />
        </svg>
      </a>

    </div>
  );
}
