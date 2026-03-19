import { Link } from "react-router-dom";
import Hero from "@/components/sections/Hero";
import { Section, SectionHeader } from "@/components/layout/Section";
import heroImg from "@/assets/hero-home.jpg";
import huntingImg from "@/assets/hunting.jpg";
import horsesImg from "@/assets/horses.jpg";
import hotelImg from "@/assets/hotel-room.jpg";
import lakeImg from "@/assets/lake.jpg";
import cafeImg from "@/assets/cafe.jpg";
import productsImg from "@/assets/products.jpg";

interface GalleryCategory {
  id: string;
  title: string;
  photoCount: number;
  date: string;
  image: string;
}

const galleryCategories: GalleryCategory[] = [
  { id: "may", title: "Май в Озерном", photoCount: 13, date: "30.05.2018", image: heroImg },
  { id: "hunting", title: "Охота в Озерном", photoCount: 21, date: "18.10.2017", image: huntingImg },
  { id: "horses", title: "Конный двор", photoCount: 20, date: "19.10.2017", image: horsesImg },
  { id: "rooms", title: "Номерной фонд", photoCount: 32, date: "19.10.2017", image: hotelImg },
  { id: "landscapes", title: "Очаровательные пейзажи", photoCount: 41, date: "19.10.2017", image: lakeImg },
  { id: "events", title: "Праздники и мероприятия", photoCount: 9, date: "19.10.2017", image: cafeImg },
  { id: "farm", title: "Ферма", photoCount: 5, date: "19.10.2017", image: productsImg },
];

export default function GalleryPage() {
  return (
    <>
      <Hero
        title="Галерея"
        subtitle="Красота природы и комфорт нашего хозяйства в фотографиях"
        compact
      />
      <Section>
        <SectionHeader title="Фотогалерея" subtitle="Выберите раздел для просмотра" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryCategories.map((cat) => (
            <Link
              key={cat.id}
              to={`/gallery/${cat.id}`}
              className="group relative rounded-lg overflow-hidden h-64 shadow-card hover:shadow-luxury transition-all duration-500"
            >
              <img
                src={cat.image}
                alt={cat.title}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent group-hover:from-black/60 transition-colors" />
              <div className="relative z-10 h-full flex flex-col items-center justify-center text-center p-6">
                <span className="text-card/70 text-sm font-medium mb-2">{cat.photoCount} фото</span>
                <h3 className="font-heading text-2xl font-bold text-card mb-2">{cat.title}</h3>
                <span className="text-card/60 text-xs">Дата добавления {cat.date}</span>
              </div>
            </Link>
          ))}
        </div>
      </Section>
    </>
  );
}
