import { useState, useCallback, useEffect, useRef, type TouchEvent } from "react";
import Hero from "@/components/sections/Hero";
import { Section, SectionHeader, Reveal } from "@/components/layout/Section";
import cafeImg from "@/assets/cafe.jpg";
import menu1 from "@/assets/Menu/menu1.png";
import menu2 from "@/assets/Menu/menu2.png";
import menu3 from "@/assets/Menu/menu3.png";
import menu4 from "@/assets/Menu/menu4.png";
import menu5 from "@/assets/Menu/menu5.png";
import menu6 from "@/assets/Menu/menu6.png";
import terrace1 from "@/assets/Terrace/terrace1.jpg";
import terrace2 from "@/assets/Terrace/terrace2.jpg";
import terrace3 from "@/assets/Terrace/terrace3.jpg";
import terrace4 from "@/assets/Terrace/terrace4.jpg";

const menuImages = [menu1, menu2, menu3, menu4, menu5, menu6];
const verandaImages = [terrace1, terrace2, terrace3, terrace4];

type ImageSliderProps = {
  images: string[];
  title: string;
  /** Optional additional container styling, e.g. fixed height */
  containerClassName?: string;
  /** Optional image styling (defaults to a fixed-height cover image) */
  imageClassName?: string;
};

function ImageSlider({
  images,
  title,
  containerClassName = "",
  imageClassName = "w-full h-[400px] object-cover transition-opacity duration-500",
}: ImageSliderProps) {
  const [index, setIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const swipeRef = useRef({ startX: 0, startY: 0, swiped: false });
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const fullscreenSwipeRef = useRef<{
    startX: number;
    startY: number;
    swiped: boolean;
    pointerId?: number;
  }>({
    startX: 0,
    startY: 0,
    swiped: false,
  });

  const next = useCallback(
    () => setIndex((c) => (c + 1) % images.length),
    [images.length]
  );
  const prev = useCallback(
    () => setIndex((c) => (c - 1 + images.length) % images.length),
    [images.length]
  );

  const closeFullscreen = useCallback(() => setIsFullscreen(false), []);

  useEffect(() => {
    if (!isFullscreen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsFullscreen(false);
      }
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [isFullscreen]);

  const onTouchStart = useCallback((event: TouchEvent<HTMLDivElement>) => {
    const touch = event.touches[0];
    swipeRef.current = {
      startX: touch.clientX,
      startY: touch.clientY,
      swiped: false,
    };
  }, []);

  const onTouchMove = useCallback(
    (event: TouchEvent<HTMLDivElement>) => {
      if (swipeRef.current.swiped) return;

      const touch = event.touches[0];
      const deltaX = touch.clientX - swipeRef.current.startX;
      const deltaY = touch.clientY - swipeRef.current.startY;
      const absX = Math.abs(deltaX);
      const absY = Math.abs(deltaY);
      const threshold = 50;

      // If it's mostly a horizontal swipe, prevent browser scroll and change slide.
      if (absX > threshold && absX > absY) {
        event.preventDefault();
        swipeRef.current.swiped = true;
        if (deltaX > 0) {
          prev();
        } else {
          next();
        }
      }
    },
    [next, prev]
  );

  const onTouchEnd = useCallback(() => {
    swipeRef.current.swiped = false;
  }, []);

  const onFullscreenTouchStart = useCallback(
    (event: TouchEvent<HTMLDivElement>) => {
      const touch = event.touches[0];
      fullscreenSwipeRef.current = {
        startX: touch.clientX,
        startY: touch.clientY,
        swiped: false,
      };
    },
    []
  );

  const onFullscreenTouchMove = useCallback(
    (event: TouchEvent<HTMLDivElement>) => {
      if (fullscreenSwipeRef.current.swiped) return;

      const touch = event.touches[0];
      const deltaX = touch.clientX - fullscreenSwipeRef.current.startX;
      const deltaY = touch.clientY - fullscreenSwipeRef.current.startY;
      const absX = Math.abs(deltaX);
      const absY = Math.abs(deltaY);
      const threshold = 50;

      // Only intercept and prevent default when it's clearly a horizontal swipe.
      if (absX > threshold && absX > absY) {
        event.preventDefault();
        fullscreenSwipeRef.current.swiped = true;
        if (deltaX > 0) {
          prev();
        } else {
          next();
        }
      }
    },
    [next, prev]
  );

  const onFullscreenTouchEnd = useCallback(() => {
    fullscreenSwipeRef.current.swiped = false;
  }, []);

  const onImageClick = useCallback(() => {
    if (swipeRef.current.swiped) return;
    setIsFullscreen(true);
  }, []);

  return (
    <div className="relative max-w-4xl mx-auto">
      <div
        className={`overflow-hidden rounded-lg touch-pan-y ${containerClassName}`}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        <img
          src={images[index]}
          alt={`${title} ${index + 1}`}
          className={imageClassName}
          draggable={false}
          onClick={onImageClick}
        />
      </div>
      <button
        onClick={prev}
        className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-card/80 backdrop-blur rounded-full flex items-center justify-center text-foreground hover:bg-card transition-colors shadow-lg text-xl"
      >
        ‹
      </button>
      <button
        onClick={next}
        className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-card/80 backdrop-blur rounded-full flex items-center justify-center text-foreground hover:bg-card transition-colors shadow-lg text-xl"
      >
        ›
      </button>
      <div className="flex justify-center gap-2 mt-4">
        {images.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className={`w-2.5 h-2.5 rounded-full transition-all ${i === index ? "bg-accent w-6" : "bg-muted-foreground/30"}`}
          />
        ))}
      </div>

      {isFullscreen ? (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 overflow-auto"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              closeFullscreen();
            }
          }}
          onTouchStart={(e) => {
            if (e.target === e.currentTarget) {
              touchStartRef.current = {
                x: e.touches[0].clientX,
                y: e.touches[0].clientY,
              };
            }
          }}
          onTouchEnd={(e) => {
            if (
              e.target === e.currentTarget &&
              touchStartRef.current &&
              e.changedTouches[0]
            ) {
              const deltaX = Math.abs(
                e.changedTouches[0].clientX - touchStartRef.current.x
              );
              const deltaY = Math.abs(
                e.changedTouches[0].clientY - touchStartRef.current.y
              );
              // Если движение было минимальным, это был тап на фон
              if (deltaX < 10 && deltaY < 10) {
                closeFullscreen();
              }
            }
            touchStartRef.current = null;
          }}
        >
          <div className="px-6 pointer-events-none">
            <div
              className="relative touch-pan-y pointer-events-auto"
              onClick={(e) => e.stopPropagation()}
              onTouchStart={onFullscreenTouchStart}
              onTouchMove={onFullscreenTouchMove}
              onTouchEnd={onFullscreenTouchEnd}
            >
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  prev();
                }}
                className="hidden md:flex absolute left-[-50px] top-1/2 -translate-y-1/2 w-10 h-10 bg-card/80 backdrop-blur rounded-full items-center justify-center text-foreground hover:bg-card transition-colors shadow-lg text-xl"
                aria-label="Previous image"
              >
                ‹
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  next();
                }}
                className="hidden md:flex absolute right-[-50px] top-1/2 -translate-y-1/2 w-10 h-10 bg-card/80 backdrop-blur rounded-full items-center justify-center text-foreground hover:bg-card transition-colors shadow-lg text-xl"
                aria-label="Next image"
              >
                ›
              </button>

              <img
                src={images[index]}
                alt={`${title} ${index + 1}`}
                className="w-auto h-auto max-w-[90vw] max-h-none object-contain rounded-lg shadow-2xl my-20"
                style={{ touchAction: "pan-y" }}
                draggable={false}
              />
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

