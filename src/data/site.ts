export const contacts = {
  phone: '+7 (951) 238-68-57',
  phoneHref: 'tel:+79512386857',
  address: 'Комсомольский проспект, 80, Челябинск',
  addressDetail: 'ЖК Король Плаза, 2 этаж, офис 20',
  vk: 'https://vk.com/kosy_bez_povoda',
  vkServices: 'https://vk.com/uslugi-203480360?screen=group',
  vkTraining: 'https://vk.com/market/product/obuchenie-pleteniyu-203480360-7987387',
  telegram: 'https://t.me/alena_korablik',
  viber: 'https://viber.click/79512386857',
  yandexMaps:
    'https://yandex.ru/maps/org/studiya_pleteniya_kosy_bez_povoda/120328490181/',
  rating: 4.4,
  reviewsCount: 12,
}

export type Service = {
  name: string
  price: number
  category: 'braids' | 'afro' | 'other' | 'training'
  popular?: boolean
}

export const services: Service[] = [
  { name: 'Боксёрские косы (2 брейда с канекалоном)', price: 3500, category: 'braids', popular: true },
  { name: 'Водопад', price: 3500, category: 'braids' },
  { name: 'Брейды в хвост', price: 4000, category: 'braids' },
  { name: 'Вплетение комплекта кос (локонов)', price: 4500, category: 'braids', popular: true },
  { name: 'Брейды', price: 4500, category: 'braids' },
  { name: 'Зизи', price: 7000, category: 'afro' },
  { name: 'Косы со свободным кончиком', price: 8000, category: 'braids', popular: true },
  { name: 'Афролоконы (пуш-ап)', price: 8000, category: 'afro' },
  { name: 'Афрокосы на основе готовых комплектов кос', price: 8000, category: 'afro' },
  { name: 'Многоразовые кудри', price: 8000, category: 'afro' },
  { name: 'Дредокудри', price: 8000, category: 'afro' },
  { name: 'Афрокудри (афролоконы)', price: 9000, category: 'afro' },
  { name: 'Термозамещение', price: 10000, category: 'other' },
  { name: 'Миниатюры', price: 800, category: 'other' },
  { name: 'Обучение плетению', price: 20000, category: 'training', popular: true },
]

export const features = [
  'Французские косички',
  'Вплетение комплектов СЕ и ДЕ',
  'Кудри на каркас',
  'Причёски с канекалоном',
  'Цветные пряди',
  'Афрохвосты и дреды',
  'Плетение из собственных волос',
  'Для детей',
]

export const reviews = [
  {
    author: 'Мария З.',
    text: 'Хороший салон — сделали качественные косы. Мастера внимательно отнеслись к моим пожеланиям, подобрали идеальный оттенок и технику плетения. Косы получились ровные, аккуратные.',
    date: 'май 2025',
  },
  {
    author: 'Анна Литвинова',
    text: 'Причёска, которую делаешь за час, а носишь 2–3 недели: афрохвост с брейдами — удобно, красиво и море комплиментов бонусом. Огромный выбор причёсок!',
    date: 'май 2025',
  },
  {
    author: 'людмила арсланова',
    text: 'Самая лучшая студия косоплетения! Всё, начиная с консультации и заканчивая конечным результатом, на высоте. Каждый раз итог превосходит все мои ожидания!',
    date: 'май 2025',
  },
  {
    author: 'Оксана Герасимова',
    text: 'Место, где происходят чудеса! Мастера воплощают в жизнь все ваши самые смелые желания и идеи. Я в полном восторге от своих новых образов!',
    date: 'май 2025',
  },
]

export const trainingInfo = {
  title: 'Обучение плетению',
  price: 20000,
  description:
    'Индивидуальное обучение косоплетению от мастеров студии. Программа составляется с учётом ваших пожеланий и текущего уровня навыков.',
  points: [
    'Базовые и продвинутые техники плетения',
    'Работа с канекалоном и готовыми комплектами',
    'Практика на моделях под руководством мастера',
    'Индивидуальный график занятий',
    'Сертификат по окончании курса',
  ],
}
