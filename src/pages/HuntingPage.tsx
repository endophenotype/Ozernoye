import { Link } from "react-router-dom";
import Hero from "@/components/sections/Hero";
import { Section, SectionHeader, Reveal } from "@/components/layout/Section";
import { Button } from "@/components/ui/button";
import { huntingAnimals } from "@/data/huntingDetails";
import { useEffect, useRef } from "react";
import huntingImg from "@/assets/hunting.jpg";

export default function HuntingPage() {
  const imageRefs = useRef<Array<HTMLImageElement | null>>([]);
  const infoRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    function updateAll() {
      imageRefs.current.forEach((img, idx) => {
        const info = infoRefs.current[idx];
        if (img && info) {
          const h = info.getBoundingClientRect().height;
          img.style.maxHeight = `${h}px`;
          img.style.height = "auto";
        }
      });
    }

    updateAll();
    window.addEventListener("resize", updateAll);
    window.addEventListener("load", updateAll);
    return () => {
      window.removeEventListener("resize", updateAll);
      window.removeEventListener("load", updateAll);
    };
  }, []);
  return (
    <>
      <Hero
        title="Охота"
        subtitle="Организованная охота на 82 000 гектарах угодий Калужской области"
        image={huntingImg}
        compact
      />

      <Section>
        <SectionHeader
          title="Виды охоты"
          subtitle="Разнообразие дичи для любого уровня подготовки"
        />
        <div className="space-y-16">
          {huntingAnimals.map((animal, i) => (
            <Reveal key={animal.id} delay={i * 100}>
              <div
                className={`grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch ${i % 2 === 1 ? "" : ""}`}
              >
                <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                  <img
                    ref={(el) => (imageRefs.current[i] = el)}
                    src={animal.image}
                    alt={animal.title}
                    className="rounded-lg shadow-luxury w-full min-h-72 h-auto object-cover"
                    loading="lazy"
                    onLoad={() => {
                      const img = imageRefs.current[i];
                      const info = infoRefs.current[i];
                      if (img && info) {
                        img.style.maxHeight = `${info.getBoundingClientRect().height}px`;
                        img.style.height = "auto";
                      }
                    }}
                  />
                </div>
                <div
                  ref={(el) => (infoRefs.current[i] = el)}
                  className={i % 2 === 1 ? "lg:order-1" : ""}
                >
                  <h3 className="font-heading text-2xl md:text-3xl font-bold mb-4">
                    {animal.title}
                  </h3>
                  <div className="bg-card rounded-lg shadow-card overflow-hidden mb-4">
                    <div className="divide-y divide-border">
                      {animal.prices.map((p, j) => (
                        <div
                          key={j}
                          className="flex items-center justify-between px-4 py-3 hover:bg-muted/50 transition-colors"
                        >
                          <span className="text-sm text-foreground">
                            {p.name}
                          </span>
                          <span className="text-sm font-semibold text-accent whitespace-nowrap ml-4">
                            {p.price}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <Link to={`/hunting/${animal.slug}`}>
                    <Button variant="luxury" size="sm">
                      Подробнее
                    </Button>
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
