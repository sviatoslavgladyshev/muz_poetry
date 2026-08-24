import type { AppLocale } from "@/i18n/routing";

export type PriceItem = {
  id: string;
  label: string;
  title: string;
  benefit: string;
  benefitLabel?: string;
  description?: string;
  alternateDescription?: string;
  price: string;
  priceLabel?: string;
  alternatePrice?: string;
  alternatePriceLabel?: string;
  unit?: string;
  badge?: string;
  alternateBadge?: string;
  featured?: boolean;
  details?: string[];
};

export type PricingSection = {
  id: string;
  title: string;
  description?: string;
  items: PriceItem[];
};

export type PricingStat = {
  value: string;
  label: string;
};

const childrenPricingSections: PricingSection[] = [
  {
    id: "start",
    title: "Разовый старт и знакомство",
    items: [
      {
        id: "trial",
        label: "1",
        title: "Пробное занятие",
        benefit: "Бесплатное пробное знакомство",
        benefitLabel: "без риска",
        description: "Пробное знакомство в сентябре 2026 года.",
        price: "0 ₽",
        unit: "сентябрь 2026",
        badge: "Старт без оплаты",
        details: [
          "Бережно проверяем слух и голос.",
          "Составляем индивидуальный план развития таланта.",
        ],
      },
    ],
  },
  {
    id: "single",
    title: "Разовое посещение · 60 минут",
    items: [
      {
        id: "single-lesson",
        label: "2",
        title: "Индивидуальное занятие",
        benefit: "Разовое посещение",
        benefitLabel: "индивидуально",
        price: "2 400 ₽",
        priceLabel: "дети",
        alternatePrice: "2 700 ₽",
        alternatePriceLabel: "взрослые",
        unit: "занятие",
      },
      {
        id: "single-group-lesson",
        label: "2",
        title: "Занятие в группе",
        benefit: "Разовое посещение",
        benefitLabel: "в группе",
        price: "1 500 ₽",
        priceLabel: "дети",
        alternatePrice: "1 700 ₽",
        alternatePriceLabel: "взрослые",
        unit: "занятие",
      },
    ],
  },
  {
    id: "individual",
    title: "Индивидуально · «Знакомство с искусством»",
    description: "Абонементы на 1 месяц. Одно занятие длится 60 минут.",
    items: [
      {
        id: "individual-4",
        label: "3",
        title: "Абонемент на 4 занятия",
        benefit: "4 занятия",
        benefitLabel: "индивидуальный прогресс",
        description: "1 975 ₽ за занятие",
        alternateDescription: "2 225 ₽ за занятие",
        price: "7 900 ₽",
        priceLabel: "дети",
        alternatePrice: "8 900 ₽",
        alternatePriceLabel: "взрослые",
        unit: "1 месяц",
      },
      {
        id: "individual-8",
        label: "4",
        title: "Абонемент на 8 занятий",
        benefit: "8 занятий",
        benefitLabel: "самый сильный музыкальный ритм",
        description: "1 850 ₽ за занятие",
        alternateDescription: "2 000 ₽ за занятие",
        price: "14 800 ₽",
        priceLabel: "дети",
        alternatePrice: "16 000 ₽",
        alternatePriceLabel: "взрослые",
        unit: "1 месяц",
        featured: true,
      },
      {
        id: "individual-12",
        label: "5",
        title: "Абонемент на 12 занятий",
        benefit: "12 занятий",
        benefitLabel: "3 месяца · погружение в искусство",
        description: "1 775 ₽ за занятие",
        alternateDescription: "2 000 ₽ за занятие",
        price: "21 300 ₽",
        priceLabel: "дети",
        alternatePrice: "24 000 ₽",
        alternatePriceLabel: "взрослые",
        unit: "3 месяца",
        badge: "выгода 2 400 ₽",
        alternateBadge: "выгода 2 700 ₽",
      },
      {
        id: "individual-24",
        label: "6",
        title: "Абонемент на 24 занятия",
        benefit: "24 занятия",
        benefitLabel: "3 месяца · погружение в искусство",
        description: "1 667 ₽ за занятие",
        alternateDescription: "1 800 ₽ за занятие",
        price: "40 000 ₽",
        priceLabel: "дети",
        alternatePrice: "43 200 ₽",
        alternatePriceLabel: "взрослые",
        unit: "3 месяца",
        badge: "выгода 4 400 ₽",
        alternateBadge: "выгода 4 800 ₽",
      },
    ],
  },
  {
    id: "groups",
    title: "В группе · абонементы",
    description: "Одно занятие длится 60 минут.",
    items: [
      {
        id: "group-4",
        label: "5",
        title: "Абонемент на 4 занятия",
        benefit: "4 занятия",
        benefitLabel: "выгодный вход",
        description: "1 125 ₽ за занятие",
        alternateDescription: "1 250 ₽ за занятие",
        price: "4 500 ₽",
        priceLabel: "дети",
        alternatePrice: "5 000 ₽",
        alternatePriceLabel: "взрослые",
        unit: "1 месяц",
      },
      {
        id: "group-8",
        label: "6",
        title: "Абонемент на 8 занятий",
        benefit: "8 занятий",
        benefitLabel: "самая доступная регулярность",
        description: "938 ₽ за занятие",
        alternateDescription: "988 ₽ за занятие",
        price: "7 500 ₽",
        priceLabel: "дети",
        alternatePrice: "7 900 ₽",
        alternatePriceLabel: "взрослые",
        unit: "1 месяц",
        featured: true,
      },
      {
        id: "group-12",
        label: "9",
        title: "Абонемент на 12 занятий",
        benefit: "12 занятий",
        benefitLabel: "3 месяца · погружение в искусство",
        description: "1 017 ₽ за занятие",
        alternateDescription: "1 125 ₽ за занятие",
        price: "12 200 ₽",
        priceLabel: "дети",
        alternatePrice: "13 500 ₽",
        alternatePriceLabel: "взрослые",
        unit: "3 месяца",
        badge: "выгода 1 300 ₽",
        alternateBadge: "выгода 1 500 ₽",
      },
      {
        id: "group-24",
        label: "10",
        title: "Абонемент на 24 занятия",
        benefit: "24 занятия",
        benefitLabel: "3 месяца · погружение в искусство",
        description: "846 ₽ за занятие",
        alternateDescription: "888 ₽ за занятие",
        price: "20 300 ₽",
        priceLabel: "дети",
        alternatePrice: "21 300 ₽",
        alternatePriceLabel: "взрослые",
        unit: "3 месяца",
        badge: "выгода 2 200 ₽",
        alternateBadge: "выгода 2 400 ₽",
      },
    ],
  },
  {
    id: "club-1-month",
    title: "Культурный клуб · 1 месяц",
    description: "4 встречи в месяц по 90 минут: лекции, разговоры, искусство, музыка и люди, которым интересно больше.",
    items: [
      {
        id: "club-month",
        label: "7",
        title: "Культурный клуб",
        benefit: "4 встречи по 90 минут",
        benefitLabel: "культурная среда",
        description: "Пространство для тех, кто хочет не только заниматься музыкой, но и жить в культурной среде.",
        price: "5 900 ₽",
        unit: "месяц",
      },
    ],
  },
  {
    id: "club-3-months",
    title: "Культурный клуб · 3 месяца",
    description: "При покупке трёх месяцев клуба действует скидка 10% на программу «Погружение в искусство».",
    items: [
      {
        id: "club-quarter",
        label: "11",
        title: "Культурный клуб",
        benefit: "12 встреч по 90 минут",
        benefitLabel: "3 месяца клуба",
        description: "Закрытые встречи по 90 минут, искусство и живое общение в течение трёх месяцев.",
        price: "17 700 ₽",
        unit: "3 месяца",
      },
    ],
  },
];

