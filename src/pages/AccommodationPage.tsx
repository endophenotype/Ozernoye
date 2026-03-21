import { Link } from "react-router-dom";
import Hero from "@/components/sections/Hero";
import { Section, SectionHeader } from "@/components/layout/Section";
import building1 from "@/assets/Habitation/building-1.jpg";
import building2 from "@/assets/Habitation/building-2.jpg";
import building3 from "@/assets/Habitation/building-3.jpg";
import building4 from "@/assets/Habitation/building-4.jpg";
import building5 from "@/assets/Habitation/building-5.jpg";
import building6 from "@/assets/Habitation/building-6.jpg";
import building7 from "@/assets/Habitation/building-7.jpg";
import building8 from "@/assets/Habitation/building-8.jpg";
import building9 from "@/assets/Habitation/building-9.jpg";
import building10 from "@/assets/Habitation/building-10.jpg";
import building11 from "@/assets/Habitation/building-11.jpg";
import cottage1 from "@/assets/Habitation/cottage-1.jpg";
import cottage2 from "@/assets/Habitation/cottage-2.jpg";
import village1 from "@/assets/Habitation/village-1.jpg";
import bathhouse1 from "@/assets/Habitation/bathhouse-1.jpg";
interface Room {
  name: string;
  capacity: string;
  image: string;
}

interface AccommodationCategory {
  id: string;
  title: string;
  rooms: Room[];
}

const categories: AccommodationCategory[] = [
  {
    id: "houses",
    title: "РУБЛЕНЫЕ ДОМА",
    rooms: [
      { name: "Дом № 1", capacity: "3,4 мест", image: building1 },
      { name: "Дом № 2", capacity: "3,4 мест", image: building2 },
      {
        name: "Дом № 3 с баней",
        capacity: "3,4 мест",
        image: building3,
      },
      { name: "Дом № 12", capacity: "4,6 мест", image: building4 },
      { name: "Дом № 13", capacity: "4,6 мест", image: building5 },
      { name: "Новый дом № 14", capacity: "8 мест", image: building6 },
      { name: "Новый дом № 15", capacity: "6 мест", image: building7 },
      { name: "Новый дом № 16", capacity: "6 мест", image: building8 },
      { name: "Новый дом № 18", capacity: "4 мест", image: building9 },
      { name: "Новый дом № 19", capacity: "4 мест", image: building10 },
      { name: "Новый дом № 20", capacity: "10 мест", image: building11 },
    ],
  },
  {
    id: "cottages",
    title: "КОТТЕДЖИ",
    rooms: [
      { name: "Дом № 8", capacity: "3,4 мест", image: cottage1 },
      { name: "Дом № 9", capacity: "5 мест", image: cottage1 },
      { name: "Дом № 11", capacity: "5 мест", image: cottage1 },
      { name: "Дом № 10", capacity: "6 мест", image: cottage1 },
    ],
  },
  {
    id: "fishing",
    title: "РЫБАЦКАЯ ДЕРЕВНЯ",
    rooms: [
      { name: "Гостиница № 5.1", capacity: "2 мест", image: village1 },
      { name: "Гостиница № 5.2", capacity: "4 мест", image: village1 },
      { name: "Гостиница № 5.3", capacity: "4 мест", image: village1 },
      { name: "Гостиница № 5.4", capacity: "2 мест", image: village1 },
      { name: "Гостиница № 6.2", capacity: "2 мест", image: village1 },
      { name: "Гостиница № 6.3", capacity: "2 мест", image: village1 },
      { name: "Гостиница № 6.5", capacity: "3 мест", image: village1 },
      { name: "Гостиница № 6.7", capacity: "2 мест", image: village1 },
      { name: "Гостиница № 7.2", capacity: "2 мест", image: village1 },
      { name: "Гостиница № 7.3", capacity: "4 мест", image: village1 },
      { name: "Гостиница № 7.5", capacity: "4 мест", image: village1 },
      { name: "Гостиница № 7.6", capacity: "2 мест", image: village1 },
      {
        name: "Стандартный д. Воронино №1",
        capacity: "2 мест",
        image: village1,
      },
      {
        name: "Стандартный д. Воронино №2",
        capacity: "2 мест",
        image: village1,
      },
      {
        name: "Стандартный д. Воронино №3",
        capacity: "1 мест",
        image: village1,
      },
    ],
  },
  {
    id: "banya",
    title: "БАНИ",
    rooms: [
      { name: "Баня № 1", capacity: "3 мест", image: bathhouse1 },
      { name: "Баня №2 с бильярдом", capacity: "4 мест", image: bathhouse1 },
      { name: "Баня №3 Воронино", capacity: "4 мест", image: bathhouse1 },
    ],
  },
];

export default function AccommodationPage() {
  return (
    <>
      <Hero
        title="Проживание"
        subtitle="Комфортное размещение в сердце природы"
        image={cottage2}
        compact
      />

      {/* Anchor links */}
      <div className="sticky top-16 z-30 bg-card/95 backdrop-blur-md border-b border-border">
        <div className="container mx-auto px-4 py-3 flex flex-wrap gap-3 justify-center">
          {categories.map((cat) => (
            <a
              key={cat.id}
              href={`#${cat.id}`}
              className="text-sm font-semibold text-foreground hover:text-accent transition-colors px-4 py-2 rounded-md hover:bg-muted"
            >
              {cat.title}
            </a>
          ))}
        </div>
      </div>

      {categories.map((cat) => (
        <Section key={cat.id} id={cat.id}>
          <SectionHeader title={cat.title} />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {cat.rooms.map((room, i) => (
              <Link
                key={i}
                to={`/accommodation/${cat.id}/${i}`}
                className="group relative rounded-lg overflow-hidden h-56 shadow-card hover:shadow-luxury transition-all duration-500"
              >
                <img
                  src={room.image}
                  alt={room.name}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="relative z-10 h-full flex flex-col items-center justify-center text-center p-4">
                  <span className="text-card/70 text-sm mb-1">
                    {room.capacity}
                  </span>
                  <h3 className="font-heading text-xl font-bold text-card">
                    {room.name}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </Section>
      ))}
    </>
  );
}
