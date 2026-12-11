import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

export const languageKey = 'kir-language'

const uk = {
  meta: {
    title: 'KIR. — незалежний веброзробник',
    description: 'Портфоліо KIR. Вебдизайн, розробка сайтів і бізнес-систем. Три самостійні демонстраційні проєкти.',
    pages: {
      home: { title: 'KIR. — незалежний веброзробник', description: 'Сайти для бізнесу з онлайн-записом і замовленнями. Три демонстраційні проєкти KIR.' },
      work: { title: 'Роботи — KIR. веброзробник', description: 'Три самостійні демонстраційні роботи KIR. з реальними опублікованими сайтами.' },
      about: { title: 'Про мене — KIR. веброзробник', description: 'Дизайн і розробка сайтів в одних руках. Послуги, технології та процес KIR.' },
      contact: { title: 'Контакти — KIR. веброзробник', description: 'Обговорімо ваш сайт або вебзастосунок у Telegram.' },
    },
    projects: {
      premiumwash: { title: 'PremiumWash 2.0 — кейс KIR.', description: 'Демонстраційний кейс сайту для автомобільного дітейлінгу з каталогом послуг і онлайн-записом.' },
      'black-bean': { title: 'BLACK BEAN — кейс KIR.', description: 'Демонстраційний кейс кав’ярні з цифровим меню, вибором локації та онлайн-замовленням.' },
      axis: { title: 'AXIS — кейс KIR.', description: 'Демонстраційний кейс системи керування бізнесом з фінансовими показниками, клієнтами, проєктами та рахунками.' },
    },
  },
  nav: { home: 'Головна', work: 'Роботи', services: 'Послуги', about: 'Про мене', contact: 'Контакти' },
  ui: {
    home: 'KIR. — головна',
    mainNav: 'Основна навігація',
    footerNav: 'Навігація в підвалі',
    language: 'Мова сайту',
    openMenu: 'Відкрити меню',
    closeMenu: 'Закрити меню',
    skip: 'Перейти до вмісту',
    viewCase: 'Дивитися кейс',
    backToWork: 'До робіт',
    liveSite: 'Відкрити сайт',
    writeTelegram: 'Написати в Telegram',
    next: 'Наступна робота',
    backToTop: 'На початок',
  },
  home: {
    title: 'Сайти, де легко записатися й замовити',
    intro: 'Проєктую й розробляю сайти для бізнесу. Нижче — три приклади моїх робіт.',
    demoProjects: 'Демонстраційні проєкти',
    viewWebsite: 'Переглянути',
    viewWebsiteLink: 'Переглянути сайт {{name}}',
    case: 'Кейс',
    caseLink: 'Кейс {{name}}',
    demo: 'Демо',
    demoLink: 'Демо {{name}}',
    contact: 'Є ідея для сайту?',
    projects: {
      premiumwash: { use: 'Онлайн-запис на дітейлінг', description: 'Сайт, де клієнт обирає послугу й зручний час.' },
      'black-bean': { use: 'Меню й замовлення для кав’ярні', description: 'Від перегляду меню до оформлення замовлення.' },
      axis: { use: 'Панель для бізнесу', description: 'Основні показники й графіки в одному інтерфейсі.' },
    },
  },
  work: {
    title: 'Проєкти',
    selected: 'Вибрані роботи',
    demoList: 'Демонстраційні роботи',
    demo: 'Самостійний демонстраційний проєкт',
    editorialIntro: 'Три самостійні роботи, у яких дизайн, структура та взаємодія працюють як єдине ціле.',
    desktop: 'Комп’ютер',
    mobile: 'Телефон',
    task: 'Завдання',
    features: 'Реалізовано',
    technology: 'Технології',
    screenshot: 'Скриншот опублікованого проєкту {{name}}',
    mobileScreenshot: 'Мобільний скриншот опублікованого проєкту {{name}}',
    projects: {
      premiumwash: {
        category: 'Сайт для дітейлінгу',
        description: 'Демонстраційний сайт преміального автомобільного дітейлінгу з каталогом послуг і сценарієм онлайн-запису.',
        features: { first: 'Каталог послуг дітейлінгу', second: 'Добір послуги та сценарій онлайн-запису', third: 'Адаптивна вітрина для комп’ютера й телефона' },
        technology: 'React · JavaScript · Vite · React Router · Motion · Supabase',
      },
      'black-bean': {
        category: 'Кав’ярня та онлайн-замовлення',
        description: 'Демонстраційний сайт кав’ярні зі спешелті-кавою, цифровим меню та сценарієм онлайн-замовлення.',
        features: { first: 'Цифрове меню з категоріями', second: 'Вибір кав’ярні', third: 'Сценарій онлайн-замовлення' },
        technology: 'React · JavaScript · Vite · React Router · Motion · Supabase',
      },
      axis: {
        category: 'Система керування бізнесом',
        description: 'Демонстраційний SaaS-застосунок для керування бізнесом. Огляд показників і щоденні операції зібрані в одному робочому просторі.',
        features: { first: 'Фінансовий огляд із показниками', second: 'Графік руху коштів', third: 'Активні проєкти та рахунки' },
        technology: 'React · TypeScript · Vite · Tailwind CSS · Recharts · Supabase',
      },
    },
  },
  cases: {
    solution: 'Рішення',
    premiumwash: {
      lead: 'Від вибору догляду до заявки на візит.',
      desktop: 'Головна й каталог · версія для комп’ютера',
      mobile: 'Вітрина послуг · мобільна версія',
      brief: 'Показати характер студії автомобільного дітейлінгу й допомогти відвідувачу обрати послугу для свого авто.',
      solution: 'Темна палітра й великі автомобільні фото задають тон. Каталог, ціни й запис винесено на окремі сторінки, тож відвідувач може розібратися в послугах і перейти до заявки.',
      features: [
        { title: 'Каталог догляду', detail: 'Окремі сторінки послуг, пакети й ціни за класом автомобіля.' },
        { title: 'Онлайн-запис', detail: 'Вибір послуги, автомобіля, бажаних дати й часу. Деталі візиту узгоджуються окремо.' },
        { title: 'Перевірка заявки', detail: 'Перед надсиланням можна переглянути параметри візиту й контактні дані.' },
      ],
    },
    'black-bean': {
      lead: 'Спешелті-кава із замовленням на самовивіз.',
      desktop: 'Головна · версія для комп’ютера',
      mobile: 'Меню · мобільна версія',
      brief: 'Дати гостю змогу переглянути меню, вибрати кав’ярню та оформити замовлення на самовивіз.',
      solution: 'Поєднав кремові площини, кобальтові акценти й великі фото. Меню, вибір закладу та кошик ведуть до оформлення, де гість обирає доступний час самовивозу.',
      features: [
        { title: 'Цифрове меню', detail: 'Категорії напоїв і страв, вибір позицій і керування кількістю в кошику.' },
        { title: 'Вибір кав’ярні', detail: 'Окремий розділ із локаціями та вибір закладу для замовлення.' },
        { title: 'Онлайн-замовлення', detail: 'Оформлення самовивозу з вибором доступного часу для вибраної кав’ярні.' },
      ],
    },
    axis: {
      lead: 'Фінанси й щоденна робота в одному просторі.',
      desktop: 'Фінансовий огляд · демонстраційні дані',
      mobile: 'Фінансовий огляд · мобільна версія',
      brief: 'Зібрати фінансовий облік, клієнтів, проєкти й рахунки в одному робочому просторі.',
      solution: 'Оглядова панель показує рух коштів і поточні справи. Деталі рознесено за модулями, а рахунки й проєкти пов’язано з клієнтами.',
      features: [
        { title: 'Фінанси', detail: 'Доходи, витрати, фінансові показники й графік руху коштів.' },
        { title: 'Клієнти', detail: 'Картки клієнтів із контактами та пов’язаними записами.' },
        { title: 'Проєкти', detail: 'Статуси проєктів, зв’язки з клієнтами й рахунками.' },
        { title: 'Рахунки', detail: 'Створення рахунків і відстеження статусів оплати.' },
        { title: 'Аналітика', detail: 'Звіти за періодами, графіки й експорт у CSV.' },
      ],
    },
  },
  services: {
    title: 'Від ідеї до запуску',
    design: { title: 'Вебдизайн', teaser: 'Концепція, структура й інтерфейси', description: 'Розробляю візуальну концепцію, структуру сторінок і макети для різних екранів.' },
    development: { title: 'Розробка сайтів', teaser: 'Промосторінки й багатосторінкові сайти', description: 'Створюю промосторінки й багатосторінкові сайти. Перевіряю швидкодію, доступність і роботу на мобільних.' },
    applications: { title: 'Вебзастосунки', teaser: 'Кабінети, каталоги та внутрішні системи', description: 'Перетворюю щоденні процеси на зрозумілі інтерфейси, як-от особисті кабінети, каталоги та панелі керування.' },
    support: { title: 'Підтримка', teaser: 'Оновлення, розвиток і нові функції', description: 'Додаю нові функції, оновлюю сторінки й поліпшую швидкодію після запуску.' },
  },
  about: {
    label: 'Про мене',
    technology: 'Технології',
    title: 'Дизайн і код',
    accent: 'в одних руках',
    first: 'Я незалежний веброзробник і працюю під брендом KIR. Поєдную дизайн і розробку, щоб рішення, закладені в макеті, працювали й у готовому інтерфейсі.',
    second: 'Починаю з потреб бізнесу й сценаріїв користувачів. Підбираю структуру, візуальну мову й технології під конкретне завдання.',
  },
  process: {
    label: 'Процес',
    title: 'Як я працюю',
    discovery: { title: 'Обговорення завдання', description: 'Визначаємо мету, аудиторію та обсяг роботи.' },
    concept: { title: 'Концепція й дизайн', description: 'Узгоджуємо структуру та вигляд ключових екранів.' },
    development: { title: 'Розробка', description: 'Збираю інтерфейс і перевіряю основні сценарії.' },
    launch: { title: 'Запуск', description: 'Публікуємо сайт і перевіряємо його в роботі.' },
  },
  contact: {
    title: 'Обговоримо',
    accent: 'ваш проєкт?',
    intro: 'Розкажіть, що має робити ваш сайт або застосунок.',
    unavailable: 'Контактні дані ще не опубліковано.',
    channels: 'Канали зв’язку',
    telegram: 'Telegram',
  },
  missing: { title: 'Сторінку не знайдено', home: 'На головну' },
}

