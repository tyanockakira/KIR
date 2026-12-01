# KIR

- Build with React, TypeScript, Vite, React Router, i18next, Tailwind CSS, Motion and Lucide. Keep the home page and case template independent. Store project metadata and verified contact channels in `src/content.ts`. Serve `index.html` for direct SPA routes.
- Put all portfolio copy, accessible labels and page descriptions in `src/i18n.ts`. Ukrainian (`uk`) is the default. English (`en`) is optional. Persist the visitor's choice and update the document language and metadata.
- Follow the approved `design-reference-phase04.png` composition. Use warm milk-white, deep ink, Acid Lime and local Onest. Build the monogram, orbit and brush as live typography and vector elements.
- Keep the header and signature composition within the first visible screen at ordinary viewport sizes. Route works, about and contact to independent pages. Present the three projects as differently colored, rounded and angled cards that link to their cases.
- Use published desktop and mobile screenshots in project publications. Identify projects as independent demos and describe only verified features.
- Support 320px and wider, keyboard navigation, visible focus and reduced motion. Tie motion to typography, navigation and interactions. Animate opacity and transforms, and keep media local, sized and lazy-loaded where appropriate.
- Use confirmed contact details only. Keep the portfolio static and free of backend, auth and database integrations.
- Run `npm run build` and `npm run lint`. Check the home page, case navigation and language persistence on desktop and mobile with Playwright.
