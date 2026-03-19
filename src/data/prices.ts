export interface PriceCategory {
  id: string;
  title: string;
  items: PriceItem[];
}

export interface PriceItem {
  name: string;
  price: string;
  unit?: string;
  note?: string;
}

export const priceCategories: PriceCategory[] = [
  {
    id: "hunting",
    title: "Охота",
    items: [
      { name: "Организация охоты (1 день)", price: "5 000", unit: "₽/чел" },
      { name: "Охота на лань (трофей)", price: "35 000", unit: "₽" },
      { name: "Охота на лося", price: "от 60 000", unit: "₽" },
      { name: "Охота на оленя", price: "от 45 000", unit: "₽" },
      { name: "Охота на косулю", price: "от 25 000", unit: "₽" },
      { name: "Охота на кабана", price: "от 30 000", unit: "₽" },
      { name: "Охота на дичь (в т.ч. обслуживание)", price: "от 3 000", unit: "₽/чел" },
      { name: "Сопровождение егеря", price: "3 000", unit: "₽/день" },
    ],
  },
  {
    id: "meat",
    title: "Свежее мясо",
    items: [
      { name: "Оленина (вырезка)", price: "1 200", unit: "₽/кг" },
      { name: "Кабанина", price: "800", unit: "₽/кг" },
      { name: "Лосятина", price: "900", unit: "₽/кг" },
      { name: "Мясо лани", price: "1 100", unit: "₽/кг" },
      { name: "Колбасы из дичи", price: "1 500", unit: "₽/кг" },
      { name: "Копчёности", price: "1 800", unit: "₽/кг" },
    ],
  },
  {
    id: "horses",
    title: "Услуги конного двора",
    items: [
      { name: "Прогулка (1 час)", price: "2 000", unit: "₽" },
      { name: "Маршрут (2 часа)", price: "3 500", unit: "₽" },
      { name: "Обучение верховой езде", price: "2 500", unit: "₽/час" },
      { name: "Фотосессия с лошадьми", price: "3 000", unit: "₽" },
    ],
  },
  {
    id: "banya",
    title: "Баня",
    items: [
      { name: "Баня (2 часа)", price: "3 000", unit: "₽" },
      { name: "Баня (4 часа)", price: "5 000", unit: "₽" },
      { name: "Веники (берёзовые/дубовые)", price: "300", unit: "₽/шт" },
      { name: "Чай из трав", price: "500", unit: "₽" },
    ],
  },
  {
    id: "animals",
    title: "Животные для разведения",
    items: [
      { name: "Лань (самка)", price: "от 80 000", unit: "₽" },
      { name: "Лань (самец)", price: "от 100 000", unit: "₽" },
      { name: "Олень пятнистый", price: "от 120 000", unit: "₽" },
      { name: "Муфлон", price: "от 90 000", unit: "₽" },
    ],
  },
  {
    id: "rental",
    title: "Аренда и прокат",
    items: [
      { name: "Снегоход (1 час)", price: "3 000", unit: "₽" },
      { name: "Квадроцикл (1 час)", price: "2 500", unit: "₽" },
      { name: "Лодка (1 час)", price: "1 000", unit: "₽" },
      { name: "Велосипед (1 час)", price: "500", unit: "₽" },
      { name: "Беседка (сутки)", price: "3 000", unit: "₽" },
      { name: "Мангал", price: "500", unit: "₽" },
    ],
  },
];
