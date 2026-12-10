/**
 * Каталог сборников и данные разделов магазина Compendium.
 */
export const products = [
  {
    id: 1,
    title: 'AI Engineering: базовый сборник',
    category: 'engineering/ai-engineering',
    description: 'Введение в инженерию искусственного интеллекта: от нейросетей до этики ИИ.',
    price: 1490,
    discountPercent: 10,
    rating: 4.8,
    isAvailable: true,
    sources: [
      'microsoft/AI-For-Beginners',
      'Russell, Norvig «AI: A Modern Approach»',
      'Goodfellow et al. «Deep Learning»',
      'Burkov «The Hundred-Page Machine Learning Book»',
    ],
    image: 'ai-engineering',
    badge: 'Хит',
  },
  {
    id: 2,
    title: 'Web Development: полный сборник',
    category: 'engineering/web-development',
    description: 'Фронтенд и бэкенд с нуля: HTML, CSS, JavaScript и практика на проектах.',
    price: 1390,
    discountPercent: 0,
    rating: 4.7,
    isAvailable: true,
    sources: [
      'microsoft/Web-Dev-For-Beginners',
      'MDN Web Docs',
      'Haverbeke «Eloquent JavaScript»',
    ],
    image: 'web-development',
    badge: 'Новинка',
  },
  {
    id: 3,
    title: 'Системный дизайн: сборник архитектора',
    category: 'engineering/system-design',
    description: 'Проектирование масштабируемых систем: от кэширования до шардирования.',
    price: 1590,
    discountPercent: 0,
    rating: 4.9,
    isAvailable: true,
    sources: [
      'donnemartin/system-design-primer',
      'Kleppmann «Designing Data-Intensive Applications»',
      'ByteByteGo',
    ],
    image: 'system-design',
    badge: null,
  },
  {
    id: 4,
    title: 'Generative AI: сборник',
    category: 'engineering/ai-engineering',
    description: 'Генеративные модели и LLM-приложения: промптинг, RAG, агенты.',
    price: 1690,
    discountPercent: 15,
    rating: 4.7,
    isAvailable: true,
    sources: [
      'microsoft/generative-ai-for-beginners',
      'Lilian Weng «LLM Powered Autonomous Agents»',
      'Prompt Engineering Guide',
    ],
    image: 'generative-ai',
    badge: 'Скидка',
  },
  {
    id: 5,
    title: 'ML Engineering: практический сборник',
    category: 'engineering/ml-engineering',
    description: 'Классическое машинное обучение и вывод моделей в продакшн.',
    price: 1790,
    discountPercent: 0,
    rating: 4.6,
    isAvailable: true,
    sources: [
      'microsoft/ML-For-Beginners',
      'Géron «Hands-On Machine Learning»',
      'Made With ML',
    ],
    image: 'ml-engineering',
    badge: 'Новинка',
  },
  {
    id: 6,
    title: 'Data Science: стартовый сборник',
    category: 'data/data-science',
    description: 'Анализ данных и визуализация: первый сборник для аналитика.',
    price: 1290,
    discountPercent: 0,
    rating: 4.5,
    isAvailable: true,
    sources: [
      'microsoft/Data-Science-For-Beginners',
      'VanderPlas «Python Data Science Handbook»',
      'Kaggle Learn',
    ],
    image: 'data-science',
    badge: null,
  },
  {
    id: 7,
    title: 'Кибербезопасность: базовый сборник',
    category: 'engineering/security',
    description: 'Основы защиты приложений: угрозы, уязвимости, практики hardening.',
    price: 1450,
    discountPercent: 0,
    rating: 4.4,
    isAvailable: true,
    sources: [
      'microsoft/Security-101',
      'OWASP Top 10',
      "«The Web Application Hacker's Handbook»",
    ],
    image: 'cybersecurity',
    badge: null,
  },
  {
    id: 8,
    title: 'IoT Engineering: практический сборник',
    category: 'engineering/iot',
    description: 'Интернет вещей: датчики, микроконтроллеры и облачные пайплайны.',
    price: 1190,
    discountPercent: 0,
    rating: 4.3,
    isAvailable: true,
    sources: [
      'microsoft/IoT-For-Beginners',
      '«Designing Connected Products»',
      'Azure IoT documentation',
    ],
    image: 'iot-engineering',
    badge: null,
  },
];

export const product = products[0];

export const CATEGORY_LABELS = {
  'engineering/ai-engineering': 'Engineering → AI Engineering',
  'engineering/web-development': 'Engineering → Web Development',
  'engineering/system-design': 'Engineering → System Design',
  'engineering/ml-engineering': 'Engineering → ML Engineering',
  'engineering/security': 'Engineering → Security',
  'engineering/iot': 'Engineering → IoT',
  'data/data-science': 'Data → Data Science',
};

export const CATEGORY_FILTERS = [
  { value: 'ai-engineering', label: 'AI Engineering' },
  { value: 'data-science', label: 'Data Science' },
  { value: 'ml-engineering', label: 'ML Engineering' },
  { value: 'web-development', label: 'Web Development' },
  { value: 'iot', label: 'IoT' },
  { value: 'system-design', label: 'System Design' },
  { value: 'security', label: 'Security' },
];

export const BADGE_CLASS = {
  Хит: 'badge--hit',
  Новинка: 'badge--new',
  Скидка: 'badge--sale',
};

export const BADGE_CARD_CLASS = {
  Хит: 'product-card--featured',
  Скидка: 'product-card--discount',
};