export type CaseFeature = (typeof uk.cases.premiumwash.features)[number]

const en: typeof uk = {
  meta: {
    title: 'KIR. — independent web developer',
    description: 'The KIR. portfolio. Web design, websites and business software. Three self-initiated demo projects.',
    pages: {
      home: { title: 'KIR. — independent web developer', description: 'Business websites with online booking and ordering. Explore three demo projects by KIR.' },
      work: { title: 'Work — KIR. web developer', description: 'Three self-initiated KIR. demos with real published websites.' },
      about: { title: 'About — KIR. web developer', description: 'Design and development in the same hands. KIR. services, technology and process.' },
      contact: { title: 'Contact — KIR. web developer', description: 'Talk about your website or web app on Telegram.' },
    },
    projects: {
      premiumwash: { title: 'PremiumWash 2.0 — KIR. case study', description: 'A car detailing website demo with a service catalog and online booking flow.' },
      'black-bean': { title: 'BLACK BEAN — KIR. case study', description: 'A coffee shop demo with a digital menu, location selector and online ordering.' },
      axis: { title: 'AXIS — KIR. case study', description: 'A business management demo with financial metrics, clients, projects and invoices.' },
    },
  },
  nav: { home: 'Home', work: 'Work', services: 'Services', about: 'About', contact: 'Contact' },
  ui: {
    home: 'KIR. — home',
    mainNav: 'Main navigation',
    footerNav: 'Footer navigation',
    language: 'Site language',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    skip: 'Skip to content',
    viewCase: 'View case study',
    backToWork: 'Back to projects',
    liveSite: 'Open the site',
    writeTelegram: 'Write on Telegram',
    next: 'Next project',
    backToTop: 'Back to top',
  },
  home: {
    title: 'Websites that make booking and ordering easy',
    intro: 'I design and build websites for businesses. Here are three examples of my work.',
    demoProjects: 'Demo projects',
    viewWebsite: 'View website',
    viewWebsiteLink: 'View website: {{name}}',
    case: 'Case study',
    caseLink: 'Case study: {{name}}',
    demo: 'Demo',
    demoLink: 'Demo: {{name}}',
    contact: 'Have a website in mind?',
    projects: {
      premiumwash: { use: 'Online booking for car detailing', description: 'Customers choose a service and a time that suits them.' },
      'black-bean': { use: 'Menu and ordering for a coffee shop', description: 'From browsing the menu to placing an order.' },
      axis: { use: 'Business dashboard', description: 'Key metrics and charts in one interface.' },
    },
  },
  work: {
    title: 'Projects',
    selected: 'Selected work',
    demoList: 'Demo projects',
    demo: 'Self-initiated demo project',
    editorialIntro: 'Three self-initiated pieces where design, structure and interaction work as one.',
    desktop: 'Desktop',
    mobile: 'Mobile',
    task: 'The brief',
    features: 'What I built',
    technology: 'Technology',
    screenshot: 'Screenshot of the published {{name}} project',
    mobileScreenshot: 'Mobile screenshot of the published {{name}} project',
    projects: {
      premiumwash: {
        category: 'Car detailing website',
        description: 'A demo website for premium car detailing, with a service catalog and an online booking flow.',
        features: { first: 'Car detailing service catalog', second: 'Service selection and online booking flow', third: 'Responsive showcase for desktop and phones' },
        technology: 'React · JavaScript · Vite · React Router · Motion · Supabase',
      },
      'black-bean': {
        category: 'Coffee shop and online ordering',
        description: 'A specialty coffee shop demo with a digital menu and an online ordering flow.',
        features: { first: 'Digital menu organized by category', second: 'Coffee shop selection', third: 'Online ordering flow' },
        technology: 'React · JavaScript · Vite · React Router · Motion · Supabase',
      },
      axis: {
        category: 'Business management platform',
        description: 'A SaaS demo that brings business metrics and daily operations into one workspace.',
        features: { first: 'Financial overview with key metrics', second: 'Cash flow chart', third: 'Active projects and invoices' },
        technology: 'React · TypeScript · Vite · Tailwind CSS · Recharts · Supabase',
      },
    },
  },
  cases: {
    solution: 'The solution',
    premiumwash: {
      lead: 'From choosing a treatment to requesting a visit.',
      desktop: 'Home and catalog · desktop',
      mobile: 'Service preview · mobile',
      brief: 'Capture the character of a car detailing studio and help visitors choose the right treatment for their car.',
      solution: 'A dark palette and large automotive photographs set the tone. The catalog, pricing and booking each have their own page, so visitors can explore the services and request a visit.',
      features: [
        { title: 'Service catalog', detail: 'Dedicated service pages, care packages and pricing by car class.' },
        { title: 'Online booking', detail: 'Choose a service, car, preferred date and time. Visit details are confirmed separately.' },
        { title: 'Request review', detail: 'Check the visit details and contact information before submitting.' },
      ],
    },
    'black-bean': {
      lead: 'Specialty coffee to order and pick up.',
      desktop: 'Home page · desktop',
      mobile: 'Menu · mobile',
      brief: 'Let guests browse the menu, choose a coffee shop and place an order for pickup.',
      solution: 'Cream surfaces, cobalt highlights and large photographs give the site its visual style. The menu, location selector and cart lead to a checkout where guests can select an available pickup time.',
      features: [
        { title: 'Digital menu', detail: 'Food and drink categories, item selection and quantity controls in the cart.' },
        { title: 'Coffee shop selection', detail: 'A dedicated locations page and a shop selector for the order.' },
        { title: 'Online ordering', detail: 'Pickup checkout with available times for the selected coffee shop.' },
      ],
    },
    axis: {
      lead: 'Finance and daily operations in one workspace.',
      desktop: 'Financial overview · demo data',
      mobile: 'Financial overview · mobile',
      brief: 'Bring financial records, clients, projects and invoices into one workspace.',
      solution: 'The dashboard shows cash flow and current activity. Dedicated modules provide the details, with invoices and projects linked to clients.',
      features: [
        { title: 'Finance', detail: 'Income, expenses, financial metrics and a cash flow chart.' },
        { title: 'Clients', detail: 'Client records with contact information and related items.' },
        { title: 'Projects', detail: 'Project statuses and links to clients and invoices.' },
        { title: 'Invoices', detail: 'Create invoices and track payment status.' },
        { title: 'Analytics', detail: 'Reporting periods, charts and CSV export.' },
      ],
    },
  },
  services: {
    title: 'From idea to launch',
    design: { title: 'Web design', teaser: 'Concept, structure and interfaces', description: 'I shape the visual direction, plan the page structure and design layouts for different screens.' },
    development: { title: 'Website development', teaser: 'Landing pages and multi-page websites', description: 'I build landing pages and multi-page sites, with attention to speed, accessibility and mobile usability.' },
    applications: { title: 'Web apps', teaser: 'Portals, catalogs and internal tools', description: 'I turn daily workflows into clear interfaces, including customer portals, catalogs and dashboards.' },
    support: { title: 'Support', teaser: 'Updates, improvements and new features', description: 'I add features, update pages and improve performance after launch.' },
  },
  about: {
    label: 'About',
    technology: 'Technology',
    title: 'Design and code',
    accent: 'in the same hands',
    first: 'I’m an independent web developer working as KIR. I handle both design and development, so the decisions made in the design carry through to the finished interface.',
    second: 'I start with what the business needs and how people will use the product. That guides the structure, visual language and technology I choose.',
  },
  process: {
    label: 'Process',
    title: 'How I work',
    discovery: { title: 'Discovery', description: 'We define the goal, audience and scope.' },
    concept: { title: 'Concept and design', description: 'We agree on the structure and the look of the key screens.' },
    development: { title: 'Development', description: 'I build the interface and test the main user flows.' },
    launch: { title: 'Launch', description: 'We publish the site and verify that it works live.' },
  },
  contact: {
    title: 'Let’s talk about',
    accent: 'your project',
    intro: 'Tell me what your site or app needs to do.',
    unavailable: 'Contact details haven’t been published yet.',
    channels: 'Contact channels',
    telegram: 'Telegram',
  },
  missing: { title: 'Page not found', home: 'Back to home' },
}

function readLanguage() {
  try {
    return localStorage.getItem(languageKey) === 'en' ? 'en' : 'uk'
  } catch {
    return 'uk'
  }
}

export function selectLanguage(language: 'uk' | 'en') {
  void i18n.changeLanguage(language)
  try {
    localStorage.setItem(languageKey, language)
  } catch {
    // The current language still works when storage is unavailable.
  }
}

void i18n.use(initReactI18next).init({
  resources: { uk: { translation: uk }, en: { translation: en } },
  lng: readLanguage(),
  fallbackLng: 'uk',
  initAsync: false,
  interpolation: { escapeValue: false },
})
