import Image from "next/image";
import { chefData } from "@/data/restaurant";

export function ChefSection() {
  return (
    <section className="py-16 sm:py-24 bg-background relative z-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16 space-y-2">
          <span className="text-xs sm:text-sm font-semibold text-primary tracking-widest uppercase">
            {chefData.eyebrow}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground tracking-tight">
            {chefData.sectionTitle}
          </h2>
        </div>

        {/* Two-Column Grid (Swapped Layout vs About Section) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Text Content Column (7 cols on lg) */}
          <div className="lg:col-span-7 space-y-6 flex flex-col justify-center">
            
            {/* Chef Main Card */}
            <div className="bg-surface/60 border border-border/80 rounded-3xl p-6 sm:p-8 lg:p-10 shadow-xl space-y-6 backdrop-blur-sm">
              
              {/* Header Info */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-border/40 pb-5">
                <div>
                  <h3 className="text-2xl sm:text-3xl font-bold text-foreground">
                    {chefData.name}
                  </h3>
                  <span className="text-sm font-semibold text-primary mt-0.5 block">
                    {chefData.title}
                  </span>
                </div>
                <div className="inline-flex items-center space-x-2 space-x-reverse px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-xs font-semibold text-primary self-start sm:self-auto">
                  <span>{chefData.experience}</span>
                </div>
              </div>

              {/* Philosophy Paragraph */}
              <p className="text-base sm:text-lg text-foreground/90 font-normal leading-relaxed">
                {chefData.philosophy}
              </p>

              {/* Chef Quote Block */}
              <blockquote className="border-r-3 border-primary pr-4 py-1 text-sm sm:text-base text-muted italic bg-background/40 rounded-l-lg p-3">
                &ldquo;{chefData.quote}&rdquo;
              </blockquote>

              {/* Typography Signature */}
              <div className="pt-2 flex justify-end">
                <span className="font-serif italic text-primary/70 text-xl tracking-wider select-none">
                  {chefData.signature}
                </span>
              </div>

            </div>

          </div>

          {/* Image Column (5 cols on lg) */}
          <div className="lg:col-span-5 relative">
            {/* Decorative Glow Shape */}
            <div className="absolute -inset-4 bg-gradient-to-br from-primary/20 via-transparent to-primary/10 rounded-3xl blur-2xl -z-10" />
            
            <div className="relative h-[380px] sm:h-[460px] lg:h-[520px] w-full rounded-3xl overflow-hidden border border-border/80 shadow-2xl shadow-black/50 group">
              <Image
                src={chefData.image}
                alt={`صورة ${chefData.name} في مطبخ ميزون`}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-60" />
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
