# Contributing to Portfolio Satria 2026

Thank you for your interest in contributing. This repository intentionally stays lightweight with zero runtime dependencies and no build step.

## Development Workflow

1. Fork the repository and create a descriptive branch from `main`:
   ```bash
   git checkout -b fix/navbar-scroll-timing
   ```
2. Run a local static server from the repository root:
   ```bash
   python -m http.server 8080
   ```
3. Make focused, minimal edits directly in `index.html`, `styles.css`, or `script.js`.
4. Commit with a clear message explaining what changed and why.
5. Open a pull request against `main` with a short summary and before/after screenshots for UI changes.

## Quality Checklist Before Opening a PR

- **Zero dependencies:** Avoid introducing frameworks, bundlers, or external runtime scripts unless discussed in an issue first.
- **Responsive layout:** Verify `0px` horizontal overflow across mobile (`375px`), tablet (`768px`), and desktop (`1440px`).
- **Accessibility:**
  - Keep interactive touch targets at least `44x44px`.
  - Ensure all interactive controls work via keyboard (`Tab`, `Enter`, `Space`, `Escape`, and arrow keys for project tabs).
  - Respect `@media (prefers-reduced-motion: reduce)` for any new animation.
- **Clean code:** Confirm `node --check script.js` passes and there are no console errors in the browser.
