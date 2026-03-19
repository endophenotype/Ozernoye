import { useParams, Link } from "react-router-dom";
import Hero from "@/components/sections/Hero";
import { Section, SectionHeader, Reveal } from "@/components/layout/Section";
import { Button } from "@/components/ui/button";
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
import village1 from "@/assets/Habitation/village-1.jpg";
import bathhouse1 from "@/assets/Habitation/bathhouse-1.jpg";
const allRooms: Record<
  string,
  {
    name: string;
    capacity: string;
    image: string;
    price: string;
    description: string;
  }[]
> = {
  houses: [
    {
      name: "Дом № 1",
      capacity: "3,4 мест",
      image: building1,
      price: "от 5 000",
      description:
        "Уютный рубленый дом с камином, оборудованной кухней и верандой с видом на лес.",
    },
    {
      name: "Дом № 2",
      capacity: "3,4 мест",
      image: building2,
      price: "от 5 000",
      description:
        "Уютный рубленый дом с камином, оборудованной кухней и верандой.",
    },
    {
      name: "Дом № 3 с баней",
      capacity: "3,4 мест",
      image: building3,
      price: "от 7 000",
      description:
        "Рубленый дом с собственной баней. Идеально для отдыха компанией.",
    },
    {
      name: "Дом № 12",
      capacity: "4,6 мест",
      image: building4,
      price: "от 8 000",
      description:
        "Просторный дом для большой компании с полностью оборудованной кухней.",
    },
    {
      name: "Дом № 13",
      capacity: "4,6 мест",
      image: building5,
      price: "от 8 000",
      description: "Просторный рубленый дом с верандой и мангальной зоной.",
    },
    {
      name: "Новый дом № 14",
      capacity: "8 мест",
      image: building6,
      price: "от 12 000",
      description: "Новый просторный дом на 8 мест с современной отделкой.",
    },
    {
      name: "Новый дом № 15",
      capacity: "6 мест",
      image: building7,
      price: "от 10 000",
      description: "Современный дом на 6 мест.",
    },
    {
      name: "Новый дом № 16",
      capacity: "6 мест",
      image: building8,
      price: "от 10 000",
      description: "Новый дом с панорамными окнами.",
    },
    {
      name: "Новый дом № 18",
      capacity: "4 мест",
      image: building9,
      price: "от 7 000",
      description: "Уютный новый дом.",
    },
    {
      name: "Новый дом № 19",
      capacity: "4 мест",
      image: building10,
      price: "от 7 000",
      description: "Новый дом с видом на озеро.",
    },
    {
      name: "Новый дом № 20",
      capacity: "10 мест",
      image: building11,
      price: "от 15 000",
      description: "Самый большой дом комплекса на 10 мест.",
    },
  ],
  cottages: [
    {
      name: "Дом № 8",
      capacity: "3,4 мест",
      image: cottage1,
      price: "от 6 000",
      description: "Коттедж с отдельной кухней и гостиной.",
    },
    {
      name: "Дом № 9",
      capacity: "5 мест",
      image: cottage1,
      price: "от 8 000",
      description: "Просторный коттедж на 5 мест.",
    },
    {
      name: "Дом № 11",
      capacity: "5 мест",
      image: cottage1,
      price: "от 8 000",
      description: "Коттедж с верандой и видом на лес.",
    },
    {
      name: "Дом № 10",
      capacity: "6 мест",
      image: cottage1,
      price: "от 10 000",
      description: "Большой коттедж для семейного отдыха.",
    },
  ],
  fishing: [
    {
      name: "Гостиница № 5.1",
      capacity: "2 мест",
      image: village1,
      price: "от 3 000",
      description: "Уютный номер в рыбацкой деревне.",
    },
    {
      name: "Гостиница № 5.2",
      capacity: "4 мест",
      image: village1,
      price: "от 5 000",
      description: "Просторный номер у воды.",
    },
    {
      name: "Гостиница № 5.3",
      capacity: "4 мест",
      image: village1,
      price: "от 5 000",
      description: "Номер с видом на озеро.",
    },
    {
      name: "Гостиница № 5.4",
      capacity: "2 мест",
      image: village1,
      price: "от 3 000",
      description: "Компактный номер для двоих.",
    },
    {
      name: "Гостиница № 6.2",
      capacity: "2 мест",
      image: village1,
      price: "от 3 000",
      description: "Стандартный номер.",
    },
    {
      name: "Гостиница № 6.3",
      capacity: "2 мест",
      image: village1,
      price: "от 3 000",
      description: "Стандартный номер.",
    },
    {
      name: "Гостиница № 6.5",
      capacity: "3 мест",
      image: village1,
      price: "от 4 000",
      description: "Номер на 3 места.",
    },
    {
      name: "Гостиница № 6.7",
      capacity: "2 мест",
      image: village1,
      price: "от 3 000",
      description: "Уютный номер.",
    },
    {
      name: "Гостиница № 7.2",
      capacity: "2 мест",
      image: village1,
      price: "от 3 000",
      description: "Стандартный номер.",
    },
    {
      name: "Гостиница № 7.3",
      capacity: "4 мест",
      image: village1,
      price: "от 5 000",
      description: "Просторный номер.",
    },
    {
      name: "Гостиница № 7.5",
      capacity: "4 мест",
      image: village1,
      price: "от 5 000",
      description: "Номер с видом.",
    },
    {
      name: "Гостиница № 7.6",
      capacity: "2 мест",
      image: village1,
      price: "от 3 000",
      description: "Номер у воды.",
    },
    {
      name: "Стандартный д. Воронино №1",
      capacity: "2 мест",
      image: village1,
      price: "от 3 000",
      description: "Стандартный номер в д. Воронино.",
    },
    {
      name: "Стандартный д. Воронино №2",
      capacity: "2 мест",
      image: village1,
      price: "от 3 000",
      description: "Стандартный номер.",
    },
    {
      name: "Стандартный д. Воронино №3",
      capacity: "1 мест",
      image: village1,
      price: "от 2 000",
      description: "Одноместный номер.",
    },
  ],
  banya: [
    {
      name: "Баня № 1",
      capacity: "3 мест",
      image: bathhouse1,
      price: "от 2 000/чел",
      description: "Классическая русская баня.",
    },
    {
      name: "Баня №2 с бильярдом",
      capacity: "4 мест",
      image: bathhouse1,
      price: "от 2 500/чел",
      description: "Баня с бильярдной комнатой.",
    },
    {
      name: "Баня №3 Воронино",
      capacity: "4 мест",
      image: bathhouse1,
      price: "от 2 000/чел",
      description: "Баня в деревне Воронино.",
    },
  ],
};