export default function CafePage() {
  return (
    <>
      <Hero
        title="Кафе и питание"
        subtitle="Блюда из свежих фермерских продуктов"
        image={cafeImg}
        compact
      />

      <Section>
        <SectionHeader title="Кафе/питание" />
        <div className="max-w-3xl mx-auto text-center">
          <Reveal>
            <p className="text-muted-foreground leading-relaxed text-lg mb-6">
              Кафе на берегу озера. Два банкетных зала на 35 и 50 человек.
              Готовим из фермерских продуктов, оленя и местной рыбы.
            </p>
            <p className="text-muted-foreground leading-relaxed text-lg mb-8">
              Проводим корпоративы, свадьбы и дни рождения.
            </p>
            <h3 className="font-heading text-xl font-semibold text-foreground mb-4">
              Заказ банкетов по телефону{" "}
              <a
                href="tel:+79108611990"
                className="text-accent hover:underline"
              >
                8-910-861-19-90
              </a>
            </h3>
          </Reveal>
        </div>
      </Section>

      <Section className="bg-muted/50">
        <SectionHeader title="Меню" />
        <ImageSlider
          images={menuImages}
          title="Меню"
          containerClassName="h-[min(70vh,750px)]"
          imageClassName="w-full h-full object-contain transition-opacity duration-500"
        />
      </Section>

      <Section>
        <SectionHeader title="Летняя веранда" />
        <ImageSlider images={verandaImages} title="Летняя веранда" />
      </Section>

      <Section className="bg-muted/50">
        <SectionHeader title="Посмотрите видео о нас" />
        <div className="max-w-4xl mx-auto">
          <div className="aspect-video rounded-lg overflow-hidden shadow-luxury bg-muted flex items-center justify-center">
            <p className="text-muted-foreground text-lg">
              Видео скоро будет добавлено
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}
