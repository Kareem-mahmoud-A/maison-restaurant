import Link from "next/link";
import { createWhatsAppUrl } from "@/lib/whatsapp";

export function ReservationCTA() {
  const whatsappUrl = createWhatsAppUrl("مرحباً، أريد حجز طاولة في مطعم ميزون");

  return (
    <section className="py-16 sm:py-24 bg-background relative z-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Luxury CTA Container */}
        <div className="relative rounded-3xl bg-gradient-to-br from-surface via-surface/90 to-background border border-primary/30 p-8 sm:p-12 lg:p-16 text-center shadow-2xl overflow-hidden">
          
          {/* Decorative Background Glow Shapes */}
          <div className="absolute top-0 right-1/2 translate-x-1/2 w-96 h-96 bg-primary/10 rounded-full blur-3xl -z-10" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/5 rounded-full blur-2xl -z-10" />

          {/* Content */}
          <div className="max-w-3xl mx-auto space-y-6">
            
            {/* Pill Tag */}
            <div className="inline-flex items-center space-x-2 space-x-reverse px-4 py-1.5 rounded-full bg-primary/10 border border-primary/30 text-primary text-xs sm:text-sm font-semibold tracking-wide backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span>الحجز المباشر</span>
            </div>

            {/* Section H2 Title */}
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground tracking-tight leading-tight">
              احجز طاولتك لتجربة طعام استثنائية
            </h2>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-muted font-normal leading-relaxed text-balance max-w-2xl mx-auto">
              تذوق أنقى النكهات المبتكرة في أجواء دافئة مفعمة بالفخامة والخصوصية. نوصي بالحجز المسبق لضمان توفر طاولتكم المفضلة.
            </p>

            {/* Buttons Row */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              
              {/* Primary Button */}
              <Link
                href="/reservation"
                className="w-full sm:w-auto px-8 py-4 rounded-xl text-base font-bold bg-primary text-background hover:bg-primary/95 hover:shadow-xl hover:shadow-primary/30 transition-all duration-300 active:scale-[0.98] text-center"
              >
                احجز طاولة الآن
              </Link>

              {/* Secondary WhatsApp Button */}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-8 py-4 rounded-xl text-base font-bold bg-surface/80 hover:bg-surface text-foreground border border-border/80 hover:border-primary/50 transition-all duration-300 backdrop-blur-md active:scale-[0.98] text-center inline-flex items-center justify-center space-x-2 space-x-reverse"
              >
                <span>احجز عبر واتساب</span>
              </a>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
