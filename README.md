# Portfolio Satria 2026

A lightweight, zero-dependency personal portfolio built with semantic HTML, modern CSS, and vanilla JavaScript. Designed to be fast, responsive from `375px` mobile screens to `1440px+` desktops, and deployable directly to Netlify without a build step.

## Features

- **Adaptive Floating Pill Navbar:** Applies glassmorphism when scrolled, morphs smoothly into a compact icon bar during scroll (both up and down), and restores automatically when scrolling stops.
- **Scroll-Choreographed Hero Collage:** Floating project and highlight cards animate outward on scroll down and return smoothly when scrolling back to the hero section.
- **Interactive Project Switcher:** Tabbed slider with pointer swipe gestures and full keyboard support (`ArrowLeft`, `ArrowRight`, `Home`, `End`).
- **Accessible Mobile Navigation:** Full-screen animated menu overlay with staggered links, keyboard focus trapping, and `Escape` key dismissal.
- **Motion & Accessibility First:** Includes a skip link, ARIA landmarks, visible focus rings, `44px+` touch targets, and complete `prefers-reduced-motion: reduce` fallbacks.
- **Zero Build Step:** Pure static assets (`~125 KB` total) with preconfigured Netlify security headers, caching rules, and redirects.

## Project Structure

```text
Portfolio-Satria-2026/
├── index.html          # Semantic page markup, content, and inline SVG symbol sprite
├── styles.css          # Design tokens (:root), responsive layouts, and motion rules
├── script.js           # Project tabs/swipe, mobile menu dialog, and scroll animations
├── assets/
│   └── halftone.svg    # Repeating background dot texture
├── favicon.svg         # Site tab icon
├── netlify.toml        # Netlify publish config, security headers, caching, and redirects
├── robots.txt          # Search engine crawling rules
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

If you fork this template for your own portfolio, you only need to touch three files:

1. **Content & Metadata (`index.html`)**
   - Update `<title>`, `<meta name="description">`, and Open Graph tags in `<head>`.
   - Edit the hero collage cards, `#proyek` slides, `#pengalaman` timeline, `#pendidikan` card, `#keahlian` grid, `#profil` summary, and `#kontak` links.
   - Add or replace reusable vector icons inside the inline `<svg class="svg-sprite">` block at the top of `<body>`.

2. **Theme & Typography (`styles.css`)**
   - Adjust palette tokens (`--accent`, `--accent-deep`, `--ink-primary`, `--surface-soft`, etc.) and radii inside the `:root` block at the top of `styles.css`.
   - Breakpoints are structured around mobile (`< 768px`), tablet (`768px` to `919px`), compact laptop (`1024px` to `1279px`), and desktop (`1280px+`).

3. **Interaction & Scroll Behavior (`script.js`)**
   - Modify `heroCardSpecs` (`start` and `end` scroll thresholds) to tune hero card exit/enter pacing.
   - Modify the idle delay (`520ms`) in `scheduleNavExpand()` to adjust how quickly the compact navbar expands after scrolling stops.

## Deploy to Netlify

### Option 1: Git Integration (Recommended)

1. Push this repository to GitHub.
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