export const ADVANTAGES = [
  {
    title: 'Кураторский отбор',
    text: 'Каждый источник проверен и аннотирован редакторами раздела.',
  },
  {
    title: 'Открытый состав',
    text: 'Список источников виден на карточке сборника до покупки.',
  },
  {
    title: 'Удобные форматы',
    text: 'PDF, EPUB и веб-версия с активными ссылками.',
  },
  {
    title: 'Обновления 12 месяцев',
    text: 'Новые редакции сборника приходят бесплатно.',
  },
];

export const PRODUCT_FULL_SOURCES = [
  { text: 'microsoft/AI-For-Beginners — опорный курс, 24 урока', meta: '(github.com/microsoft/AI-For-Beginners)' },
  { text: 'Russell S., Norvig P. «Artificial Intelligence: A Modern Approach»', meta: '(классический учебник, главы 1–10)' },
  { text: 'Goodfellow I., Bengio Y., Courville A. «Deep Learning»', meta: '(части I и II)' },
  { text: 'Burkov A. «The Hundred-Page Machine Learning Book»', meta: null },
  { text: 'fast.ai «Practical Deep Learning for Coders»', meta: '(уроки 1–4)' },
  { text: 'Google «Machine Learning Crash Course»', meta: null },
  { text: 'Microsoft Learn: «Azure AI Fundamentals»', meta: null },
  { text: 'Подборка статей по этике ИИ и ответственному применению моделей', meta: null },
];

export const PRODUCT_SPECS = [
  { label: 'Тематика', value: 'Engineering → AI Engineering' },
  { label: 'Источников', value: '24' },
  { label: 'Формат', value: 'PDF + EPUB + веб-версия' },
  { label: 'Объём', value: '420 страниц' },
  { label: 'Язык', value: 'Русский, английский (оригиналы)' },
  { label: 'Обновления', value: '12 месяцев бесплатно' },
];

export const PRODUCT_DELIVERY = [
  { method: 'Электронная выдача на e-mail', term: 'сразу', price: '0 ₽' },
  { method: 'Печатная версия', term: '3–5 дней', price: '700 ₽' },
  { method: 'Подарочное оформление', term: '5–7 дней', price: '900 ₽' },
];

export const PRODUCT_REVIEWS = [
  {
    id: 1,
    author: 'Алексей М.',
    rating: 5,
    ratingClass: 'rating--5',
    isTop: true,
    label: 'Полезный отзыв',
    text: 'Начинал с нуля. Курс microsoft/AI-For-Beginners в ядре сборника оказался ровно тем, что нужно: 24 урока с практикой, а подобранные главы из Russell и Norvig закрыли теорию.',
    date: '2026-09-14',
    dateLabel: '14 сентября 2026',
  },
  {
    id: 2,
    author: 'Марина К.',
    rating: 5,
    ratingClass: 'rating--5',
    isTop: false,
    text: 'Понравилось, что состав открыт до покупки: видно каждый источник. Читала в EPUB на планшете, ссылки активные, аннотации редакторов экономят время.',
    date: '2026-09-28',
    dateLabel: '28 сентября 2026',
  },
  {
    id: 3,
    author: 'Игорь С.',
    rating: 4,
    ratingClass: 'rating--4',
    isTop: false,
    text: 'Хороший стартовый сборник за свои деньги. Минус один: хотелось бы больше материалов по MLOps, но для базового уровня это не недостаток.',
    date: '2026-10-03',
    dateLabel: '3 октября 2026',
  },
];

export const PRODUCT_FAQ = [
  {
    question: 'Можно ли увидеть список источников до покупки?',
    answer: 'Да, полный состав открыт: он приведён в разделе «Состав сборника» выше.',
  },
  {
    question: 'Обновляется ли сборник?',
    answer: 'Да, в течение 12 месяцев после покупки новые редакции приходят бесплатно на e-mail.',
  },
];

export const COMPARISON_ROWS = [
  {
    param: 'Тематика',
    cells: [
      { value: 'AI Engineering' },
      { value: 'AI Engineering' },
      { value: 'ML Engineering' },
    ],
  },
  {
    param: 'Уровень',
    cells: [
      { value: 'Начальный' },
      { value: 'Средний' },
      { value: 'Средний' },
    ],
  },
  {
    param: 'Источников',
    cells: [
      { value: '24', tag: 'больше всех', best: true },
      { value: '18' },
      { value: '20' },
    ],
  },
  {
    param: 'Опорный курс',
    cells: [
      { value: 'microsoft/AI-For-Beginners' },
      { value: 'microsoft/generative-ai-for-beginners' },
      { value: 'microsoft/ML-For-Beginners' },
    ],
  },
  {
    param: 'Формат',
    cells: [
      { value: 'PDF + EPUB + веб' },
      { value: 'PDF + EPUB + веб' },
      { value: 'PDF + EPUB + веб' },
    ],
  },
  {
    param: 'Обновления',
    cells: [
      { value: '12 месяцев' },
      { value: '12 месяцев' },
      { value: '6 месяцев' },
    ],
  },
  {
    param: 'Объём',
    cells: [
      { value: '420 страниц' },
      { value: '360 страниц' },
      { value: '450 страниц', tag: 'объёмнее всех', best: true },
    ],
  },
  {
    param: 'Цена',
    cells: [
      { value: '1 490 ₽', tag: 'дешевле всех', best: true },
      { value: '1 690 ₽' },
      { value: '1 790 ₽' },
    ],
  },
];
