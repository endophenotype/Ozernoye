export interface HuntingType {
  id: string;
  title: string;
  description: string;
  image: string;
}

export const huntingTypes: HuntingType[] = [
  {
    id: "deer-fallow",
    title: "Охота на лань",
    description:
      "Лань — грациозное животное, обитающее в нашем хозяйстве. Охота ведётся загонным способом или из засидки.",
    image: "/src/assets/fallow-deer.jpg",
  },
  {
    id: "moose",
    title: "Охота на лося",
    description:
      "Лось — крупнейшее копытное наших лесов. Охота организуется загоном или на реву.",
    image: "/src/assets/moose.jpg",
  },
  {
    id: "deer-red",
    title: "Охота на оленя",
    description:
      "Благородный олень — желанный трофей для каждого охотника. Организуем охоту на реву и загонную.",
    image: "/src/assets/deer.jpg",
  },
  {
    id: "roe-deer",
    title: "Охота на косулю",
    description:
      "Косуля — одно из самых распространённых копытных. Охота ведётся загоном и с подхода.",
    image: "/src/assets/roe-deer.jpg",
  },
  {
    id: "boar",
    title: "Охота на кабана",
    description:
      "Кабан — мощное и опасное животное. Охота требует опыта и хладнокровия.",
    image: "/src/assets/boar.jpg",
  },
  {
    id: "fowl",
    title: "Охота на дичь",
    description:
      "Охота на пернатую дичь: утки, гуси, вальдшнепы, фазаны и другие птицы.",
    image: "/src/assets/lake.jpg",
  },
];

export const huntingRules = [
  "Наличие охотничьего билета и разрешения на оружие обязательно",
  "Соблюдение сроков охоты согласно нормативам",
  "Обязательное сопровождение егерем",
  "Соблюдение правил безопасности при обращении с оружием",
  "Запрещена охота в нетрезвом состоянии",
  "Уважительное отношение к природе и животным",
];
