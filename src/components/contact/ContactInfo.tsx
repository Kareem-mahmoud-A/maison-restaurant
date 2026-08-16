import { restaurantConfig } from "@/config/restaurant";
import { createWhatsAppUrl } from "@/lib/whatsapp";

export function ContactInfo() {
  const whatsappUrl = createWhatsAppUrl("مرحباً، أريد الاستفسار عن خدمات وحجوزات مطعم ميزون");

  return (
    <div className="space-y-6">
      
      {/* Phone Card */}
      <div className="bg-surface/80 border border-border/80 hover:border-primary/40 rounded-2xl p-6 shadow-md backdrop-blur-sm transition-all duration-300">
        <div className="flex items-start space-x-4 space-x-reverse">
          <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 text-primary flex items-center justify-center shrink-0">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
          </div>
          <div className="space-y-1 flex-1">
            <h3 className="text-xs font-bold text-primary uppercase tracking-wider">
              الاتصال الهاتفي المباشر
            </h3>
            <p className="text-lg font-bold text-foreground dir-ltr text-right">
              {restaurantConfig.phone}
            </p>
            <p className="text-xs text-muted">استقبال المكالمات يومياً خلال ساعات العمل الرسمية</p>
            <div className="pt-2">
              <a
                href={`tel:${restaurantConfig.phone}`}
                className="text-xs font-bold text-primary hover:underline inline-flex items-center space-x-1 space-x-reverse"
              >
                <span>انقر للاتصال الآن</span>
                <span>←</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* WhatsApp Card */}
      <div className="bg-surface/80 border border-border/80 hover:border-primary/40 rounded-2xl p-6 shadow-md backdrop-blur-sm transition-all duration-300">
        <div className="flex items-start space-x-4 space-x-reverse">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 flex items-center justify-center shrink-0">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
          </div>
          <div className="space-y-1 flex-1">
            <h3 className="text-xs font-bold text-primary uppercase tracking-wider">
              محادثة الواتساب
            </h3>
            <p className="text-base font-bold text-foreground">
              تواصل سريعة وخدمة عملاء فورية
            </p>
            <p className="text-xs text-muted">للرد على الاستفسارات وتفاصيل المجموعات</p>
            <div className="pt-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-bold text-primary hover:underline inline-flex items-center space-x-1 space-x-reverse"
              >
                <span>افتح محادثة واتساب</span>
                <span>←</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Address & Opening Hours Card */}
      <div className="bg-surface/80 border border-border/80 hover:border-primary/40 rounded-2xl p-6 shadow-md backdrop-blur-sm transition-all duration-300 space-y-4">
        <div className="flex items-start space-x-4 space-x-reverse">
          <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 text-primary flex items-center justify-center shrink-0">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div className="space-y-1 flex-1">
            <h3 className="text-xs font-bold text-primary uppercase tracking-wider">
              العنوان ومواعيد العمل
            </h3>
            <p className="text-sm font-bold text-foreground leading-snug">
              {restaurantConfig.address}
            </p>
            <div className="pt-2 space-y-1 text-xs text-muted">
              <p><strong className="text-foreground">السبت - الخميس:</strong> {restaurantConfig.openingHours.satToThu}</p>
              <p><strong className="text-foreground">الجمعة:</strong> {restaurantConfig.openingHours.friday}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Social Media Channels */}
      <div className="bg-surface/50 border border-border/60 rounded-2xl p-5 text-center space-y-3">
        <span className="text-xs font-bold text-muted uppercase tracking-wider block">
          قنوات السوشيال ميديا
        </span>
        <div className="flex items-center justify-center space-x-4 space-x-reverse">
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
  );
}
