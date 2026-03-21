import building1 from "@/assets/Habitation/building-1.jpg";
import cottage1 from "@/assets/Habitation/cottage-1.jpg";
import village1 from "@/assets/Habitation/village-1.jpg";
import bathhouse1 from "@/assets/Habitation/bathhouse-1.jpg";
export interface Accommodation {
  id: string;
  title: string;
  description: string;
  image: string;
  features: string[];
  priceFrom: number;
  capacity: string;
}

export const accommodations: Accommodation[] = [
  {
    id: "log-houses",
    title: "Рубленые дома",
    description:
      "Уютные дома из натурального сруба с камином и всеми удобствами. Идеальны для семейного отдыха и компаний.",
    image: building1,
    features: ["Камин", "Кухня", "Wi-Fi", "Парковка", "Терраса"],
    priceFrom: 8000,
    capacity: "до 8 гостей",
  },
  {
    id: "cottages",
    title: "Коттеджи",
    description:
      "Комфортабельные коттеджи с современной отделкой и панорамными видами на лес и озеро.",
    image: cottage1,
    features: ["Панорамные окна", "Кухня", "Барбекю", "Баня", "Wi-Fi"],
    priceFrom: 12000,
    capacity: "до 10 гостей",
  },
  {
    id: "fishing-village",
    title: "Гостиницы в рыбацкой деревне",
    description:
      "Уютные номера на берегу озера. Причал для рыбалки в шаговой доступности.",
    image: village1,
    features: ["Вид на озеро", "Причал", "Ресторан", "Wi-Fi"],
    priceFrom: 4000,
    capacity: "до 4 гостей",
  },
  {
    id: "banya",
    title: "Бани",
    description:
      "Настоящие русские бани из кедра и липы. Купель, веники, чай из трав.",
    image: bathhouse1,
    features: ["Парная", "Купель", "Комната отдыха", "Веники"],
    priceFrom: 3000,
    capacity: "до 6 гостей",
  },
];
