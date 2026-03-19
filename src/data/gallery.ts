export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  category: string;
}

export const galleryImages: GalleryImage[] = [
  { id: "1", src: "/src/assets/hero-home.jpg", alt: "Вид на охотничье хозяйство с воздуха", category: "Территория" },
  { id: "2", src: "/src/assets/hunting.jpg", alt: "Олень в осеннем лесу", category: "Охота" },
  { id: "3", src: "/src/assets/cottage.jpg", alt: "Коттедж в зимнем лесу", category: "Проживание" },
  { id: "4", src: "/src/assets/lake.jpg", alt: "Озеро на закате", category: "Природа" },
  { id: "5", src: "/src/assets/accommodation.jpg", alt: "Интерьер рубленого дома", category: "Проживание" },
  { id: "6", src: "/src/assets/banya.jpg", alt: "Русская баня", category: "Отдых" },
  { id: "7", src: "/src/assets/horses.jpg", alt: "Конные прогулки", category: "Активности" },
  { id: "8", src: "/src/assets/cafe.jpg", alt: "Интерьер кафе", category: "Кафе" },
  { id: "9", src: "/src/assets/products.jpg", alt: "Фермерские продукты", category: "Продукция" },
  { id: "10", src: "/src/assets/gazebo.jpg", alt: "Беседка у озера", category: "Отдых" },
  { id: "11", src: "/src/assets/hotel-room.jpg", alt: "Номер в гостинице", category: "Проживание" },
  { id: "12", src: "/src/assets/boar.jpg", alt: "Кабан в осеннем лесу", category: "Охота" },
  { id: "13", src: "/src/assets/moose.jpg", alt: "Лось в зимнем лесу", category: "Охота" },
  { id: "14", src: "/src/assets/fishing-village.jpg", alt: "Рыбацкая деревня", category: "Территория" },
];