const childrenPricingSectionsTt: PricingSection[] = [
  {
    id: "start",
    title: "Бер тапкырлык старт һәм танышу",
    items: [
      {
        id: "trial",
        label: "1",
        title: "Сынау дәресе",
        benefit: "0 ₽ — маршрутны аңлау өчен",
        benefitLabel: "рисксыз",
        description: "Остаз, особняк атмосферасы һәм инструмент белән беренче танышу.",
        price: "0 ₽",
        unit: "30 минут",
        badge: "Түләүсез старт",
        details: [
          "Ишетүне һәм тавышны сак кына тикшерәбез.",
          "Талантны үстерү өчен шәхси план төзибез.",
        ],
      },
    ],
  },
  {
    id: "single",
    title: "Бер тапкырлык дәрес",
    items: [
      {
        id: "single-lesson",
        label: "2",
        title: "Музыка практикасы",
        benefit: "Абонементсыз ирек",
        benefitLabel: "бер тапкырлык формат",
        description:
          "Ирекле график өчен уңайлы формат: вокал яки гитара, укулеле һәм фортепиано буенча классик уку.",
        price: "2 400 ₽",
        unit: "сәгать",
        details: ["Мәдәни клубсыз."],
      },
    ],
  },
  {
    id: "individual",
    title: "Индивидуаль абонементлар",
    description:
      "Иң шәхси формат: остаз баланы бергә алып бара, нюансларны ишетә һәм көчле якларны тизрәк ача.",
    items: [
      {
        id: "individual-4",
        label: "3",
        title: "4 дәресле абонемент",
        benefit: "Бер айга шәхси маршрут",
        benefitLabel: "индивидуаль үсеш",
        price: "7 200 ₽",
        unit: "1 ай",
        badge: "дәрес өчен 1 800 ₽",
        details: ["Бергә 4 очрашу: йомшак старт һәм тотрыклы практика өчен уңайлы."],
      },
      {
        id: "individual-8",
        label: "4",
        title: "8 дәресле абонемент",
        benefit: "Һәр сәгатьтән 800 ₽ экономия",
        benefitLabel: "иң көчле музыка ритмы",
        price: "12 800 ₽",
        unit: "1 ай",
        badge: "Якты абонемент",
        featured: true,
        details: [
          "Бер тапкырлык түләүдәге 19 200 ₽ урынына 8 индивидуаль сәгать.",
          "Бер айга гомуми экономия — 6 400 ₽.",
          "Атнага 2 дәрес: бала күнекмәне тизрәк ныгыта һәм ышанычлырак яңгырый.",
        ],
      },
    ],
  },
  {
    id: "groups",
    title: "Төркем абонементлары",
    description:
      "Сәгать бәясе түбәнрәк булса да, күбрәк энергия һәм аралашу: бала үзен һәм башкаларны ишетергә өйрәнә.",
    items: [
      {
        id: "group-4",
        label: "5",
        title: "4 дәресле абонемент",
        benefit: "Төркемдә сәгать — 1 000 ₽",
        benefitLabel: "отышлы кереш",
        price: "4 000 ₽",
        unit: "1 ай",
        details: ["Башка балалар белән тере формат: музыка, аралашу һәм регулярлык."],
      },
      {
        id: "group-8",
        label: "6",
        title: "8 дәресле абонемент",
        benefit: "Төркемдә сәгать — 900 ₽",
        benefitLabel: "иң җиңел регулярлык",
        price: "7 200 ₽",
        unit: "1 ай",
        badge: "Отышлы",
        featured: true,
        details: ["8 дәрес балага ритм, командалык һәм ай эчендә сизелерлек үсеш бирә."],
      },
    ],
  },
  {
    id: "club-1-month",
    title: "1 айлык клуб карталары «Мәдәни старт»",
    description:
      "Иң отышлы ачкычлы абонемент: музыка дәресләре + айга 8 сәгатьлек Мәдәни клубның 4 атнасы. Баланы җылы фильм күрсәтүләре, викториналар, музыка квизлары, өстәл уеннары, интерактив лекцияләр, мастер-класслар һәм яшьтәшләр белән тере аралашу көтә.",
    items: [
      {
        id: "club-month-group-4",
        label: "7",
        title: "«Төркем + Клуб» пакеты",
        benefit: "Музыка + 8 сәгать клуб",
        benefitLabel: "ай ачкычлы",
        description: "4 төркем музыка дәресе + Клубның 4 очрашуы.",
        price: "8 200 ₽",
        unit: "ай",
        details: ["Дәресләр, фильмнар, квизлар, лекцияләр һәм тере аралашу — бер абонементта."],
      },
      {
        id: "club-month-group-8",
        label: "8",
        title: "«Төркем + Клуб» пакеты",
        benefit: "Клуб сәгате — 525 ₽",
        benefitLabel: "күбрәк музыка һәм аралашу",
        description: "8 музыка дәресе + Клубның 4 очрашуы.",
        price: "11 400 ₽",
        unit: "ай",
        badge: "Көчле отыш",
      },
      {
        id: "club-month-individual-4",
        label: "9",
        title: "«Индивидуаль + Клуб» пакеты",
        benefit: "Премиум дәресләр + клуб",
        benefitLabel: "күзаллау ачкычлы",
        description: "4 индивидуаль музыка дәресе + Клубның 4 очрашуы.",
        price: "11 400 ₽",
        unit: "ай",
        details: [
          "Премиум индивидуаль дәресләр + 8 сәгатьлек бай мәдәни программа.",
          "Күзаллауны тулысынча үстерү — ачкычлы.",
        ],
      },
      {
        id: "club-month-individual-8",
        label: "10",
        title: "«Индивидуаль + Клуб» пакеты",
        benefit: "Клуб бары тик 435 ₽/сәгать",
        benefitLabel: "айга максималь файда",
        description: "8 музыка дәресе + Клубның 4 очрашуы.",
        price: "16 280 ₽",
        unit: "ай",
        badge: "Сату хиты",
        featured: true,
        details: [
          "Музыка — 12 800 ₽, ә Клуб айга бары тик 3 480 ₽.",
          "Супер-бәя: клубта сәгать — 435 ₽.",
        ],
      },
    ],
  },
  {
    id: "club-3-months",
    title: "3 айлык клуб карталары «Сәнгатькә чуму»",
    description:
      "Килачәк резидентлар өчен программа. Бу пакетны алганда айлык түләүгә караганда 6 000 сумнан артык экономия ясыйсыз. Бәягә мастер-класслар материаллары, сый-хөрмәт һәм особняк сәхнәсендә гарантияләнгән соло чыгыш керә.",
    items: [
      {
        id: "club-quarter-group-12",
        label: "11",
        title: "«Төркем + Клуб» пакеты",
        benefit: "3 ай өстәмә түләүсез",
        benefitLabel: "әзер курс",
        description: "Курс буенча 12 музыка дәресе + Клубның 12 очрашуы.",
        price: "22 900 ₽",
        unit: "3 ай",
        details: ["Материаллар, сый-хөрмәт һәм клуб программасы инде кертелгән."],
      },
      {
        id: "club-quarter-group-24",
        label: "12",
        title: "«Төркем + Клуб» пакеты",
        benefit: "24 дәрес + 12 клуб",
        benefitLabel: "тыгыз чуму",
        description: "Курс буенча 24 музыка дәресе + Клубның 12 очрашуы.",
        price: "32 490 ₽",
        unit: "3 ай",
        badge: "Курс экономиясе",
      },
      {
        id: "club-quarter-individual-12",
        label: "13",
        title: "«Индивидуаль + Клуб» пакеты",
        benefit: "Шәхси үсеш + сәхнә",
        benefitLabel: "килачәк резидентлар өчен",
        description: "Курс буенча 12 музыка дәресе + Клубның 12 очрашуы.",
        price: "32 490 ₽",
        unit: "3 ай",
        details: ["Курска особняк сәхнәсендә гарантияләнгән соло чыгыш керә."],
      },
      {
        id: "club-quarter-individual-24",
        label: "14",
        title: "«Индивидуаль + Клуб» пакеты",
        benefit: "6 000 ₽ тан артык экономия",
        benefitLabel: "иң тулы чуму",
        description: "Курс буенча 24 музыка дәресе + Клубның 12 очрашуы.",
        price: "46 000 ₽",
        unit: "3 ай",
        badge: "Максимум",
        featured: true,
        details: [
          "24 индивидуаль дәрес, Клубның 12 очрашуы, материаллар, сый-хөрмәт һәм сәхнә керә.",
        ],
      },
    ],
  },
];

export const pricingSections: Record<AppLocale, PricingSection[]> = {
  ru: childrenPricingSections,
  tt: childrenPricingSectionsTt,
};

export const pricingPreviewItemIds = [
  "trial",
  "individual-8",
  "club-month",
] as const;

export const pricingStats: Record<AppLocale, PricingStat[]> = {
  ru: [
    { value: "0 ₽", label: "пробное знакомство в сентябре 2026" },
    { value: "от 846 ₽", label: "занятие в группе" },
    { value: "10%", label: "скидка на «Погружение в искусство» с клубом" },
  ],
  tt: [
    { value: "0 ₽", label: "сынау дәресе" },
    { value: "900 ₽", label: "абонемент белән төркемдә бер сәгать" },
    { value: "435 ₽", label: "популяр пакетта клуб сәгате" },
  ],
};

export function getPricingItem(id: string, locale: AppLocale) {
  return pricingSections[locale].flatMap((section) => section.items).find((item) => item.id === id);
}
