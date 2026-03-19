import huntingImg from "@/assets/hunting.jpg";
import boarImg from "@/assets/boar.jpg";
import deerImg from "@/assets/deer.jpg";
import mooseImg from "@/assets/moose.jpg";
import lakeImg from "@/assets/lake.jpg";
import fallowDeerImg from "@/assets/fallow-deer.jpg";
import roeDeerImg from "@/assets/roe-deer.jpg";
import pheasant from "@/assets/pheasant.jpg";
export interface HuntingPriceItem {
  name: string;
  price: string;
}

export interface HuntingAnimal {
  id: string;
  slug: string;
  title: string;
  image: string;
  description: string;
  prices: HuntingPriceItem[];
  detailDescription: string;
  detailPriceTitle: string;
  detailPrices: { type: string; description: string; price: string }[];
  bottomTitle: string;
  bottomText: string;
  bottomList?: string[];
  bottomNote?: string;
}

export const huntingAnimals: HuntingAnimal[] = [
  {
    id: "deer",
    slug: "deer",
    title: "Охота на оленя",
    image: deerImg,
    description: "Благородный олень — желанный трофей для каждого охотника.",
    prices: [
      {
        name: "Олень пятнистый не трофейный (молодняк до 1 года)",
        price: "50 000 руб",
      },
      {
        name: "Олень пятнистый не трофейный (от 1 года до 2х лет)",
        price: "85 000 руб",
      },
      {
        name: "Олень пятнистый трофейный (взрослый самец) 4 отростка",
        price: "110 000 руб",
      },
      {
        name: "Олень пятнистый трофейный (взрослый самец) 5 отростков",
        price: "125 000 руб",
      },
      {
        name: "Олень пятнистый трофейный (взрослый самец) 6 отростков",
        price: "140 000 руб",
      },
      { name: "Олень благородный до 1 года", price: "65 000 руб" },
      {
        name: "Олень благородный взрослый (от 1 года до 2 лет)",
        price: "95 000 руб",
      },
      {
        name: "Олень благородный трофейный 3 или 5 отростка",
        price: "145 000 руб",
      },
      { name: "Олень благородный трофейный 6 отростков", price: "165 000 руб" },
      { name: "Олень благородный трофейный 7 отростков", price: "215 000 руб" },
      {
        name: "Олень благородный трофейный более 7 отростков",
        price: "10 000 руб за каждый отросток",
      },
      { name: "Марал до 1 года", price: "80 000 руб." },
      { name: "Марал (от 1 до 2-х лет)", price: "120 000 руб." },
    ],
    detailDescription:
      "С самых давних времен олень представлял огромный интерес для человека. В России охота на оленя не потеряла свою популярность. Все дело в том, что оленина – мясо не только вкусное, но и богатое полезными веществами и лечебными свойствами. В мясе оленя содержатся микроэлементы и полезные витамины. Все витамины и полезные вещества делают мясо оленя привлекательным продуктом для человека, а также помогают бороться с заболеваниями сердечнососудистой, пищеварительной и нервной системы.\n\nКак правило, дикие олени ведут стадную жизнь. Охота на оленя ведется обычно в зимний период времени. Время открытия можно считать начало сентября, а сам сезон длиться до первого января. Во время охоты нужно соблюдать осторожность, так как у оленей хорошо развито обоняние.",
    detailPriceTitle: "Охота на оленя",
    detailPrices: [
      {
        type: "Олень пятнистый",
        description: "от 1 года до 2 лет",
        price: "85 000,00",
      },
      {
        type: "Олень пятнистый трофейный (взрослый) самец*",
        description: "4 отростка",
        price: "110 000,00",
      },
      {
        type: "Олень пятнистый трофейный (взрослый) самец*",
        description: "5 отростков",
        price: "125 000,00",
      },
      {
        type: "Олень пятнистый трофейный (взрослый) самец*",
        description: "6 отростков",
        price: "140 000,00",
      },
      {
        type: "Олень благородный",
        description: "до 1 года",
        price: "65 000,00",
      },
      {
        type: "Олень благородный взрослый",
        description: "(от 1 года до 2 лет)",
        price: "95 000,00",
      },
      {
        type: "Олень благородный трофейный (взрослый самец)",
        description: "3-5 отростка",
        price: "145 000,00",
      },
      {
        type: "Олень благородный трофейный (взрослый самец)",
        description: "6 отростков",
        price: "165 000,00",
      },
      {
        type: "Олень благородный трофейный (взрослый самец)",
        description: "более 7 отростков",
        price: "215 000,00",
      },
      { type: "Марал", description: "до 1 года", price: "80 000,00" },
      {
        type: "Марал",
        description: "от 1 года до 2-х лет",
        price: "120 000,00",
      },
    ],
    bottomTitle: "Охота на оленя цена в Подмосковье",
    bottomText:
      "Необходимо отметить, что охота на дикого оленя зимой требует затрат и большого количества времени. От охотника необходима огромная выдержка, терпение и упорство.\n\nСуществуют основные способы охоты на пятнистого оленя:",
    bottomList: [
      "с вышки",
      "приманиванием",
      "скрадыванием",
      "облавой",
      "с подхода",
    ],
    bottomNote:
      "Если вы хотите поохотиться на благородного или северного оленя с ружьем в московской области, то выбирайте для этого нашу компанию «Озерное». При прибытии на базу вам нужно иметь с собой обязательно охотничий билет, разрешение на ношение и хранение оружия!",
  },
  {
    id: "fallow",
    slug: "fallow",
    title: "Охота на лань",
    image: fallowDeerImg,
    description: "Лань — грациозное животное, обитающее в нашем хозяйстве.",
    prices: [
      { name: "Лань (молодняк до года)", price: "65 000 руб" },
      { name: "Лань (от 1 года до 2х лет)", price: "95 000 руб" },
      { name: "Лань трофейная 4,5 отростков", price: "175 000 руб" },
      { name: "Лань трофейная 6 отростков", price: "195 000 руб" },
      {
        name: "Лань трофейная более 6 отростков",
        price: "10 000 руб за каждый отросток",
      },
    ],
    detailDescription:
      "Лань — изящное животное из семейства оленевых. Охота на лань ведётся загонным способом или из засидки на территории охотничьего хозяйства «Озерное».",
    detailPriceTitle: "Охота на лань",
    detailPrices: [
      { type: "Лань", description: "молодняк до года", price: "65 000,00" },
      { type: "Лань", description: "от 1 года до 2х лет", price: "95 000,00" },
      {
        type: "Лань трофейная",
        description: "4,5 отростков",
        price: "175 000,00",
      },
      {
        type: "Лань трофейная",
        description: "6 отростков",
        price: "195 000,00",
      },
      {
        type: "Лань трофейная",
        description: "более 6 отростков",
        price: "+10 000 за отросток",
      },
    ],
    bottomTitle: "Охота на лань в Озерном",
    bottomText:
      "Лань — одно из самых красивых и грациозных животных нашего хозяйства. Охота организуется профессиональными егерями с полным сопровождением.",
  },
  {
    id: "moose",
    slug: "moose",
    title: "Охота на лося",
    image: mooseImg,
    description: "Лось — крупнейшее копытное наших лесов.",
    prices: [
      { name: "Лось взрослый", price: "120 000 руб" },
      { name: "Лось до 1 года", price: "80 000 руб" },
      { name: "Лось трофейный 3 и 4 отростка", price: "125 000 руб" },
      { name: "Лось трофейный 5 и 6 отростков", price: "165 000 руб." },
      { name: "Лось трофейный 7 и 8 отростков", price: "195 000 руб." },
      { name: "Лось трофейный 9 отростков", price: "250 000 руб." },
      { name: "Лось трофейный от 10 отростков", price: "300 000 руб." },
    ],
    detailDescription:
      "Лось — самое крупное копытное в лесах средней полосы России. Охота на лося организуется загонным способом или на реву.",
    detailPriceTitle: "Охота на лося",
    detailPrices: [
      { type: "Лось взрослый", description: "", price: "120 000,00" },
      { type: "Лось до 1 года", description: "", price: "80 000,00" },
      {
        type: "Лось трофейный",
        description: "3 и 4 отростка",
        price: "125 000,00",
      },
      {
        type: "Лось трофейный",
        description: "5 и 6 отростков",
        price: "165 000,00",
      },
      {
        type: "Лось трофейный",
        description: "7 и 8 отростков",
        price: "195 000,00",
      },
      {
        type: "Лось трофейный",
        description: "9 отростков",
        price: "250 000,00",
      },
      {
        type: "Лось трофейный",
        description: "от 10 отростков",
        price: "300 000,00",
      },
    ],
    bottomTitle: "Охота на лося в Озерном",
    bottomText:
      "Лось — мощное и величественное животное. Организуем охоту с опытными егерями на территории 82 000 гектаров.",
  },
  {
    id: "roe",
    slug: "roe",
    title: "Охота на косулю",
    image: roeDeerImg,
    description: "Косуля — одно из самых распространённых копытных.",
    prices: [{ name: "Косуля", price: "40 000 руб" }],
    detailDescription:
      "Косуля — небольшое изящное копытное, обитающее в лесах и лесостепях. Охота ведётся загоном и с подхода.",
    detailPriceTitle: "Охота на косулю",
    detailPrices: [{ type: "Косуля", description: "", price: "40 000,00" }],
    bottomTitle: "Охота на косулю в Озерном",
    bottomText:
      "Косуля — желанный трофей для начинающих охотников. Организуем охоту с полным сопровождением.",
  },
  {
    id: "boar",
    slug: "boar",
    title: "Охота на кабана",
    image: boarImg,
    description: "Кабан — мощное и опасное животное. Охота требует опыта.",
    prices: [
      { name: "Кабан молодняк до 1 года", price: "30 000 руб" },
      { name: "Кабан (от 1 года до 2х лет)", price: "45 000 руб" },
      { name: "Кабан (старше 2 лет)", price: "60 000 руб" },
      { name: "Кабан трофейный (клыки > 16 см)", price: "70 000 руб" },
      { name: "+ за 1 см свыше 16 см", price: "3 000 руб" },
    ],
    detailDescription:
      "Кабан — одно из самых опасных и интересных для охоты животных. Охота требует хладнокровия и опыта обращения с оружием.",
    detailPriceTitle: "Охота на кабана",
    detailPrices: [
      { type: "Кабан молодняк", description: "до 1 года", price: "30 000,00" },
      { type: "Кабан", description: "от 1 года до 2х лет", price: "45 000,00" },
      { type: "Кабан", description: "старше 2 лет", price: "60 000,00" },
      {
        type: "Кабан трофейный",
        description: "клыки > 16 см",
        price: "70 000,00",
      },
    ],
    bottomTitle: "Охота на кабана в Озерном",
    bottomText:
      "Кабан — серьёзный противник для любого охотника. Организуем загонную охоту, охоту с вышки и ночную охоту.",
  },
  {
    id: "fowl",
    slug: "fowl",
    title: "Охота на дичь",
    image: pheasant,
    description: "Охота на пернатую дичь и мелких зверей.",
    prices: [
      { name: "Фазан", price: "1 400 руб/гол." },
      { name: "Тетерев на току", price: "10 000 руб" },
      { name: "Организация охоты на утку", price: "5 000 руб" },
      { name: "Организация охоты на вальдшнепа на тяге", price: "3 000 руб" },
      { name: "Охота на Вальдшнепа без обслуживания", price: "1 000 руб" },
      { name: "Бобер", price: "30 000 руб" },
      { name: "Заяц", price: "6 000 руб" },
    ],
    detailDescription:
      "Охота на пернатую дичь: фазаны, тетерева, утки, вальдшнепы. Также организуем охоту на бобра и зайца.",
    detailPriceTitle: "Охота на дичь",
    detailPrices: [
      { type: "Фазан", description: "", price: "1 400 руб/гол." },
      {
        type: "Тетерев на току",
        description: "организация — 5 000 руб.",
        price: "10 000,00",
      },
      { type: "Утка", description: "организация охоты", price: "5 000,00" },
      {
        type: "Вальдшнеп на тяге",
        description: "организация",
        price: "3 000,00",
      },
      {
        type: "Вальдшнеп без обслуживания",
        description: "",
        price: "1 000,00",
      },
      { type: "Бобер", description: "", price: "30 000,00" },
      { type: "Заяц", description: "", price: "6 000,00" },
    ],
    bottomTitle: "Охота на дичь в Озерном",
    bottomText:
      "Разнообразная охота на пернатую дичь и мелких зверей в живописных угодьях Калужской области.",
  },
];

