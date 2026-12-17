/**
 * ЕДИНЫЙ КОНФИГУРАЦИОННЫЙ ФАЙЛ КЛИНИКИ (БЕЗ ВЫДУМАННЫХ ФЕЙКОВ)
 * ------------------------------------------------------------------
 * Правило честного контента:
 * - Цифры (rating, reviewsCount, yearsActive, patientsCount) по умолчанию = null.
 *   Если они null — сайт автоматически показывает честные универсальные стандарты сервиса.
 *   Как только вы укажете реальные цифры клиники из 2ГИС (в объекте ниже или через URL),
 *   на сайте автоматически включатся живые счётчики и бейдж рейтинга 2ГИС.
 * - В блоке врачей нет выдуманных ФИО, стажа и наград — только реальные роли и аккуратные
 *   заглушки под заполнение данными клиники.
 *
 * Быстрая персонализация через URL (например, на Vercel):
 * ?name=Aura%20Dent&wa=77015554433&address=пр.%20Туран,%2048
 * (опционально можно передать реальные цифры из 2ГИС: &rating=4.9&reviews=180&years=7)
 */

export const DEFAULT_CONFIG = {
  name: 'Стоматология',
  city: 'Астана',
  tagline: 'Современная стоматологическая клиника',
  phone: '+7 (700) 000-00-00',
  whatsapp: '77000000000', // чистый номер 77...
  address: 'г. Астана (уточним адрес вашего филиала)',
  hours: 'Ежедневно 09:00 – 20:00',

  // Цифры строго из реальных данных клиники (если null — фейки НЕ показываются)
  rating: null,        // например: 4.9 (реальный рейтинг в 2ГИС)
  reviewsCount: null,  // например: 185 (реальное кол-во отзывов в 2ГИС)
  yearsActive: null,   // например: 8   (лет работы клиники)
  patientsCount: null, // например: 4500 (если клиника ведёт точный учёт)

  // Универсальные факты о сервисе (показываются вместо пустых счётчиков)
  fallbackTrustFacts: [
    {
      icon: 'FileCheck2',
      badge: 'Честная смета',
      title: 'План лечения',
      label: 'Понятный расчёт этапов и стоимости до начала процедур',
    },
    {
      icon: 'CreditCard',
      badge: 'Удобная оплата',
      title: 'Оплата Kaspi',
      label: 'Поддержка Kaspi QR, Kaspi Red и рассрочки',
    },
    {
      icon: 'ShieldCheck',
      badge: 'Официально',
      title: 'По договору',
      label: 'Официальная гарантия клиники на выполненные работы',
    },
    {
      icon: 'HeartHandshake',
      badge: 'Комфорт',
      title: 'Без боли',
      label: 'Современная бережная анестезия и спокойный приём',
    },
  ],

  navLinks: [
    { label: 'Услуги', href: '#services' },
    { label: 'Подбор плана', href: '#calculator' },
    { label: 'Как проходит визит', href: '#standards' },
    { label: 'Специалисты', href: '#doctors' },
    { label: 'Вопросы', href: '#faq' },
    { label: 'Контакты', href: '#contacts' },
  ],

  serviceCategories: ['Все', 'Лечение', 'Имплантация', 'Эстетика', 'Детям'],

  services: [
    {
      id: 'therapy',
      category: 'Лечение',
      title: 'Терапия и бережное лечение кариеса',
      description:
        'Точная диагностика, надёжное обезболивание, лечение кариеса и корневых каналов с аккуратным восстановлением естественной формы зуба.',
      price: 'по прайсу клиники',
      duration: '40–60 мин',
      tags: ['Бережная анестезия', 'Изоляция коффердам', 'Эстетичная пломба'],
      icon: 'Microscope',
      bentoSpan: 'lg:col-span-7',
      theme: 'light',
    },
    {
      id: 'implants',
      category: 'Имплантация',
      title: 'Имплантация и протезирование коронками',
      description:
        'Восстановление утраченных зубов с предварительной 3D-диагностикой, подбором имплантационной системы и эстетичными коронками.',
      price: 'расчёт после снимка',
      duration: 'Оплата поэтапно / Kaspi',
      tags: ['Индивидуальный план', 'Официальный договор', 'Рассрочка Kaspi'],
      icon: 'Award',
      bentoSpan: 'lg:col-span-5',
      theme: 'dark',
    },
    {
      id: 'veneers',
      category: 'Эстетика',
      title: 'Виниры и эстетическая реставрация',
      description:
        'Коррекция формы, сколов и оттенка зубов в зоне улыбки с предварительным согласованием эстетики и естественного цвета.',
      price: 'индивидуальный расчёт',
      duration: '2–3 визита',
      tags: ['Естественная эстетика', 'Согласование формы'],
      icon: 'Gem',
      bentoSpan: 'lg:col-span-4',
      theme: 'light',
    },
    {
      id: 'hygiene',
      category: 'Лечение',
      title: 'Профессиональная гигиена и чистка AirFlow',
      description:
        'Комплексное и деликатное удаление мягкого налёта и зубного камня, полировка и укрепление эмали за один комфортный визит.',
      price: 'комплексный уход',
      duration: '~45 мин',
      tags: ['Чистота и свежесть', 'Профилактика кариеса'],
      icon: 'Sparkles',
      bentoSpan: 'lg:col-span-4',
      theme: 'light',
    },
    {
      id: 'kids',
      category: 'Детям',
      title: 'Детский стоматологический приём',
      description:
        'Спокойное знакомство ребёнка с врачом, профилактика, герметизация фиссур и бережное лечение молочных и постоянных зубов.',
      price: 'бережный формат',
      duration: '30–40 мин',
      tags: ['Адаптация без страха', 'Внимание к ребёнку'],
      icon: 'HeartHandshake',
      bentoSpan: 'lg:col-span-4',
      theme: 'light',
    },
    {
      id: 'ortho',
      category: 'Эстетика',
      title: 'Ортодонтия: брекеты и элайнеры',
      description:
        'Исправление прикуса и выравнивание зубного ряда для подростков и взрослых с понятным графиком плановых активаций и оплаты.',
      price: 'доступна рассрочка',
      duration: 'План коррекции',
      tags: ['Брекет-системы', 'Элайнеры', 'Поэтапная оплата'],
      icon: 'SmilePlus',
      bentoSpan: 'lg:col-span-12',
      theme: 'accent',
    },
  ],

  // Вместо фейковых отзывов «от реальных людей» — честный блок стандартов и этапов визита
  visitStandards: [
    {
      step: '01',
      title: 'Спокойный осмотр и диагностика',
      description:
        'Врач внимательно выслушает, что вас беспокоит, проведёт бережный осмотр и объяснит текущую ситуацию простым языком без сложных терминов.',
    },
    {
      step: '02',
      title: 'Прозрачный план и стоимость до старта',
      description:
        'Составляем понятный план лечения и заранее согласовываем стоимость каждого этапа — никаких неожиданных доплат после приёма.',
    },
    {
      step: '03',
      title: 'Деликатное лечение без боли',
      description:
        'Подбираем современную двухэтапную анестезию с предварительным обезболивающим гелем и работаем в комфортном для пациента темпе.',
    },
    {
      step: '04',
      title: 'Договор, рекомендации и забота',
      description:
        'Фиксируем гарантийные обязательства, выдаём рекомендации по домашнему уходу и остаёмся на связи в WhatsApp после визита.',
    },
  ],

  // Команда врачей: БЕЗ выдуманных ФИО, стажа и несуществующих регалий
  doctors: [
    {
      id: 'doc-therapy',
      role: 'Ведущий стоматолог-терапевт',
      name: null, // укажите реальное ФИО врача или оставьте null для аккуратной заглушки
      placeholder: 'Имя врача (добавим фото и стаж)',
      experience: null, // например: '8 лет стажа' (если null — не отображается фейк)
      badge: 'Терапевтический приём',
      specialization:
        'Диагностика, лечение кариеса и корневых каналов, эстетическая реставрация зубов.',
      code: '01',
    },
    {
      id: 'doc-surgery',
      role: 'Хирург-имплантолог',
      name: null,
      placeholder: 'Имя врача (добавим фото и стаж)',
      experience: null,
      badge: 'Хирургия и имплантация',
      specialization:
        'Бережное удаление зубов любой сложности, установка дентальных имплантов и костная пластика.',
      code: '02',
    },
    {
      id: 'doc-ortho-prosthetics',
      role: 'Стоматолог-ортопед',
      name: null,
      placeholder: 'Имя врача (добавим фото и стаж)',
      experience: null,
      badge: 'Эстетика и коронки',
      specialization:
        'Восстановление зубов керамическими винирами, вкладками и коронками на зубах и имплантах.',
      code: '03',
    },
    {
      id: 'doc-orthodontist',
      role: 'Врач-ортодонт',
      name: null,
      placeholder: 'Имя врача (добавим фото и стаж)',
      experience: null,
      badge: 'Прикус и выравнивание',
      specialization:
        'Коррекция прикуса у детей, подростков и взрослых с помощью современных брекет-систем и элайнеров.',
      code: '04',
    },
  ],

  // Данные для 3-шагового квиза (чтобы любые формулировки и цены редактировались здесь)
  quiz: {
    concerns: [
      {
        id: 'pain',
        label: 'Острая боль или скол зуба',
        subtitle: 'Приоритетная запись на осмотр, снимок и снятие болевого синдрома',
        doctor: 'Стоматолог-терапевт / хирург',
        priceHint: 'Уточним после осмотра',
        icon: 'Zap',
      },
      {
        id: 'caries',
        label: 'Лечение кариеса / замена пломбы',
        subtitle: 'Бережное лечение с анестезией и аккуратным восстановлением зуба',
        doctor: 'Стоматолог-терапевт',
        priceHint: 'По прайсу терапии',
        icon: 'ShieldPlus',
      },
      {
        id: 'implant',
        label: 'Имплантация или коронка',
        subtitle: 'Консультация по восстановлению отсутствующего или разрушенного зуба',
        doctor: 'Хирург-имплантолог / ортопед',
        priceHint: 'Индивидуальный расчёт',
        icon: 'Crown',
      },
      {
        id: 'hygiene',
        label: 'Профгигиена AirFlow / эстетика',
        subtitle: 'Профессиональная чистка налёта и камня, полировка и освежение улыбки',
        doctor: 'Стоматолог-терапевт / гигиенист',
        priceHint: 'Фиксированная услуга',
        icon: 'Sparkles',
      },
      {
        id: 'ortho',
        label: 'Брекеты, элайнеры или виниры',
        subtitle: 'Консультация по исправлению прикуса или эстетике зоны улыбки',
        doctor: 'Врач-ортодонт / ортопед',
        priceHint: 'Доступна рассрочка',
        icon: 'Smile',
      },
    ],
    urgency: [
      {
        id: 'today',
        label: 'Желательно сегодня (срочно)',
        desc: 'Проверим ближайшие свободные окна на сегодня в приоритетном порядке',
      },
      {
        id: 'week',
        label: 'В ближайшие 2–4 дня',
        desc: 'Подберём удобное утреннее, дневное или вечернее время',
      },
      {
        id: 'weekend',
        label: 'На выходных',
        desc: 'Предложим удобные окна записи в субботу или воскресенье',
      },
      {
        id: 'price-only',
        label: 'Пока хочу уточнить стоимость',
        desc: 'Ответим и сориентируем по ценам в WhatsApp без навязчивых звонков',
      },
    ],
    payments: [
      {
        id: 'kaspi-installment',
        label: 'Рассрочка через Kaspi',
        badge: 'Удобно по частям',
        desc: 'Уточним доступные программы рассрочки Kaspi для выбранного лечения',
      },
      {
        id: 'kaspi-red',
        label: 'Kaspi Red',
        badge: 'Оплата в 3 платежа',
        desc: 'Удобный вариант для терапевтического лечения и профгигиены',
      },
      {
        id: 'direct',
        label: 'Оплата сразу (Kaspi QR / карта)',
        badge: 'Официальный чек',
        desc: 'Оплата по согласованному плану лечения после приёма',
      },
    ],
  },

  faq: [
    {
      question: 'Больно ли проходит лечение зубов?',
      answer:
        'Мы уделяем особое внимание комфорту: перед основной анестезией на десну наносится обезболивающий гель, а современные анестетики подбираются индивидуально, чтобы приём прошёл спокойно и без боли.',
    },
    {
      question: 'Можно ли оплатить лечение через Kaspi и в рассрочку?',
      answer:
        'Да, в клинике доступна удобная оплата по Kaspi QR, а также программы рассрочки и поэтапная оплата при комплексном, ортопедическом или ортодонтическом лечении. Подробные условия подскажет администратор.',
    },
    {
      question: 'Как узнать точную стоимость до начала лечения?',
      answer:
        'На первичном осмотре врач проводит диагностику и составляет подробный план лечения с указанием всех процедур и их стоимости. Лечение начинается только после вашего согласия со сметой.',
    },
    {
      question: 'Предоставляется ли гарантия на лечение?',
      answer:
        'Да, клиника работает официально по договору и предоставляет гарантию на выполненные терапевтические и ортопедические работы при соблюдении рекомендаций врача.',
    },
    {
      question: 'Как быстрее всего записаться на приём?',
      answer:
        'Нажмите кнопку «Запись в WhatsApp» или выберите нужную услугу в форме на сайте — откроется диалог с готовым сообщением, и администратор быстро предложит свободное время.',
    },
  ],
};

