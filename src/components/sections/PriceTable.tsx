import type { PriceCategory } from "@/data/prices";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { cn } from "@/lib/utils";

interface PriceTableProps {
  category: PriceCategory;
  index?: number;
}

export default function PriceTable({ category, index = 0 }: PriceTableProps) {
  const { ref, isVisible } = useScrollReveal();

  return (
    <div
      ref={ref}
      className={cn(
        "bg-card rounded-lg overflow-hidden shadow-card transition-all duration-700",
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      )}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div className="bg-primary text-primary-foreground px-6 py-4">
        <h3 className="font-heading text-xl font-semibold">{category.title}</h3>
      </div>
      <div className="divide-y divide-border">
        {category.items.map((item, i) => (
          <div
            key={i}
            className="flex items-center justify-between px-6 py-4 hover:bg-muted/50 transition-colors"
          >
            <div>
              <span className="text-sm font-medium text-foreground">{item.name}</span>
              {item.note && <p className="text-xs text-muted-foreground mt-0.5">{item.note}</p>}
            </div>
            <div className="text-right">
              <span className="font-semibold text-accent">{item.price}</span>
              {item.unit && <span className="text-xs text-muted-foreground ml-1">{item.unit}</span>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
