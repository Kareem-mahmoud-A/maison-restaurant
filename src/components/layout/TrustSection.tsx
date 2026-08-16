import { trustStats } from "@/data/restaurant";

export function TrustSection() {
  return (
    <section className="bg-surface/50 border-y border-border/60 py-12 lg:py-16 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-x-reverse divide-border/30">
          {trustStats.map((stat, idx) => (
            <div key={idx} className="flex flex-col items-center justify-center p-2">
              <span className="text-3xl sm:text-4xl lg:text-5xl font-black text-primary tracking-tight">
                {stat.value}
              </span>
              <span className="text-xs sm:text-sm font-medium text-muted mt-2">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