export const seeAlsoLinks = [
  { title: "Цены на охоту", link: "/hunting", image: huntingImg },
  { title: "Охота на кабана", link: "/hunting/boar", image: boarImg },
  { title: "Охота на лань", link: "/hunting/fallow", image: huntingImg },
  { title: "Охота на дичь", link: "/hunting/fowl", image: lakeImg },
  { title: "Охота на лося", link: "/hunting/moose", image: mooseImg },
  { title: "Охота на косулю", link: "/hunting/roe", image: huntingImg },
  { title: "Охота на оленя", link: "/hunting/deer", image: huntingImg },
  { title: "Охота на пушного зверя", link: "/hunting", image: huntingImg },
  { title: "Охота зимой", link: "/hunting", image: huntingImg },
  { title: "Охота весной", link: "/hunting", image: lakeImg },
  { title: "Охота летом", link: "/hunting", image: lakeImg },
  { title: "Охота осенью", link: "/hunting", image: huntingImg },
  { title: "Охота на глухаря", link: "/hunting", image: huntingImg },
  { title: "Охота на гуся", link: "/hunting", image: lakeImg },
  { title: "Охота на рябчика", link: "/hunting", image: huntingImg },
  { title: "Охота на снегу", link: "/hunting", image: huntingImg },
  { title: "Охота с гончими", link: "/hunting", image: huntingImg },
  { title: "Охота с лайкой", link: "/hunting", image: huntingImg },
  { title: "Охота с подхода", link: "/hunting", image: huntingImg },
  { title: "Охота на вальдшнепа", link: "/hunting", image: lakeImg },
  { title: "Охота на тетерева", link: "/hunting", image: huntingImg },
  { title: "Охота на уток", link: "/hunting", image: lakeImg },
  { title: "Охота на фазана", link: "/hunting", image: huntingImg },
];
