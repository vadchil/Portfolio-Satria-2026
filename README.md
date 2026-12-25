# Portfolio Satria 2026

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Netlify-582AF0?style=flat-square&logo=netlify&logoColor=white)](https://satriafadhilmuhammadwebdev.netlify.app/)
[![License: MIT](https://img.shields.io/badge/License-MIT-252525?style=flat-square)](./LICENSE)
[![Stack](https://img.shields.io/badge/Stack-HTML%20%C2%B7%20CSS%20%C2%B7%20Vanilla%20JS-3E18B3?style=flat-square)](#project-structure)

A lightweight, zero-dependency, SEO-ready personal portfolio built with semantic HTML, modern CSS, and vanilla JavaScript. Designed to be fast, responsive from `375px` mobile screens to `1440px+` desktops, and deployable directly to Netlify without a build step.

**Live Site:** [satriafadhilmuhammadwebdev.netlify.app](https://satriafadhilmuhammadwebdev.netlify.app/)

[![Portfolio Satria 2026 Preview](./assets/og-preview.png)](https://satriafadhilmuhammadwebdev.netlify.app/)

## Features

- **Adaptive Floating Pill Navbar:** Applies glassmorphism when scrolled, morphs smoothly into a compact icon bar during scroll (both up and down), and expands automatically when scrolling stops.
- **Scroll-Choreographed Hero Collage:** Floating project and highlight cards animate outward on scroll down and return smoothly when scrolling back to the hero section.
- **Interactive Project Switcher:** Tabbed slider with pointer swipe gestures and full keyboard support (`ArrowLeft`, `ArrowRight`, `Home`, `End`).
- **Accessible Mobile Navigation:** Full-screen animated menu overlay with staggered links, keyboard focus trapping, and `Escape` key dismissal.
- **SEO & Social Sharing Ready:** Includes canonical URL, Google Search Console verification, Open Graph and Twitter Card metadata (`1200x630` preview image), Schema.org JSON-LD (`WebSite`, `ProfilePage`, `Person`), `sitemap.xml`, `robots.txt`, and `site.webmanifest`.
- **Motion & Accessibility First:** Includes a skip link, ARIA landmarks, visible focus rings, `44px+` touch targets, and complete `prefers-reduced-motion: reduce` fallbacks.
- **Zero Build Step:** Pure static assets with preconfigured Netlify security headers, caching rules, and redirects.

## Project Structure

```text
Portfolio-Satria-2026/
├── index.html          # Semantic markup, SEO/JSON-LD metadata, and inline SVG sprite
├── styles.css          # Design tokens (:root), responsive layouts, and motion rules
├── script.js           # Project tabs/swipe, mobile menu dialog, and scroll animations
├── assets/
│   ├── halftone.svg    # Repeating background dot texture
│   └── og-preview.png  # Open Graph / social preview image (1200x630)
├── favicon.svg         # Site tab icon
├── site.webmanifest    # Web app manifest metadata
├── sitemap.xml         # XML sitemap for search engines
├── robots.txt          # Search engine crawling rules and sitemap pointer
├── netlify.toml        # Netlify publish config, security headers, caching, and redirects
├── CONTRIBUTING.md     # Contribution and local testing guide
└── LICENSE             # MIT License
```

## Local Development

No package installation or bundler is required. Serve the root folder with any static HTTP server:

```bash
# Using Python 3
python -m http.server 8080

# Or using Node.js (npx)
npx serve .
```

Then open `http://localhost:8080` in your browser.

## Customization Guide

If you fork this template for your own portfolio, update these files:

1. **Content & SEO (`index.html`, `sitemap.xml`, `robots.txt`, `site.webmanifest`)**
   - Update `<title>`, `<meta name="description">`, canonical URL, Open Graph/Twitter tags, `google-site-verification`, and the JSON-LD `Person` schema inside `index.html`.
   - Replace the URL inside `sitemap.xml` and `robots.txt` with your own domain, and regenerate `assets/og-preview.png` (`1200x630`) for social previews.
   - Edit the hero collage cards, `#proyek` slides, `#pengalaman` timeline, `#pendidikan` card, `#keahlian` grid, `#profil` summary, and `#kontak` links.

2. **Theme & Typography (`styles.css`)**
   - Adjust palette tokens (`--accent`, `--accent-deep`, `--ink-primary`, `--surface-soft`, etc.) and radii inside the `:root` block at the top of `styles.css`.
   - Breakpoints are structured around mobile (`< 768px`), tablet (`768px` to `919px`), compact laptop (`1024px` to `1279px`), and desktop (`1280px+`).

3. **Interaction & Scroll Behavior (`script.js`)**
   - Modify `heroCardSpecs` (`start` and `end` scroll thresholds) to tune hero card exit/enter pacing.
   - Modify the idle delay (`520ms`) in `scheduleNavExpand()` to adjust how quickly the compact navbar expands after scrolling stops.

## Deploy to Netlify

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/vadchil/Portfolio-Satria-2026)

### Option 1: Git Integration (Recommended)

1. Fork or push this repository to GitHub.
2. In Netlify, choose **Add new site > Import an existing project** and select your repository.
3. Netlify reads `netlify.toml` automatically:
   - **Build command:** *(leave empty)*
   - **Publish directory:** `.`

### Option 2: Netlify Drop

Open [app.netlify.com/drop](https://app.netlify.com/drop) and drag the project folder directly into the browser.

## Contributing

Contributions, bug fixes, and accessibility improvements are welcome. Please read [CONTRIBUTING.md](./CONTRIBUTING.md) before opening a pull request.

## License

Licensed under the [MIT License](./LICENSE).
