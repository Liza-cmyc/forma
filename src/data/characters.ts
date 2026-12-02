export interface Character {
  id: string;
  name: string;
  initials: string;
  role: string;
  text: string;
  image?: string;
}

export const characters: Character[] = [
  {
    id: "lea",
    name: "Лея Волкова",
    initials: "ЛВ",
    role: "Главная героиня",
    text: "Втянута в закрытую систему гонок и расследует исчезновение отца.",
  },
  {
    id: "nick",
    name: "Ник Рейес",
    initials: "НР",
    role: "Механик и союзник",
    text: "Помогает Лее и держит в тени собственное прошлое.",
  },
  {
    id: "vega",
    name: "Вега",
    initials: "В",
    role: "Главная антагонистка",
    text: "Представительница системы REDLINE: испытывает и направляет.",
  },
  {
    id: "marcus",
    name: "Маркус Кейн",
    initials: "МК",
    role: "Глава подпольных гонок",
    text: "Знает правила игры и тех, кто их нарушает.",
  },
  {
    id: "mia",
    name: "Мия «Pixel» Чен",
    initials: "МЧ",
    role: "Хакер и оператор команды",
    text: "Ищет следы в цифровой части мира REDLINE.",
  },
  {
    id: "alexey",
    name: "Алексей Волков",
    initials: "АВ",
    role: "Отец Леи",
    text: "Инженер, исчезнувший при невыясненных обстоятельствах.",
  },
];
