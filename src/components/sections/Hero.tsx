import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import heroImg from "@/assets/hero-home.jpg";

interface HeroProps {
  title: string;
  subtitle: string;
  image?: string;
  showButtons?: boolean;
  compact?: boolean;
}

export default function Hero({ title, subtitle, image, showButtons = false, compact = false }: HeroProps) {
  return (
    <section className={`relative ${compact ? "h-[50vh] min-h-[400px]" : "h-screen min-h-[700px]"} flex items-center justify-center overflow-hidden`}>
      <img
        src={image || heroImg}
        alt={title}
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 hero-overlay" />

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <h1 className="font-heading text-4xl md:text-5xl lg:text-7xl font-bold text-card mb-6 animate-fade-up">
          {title}
        </h1>
        <p className="text-card/80 text-lg md:text-xl max-w-2xl mx-auto mb-8 animate-fade-up" style={{ animationDelay: "0.2s" }}>
          {subtitle}
        </p>

        {showButtons && (
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-up" style={{ animationDelay: "0.4s" }}>
            <Link to="/contacts">
              <Button variant="hero" size="xl">Забронировать</Button>
            </Link>
            <Link to="/about">
              <Button variant="heroOutline" size="xl">Подробнее</Button>
            </Link>
          </div>
        )}
      </div>

      {/* Scroll indicator */}
      {!compact && (
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-scroll-hint">
          <div className="w-6 h-10 border-2 border-card/50 rounded-full flex items-start justify-center p-1.5">
            <div className="w-1.5 h-3 bg-card/70 rounded-full" />
          </div>
        </div>
      )}
    </section>
  );
}
