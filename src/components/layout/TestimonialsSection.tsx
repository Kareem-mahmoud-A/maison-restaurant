import { testimonials } from "@/data/restaurant";
import { TestimonialCard } from "@/components/ui";

export function TestimonialsSection() {
  return (
    <section className="py-16 sm:py-24 bg-background relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16 space-y-2">
          <span className="text-xs sm:text-sm font-semibold text-primary tracking-widest uppercase">
            انطباعات الزوار
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground tracking-tight">
            آراء عملائنا
          </h2>
          <p className="text-sm sm:text-base text-muted font-normal leading-relaxed">
            نعتز بتجارب ضيوفنا وانطباعاتهم حول جودة الضيافة، الفخامة، ومذاق أطباق ميزون الفاخرة.
          </p>
        </div>

        {/* 3-Column Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((item) => (
            <TestimonialCard key={item.id} testimonial={item} />
          ))}
        </div>

      </div>
    </section>
  );
}
