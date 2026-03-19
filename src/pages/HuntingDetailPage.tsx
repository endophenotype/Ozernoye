import { useParams, Link } from "react-router-dom";
import Hero from "@/components/sections/Hero";
import { Section, SectionHeader, Reveal } from "@/components/layout/Section";
import { huntingAnimals, seeAlsoLinks } from "@/data/huntingDetails";
import huntingImg from "@/assets/hunting.jpg";
import boarImg from "@/assets/boar.jpg";
import mooseImg from "@/assets/moose.jpg";
import lakeImg from "@/assets/lake.jpg";
import { useState, useEffect, useCallback, useRef } from "react";

const galleryImages = [huntingImg, boarImg, mooseImg, lakeImg, huntingImg];

export default function HuntingDetailPage() {
  const { slug } = useParams();
  const animal = huntingAnimals.find((a) => a.slug === slug);
  const [slideIndex, setSlideIndex] = useState(0);
  const imageRef = useRef<HTMLImageElement | null>(null);
  const infoRef = useRef<HTMLDivElement | null>(null);

  const nextSlide = useCallback(
    () => setSlideIndex((c) => (c + 1) % galleryImages.length),
    []
  );
  const prevSlide = useCallback(
    () =>
      setSlideIndex(
        (c) => (c - 1 + galleryImages.length) % galleryImages.length
      ),
    []
  );

  useEffect(() => {
    const timer = setInterval(nextSlide, 4000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  // Ensure image max-height doesn't exceed the height of the info column
  useEffect(() => {
    function updateMaxHeight() {
      const img = imageRef.current;
      const info = infoRef.current;
      if (img && info) {
        const h = info.getBoundingClientRect().height;
        img.style.maxHeight = `${h}px`;
      }
    }

    updateMaxHeight();
    window.addEventListener("resize", updateMaxHeight);
    return () => window.removeEventListener("resize", updateMaxHeight);
  }, [animal]);

  if (!animal) {
    return (
      <Section>
        <div className="text-center py-20">
          <h1 className="font-heading text-3xl mb-4">Страница не найдена</h1>
          <Link to="/hunting" className="text-accent hover:underline">
            Вернуться к охоте
          </Link>
        </div>
      </Section>
    );
  }

  return (
    <>
      <Hero title={animal.title} subtitle="" image={animal.image} compact />

      {/* Block 1: Description */}
      <Section>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
          <Reveal>
            <img
              ref={imageRef}
              src={animal.image}
              alt={animal.title}
              className="rounded-lg shadow-luxury w-full h-auto object-cover"
              loading="lazy"
            />
          </Reveal>
          <Reveal delay={200}>
            <div ref={infoRef}>
              <h2 className="font-heading text-3xl font-bold mb-6">
                {animal.title}
              </h2>
              {animal.detailDescription.split("\n\n").map((p, i) => (
                <p
                  key={i}
                  className="text-muted-foreground leading-relaxed mb-4"
                >
                  {p}
                </p>
              ))}
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Block 2: Price table */}
      <Section className="bg-muted/50">
        <SectionHeader title={animal.detailPriceTitle} />
        <div className="max-w-4xl mx-auto">
          <div className="bg-card rounded-lg shadow-card overflow-hidden overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-primary text-primary-foreground">
                  <th className="px-4 py-3 text-left font-semibold">Вид</th>
                  <th className="px-4 py-3 text-left font-semibold">
                    Описание
                  </th>
                  <th className="px-4 py-3 text-right font-semibold">
                    Цена (руб.)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {animal.detailPrices.map((p, i) => (
                  <tr key={i} className="hover:bg-muted/50 transition-colors">
                    <td className="px-4 py-3 text-foreground">{p.type}</td>
                    <td className="px-4 py-3 text-muted-foreground">
                      {p.description}
                    </td>
                    <td className="px-4 py-3 text-right font-semibold text-accent whitespace-nowrap">
                      {p.price}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Section>

      {/* Block 3: Bottom text */}
      <Section>
        <div className="max-w-3xl mx-auto">
          <h2 className="font-heading text-2xl md:text-3xl font-bold mb-6">
            {animal.bottomTitle}
          </h2>
          {animal.bottomText.split("\n\n").map((p, i) => (
            <p key={i} className="text-muted-foreground leading-relaxed mb-4">
              {p}
            </p>
          ))}
          {animal.bottomList && (
            <ul className="list-disc list-inside space-y-2 text-muted-foreground mb-4">
              {animal.bottomList.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          )}
          {animal.bottomNote && (
            <p className="text-foreground font-medium bg-muted/50 rounded-lg p-4 border-l-4 border-accent">
              {animal.bottomNote}
            </p>
          )}
        </div>
      </Section>

      {/* Block 4: Photo slider */}
      <Section className="bg-muted/50">
        <SectionHeader title="Охота в Озерном" />
        <div className="relative max-w-4xl mx-auto">
          <div className="overflow-hidden rounded-lg shadow-luxury">
            <img
              src={galleryImages[slideIndex]}
              alt={`Охота ${slideIndex + 1}`}
              className="w-full h-[400px] object-cover transition-opacity duration-500"
            />
          </div>
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-card/80 backdrop-blur rounded-full flex items-center justify-center text-foreground hover:bg-card transition-colors shadow-lg"
          >
            ‹
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-card/80 backdrop-blur rounded-full flex items-center justify-center text-foreground hover:bg-card transition-colors shadow-lg"
          >
            ›
          </button>
          <div className="flex justify-center gap-2 mt-4">
            {galleryImages.map((_, i) => (
              <button
                key={i}
                onClick={() => setSlideIndex(i)}
                className={`w-2.5 h-2.5 rounded-full transition-all ${i === slideIndex ? "bg-accent w-6" : "bg-muted-foreground/30"}`}
              />
            ))}
          </div>
        </div>
      </Section>

      {/* Block 5: See also */}
      <Section>
        <SectionHeader title="Смотрите также" />
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {seeAlsoLinks.map((item, i) => (
            <Link
              key={i}
              to={item.link}
              className="group relative rounded-lg overflow-hidden h-36 shadow-card hover:shadow-luxury transition-all duration-300"
            >
              <img
                src={item.image}
                alt={item.title}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/50 group-hover:bg-black/40 transition-colors" />
              <div className="relative z-10 h-full flex items-center justify-center p-3">
                <span className="text-card text-sm font-semibold text-center leading-tight">
                  {item.title}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Section>
    </>
  );
}