export default function AccommodationDetailPage() {
  const { categoryId, roomIndex } = useParams();
  const rooms = categoryId ? allRooms[categoryId] : null;
  const room = rooms && roomIndex ? rooms[parseInt(roomIndex)] : null;

  if (!room) {
    return (
      <Section>
        <div className="text-center py-20">
          <h1 className="font-heading text-3xl mb-4">Страница не найдена</h1>
          <Link to="/accommodation" className="text-accent hover:underline">Вернуться к проживанию</Link>
        </div>
      </Section>
    );
  }

  return (
    <>
      <Hero title={room.name} subtitle={room.capacity} image={room.image} compact />
      <Section>
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Reveal>
              <img src={room.image} alt={room.name} className="rounded-lg shadow-luxury w-full h-[350px] object-cover" />
            </Reveal>
            <Reveal delay={200}>
              <div>
                <h2 className="font-heading text-3xl font-bold mb-4">{room.name}</h2>
                <p className="text-muted-foreground mb-2">{room.capacity}</p>
                <p className="text-muted-foreground leading-relaxed mb-6">{room.description}</p>
                <p className="text-2xl font-bold text-accent mb-6">{room.price} руб./сутки</p>
                <Link to="/contacts">
                  <Button variant="hero" size="lg">Забронировать</Button>
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </Section>
    </>
  );
}
