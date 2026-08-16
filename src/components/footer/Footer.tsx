import Link from "next/link";
import { NAV_LINKS } from "@/lib/constants";
import { restaurantConfig } from "@/config/restaurant";
import { createWhatsAppUrl } from "@/lib/whatsapp";

export function Footer() {
  const currentYear = new Date().getFullYear();
  const whatsappUrl = createWhatsAppUrl("مرحباً، أريد التواصل مع مطعم ميزون");

  return (
    <footer className="bg-surface border-t border-border/80 text-foreground relative z-10">
      
      {/* Top Footer Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          
          {/* Column 1: Brand & Tagline */}
          <div className="space-y-4">
            <Link
              href="/"
              className="flex flex-col inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
            >
              <span className="text-2xl font-bold tracking-widest text-foreground hover:text-primary transition-colors">
                {restaurantConfig.name.split("|")[1]?.trim() || "MAISON"}
              </span>
              <span className="text-[10px] text-primary tracking-[0.25em] font-semibold -mt-1 uppercase">
                Fine Dining
              </span>
            </Link>

            <p className="text-xs sm:text-sm text-muted font-normal leading-relaxed">
              {restaurantConfig.tagline}
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-foreground tracking-wider uppercase border-b border-border/40 pb-2 inline-block">
              روابط سريعة
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-muted hover:text-primary transition-colors block py-0.5"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact & Opening Hours */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-foreground tracking-wider uppercase border-b border-border/40 pb-2 inline-block">
              التواصل والمواعيد
            </h3>
            
            <div className="space-y-2.5 text-xs sm:text-sm text-muted">
              <p>
                <strong className="text-foreground font-semibold">الهاتف: </strong>
                <a
                  href={`tel:${restaurantConfig.phone}`}
                  className="hover:text-primary transition-colors dir-ltr inline-block"
                >
                  {restaurantConfig.phone}
                </a>
              </p>

              <p>
                <strong className="text-foreground font-semibold">واتساب: </strong>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary transition-colors"
                >
                  محادثة مباشرة
                </a>
              </p>

              <p>
                <strong className="text-foreground font-semibold">العنوان: </strong>
                <span>{restaurantConfig.address}</span>
              </p>

              <div className="pt-2 border-t border-border/30 text-xs">
                <p><strong className="text-foreground">السبت - الخميس:</strong> {restaurantConfig.openingHours.satToThu}</p>
                <p><strong className="text-foreground">الجمعة:</strong> {restaurantConfig.openingHours.friday}</p>
              </div>
            </div>
          </div>

          {/* Column 4: Menu CTA & Social Media */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-foreground tracking-wider uppercase border-b border-border/40 pb-2 inline-block">
              تتابعنا والقائمة
            </h3>
            
            <p className="text-xs text-muted leading-relaxed">
              استكشف قائمة طعامنا الكاملة أو تابع منصاتنا الاجتماعية للاطلاع على الأطباق الجديدة.
            </p>

            <Link
              href="/menu"
              className="inline-flex items-center justify-center w-full px-4 py-2.5 rounded-lg bg-primary text-background font-bold text-xs hover:bg-primary/95 transition-all shadow-md shadow-primary/10 text-center"
            >
              استكشف القائمة الكاملة
            </Link>

            <div className="pt-2 flex items-center space-x-3 space-x-reverse">
              <a
                href={restaurantConfig.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="تابع مطعم ميزون على انستجرام"
                className="px-3 py-1.5 rounded-md bg-background border border-border text-xs text-muted hover:text-primary hover:border-primary/50 transition-colors"
              >
                Instagram
              </a>
              <a
                href={restaurantConfig.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="تابع مطعم ميزون على فيسبوك"
                className="px-3 py-1.5 rounded-md bg-background border border-border text-xs text-muted hover:text-primary hover:border-primary/50 transition-colors"
              >
                Facebook
              </a>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="border-t border-border/50 py-6 bg-background/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-xs text-muted">
          <p>© {currentYear} {restaurantConfig.name}. جميع الحقوق محفوظة.</p>
        </div>
      </div>

    </footer>
  );
}
