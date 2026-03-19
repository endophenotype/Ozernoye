import { useState, useEffect, useCallback } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import heroImg from "@/assets/hero-home.jpg";

interface Slide {
  title: string;
  subtitle: string;
  link: string;
}

const slides: Slide[] = [
  {
    title: "Подарочные сертификаты",
    subtitle: "Сертификаты на любую сумму",
    link: "/contacts",
  },
  {
    title: "Акция на отстрел диких копытных животных в Озерном",
    subtitle: "Испытайте свои навыки охотника!",
    link: "/hunting",
  },
  {
    title: "Зарядка электромобилей в Озерном",
    subtitle: "Экологичный отдых будущего",
    link: "/about",
  },
  {
    title: "Проведение свадеб и банкетов в Озерном",
    subtitle: "Спешите забронировать лучшие даты!",
    link: "/cafe",
  },
  {
    title: "Наши вакансии",
    subtitle: "Актуальные вакансии ОХ Озерное",
    link: "/vacancies",
  },
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => setCurrent((c) => (c + 1) % slides.length), []);

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <section className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
      <img
        src={heroImg}
        alt="Охотничье хозяйство Озерное"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 hero-overlay" />

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        {slides.map((slide, i) => (
          <div
            key={i}
            className={cn(
              "transition-all duration-700 absolute inset-0 flex flex-col items-center justify-center",
              i === current ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
            )}
            style={{ position: i === current ? "relative" : "absolute" }}
          >
            <h1 className="font-heading text-3xl md:text-5xl lg:text-6xl font-bold text-card mb-4 leading-tight">
              {slide.title}
            </h1>
            <p className="text-card/80 text-lg md:text-xl max-w-2xl mx-auto mb-8">
              {slide.subtitle}
            </p>
            <a href={slide.link}>
              <Button variant="heroOutline" size="xl">
                Узнать подробнее
              </Button>
            </a>
          </div>
        ))}

        {/* Dots */}
        <div className="flex justify-center gap-3 mt-10">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={cn(
                "rounded-full transition-all duration-300",
                i === current
                  ? "bg-accent w-10 h-3"
                  : "bg-card/40 hover:bg-card/60 w-3 h-3"
              )}
              aria-label={`Слайд ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
