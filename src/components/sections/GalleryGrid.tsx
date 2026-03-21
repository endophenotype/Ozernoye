import { useState, useCallback, useRef } from "react";
import { galleryImages } from "@/data/gallery";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { cn } from "@/lib/utils";

interface GalleryGridProps {
  limit?: number;
}

export default function GalleryGrid({ limit }: GalleryGridProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const images = limit ? galleryImages.slice(0, limit) : galleryImages;

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);
  const next = useCallback(() => {
    setLightboxIndex((i) => (i !== null ? (i + 1) % images.length : null));
  }, [images.length]);
  const prev = useCallback(() => {
    setLightboxIndex((i) =>
      i !== null ? (i - 1 + images.length) % images.length : null,
    );
  }, [images.length]);

  return (
    <>
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
        {images.map((img, index) => (
          <GalleryItem
            key={img.id}
            src={img.src}
            alt={img.alt}
            category={img.category}
            index={index}
            onClick={() => setLightboxIndex(index)}
          />
        ))}
      </div>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-foreground/90 flex flex-col items-center justify-start overflow-auto"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              closeLightbox();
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
                e.changedTouches[0].clientX - touchStartRef.current.x,
              );
              const deltaY = Math.abs(
                e.changedTouches[0].clientY - touchStartRef.current.y,
              );
              // Если движение было минимальным, это был тап на фон
              if (deltaX < 10 && deltaY < 10) {
                closeLightbox();
              }
            }
            touchStartRef.current = null;
          }}
        >
          <div className="px-4 pointer-events-none">
            <div
              className="relative pointer-events-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={images[lightboxIndex].src}
                alt={images[lightboxIndex].alt}
                className="max-w-[90vw] h-auto object-contain rounded-lg animate-scale-in my-20"
                onClick={(e) => e.stopPropagation()}
              />
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  prev();
                }}
                className="hidden md:flex absolute left-[-50px] top-1/2 -translate-y-1/2 text-background text-4xl hover:text-accent transition-colors"
              >
                ❮
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  next();
                }}
                className="hidden md:flex absolute right-[-50px] top-1/2 -translate-y-1/2 text-background text-4xl hover:text-accent transition-colors"
              >
                ❯
              </button>
            </div>
          </div>
          <button
            onClick={closeLightbox}
            className="fixed top-4 right-4 text-background text-3xl hover:text-accent transition-colors z-50"
          >
            ✕
          </button>
          <p className="fixed bottom-6 text-background text-sm">
            {images[lightboxIndex].alt}
          </p>
        </div>
      )}
    </>
  );
}

function GalleryItem({
  src,
  alt,
  category,
  index,
  onClick,
}: {
  src: string;
  alt: string;
  category: string;
  index: number;
  onClick: () => void;
}) {
  const { ref, isVisible } = useScrollReveal();
  const heights = ["h-48", "h-48", "h-48", "h-48", "h-48"];

  return (
    <div
      ref={ref}
      className={cn(
        "break-inside-avoid group cursor-pointer overflow-hidden rounded-lg relative transition-all duration-700",
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8",
      )}
      style={{ transitionDelay: `${index * 80}ms` }}
      onClick={onClick}
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className={cn(
          "w-full object-cover transition-transform duration-700 group-hover:scale-110",
          heights[index % heights.length],
        )}
      />
      <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/40 transition-all duration-500 flex items-end p-4">
        <div className="translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
          <span className="bg-accent text-accent-foreground text-xs px-2 py-1 rounded-full">
            {category}
          </span>
          <p className="text-card text-sm mt-1">{alt}</p>
        </div>
      </div>
    </div>
  );
}
