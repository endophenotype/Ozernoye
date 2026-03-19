import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { cn } from "@/lib/utils";
import type { Accommodation } from "@/data/accommodations";

interface AccommodationCardProps {
  item: Accommodation;
  index: number;
}

export default function AccommodationCard({ item, index }: AccommodationCardProps) {
  const { ref, isVisible } = useScrollReveal();

  return (
    <div
      ref={ref}
      className={cn(
        "group bg-card rounded-lg overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-500 hover:-translate-y-2",
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      )}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      <div className="relative h-56 overflow-hidden">
        <img
          src={item.image}
          alt={item.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 overlay-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <div className="absolute top-4 right-4 bg-accent text-accent-foreground px-3 py-1 rounded-full text-sm font-semibold">
          от {item.priceFrom.toLocaleString()} ₽
        </div>
      </div>
      <div className="p-6">
        <h3 className="font-heading text-xl font-semibold mb-2">{item.title}</h3>
        <p className="text-muted-foreground text-sm mb-4 leading-relaxed">{item.description}</p>
        <div className="flex flex-wrap gap-2 mb-4">
          {item.features.map((f) => (
            <span key={f} className="bg-muted text-muted-foreground text-xs px-2.5 py-1 rounded-full">
              {f}
            </span>
          ))}
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">{item.capacity}</span>
          <Link to="/contacts">
            <Button variant="hero" size="sm">Забронировать</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
