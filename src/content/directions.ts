import type { AppLocale } from "@/i18n/routing";

export type DirectionGroup = "instruments" | "vocal";

export type Direction = {
  id: string;
  group: DirectionGroup;
  title: string;
  image: string;
  description: string;
  result: string;
  forWhom: string;
};

export const directionGroups: DirectionGroup[] = ["instruments", "vocal"];

export const directions: Record<AppLocale, Direction[]> = {
  ru: [
    {
      id: "piano",
      group: "instruments",
      title: "Фортепиано",
      image: "/images/direction-piano-yamaha-horizontal.webp",
      description:
        "Развивает интеллект и учит мыслить масштабно. Детям — мягкое погружение через игру, взрослым — шанс исполнить детскую мечту.",
      result: "Спустя месяц — базовая грамота и исполнение первой пьесы двумя руками.",
      forWhom: "Дети от 6 лет и взрослые любого уровня.",
    },
    {
      id: "guitar",
      group: "instruments",
      title: "Гитара",
      image: "/images/direction-guitar-new.webp",
      description:
        "Самый душевный инструмент для любой компании. Без сухой теории: сразу постановка рук, переборы и первые аккорды.",
      result: "Через месяц — первые песни, дальше импровизация и подбор на слух.",
      forWhom: "Дети от 6 лет и взрослые любого уровня.",
    },
    {
      id: "ukulele",
      group: "instruments",
      title: "Укулеле",
      image: "/images/direction-ukulele-new.webp",
      description:
        "Маленькая гавайская гитара, которая влюбляет с первого аккорда. Мягкие струны и небольшой размер — идеальный старт.",
      result: "Самый быстрый путь в музыку: базовые аккорды за пару занятий.",
      forWhom: "Дети от 5 лет и взрослые любого уровня.",
    },
    {
      id: "vocal-pop",
      group: "vocal",
      title: "Эстрадный вокал",
      image: "/images/direction-vocal-pop-v2.webp",
      description:
        "Пение — это свобода самовыражения. Снимаем зажимы, работаем с микрофоном и сценой в современных стилях: поп, рок, джаз, соул.",
      result:
        "Через месяц — поймёте, как петь «на опоре», уменьшатся зажимы, голос будет звучать свободнее.",
      forWhom: "Дети от 6 лет и взрослые любого уровня.",
    },
    {
      id: "vocal-academic",
      group: "vocal",
      title: "Академический вокал",
      image: "/images/direction-vocal-academic-photo.webp",
      description:
        "Классика — фундамент, истинная поэзия звука. Ставим академическое дыхание, объёмное звучание и управление регистрами.",
      result:
        "Через месяц заложите основу — освоите диафрагмальное дыхание, улучшите координацию слуха и голоса, научитесь звучать более свободно и объёмно.",
      forWhom: "Дети от 6 лет и взрослые любого уровня.",
    },
  ],
  tt: [
    {
      id: "piano",
      group: "instruments",
      title: "Фортепиано",
      image: "/images/direction-piano-yamaha-horizontal.webp",
      description:
        "Интеллектны үстерә һәм киң масштабта уйларга өйрәтә. Балаларга — уен аша йомшак кереш, өлкәннәргә — балачак хыялын тормышка ашыру.",
      result: "Бахтан һәм Моцарттан алып Эйнауди белән Циммерга кадәр — сезнең башкаруда.",
      forWhom: "6–16 яшьлек балалар һәм теләсә нинди дәрәҗәдәге өлкәннәр.",
    },
    {
      id: "guitar",
      group: "instruments",
      title: "Гитара",
      image: "/images/direction-guitar-new.webp",
      description:
        "Теләсә нинди компания өчен иң җанлы инструмент. Коры теориясез: кул кую, перебор һәм беренче аккордлар.",
      result: "Бер айдан — беренче җырлар, аннары импровизация һәм ишетеп табу.",
      forWhom: "7 яшьтән балалар һәм теләсә нинди дәрәҗәдәге өлкәннәр.",
    },
    {
      id: "ukulele",
      group: "instruments",
      title: "Укулеле",
      image: "/images/direction-ukulele-new.webp",
      description:
        "Беренче аккордтан гашыйк итә торган кечкенә гавай гитарасы. Йомшак кыллар һәм кечкенә үлчәм — идеаль башлангыч.",
      result: "Музыкага иң тиз юл: бер-ике дәрестә нигез аккордлар.",
      forWhom: "5–6 яшьтән балалар һәм чикләүсез өлкәннәр.",
    },
    {
      id: "vocal-pop",
      group: "vocal",
      title: "Эстрада вокалы",
      image: "/images/direction-vocal-pop-v2.webp",
      description:
        "Җырлау — үзеңне белдерү иреге. Кысынкылыкларны алабыз, микрофон һәм сәхнә белән эшлибез: поп, рок, джаз, соул.",
      result: "Студиядә үз җырыңны язу һәм концертларда ышанычлы чыгышлар.",
      forWhom: "6–16 яшьлек балалар һәм теләсә нинди дәрәҗәдәге өлкәннәр.",
    },
    {
      id: "vocal-academic",
      group: "vocal",
      title: "Академик вокал",
      image: "/images/direction-vocal-academic-photo.webp",
      description:
        "Классика — нигез, чын тавыш поэзиясе. Академик сулыш, күләмле яңгыраш һәм регистрларны идарә итү.",
      result: "Камил техника һәм классик музыка кичәләрендә соло чыгышлар.",
      forWhom: "6–16 яшьлек балалар һәм теләсә нинди дәрәҗәдәге өлкәннәр.",
    },
  ],
};
