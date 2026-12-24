import Image from "next/image";
import { MenuItem } from "@/types";
import { formatPrice } from "@/lib/utils";

interface MenuCardProps {
  item: MenuItem;
}

export function MenuCard({ item }: MenuCardProps) {
  return (
    <article className="group rounded-2xl bg-surface border border-border/80 hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/5 flex flex-col overflow-hidden h-full">
      {/* Image Container */}
      <div className="relative h-56 w-full overflow-hidden bg-surface/50">
        <Image
          src={item.image}
          alt={item.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
        />

        {/* Gradient Overlay for Image Depth */}
        <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent opacity-60" />

        {/* Optional Badge */}
        {item.badge && (
          <div className="absolute top-3.5 right-3.5 px-3 py-1 rounded-full text-xs font-bold bg-primary text-background shadow-md shadow-primary/20">
            {item.badge}
          </div>
        )}
      </div>

      {/* Card Content */}
      <div className="p-5 sm:p-6 flex flex-col justify-between flex-1 space-y-3">
        <div>
          {/* Category */}
          <span className="text-xs font-semibold text-primary tracking-wide block mb-1">
            {item.category}
          </span>

          {/* Dish Name */}
          <h3 className="text-lg sm:text-xl font-bold text-foreground group-hover:text-primary transition-colors line-clamp-1">
            {item.name}
          </h3>

          {/* Description */}
          <p className="text-xs sm:text-sm text-muted font-normal leading-relaxed line-clamp-2 mt-2">
            {item.description}
          </p>
        </div>

        {/* Price & Footer */}
        <div className="pt-3 border-t border-border/50 flex items-center justify-between">
          <span className="text-xs text-muted font-medium">Price</span>
          <span className="text-lg font-extrabold text-primary">
            {formatPrice(item.price)}
          </span>
        </div>
      </div>
    </article>
  );
}
