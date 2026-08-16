import { Testimonial } from "@/types";

interface TestimonialCardProps {
  testimonial: Testimonial;
}

export function TestimonialCard({ testimonial }: TestimonialCardProps) {
  // Extract initial letter for clean, privacy-respecting avatar badge
  const initial = testimonial.name.replace(/^(د\.|م\.|أ\.)\s*/, "").charAt(0) || "م";

  return (
    <figure className="bg-surface/80 border border-border/70 hover:border-primary/40 rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-lg backdrop-blur-sm transition-all duration-300 hover:shadow-xl hover:shadow-primary/5 h-full">
      <div>
        {/* Rating Stars & Decorative Quote Icon */}
        <div className="flex items-center justify-between">
          <div className="flex text-primary text-base space-x-1 space-x-reverse" aria-label={`تقييم ${testimonial.rating} من 5`}>
            {[...Array(5)].map((_, i) => (
              <span key={i} className={i < Math.floor(testimonial.rating) ? "text-primary" : "text-border"}>
                ★
              </span>
            ))}
          </div>

          <span className="text-3xl font-serif text-primary/30 select-none leading-none">
            &ldquo;
          </span>
        </div>

        {/* Comment Text */}
        <blockquote className="text-foreground/90 text-sm sm:text-base leading-relaxed font-normal my-4">
          <p>&ldquo;{testimonial.comment}&rdquo;</p>
        </blockquote>
      </div>

      {/* Author Details Footer */}
      <figcaption className="flex items-center space-x-3 space-x-reverse pt-4 border-t border-border/40">
        <div className="w-10 h-10 rounded-full bg-primary/10 border border-primary/30 text-primary font-bold text-sm flex items-center justify-center shadow-sm shrink-0">
          {initial}
        </div>
        <div>
          <span className="font-bold text-foreground text-sm block">
            {testimonial.name}
          </span>
          <span className="text-[11px] text-muted font-medium block">
            تقييم {testimonial.rating} / 5
          </span>
        </div>
      </figcaption>
    </figure>
  );
}
