import heroImg from "@/assets/hero-home.jpg";
import deer from "@/assets/deer.jpg";
import cottage1 from "@/assets/Habitation/cottage-1.jpg";
import equipment from "@/assets/equipment.jpg";
import building11 from "@/assets/Habitation/building-11.jpg";
import bathhouse1 from "@/assets/Habitation/bathhouse-1.jpg";
import horses from "@/assets/horses.jpg";
import cafe from "@/assets/cafe.jpg";
import products from "@/assets/products.jpg";
import gazebo2 from "@/assets/gazebo2.jpg";
import hotelRoom from "@/assets/hotel-room.jpg";
import boar from "@/assets/boar.jpg";
import moose from "@/assets/moose.jpg";
import fishingVillage from "@/assets/fishing-village.jpg";
export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  category: string;
}

export const galleryImages: GalleryImage[] = [
  {
    id: "1",
    src: heroImg,
    alt: "Вид на охотничье хозяйство с воздуха",
    category: "Территория",
  },
  {
    id: "2",
    src: deer,
    alt: "Олень в осеннем лесу",
    category: "Охота",
  },
  {
    id: "3",
    src: cottage1,
    alt: "Коттедж в летнем лесу",
    category: "Проживание",
  },
  {
    id: "4",
    src: equipment,
    alt: "Озеро на закате",
    category: "Природа",
  },
  {
    id: "5",
    src: building11,
    alt: "Интерьер рубленого дома",
    category: "Проживание",
  },
  {
    id: "6",
    src: bathhouse1,
    alt: "Русская баня",
    category: "Отдых",
  },
  {
    id: "7",
    src: horses,
    alt: "Конные прогулки",
    category: "Активности",
  },
  {
    id: "8",
    src: cafe,
    alt: "Интерьер кафе",
    category: "Кафе",
  },
  {
    id: "9",
    src: products,
    alt: "Фермерские продукты",
    category: "Продукция",
  },
  {
    id: "10",
    src: gazebo2,
    alt: "Беседка у озера",
    category: "Отдых",
  },
  {
    id: "11",
    src: hotelRoom,
    alt: "Номер в гостинице",
    category: "Проживание",
  },
  {
    id: "12",
    src: boar,
    alt: "Кабан в осеннем лесу",
    category: "Охота",
  },
  {
    id: "13",
    src: moose,
    alt: "Лось в осеннем лесу",
    category: "Охота",
  },
  {
    id: "14",
    src: fishingVillage,
    alt: "Рыбацкая деревня",
    category: "Территория",
  },
];
