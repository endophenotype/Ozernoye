export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  link: string;
}

export const services: Service[] = [
  {
    id: "hunting",
    title: "Охота",
    description: "Организация охоты на лося, оленя, кабана, лань и дичь на 82 000 гектарах угодий.",
    icon: "🎯",
    link: "/hunting",
  },
  {
    id: "meat",
    title: "Свежее мясо",
    description: "Экологически чистое мясо и мясные деликатесы собственного производства.",
    icon: "🥩",
    link: "/products",
  },
  {
    id: "horses",
    title: "Услуги конного двора",
    description: "Конные прогулки по живописным маршрутам, обучение верховой езде.",
    icon: "🐎",
    link: "/activities",
  },
  {
    id: "banya",
    title: "Баня",
    description: "Традиционная русская баня с парной, купелью и комнатой отдыха.",
    icon: "🧖",
    link: "/accommodation",
  },
  {
    id: "animals",
    title: "Животные для разведения",
    description: "Продажа племенных животных: олени, лани, муфлоны.",
    icon: "🦌",
    link: "/products",
  },
  {
    id: "rental",
    title: "Аренда и прокат",
    description: "Аренда снегоходов, квадроциклов, лодок и спортивного инвентаря.",
    icon: "🏂",
    link: "/rental",
  },
];

export const advantages = [
  { title: "82 000 га", description: "охотничьих угодий", icon: "🌲" },
  { title: "Чистая природа", description: "экологически чистый район", icon: "🍃" },
  { title: "Комфорт", description: "комфортное проживание", icon: "🏡" },
  { title: "Охота", description: "организация охоты", icon: "🎯" },
  { title: "Конные прогулки", description: "верховая езда", icon: "🐴" },
];

export const activities = [
  { title: "Охота", description: "Организованная охота на крупную и мелкую дичь", image: "/src/assets/hunting.jpg", link: "/hunting" },
  { title: "Бани", description: "Русские бани из кедра и липы", image: "/src/assets/banya.jpg", link: "/accommodation" },
  { title: "Проживание", description: "Коттеджи, рубленые дома, гостиницы", image: "/src/assets/cottage.jpg", link: "/accommodation" },
  { title: "Кафе", description: "Блюда из фермерских продуктов", image: "/src/assets/cafe.jpg", link: "/cafe" },
  { title: "Конные прогулки", description: "Маршруты по живописным местам", image: "/src/assets/horses.jpg", link: "/activities" },
  { title: "Бильярд", description: "Бильярдные столы в комнатах отдыха", image: "/src/assets/accommodation.jpg", link: "/activities" },
  { title: "Аренда инвентаря", description: "Снегоходы, квадроциклы, лодки", image: "/src/assets/lake.jpg", link: "/rental" },
  { title: "Прогулки по лесу", description: "Пешие маршруты по заповедным местам", image: "/src/assets/hero-home.jpg", link: "/activities" },
  { title: "Беседки", description: "Беседки для отдыха на природе", image: "/src/assets/gazebo.jpg", link: "/rental" },
  { title: "Мини-зоопарк", description: "Олени, лани и другие животные", image: "/src/assets/hunting.jpg", link: "/activities" },
];
