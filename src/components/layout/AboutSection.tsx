import Image from "next/image";
import Link from "next/link";
import { aboutStory } from "@/data/restaurant";

export function AboutSection() {
  return (
    <section className="py-16 sm:py-24 bg-surface/30 relative z-10 border-t border-border/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Image Column */}
          <div className="relative h-[360px] sm:h-[450px] lg:h-[520px] w-full rounded-3xl overflow-hidden border border-border/80 shadow-2xl shadow-black/50 group">
            <Image
              src={aboutStory.image}
              alt="أجواء مطعم ميزون الفاخرة"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
            />
            {/* Subtle Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent opacity-80" />

            {/* Decorative Gold Founding Badge */}
            <div className="absolute bottom-6 right-6 px-5 py-3 rounded-2xl bg-surface/90 backdrop-blur-md border border-primary/40 shadow-xl flex items-center space-x-3 space-x-reverse">
              <span className="w-3 h-3 rounded-full bg-primary animate-pulse" />
              <div>
                <span className="block text-xs text-muted font-medium">تأسس عام</span>
                <span className="text-lg font-black text-primary">2016</span>
              </div>
            </div>
          </div>

          {/* Text Content Column */}
          <div className="flex flex-col justify-center space-y-6">
            {/* Eyebrow */}
            <span className="text-xs sm:text-sm font-semibold text-primary tracking-widest uppercase">
              {aboutStory.eyebrow}
            </span>

            {/* Main Section H2 Title */}
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground tracking-tight leading-[1.2]">
              {aboutStory.title}
            </h2>

            {/* Paragraphs */}
            <div className="space-y-4 text-muted text-base sm:text-lg leading-relaxed font-normal">
              {aboutStory.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Highlights Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-border/40">
              {aboutStory.highlights.map((highlight, idx) => (
                <div key={idx} className="flex flex-col space-y-1">
                  <div className="flex items-center space-x-2 space-x-reverse text-primary font-bold text-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                    <span>{highlight.title}</span>
                  </div>
                  <span className="text-xs text-muted leading-normal">
                    {highlight.desc}
                  </span>
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <div className="pt-4">
              <Link
                href="/about"
                className="inline-flex items-center justify-center px-8 py-3.5 rounded-xl text-base font-bold bg-primary text-background hover:bg-primary/95 hover:shadow-lg hover:shadow-primary/25 transition-all duration-300 active:scale-[0.98]"
              >
                {aboutStory.ctaText}
              </Link>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
