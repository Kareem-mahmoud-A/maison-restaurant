"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { restaurantConfig } from "@/config/restaurant";

type NavLinkItem = {
  readonly href: string;
  readonly label: string;
};

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  navLinks: readonly NavLinkItem[];
  currentPath: string;
}

export function MobileMenu({
  isOpen,
  onClose,
  navLinks,
  currentPath,
}: MobileMenuProps) {
  const menuRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // Close on Escape key press & handle body scroll lock
  useEffect(() => {

    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    // Focus close button on open
    setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 50);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  // Handle focus trap inside modal dialog
  const handleKeyDownFocusTrap = (e: React.KeyboardEvent) => {
    if (e.key !== "Tab" || !menuRef.current) return;

    const focusableElements = menuRef.current.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
    );
    if (focusableElements.length === 0) return;

    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    if (e.shiftKey && document.activeElement === firstElement) {
      e.preventDefault();
      lastElement.focus();
    } else if (!e.shiftKey && document.activeElement === lastElement) {
      e.preventDefault();
      firstElement.focus();
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 md:hidden flex flex-col bg-background/98 backdrop-blur-2xl transition-all duration-300 animate-in fade-in"
      role="dialog"
      aria-modal="true"
      aria-label="قائمة التنقل الرئيسي"
      ref={menuRef}
      onKeyDown={handleKeyDownFocusTrap}
    >
      {/* Top Bar inside Drawer */}
      <div className="flex items-center justify-between px-6 py-5 border-b border-border">
        <Link href="/" onClick={onClose} className="flex flex-col">
          <span className="text-xl font-bold tracking-wider text-foreground">
            MAISON
          </span>
          <span className="text-[10px] text-primary tracking-widest -mt-1 font-semibold">
            FINE DINING
          </span>
        </Link>

        <button
          ref={closeButtonRef}
          onClick={onClose}
          aria-label="إغلاق القائمة"
          className="p-2 rounded-lg text-muted hover:text-foreground hover:bg-surface transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      </div>

      {/* Nav Links */}
      <nav className="flex-1 flex flex-col justify-center px-8 py-6 space-y-5 overflow-y-auto">
        {navLinks.map((link) => {
          const isActive =
            link.href === "/"
              ? currentPath === "/"
              : currentPath.startsWith(link.href);

          return (
            <Link
              key={link.href}
              href={link.href}
              onClick={onClose}
              aria-current={isActive ? "page" : undefined}
              className={`text-2xl font-medium transition-all duration-200 py-1.5 border-b border-border/30 flex items-center justify-between ${
                isActive
                  ? "text-primary font-bold pr-3 border-primary"
                  : "text-foreground/90 hover:text-primary hover:pr-2"
              }`}
            >
              <span>{link.label}</span>
              {isActive && (
                <span className="w-2 h-2 rounded-full bg-primary" />
              )}
            </Link>
          );
        })}
      </nav>

      {/* Footer Info & CTA */}
      <div className="p-6 border-t border-border bg-surface/50 space-y-4">
        <Link
          href="/reservation"
          onClick={onClose}
          className="w-full flex items-center justify-center py-3.5 px-6 rounded-lg bg-primary text-background font-bold text-lg hover:opacity-95 transition-all shadow-md shadow-primary/20 text-center"
        >
          احجز طاولتك الآن
        </Link>

        <div className="flex items-center justify-between text-xs text-muted pt-2">
          <span>{restaurantConfig.phone}</span>
          <span>{restaurantConfig.address}</span>
        </div>
      </div>
    </div>
  );
}
