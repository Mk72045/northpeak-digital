# NorthPeak Digital

A modern marketing website for a web development agency. Built for the **Digital Heroes** training assessment.

- **Task A:** Design and build the site
- **Task B:** Optimize for performance and accessibility (Lighthouse 90+)

## Live site

**Demo:** [https://northpeak-digital-lovat.vercel.app/](https://northpeak-digital-lovat.vercel.app/)

## Lighthouse scores

Tested on production build (`npm run build` + `npm run preview`) at `http://127.0.0.1:4173/`.

| Category        | Score |
|-----------------|-------|
| Performance     | 100   |
| Accessibility   | 96    |

Key metrics:

| Metric | Result |
|--------|--------|
| First Contentful Paint | 0.5 s |
| Largest Contentful Paint | 0.6 s |
| Total Blocking Time | 0 ms |
| Cumulative Layout Shift | 0.016 |
| Speed Index | 0.5 s |

Reports saved in the repo:

- `lh-desktop.json` — Lighthouse JSON report
- `127.0.0.1_2026-07-26_14-37-44.report.html` — HTML report

## Tech stack

- React 19 + Vite 8
- React Router
- Tailwind CSS 4
- Fontsource (self-hosted fonts)
- React Icons

## Project structure

```
northpeak-digital/
├── frontend/          # React app
│   ├── src/
│   │   ├── components/   # UI components (navbar, footer, home sections)
│   │   ├── layouts/      # Main layout
│   │   ├── pages/        # Home page
│   │   └── routes/       # App routing
│   ├── public/           # Static assets (hero images)
│   └── dist/             # Production build output
├── CHANGELOG.md       # Performance optimization log
├── loom.md            # Loom walkthrough script
└── lh-desktop.json    # Lighthouse report
```

## Getting started

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

## Build for production

```bash
cd frontend
npm run build
npm run preview
```

Run Lighthouse against `http://127.0.0.1:4173/` to verify scores.

## Task B requirements

- [x] Lighthouse Performance 90+
- [x] Lighthouse Accessibility 90+
- [x] Changelog of optimizations (`CHANGELOG.md`)
- [x] Footer credit linking to [digitalheroesco.com](https://digitalheroesco.com)
- [ ] Loom walkthrough video (`loom.md` has the script)
- [x] Live URL: [northpeak-digital-lovat.vercel.app](https://northpeak-digital-lovat.vercel.app/)

## Footer credit

The footer includes the required credit line linking to Digital Heroes:

> Built for the Digital Heroes Web Development Assessment. Credit to Digital Heroes.

## Repo

https://github.com/Mk72045/northpeak-digital

## AI use

See [AI_USE.md](./AI_USE.md) for a short note on how AI tools were used in this project.
