# KIR.

KIR. — незалежний веброзробник і невелика digital-студія. Портфоліо показує три самостійні демонстраційні роботи з реальними опублікованими сайтами.

## Стек

- React і TypeScript
- Vite і Tailwind CSS
- Motion для переходів і мікроанімацій
- React Router для маршрутів
- i18next для UA/EN
- Lucide для інтерфейсних іконок

## Запуск

```bash
npm install
npm run dev
```

Перевірки проєкту:

```bash
npm run build
npm run lint
git diff --check
```

## Production URL і SEO

До появи production URL сайт не містить вигаданий домен. Після отримання адреси задайте його без завершального слеша:

```powershell
$env:VITE_SITE_URL = "https://ваш-production-домен"
npm run build
```

Змінна додає canonical URL і абсолютні Open Graph/Twitter URL. Перед публікацією також замініть release-placeholder у `public/sitemap.xml` і додайте адресу sitemap у `public/robots.txt`.

## Маршрути

- `/` — головна сторінка
- `/work` — усі роботи
- `/work/premiumwash`, `/work/black-bean`, `/work/axis` — кейси
- `/about` — інформація та процес
- `/contact` — Telegram і GitHub

Усі три проєкти позначені як самостійні демонстраційні роботи. Контактна конфігурація знаходиться в `src/content.ts`.
