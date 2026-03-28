# ejo. Website — Developer Handoff
**Version:** 7.0 (Final)
**Date:** March 2026
**Client:** Gofaone Mpho
**Email:** gofaonempho@sea.rw
**Phone:** +250 795 017 102
**Parent Company:** SEA · sea.rw
**Target URL:** ejo.sea.rw

---

## File Structure

```
ejo-v7-handoff/
├── index.html          ← Complete website (single file, production ready)
├── assets/
│   ├── ejo_primary.svg ← Master vector logo (use this for all applications)
│   ├── ejo_primary.png ← Logo PNG 1024×1024
│   └── favicon.ico     ← Browser favicon
└── README.md           ← This file
```

---

## Tech Stack

- Pure HTML / CSS / Vanilla JavaScript
- Zero frameworks, zero dependencies
- One external resource: Google Fonts (Lora — loaded in `<head>`)
- Single page — all sections scroll

---

## Brand Identity

**Logo**
The ejo. logo is inlined as SVG directly in the HTML (nav + footer).
It does not use the PNG file — the SVG paths are embedded in code.
The `o` contains fingerprint concentric rings — do not remove these.

**Colours**
```
--black:       #0A0A0A  — Primary background (hero, dark sections)
--off-white:   #F0EDE6  — Primary background (body sections)
--cream:       #E6E1D8  — Hover states on off-white
--terracotta:  #C8502A  — Single brand accent — buttons, highlights, dividers
--terra-light: #D96840  — Hover state for terracotta
--terra-dark:  #8C3518  — Dark terracotta for light backgrounds
```

**Typography**
One font only: **Lora** (Google Fonts)
Used at every weight and size throughout — headlines, body, labels, buttons, dashboard.
No other typeface should ever be introduced.

```css
font-family: 'Lora', Georgia, serif;
```

Weights used: 400, 500, 600, 700
Italic is used extensively as a design element — do not remove.

---

## Section Structure (in order)

1. **Hero** — Dark. Headline + floating UI dashboard cards
2. **Ticker** — Terracotta bar. Scrolling stats
3. **Imigongo Divider 1** — Bold chevron strip (black→off-white)
4. **Problem** — Off-white. Stats + bullet points
5. **Imigongo Divider 2** — Bold oval/circle strip
6. **Gap** — Black. What you know vs blind to
7. **Imigongo Divider 3** — Bold diamond strip
8. **Solution** — Off-white. 3 pillars + 5 steps
9. **Imigongo Divider 4** — S-wave strip
10. **Dashboard** — Black. macOS-style app window mockup
11. **Human Story** — Off-white. African figure illustration + 4 steps
12. **Proof** — Black. 3 data cards
13. **Strategy** — Off-white. Frequency chart + timeline
14. **Expansion** — Black. Africa rollout roadmap
15. **Meaning** — Terracotta. Kinyarwanda translation
16. **CTA** — Black. Pilot offer
17. **Footer** — Near-black

---

## Imigongo Dividers

Four distinct Rwandan geometric pattern strips act as section dividers.
All drawn as inline SVG — bold, solid, high contrast.
Patterns: Chevron · Oval/Circle · Diamond · S-Wave

**Do not reduce opacity below current values.**
These are structural design elements, not decoration.

---

## All CTAs Point To

- **Email:** gofaonempho@sea.rw
- **Phone:** tel:+250795017102 (tap-to-call on mobile)

**Replace with** a contact form or Calendly link when ready.

---

## Animations

All scroll animations use `IntersectionObserver` — no library needed.
- `.r` — fade up on scroll
- `.rfx` — slide in from left
- `.rfy` — slide in from right
- `.on` class triggers the transition
- Step circles: sequential stagger (140ms between each)
- Counters: count up from 0 on scroll
- Frequency bars: animate width on scroll
- Timeline fills: animate width on scroll
- Expansion list: slides in sequentially

---

## Developer Tasks Before Full Launch

1. **Replace OG image** — Create 1200×630px share image with logo. Update `og:image` meta tag.
2. **Connect favicon** — Update favicon link to point to `assets/favicon.ico`
3. **Host on ejo.sea.rw** — Set as subdomain of sea.rw
4. **Install Google Analytics (GA4)** before launch — paste script in `<head>`
5. **Contact form** — Replace mailto CTA links with Typeform or custom form
6. **Social proof section** — Space reserved after pilot completes for testimonials
7. **Test on Safari iOS** — Primary device for client is iPad

---

## Performance Notes

- Google Fonts loads with `display=swap` — text always visible on slow connections
- No external JS libraries — vanilla only
- Single HTML file — no build step required
- Self-hosting Lora font recommended for production (removes Google dependency)

---

## Browser Targets

- Safari iOS (iPad + iPhone) ✓ — Primary
- Chrome desktop ✓
- Safari desktop ✓
- Firefox desktop ✓

---

*ejo. · Hospitality Intelligence · Kigali, Rwanda · Est. 2025*
*A SEA company · sea.rw*
# EJO Website
