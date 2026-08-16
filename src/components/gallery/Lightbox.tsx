"use client";

import { useEffect, useRef, useCallback, KeyboardEvent } from "react";
import Image from "next/image";
import { GalleryImage } from "@/types";

interface LightboxProps {
  images: GalleryImage[];
  currentIndex: number;
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

const CATEGORY_NAMES_MAP: Record<string, string> = {
  food: "الأطباق",
  interior: "الأجواء الداخلية",
  chef: "الشيف",
  customers: "الضيوف",
  exterior: "الواجهة الخارجية",
};

export function Lightbox({
  images,
  currentIndex,
  isOpen,
  onClose,
  onNavigate,
}: LightboxProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const currentImage = images[currentIndex];

  const handlePrev = useCallback(() => {
    onNavigate((currentIndex - 1 + images.length) % images.length);
  }, [currentIndex, images.length, onNavigate]);

  const handleNext = useCallback(() => {
    onNavigate((currentIndex + 1) % images.length);
  }, [currentIndex, images.length, onNavigate]);

  // Keyboard navigation & body scroll lock
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowLeft") {
        // RTL: ArrowLeft navigates to Next image
        handleNext();
      } else if (e.key === "ArrowRight") {
        // RTL: ArrowRight navigates to Previous image
        handlePrev();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    // Focus close button when lightbox opens
    setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 50);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, handleNext, handlePrev, onClose]);

  // Focus trap inside Modal
  const handleKeyDownFocusTrap = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "Tab" || !modalRef.current) return;

    const focusables = modalRef.current.querySelectorAll<HTMLElement>(
      'button:not([disabled]), [tabindex]:not([tabindex="-1"])'
    );
    if (focusables.length === 0) return;

    const first = focusables[0];
    const last = focusables[focusables.length - 1];

    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  if (!isOpen || !currentImage) return null;

  return (
    <div
      ref={modalRef}
      role="dialog"
      aria-modal="true"
      aria-label={`عرض الصورة: ${currentImage.alt}`}
      onKeyDown={handleKeyDownFocusTrap}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex flex-col justify-between p-4 sm:p-6 animate-in fade-in duration-300"
    >
      {/* Top Action Bar */}
      <div className="flex items-center justify-between text-white border-b border-white/10 pb-4 z-10">
        <div className="flex items-center space-x-3 space-x-reverse text-xs sm:text-sm font-semibold">
          <span className="px-3 py-1 rounded-full bg-primary/20 text-primary border border-primary/30">
            {CATEGORY_NAMES_MAP[currentImage.category] || currentImage.category}
          </span>
          <span className="text-white/70">
            {currentIndex + 1} من {images.length}
          </span>
        </div>

        <button
          ref={closeButtonRef}
          onClick={onClose}
          aria-label="إغلاق المعرض"
          className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      {/* Main Image Container with Nav Buttons */}
      <div className="relative flex-1 flex items-center justify-center my-4 select-none">
        
        {/* Previous Button (Right arrow in RTL) */}
        <button
          onClick={handlePrev}
          aria-label="الصورة السابقة"
          className="absolute right-2 sm:right-6 z-20 p-3 rounded-full bg-black/50 hover:bg-primary text-white hover:text-background border border-white/20 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary active:scale-95"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
          </svg>
        </button>

        {/* High Resolution Image Display */}
        <div className="relative max-w-5xl w-full h-[65vh] sm:h-[75vh] rounded-2xl overflow-hidden shadow-2xl">
          <Image
            src={currentImage.src}
            alt={currentImage.alt}
            fill
            sizes="100vw"
            className="object-contain object-center"
            priority
          />
        </div>

        {/* Next Button (Left arrow in RTL) */}
        <button
          onClick={handleNext}
          aria-label="الصورة التالية"
          className="absolute left-2 sm:left-6 z-20 p-3 rounded-full bg-black/50 hover:bg-primary text-white hover:text-background border border-white/20 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary active:scale-95"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
          </svg>
        </button>

      </div>

      {/* Bottom Caption Bar */}
      <div className="text-center text-white/90 text-sm sm:text-base font-medium py-3 border-t border-white/10">
        <p>{currentImage.alt}</p>
      </div>
    </div>
  );
}
