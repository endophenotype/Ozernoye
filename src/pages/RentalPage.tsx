import { Link } from "react-router-dom";
import Hero from "@/components/sections/Hero";
import { Section, SectionHeader } from "@/components/layout/Section";
import { Button } from "@/components/ui/button";
import gazeboImg from "@/assets/gazebo.jpg";

interface Dock {
  name: string;
  note?: string;
}

interface RentalZone {
  id: string;
  title: string;
  docks: Dock[];
}

const zones: RentalZone[] = [
  {
    id: "sport",
    title: "СПОРТИВНЫЙ ВОДОЕМ",
    docks: [
      { name: "Мостик №11", note: "с навесом" },
      { name: "Мостик №12", note: "с навесом" },
      { name: "Мостик №13", note: "с навесом" },
      { name: "Мостик №14", note: "с навесом" },
      { name: "Мостик №15", note: "с навесом" },
      { name: "Мостик №16", note: "с навесом" },
      { name: "Мостик №17" },
      { name: "Мостик №18" },
      { name: "Мостик №19" },
      { name: "Мостик №20" },
      { name: "Мостик №21" },
      { name: "Мостик №22", note: "с навесом" },
      { name: "Мостик №23", note: "с навесом" },
    ],
  },
  {
    id: "dam",
    title: "ДАМБА",
    docks: Array.from({ length: 25 }, (_, i) => ({ name: `Мостик №${i + 1}` })),
  },
  {
    id: "opposite",
    title: "СПОРТИВНЫЙ ВОДОЕМ (ПРОТИВОПОЛОЖНЫЙ БЕРЕГ)",
    docks: Array.from({ length: 8 }, (_, i) => ({ name: `Мостик №${i + 1}` })),
  },
  {
    id: "island",
    title: "ОСТРОВ",
    docks: [
      { name: "Мостик №1", note: "с навесом" },
      { name: "Мостик №2" },
      { name: "Мостик №3" },
      { name: "Мостик №4" },
      { name: "Мостик №5" },
      { name: "Мостик №6" },
      { name: "Мостик №7" },
      { name: "Мостик №8" },
      { name: "Мостик №10" },
      { name: "Мостик №11", note: "с навесом" },
      { name: "Мостик №12" },
      { name: "Мостик №13", note: "с навесом" },
      { name: "Мостик №14", note: "с навесом, от 3 до 5 человек" },
    ],
  },
];

export default function RentalPage() {
  return (
    <>
      <Hero title="Аренда" subtitle="Мостики и места для рыбалки" image={gazeboImg} compact />

      {/* Anchor links */}
      <div className="sticky top-16 z-30 bg-card/95 backdrop-blur-md border-b border-border">
        <div className="container mx-auto px-4 py-3 flex flex-wrap gap-3 justify-center">
          {zones.map((zone) => (
            <a
              key={zone.id}
              href={`#${zone.id}`}
              className="text-xs sm:text-sm font-semibold text-foreground hover:text-accent transition-colors px-3 py-2 rounded-md hover:bg-muted"
            >
              {zone.title}
            </a>
          ))}
        </div>
      </div>

      {zones.map((zone) => (
        <Section key={zone.id} id={zone.id}>
          <SectionHeader title={zone.title} />
          <div className="space-y-2 max-w-3xl mx-auto">
            {zone.docks.map((dock, i) => (
              <div
                key={i}
                className="flex items-center justify-between bg-card rounded-lg px-6 py-4 shadow-card hover:shadow-luxury transition-all duration-300"
              >
                <div>
                  <span className="font-medium text-foreground">{dock.name}</span>
                  {dock.note && <span className="text-muted-foreground text-sm ml-2">({dock.note})</span>}
                </div>
                <Link to="/contacts">
                  <Button variant="luxury" size="sm">Забронировать</Button>
                </Link>
              </div>
            ))}
          </div>
        </Section>
      ))}
    </>
  );
}
