# Loom Walkthrough Script — Task B

Use this as a simple guide when recording your Loom video (~3–5 minutes).

---

## Before you record

1. Open the live site: [https://northpeak-digital-lovat.vercel.app/](https://northpeak-digital-lovat.vercel.app/)
   _(Or run locally: `npm run build && npm run preview` → `http://127.0.0.1:4173/`)_
2. Open the site in Chrome.
3. Have DevTools → Lighthouse ready (or open `127.0.0.1_2026-07-26_14-37-44.report.html`).
4. Paste your **Loom link** below when done:

**Loom URL:** _(add link here)_

---

## Intro (30 seconds)

> "Hi, this is my Task B walkthrough for NorthPeak Digital. I took the site from Task A and optimized it for performance and accessibility. I'll show the Lighthouse scores, three changes I'm proud of, and one thing I'd improve next time."

---

## Show Lighthouse scores (1 minute)

1. Open Chrome DevTools → Lighthouse tab.
2. Run **Desktop** audit (Performance + Accessibility).
3. Point out:
   - **Performance: 100**
   - **Accessibility: 96**
   - Key metrics: LCP 0.6s, TBT 0ms, CLS 0.016

> "Both scores are above the 90+ target. The biggest gains came from image optimization and reducing JavaScript on first load."

---

## 3 things I'm proud of

### 1. Hero image optimization

**Show:** Scroll to hero section. Optionally open Network tab and reload.

**Say:**
> "The hero image was about 697 KB. I compressed it to WebP and added a smaller version for mobile using a picture element. I also preloaded it in the HTML so the browser fetches it early. That brought LCP down to 0.6 seconds."

---

### 2. Lazy loading and code splitting

**Show:** Open DevTools → Network tab. Reload page. Point out separate JS chunks loading.

**Say:**
> "Only the hero section loads immediately. Services, pricing, contact, and the footer are lazy-loaded with React.lazy. Vite also splits React, the router, and icons into separate chunks. That kept total blocking time at zero."

---

### 3. Accessibility on social links

**Show:** Tab to footer social icons. Show focus ring. Optionally open Accessibility tree in DevTools.

**Say:**
> "Social icons were just icons with no text. I added aria-labels so screen readers say 'Facebook', 'Twitter', and so on. Icons are marked aria-hidden, and there's a visible focus ring for keyboard users."

---

## 1 thing I'd do differently next time

**Say:**
> "I'd run Lighthouse after every single change, not just at the end. Some fixes — like swapping Google Fonts for self-hosted fonts — had a big impact, but I only measured the full result once. Smaller checkpoints would have made it easier to see which change helped most."

_(Alternative if you prefer:)_
> "I'd deploy to a real hosting URL earlier and test Lighthouse on the live site, not just localhost. Network and caching can behave differently in production."

---

## Quick site tour (30 seconds)

1. Scroll through: Hero → Services → Why Choose → Pricing → Contact.
2. Show footer credit line linking to digitalheroesco.com.
3. Resize to mobile width to show responsive hero image.

**Say:**
> "The site still looks the same to users — I focused on speed and accessibility without changing the design."

---

## Outro (15 seconds)

> "That's my Task B submission. Lighthouse screenshots, this changelog, and the live URL are included. Thanks for watching."

---

## Checklist before submitting

- [ ] Loom link added above
- [ ] Lighthouse screenshots attached
- [x] Live URL added to README — [northpeak-digital-lovat.vercel.app](https://northpeak-digital-lovat.vercel.app/)
- [ ] Footer credit visible on live site
- [ ] CHANGELOG.md included in repo