/**
 * Форматирует чистый номер 77... в читаемый вид +7 (7XX) XXX-XX-XX
 */
export function formatKzPhone(digits) {
  const clean = String(digits || '').replace(/\D/g, '');
  const normalized =
    clean.length === 11 && clean.startsWith('8') ? '7' + clean.slice(1) : clean;

  if (normalized.length === 11 && normalized.startsWith('7')) {
    return `+7 (${normalized.slice(1, 4)}) ${normalized.slice(4, 7)}-${normalized.slice(
      7,
      9
    )}-${normalized.slice(9, 11)}`;
  }
  return normalized ? `+${normalized}` : DEFAULT_CONFIG.phone;
}

/**
 * Склонение города для заголовков («в Астане», «в Алматы»)
 */
export function getCityLocative(city) {
  const c = String(city || '').trim();
  if (/^астана$/i.test(c)) return 'Астане';
  if (/^алматы$/i.test(c)) return 'Алматы';
  if (/^караганда$/i.test(c)) return 'Караганде';
  if (/^шымкент$/i.test(c)) return 'Шымкенте';
  return c;
}

/**
 * Возвращает актуальный конфиг с учётом URL-параметров
 * Поддерживает: ?name=...&wa=...&address=... (а также опционально rating, reviews, years, patients, hours, city, phone)
 */
