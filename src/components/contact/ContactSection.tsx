import { restaurantConfig } from "@/config/restaurant";
import { createWhatsAppUrl } from "@/lib/whatsapp";

export function ContactSection() {
  const whatsappUrl = createWhatsAppUrl("مرحباً، أريد الاستفسار عن خدمات مطعم ميزون");

  return (
    <section className="py-16 sm:py-24 bg-surface/30 relative z-10 border-t border-border/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16 space-y-2">
          <span className="text-xs sm:text-sm font-semibold text-primary tracking-widest uppercase">
            قنوات الاتصال
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground tracking-tight">
            تواصل معنا
          </h2>
          <p className="text-sm sm:text-base text-muted font-normal leading-relaxed">
            يسعدنا دائماً الإجابة على جميع استفساراتكم وتوفير أفضل تجربة ضيافة لكم.
          </p>
        </div>

        {/* 4 Contact Info Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Card 1: Phone */}
          <div className="bg-surface/80 border border-border/70 hover:border-primary/40 p-6 rounded-2xl flex flex-col justify-between shadow-lg backdrop-blur-sm transition-all duration-300 hover:shadow-xl">
            <div className="space-y-3">
              <span className="text-xs font-bold text-primary uppercase tracking-wider block">
                الهاتف
              </span>
              <p className="text-lg font-bold text-foreground dir-ltr text-right">
                {restaurantConfig.phone}
              </p>
              <p className="text-xs text-muted">للحجوزات والاستفسارات المباشرة</p>
            </div>
            <div className="pt-4 mt-4 border-t border-border/40">
              <a
                href={`tel:${restaurantConfig.phone}`}
                className="text-xs font-bold text-primary hover:underline inline-flex items-center space-x-1 space-x-reverse"
              >
                <span>اتصل الآن</span>
                <span>←</span>
              </a>
            </div>
          </div>

          {/* Card 2: WhatsApp */}
          <div className="bg-surface/80 border border-border/70 hover:border-primary/40 p-6 rounded-2xl flex flex-col justify-between shadow-lg backdrop-blur-sm transition-all duration-300 hover:shadow-xl">
            <div className="space-y-3">
              <span className="text-xs font-bold text-primary uppercase tracking-wider block">
                واتساب المباشر
              </span>
              <p className="text-base font-bold text-foreground">
                محادثة سريعة ومباشرة
              </p>
              <p className="text-xs text-muted">رد فوري خلال ساعات العمل</p>
            </div>
            <div className="pt-4 mt-4 border-t border-border/40">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-bold text-primary hover:underline inline-flex items-center space-x-1 space-x-reverse"
              >
                <span>محادثة واتساب</span>
                <span>←</span>
              </a>
            </div>
          </div>

          {/* Card 3: Address */}
          <div className="bg-surface/80 border border-border/70 hover:border-primary/40 p-6 rounded-2xl flex flex-col justify-between shadow-lg backdrop-blur-sm transition-all duration-300 hover:shadow-xl">
            <div className="space-y-3">
              <span className="text-xs font-bold text-primary uppercase tracking-wider block">
                العنوان
              </span>
              <p className="text-sm font-bold text-foreground leading-snug">
                {restaurantConfig.address}
              </p>
              <p className="text-xs text-muted">خدمة صف السيارات Valet متوفرة</p>
            </div>
            <div className="pt-4 mt-4 border-t border-border/40">
              <a
                href={restaurantConfig.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-bold text-primary hover:underline inline-flex items-center space-x-1 space-x-reverse"
              >
                <span>احصل على الاتجاهات</span>
                <span>←</span>
              </a>
            </div>
          </div>

          {/* Card 4: Opening Hours */}
          <div className="bg-surface/80 border border-border/70 hover:border-primary/40 p-6 rounded-2xl flex flex-col justify-between shadow-lg backdrop-blur-sm transition-all duration-300 hover:shadow-xl">
            <div className="space-y-3">
              <span className="text-xs font-bold text-primary uppercase tracking-wider block">
                ساعات العمل
              </span>
              <div className="text-xs space-y-1 text-foreground/90 font-medium">
                <p><strong className="text-foreground">السبت - الخميس:</strong> {restaurantConfig.openingHours.satToThu}</p>
                <p><strong className="text-foreground">الجمعة:</strong> {restaurantConfig.openingHours.friday}</p>
              </div>
            </div>
            <div className="pt-4 mt-4 border-t border-border/40 flex items-center space-x-2 space-x-reverse text-xs text-emerald-500 font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>مفتوح اليوم استقبال الضيوف</span>
            </div>
          </div>

        </div>

        {/* Social Media Footer Links */}
        <div className="mt-12 pt-8 border-t border-border/40 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-right">
          <span className="text-sm font-semibold text-muted">
            تابعنا على منصات التواصل الاجتماعي لمعرفة أحدث أطباقنا وفعالياتنا:
          </span>

          <div className="flex items-center space-x-4 space-x-reverse">
            <a
              href={restaurantConfig.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="تابع مطعم ميزون على انستجرام"
              className="px-4 py-2 rounded-lg bg-surface border border-border text-xs font-bold text-foreground hover:text-primary hover:border-primary/50 transition-colors"
            >
              Instagram
            </a>
            <a
              href={restaurantConfig.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="تابع مطعم ميزون على فيسبوك"
              className="px-4 py-2 rounded-lg bg-surface border border-border text-xs font-bold text-foreground hover:text-primary hover:border-primary/50 transition-colors"
            >
              Facebook
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
