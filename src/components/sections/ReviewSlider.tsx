import { useState, useEffect, useCallback } from "react";
import { reviews } from "@/data/reviews";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { cn } from "@/lib/utils";

export default function ReviewSlider() {
  const [current, setCurrent] = useState(0);
  const { ref, isVisible } = useScrollReveal();

  const next = useCallback(() => setCurrent((c) => (c + 1) % reviews.length), []);

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <div ref={ref} className={cn("max-w-3xl mx-auto transition-all duration-700", isVisible ? "opacity-100" : "opacity-0")}>
      <div className="relative overflow-hidden">
        {reviews.map((review, i) => (
          <div
            key={review.id}
            className={cn(
              "transition-all duration-700 absolute inset-0",
              i === current ? "opacity-100 translate-x-0 relative" : "opacity-0 translate-x-12"
            )}
          >
            <div className="glass-card rounded-xl p-8 md:p-12 text-center">
              <div className="flex justify-center gap-1 mb-6">
                {Array.from({ length: 5 }).map((_, j) => (
                  <span key={j} className={j < review.rating ? "text-accent text-xl" : "text-muted text-xl"}>★</span>
                ))}
              </div>
              <p className="text-foreground text-lg md:text-xl leading-relaxed italic font-heading mb-6">
                «{review.text}»
              </p>
              <p className="font-semibold text-foreground">{review.name}</p>
              <p className="text-sm text-muted-foreground">{review.date}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-center gap-2 mt-8">
        {reviews.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={cn(
              "w-3 h-3 rounded-full transition-all duration-300",
              i === current ? "bg-accent w-8" : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
            )}
          />
        ))}
      </div>
    </div>
  );
}
