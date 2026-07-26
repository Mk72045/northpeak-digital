# Changelog — Task B Performance & Accessibility

Changes from commit `327f93d` → `2472f5c` (26 July 2026).

Goal: reach **90+ Lighthouse** on Performance and Accessibility.

---

## Summary

| Area | Before | After |
|------|--------|-------|
| Performance | Lower (heavy fonts, large hero, no code splitting) | **100** |
| Accessibility | Good base from Task A | **96** |
| Hero image | ~697 KB WebP | ~31 KB desktop / ~18 KB mobile |
| Fonts | Google Fonts (extra network requests) | Self-hosted via Fontsource |
| JS loading | All sections loaded upfront | Lazy-loaded below the fold |

---

## Changes and impact

### 1. Compressed and responsive hero image

**What changed:** Replaced the large hero image (~697 KB) with optimized WebP files. Added a `<picture>` element so mobile loads a smaller file.

**Impact:** Biggest win for LCP. Hero image dropped from ~697 KB to ~31 KB (desktop) and ~18 KB (mobile). LCP improved to **0.6 s**.

---

### 2. Preload LCP image in HTML

**What changed:** Added `<link rel="preload">` tags in `index.html` for desktop and mobile hero images with `fetchpriority="high"`.

**Impact:** Browser starts downloading the hero image early, before React renders. Helps LCP load faster.

---

### 3. Self-hosted fonts (Fontsource)

**What changed:** Removed Google Fonts CDN links. Installed `@fontsource/inter`, `@fontsource/space-grotesk`, and `@fontsource/ibm-plex-mono`. Fonts are bundled with the app.

**Impact:** Removed extra DNS + network round trips to Google. Fonts load from the same origin. Improved FCP and removed render-blocking external CSS.

---

### 4. Removed unused dependencies

**What changed:** Removed MUI, Emotion, styled-components, axios, and react-hook-form from `package.json`.

**Impact:** Smaller JavaScript bundle. Less code to parse on first load. TBT dropped to **0 ms**.

---

### 5. Lazy loading below-the-fold sections

**What changed:** Used `React.lazy()` for Services, WhyChoose, Pricing, Contact, and Footer. Only Hero loads immediately.

**Impact:** Initial JS bundle is smaller. Page becomes interactive faster. Below-fold content loads when needed.

---

### 6. Manual code splitting in Vite

**What changed:** Added `manualChunks` in `vite.config.js` to split React, React Router, and React Icons into separate files.

**Impact:** Better caching. Browser can reuse vendor chunks across visits. Main bundle stays smaller.

---

### 7. Content visibility for below-fold sections

**What changed:** Added `.below-fold` CSS class with `content-visibility: auto` on Services, WhyChoose, Pricing, and Contact sections.

**Impact:** Browser skips layout/paint work for off-screen sections until the user scrolls. Faster initial render.

---

### 8. Social link accessibility

**What changed:** Added a `QuickLink` component with `aria-label` on social icons and `aria-hidden="true"` on decorative icons. Added visible focus styles.

**Impact:** Screen readers can announce each social link. Keyboard users get a clear focus ring. Accessibility score **96**.

---

### 9. Hero image dimensions

**What changed:** Set fixed `width`, `height`, and `aspect-ratio` on the hero `<img>`.

**Impact:** Browser reserves space before the image loads. Reduces layout shift (CLS **0.016**).

---

## How to verify

```bash
cd frontend
npm run build
npm run preview
```

Run Lighthouse (Desktop) on `http://127.0.0.1:4173/`.

Expected: Performance **100**, Accessibility **96+**.