export function getClinicConfig() {
  if (typeof window === 'undefined') return DEFAULT_CONFIG;

  const params = new URLSearchParams(window.location.search);
  const config = { ...DEFAULT_CONFIG };

  const nameParam = params.get('name');
  if (nameParam && nameParam.trim()) config.name = nameParam.trim();

  const cityParam = params.get('city');
  if (cityParam && cityParam.trim()) config.city = cityParam.trim();

  const addressParam = params.get('address');
  if (addressParam && addressParam.trim()) config.address = addressParam.trim();

  const hoursParam = params.get('hours');
  if (hoursParam && hoursParam.trim()) config.hours = hoursParam.trim();

  const ratingParam = params.get('rating');
  if (ratingParam && !Number.isNaN(parseFloat(ratingParam))) {
    config.rating = parseFloat(ratingParam);
  }

  const reviewsParam = params.get('reviews');
  if (reviewsParam && !Number.isNaN(parseInt(reviewsParam, 10))) {
    config.reviewsCount = parseInt(reviewsParam, 10);
  }

  const yearsParam = params.get('years');
  if (yearsParam && !Number.isNaN(parseInt(yearsParam, 10))) {
    config.yearsActive = parseInt(yearsParam, 10);
  }

  const patientsParam = params.get('patients');
  if (patientsParam && !Number.isNaN(parseInt(patientsParam, 10))) {
    config.patientsCount = parseInt(patientsParam, 10);
  }

  const waParam = params.get('wa') || params.get('whatsapp');
  if (waParam) {
    const rawDigits = waParam.replace(/\D/g, '');
    if (rawDigits) {
      const normalized =
        rawDigits.length === 11 && rawDigits.startsWith('8')
          ? '7' + rawDigits.slice(1)
          : rawDigits;
      config.whatsapp = normalized;
      if (!params.get('phone')) {
        config.phone = formatKzPhone(normalized);
      }
    }
  }

  const phoneParam = params.get('phone');
  if (phoneParam && phoneParam.trim()) config.phone = phoneParam.trim();

  return config;
}

/**
 * Генератор прямой ссылки в WhatsApp с предзаполненным сообщением
 */
export function buildWhatsAppUrl(whatsappNumber, message) {
  const digits = String(whatsappNumber || DEFAULT_CONFIG.whatsapp).replace(/\D/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
