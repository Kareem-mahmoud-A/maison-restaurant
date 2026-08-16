import Image from "next/image";
import Link from "next/link";
import { restaurantConfig } from "@/config/restaurant";

export function Hero() {
  return (
    <section className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden bg-background">
      {/* High Quality Hero Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1600&auto=format&fit=crop"
          alt="مطعم ميزون الفاخر"
          fill
          priority
          quality={85}
          sizes="100vw"
          className="object-cover object-center scale-105 transition-transform duration-1000"
        />
        {/* Layered Luxury Dark Gradients for WCAG AA Contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background/50" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-transparent to-background/90" />
        <div className="absolute inset-0 bg-black/40 backdrop-brightness-90" />
      </div>

      {/* Hero Content Wrapper */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16 lg:pt-36 lg:pb-24 text-center flex flex-col items-center justify-center space-y-8">
        
        {/* Badge */}
        <div className="inline-flex items-center space-x-2 space-x-reverse px-4 py-1.5 rounded-full bg-primary/10 border border-primary/30 text-primary text-xs sm:text-sm font-medium tracking-wide shadow-sm shadow-primary/10 backdrop-blur-md animate-in fade-in slide-in-from-top-4 duration-500">
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          <span>تجربة استثنائية</span>
        </div>

        {/* Main Headline (H1) */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold text-foreground tracking-tight leading-[1.15] text-balance max-w-4xl drop-shadow-md animate-in fade-in slide-in-from-bottom-4 duration-700">
          نكهات <span className="text-primary underline decoration-primary/30 underline-offset-8">تُحكى</span>
        </h1>

        {/* Subheadline */}
        <p className="text-base sm:text-xl md:text-2xl text-foreground/80 max-w-2xl font-light leading-relaxed text-balance animate-in fade-in slide-in-from-bottom-6 duration-700 delay-150">
          {restaurantConfig.tagline}
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto pt-2 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-300">
          {/* Primary CTA */}
          <Link
            href="/reservation"
            className="w-full sm:w-auto px-8 py-4 rounded-xl text-base font-bold bg-primary text-background hover:bg-primary/95 hover:shadow-xl hover:shadow-primary/30 transition-all duration-300 active:scale-[0.98] text-center"
          >
            احجز طاولتك
          </Link>

          {/* Secondary CTA */}
          <Link
            href="/menu"
            className="w-full sm:w-auto px-8 py-4 rounded-xl text-base font-bold bg-surface/60 hover:bg-surface/90 text-foreground border border-border/80 hover:border-primary/50 transition-all duration-300 backdrop-blur-md active:scale-[0.98] text-center"
          >
            استكشف القائمة
          </Link>
        </div>

        {/* Additional Info Bar: Ratings & Opening Hours */}
        <div className="pt-8 sm:pt-12 w-full max-w-2xl border-t border-border/40 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm text-muted animate-in fade-in duration-1000 delay-500">
          {/* Rating Badge */}
          <div className="flex items-center justify-center space-x-2 space-x-reverse bg-surface/40 backdrop-blur-sm p-3 rounded-lg border border-border/30">
            <div className="flex text-primary text-base">
              ★★★★★
            </div>
            <span className="font-bold text-foreground">4.9</span>
            <span className="text-muted">(أكثر من 500+ مراجعة ممتازة)</span>
          </div>

          {/* Opening Hours Badge */}
          <div className="flex items-center justify-center space-x-2 space-x-reverse bg-surface/40 backdrop-blur-sm p-3 rounded-lg border border-border/30">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-500" />
            <span className="font-semibold text-foreground">مفتوح اليوم:</span>
            <span>{restaurantConfig.openingHours.satToThu}</span>
          </div>
        </div>

      </div>
    </section>
  );
}
