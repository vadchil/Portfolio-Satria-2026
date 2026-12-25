'use strict';

(() => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------
     1. Project Tabs & Swipeable Slider (UHex / SID Banjarsari)
     ------------------------------------------------------------------ */
  const tabs = Array.from(document.querySelectorAll('[role="tab"][data-project-index]'));
  const panels = Array.from(document.querySelectorAll('[role="tabpanel"]'));
  const track = document.getElementById('projects-track');
  const viewport = document.getElementById('projects-viewport');
  let activeProjectIndex = 0;

  function setProjectIndex(nextIndex, moveFocus = false) {
    const clamped = Math.max(0, Math.min(tabs.length - 1, nextIndex));
    activeProjectIndex = clamped;

    if (track) {
      track.setAttribute('data-active-index', String(clamped));
    }

    tabs.forEach((tab, idx) => {
      const selected = idx === clamped;
      tab.classList.toggle('is-active', selected);
      tab.setAttribute('aria-selected', String(selected));
      tab.setAttribute('tabindex', selected ? '0' : '-1');
      if (selected && moveFocus) {
        tab.focus();
      }
    });

    panels.forEach((panel, idx) => {
      const active = idx === clamped;
      panel.setAttribute('aria-hidden', String(!active));
      panel.querySelectorAll('a, button').forEach((el) => {
        el.setAttribute('tabindex', active ? '0' : '-1');
      });
    });
  }

  tabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => setProjectIndex(idx));
    tab.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        setProjectIndex((idx + 1) % tabs.length, true);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        setProjectIndex((idx - 1 + tabs.length) % tabs.length, true);
      } else if (event.key === 'Home') {
        event.preventDefault();
        setProjectIndex(0, true);
      } else if (event.key === 'End') {
        event.preventDefault();
        setProjectIndex(tabs.length - 1, true);
      }
    });
  });

  if (viewport) {
    let startX = 0;
    let startY = 0;
    let tracking = false;

    viewport.addEventListener('pointerdown', (event) => {
      if (event.target.closest('a, button')) return;
      startX = event.clientX;
      startY = event.clientY;
      tracking = true;
    });

    viewport.addEventListener('pointerup', (event) => {
      if (!tracking) return;
      tracking = false;
      const dx = event.clientX - startX;
      const dy = event.clientY - startY;
      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) {
        if (dx < 0 && activeProjectIndex < tabs.length - 1) {
          setProjectIndex(activeProjectIndex + 1);
        } else if (dx > 0 && activeProjectIndex > 0) {
          setProjectIndex(activeProjectIndex - 1);
        }
      }
    });

    viewport.addEventListener('pointercancel', () => {
      tracking = false;
    });
  }

  /* ------------------------------------------------------------------
     2. Mobile Menu Overlay Dialog (animated open/close + focus trap)
     ------------------------------------------------------------------ */
  const menuOpenBtn = document.getElementById('menu-open-btn');
  const menuCloseBtn = document.getElementById('menu-close-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const navPill = document.getElementById('main-nav-pill');
  let menuCloseTimer = null;
  let menuOpen = false;
  let lastScrollY = window.scrollY;
  let scrollIdleTimer = null;
  let navHovering = false;
  let navKeyboardFocused = false;

  function setNavCompact(compact) {
    if (!navPill) return;
    navPill.classList.toggle('is-compact', compact);
  }

  function clearNavIdleTimer() {
    if (scrollIdleTimer !== null) {
      window.clearTimeout(scrollIdleTimer);
      scrollIdleTimer = null;
    }
  }

  function scheduleNavExpand() {
    clearNavIdleTimer();
    scrollIdleTimer = window.setTimeout(() => {
      setNavCompact(false);
      scrollIdleTimer = null;
    }, 520);
  }

  function getMenuFocusable() {
    if (!mobileMenu) return [];
    return Array.from(
      mobileMenu.querySelectorAll('a[href], button:not([disabled])')
    );
  }

  function openMenu() {
    if (!mobileMenu || !menuOpenBtn) return;
    if (menuCloseTimer !== null) {
      window.clearTimeout(menuCloseTimer);
      menuCloseTimer = null;
    }
    menuOpen = true;
    navHovering = false;
    navKeyboardFocused = false;
    clearNavIdleTimer();
    setNavCompact(false);

    mobileMenu.hidden = false;
    document.body.classList.add('menu-open');
    menuOpenBtn.setAttribute('aria-expanded', 'true');

    // Force initial closed paint before transitioning to .is-open
    void mobileMenu.offsetHeight;
    window.requestAnimationFrame(() => {
      if (!menuOpen) return;
      mobileMenu.classList.add('is-open');
      if (menuCloseBtn) {
        menuCloseBtn.focus({ preventScroll: true });
      }
    });
  }

  function closeMenu(restoreFocus = true) {
    if (!mobileMenu || !menuOpenBtn || (!menuOpen && mobileMenu.hidden)) return;
    if (menuCloseTimer !== null) {
      window.clearTimeout(menuCloseTimer);
      menuCloseTimer = null;
    }

    menuOpen = false;
    navHovering = false;
    navKeyboardFocused = false;
    lastScrollY = Math.max(0, window.scrollY);

    mobileMenu.classList.remove('is-open');
    document.body.classList.remove('menu-open');
    menuOpenBtn.setAttribute('aria-expanded', 'false');

    if (restoreFocus) {
      menuOpenBtn.focus({ preventScroll: true });
      navKeyboardFocused = false;
    }

    if (prefersReducedMotion) {
      mobileMenu.hidden = true;
      return;
    }

    menuCloseTimer = window.setTimeout(() => {
      if (!menuOpen) {
        mobileMenu.hidden = true;
      }
      menuCloseTimer = null;
    }, 320);
  }

  if (menuOpenBtn && mobileMenu) {
    menuOpenBtn.addEventListener('click', openMenu);

    if (menuCloseBtn) {
      menuCloseBtn.addEventListener('click', (event) => {
        // Restore focus to trigger on keyboard activation (detail === 0); avoid sticky focus on touch/mouse
        closeMenu(event.detail === 0);
      });
    }

    mobileMenu.querySelectorAll('[data-close-menu]').forEach((link) => {
      link.addEventListener('click', () => closeMenu(false));
    });

    mobileMenu.addEventListener('click', (event) => {
      if (event.target === mobileMenu) {
        closeMenu(false);
      }
    });

    document.addEventListener('keydown', (event) => {
      if (!menuOpen) return;
      if (event.key === 'Escape') {
        event.preventDefault();
        closeMenu(true);
        return;
      }
      if (event.key === 'Tab') {
        const focusables = getMenuFocusable();
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth >= 920 && menuOpen) {
        closeMenu(false);
      }
    });
  }

  /* ------------------------------------------------------------------
     3. Active Nav Link Highlighting on Scroll
     ------------------------------------------------------------------ */
  const navLinks = Array.from(document.querySelectorAll('.nav-links .nav-link'));
  const observedSections = navLinks
    .map((link) => {
      const id = link.getAttribute('href')?.slice(1);
      return id ? { link, el: document.getElementById(id) } : null;
    })
    .filter((entry) => entry && entry.el);

  if ('IntersectionObserver' in window && observedSections.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          navLinks.forEach((link) => {
            const matches = link.getAttribute('href') === `#${id}`;
            link.classList.toggle('is-active', matches);
            if (matches) {
              link.setAttribute('aria-current', 'location');
            } else {
              link.removeAttribute('aria-current');
            }
          });
        });
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: 0 }
    );

    observedSections.forEach(({ el }) => navObserver.observe(el));
  }

  /* ------------------------------------------------------------------
     4. Navbar Scroll Glassmorphism + Compact Morph on Any Scroll
        Shrinks while scrolling (up or down), restores smoothly when idle
     ------------------------------------------------------------------ */
  if (navPill) {
    navPill.addEventListener('pointerenter', (event) => {
      if (event.pointerType !== 'mouse' || menuOpen || window.innerWidth < 920) return;
      navHovering = true;
      clearNavIdleTimer();
      setNavCompact(false);
    });

    navPill.addEventListener('pointerleave', (event) => {
      if (event.pointerType !== 'mouse') return;
      navHovering = false;
    });

    navPill.addEventListener('focusin', (event) => {
      if (menuOpen || window.innerWidth < 920) return;
      const target = event.target;
      if (target instanceof Element && target.matches(':focus-visible')) {
        navKeyboardFocused = true;
        clearNavIdleTimer();
        setNavCompact(false);
      }
    });

    navPill.addEventListener('focusout', (event) => {
      if (!navPill.contains(event.relatedTarget)) {
        navKeyboardFocused = false;
      }
    });
  }

  // Clear hover/focus guards on touch or wheel so scrolling always animates the navbar
  document.addEventListener('pointerdown', (event) => {
    if (event.pointerType !== 'mouse') {
      navHovering = false;
      navKeyboardFocused = false;
    }
  }, { passive: true });

  window.addEventListener('wheel', () => {
    navKeyboardFocused = false;
  }, { passive: true });

  window.addEventListener('touchstart', () => {
    navHovering = false;
    navKeyboardFocused = false;
  }, { passive: true });

  /* ------------------------------------------------------------------
     5. Hero Floating Cards Exit-Out on Scroll Down & Re-Enter on Scroll Up
     ------------------------------------------------------------------ */
  const heroSection = document.getElementById('beranda');
  const heroCardSpecs = [
    // Desktop collage cards (staggered top -> middle -> bottom)
    { el: document.querySelector('.card-uhex'), start: 0.04, end: 0.42 },
    { el: document.querySelector('.card-siakad'), start: 0.04, end: 0.42 },
    { el: document.querySelector('.card-lisensi'), start: 0.12, end: 0.54 },
    { el: document.querySelector('.card-stack'), start: 0.12, end: 0.54 },
    { el: document.querySelector('.card-lab'), start: 0.22, end: 0.68 },
    { el: document.querySelector('.card-desa'), start: 0.22, end: 0.68 },
    { el: document.querySelector('.card-edu'), start: 0.26, end: 0.74 },
    { el: document.querySelector('.card-dist'), start: 0.28, end: 0.76 },
    // Mobile collage cards
    { el: document.querySelector('.mcard-uhex'), start: 0.04, end: 0.40 },
    { el: document.querySelector('.mcard-lisensi'), start: 0.04, end: 0.40 },
    { el: document.querySelector('.mcard-desa'), start: 0.18, end: 0.64 },
    { el: document.querySelector('.mcard-edu'), start: 0.20, end: 0.66 },
    { el: document.querySelector('.mcard-stack'), start: 0.24, end: 0.72 },
  ].filter((spec) => spec.el);

  function clamp01(value) {
    return Math.max(0, Math.min(1, value));
  }

  function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function updateHeroCards(scrollY) {
    if (prefersReducedMotion || !heroSection || !heroCardSpecs.length) return;

    const heroHeight = heroSection.offsetHeight || 820;
    const progress = clamp01(scrollY / (heroHeight * 0.85));

    heroCardSpecs.forEach(({ el, start, end }) => {
      const local = clamp01((progress - start) / (end - start));
      const eased = easeOutCubic(local);
      el.style.setProperty('--card-out', eased.toFixed(4));
      if (el.classList.contains('card-uhex')) {
        el.style.pointerEvents = eased > 0.85 ? 'none' : 'auto';
      }
    });
  }

  let scrollTicking = false;

  function onScrollFrame() {
    scrollTicking = false;
    const currentY = Math.max(0, window.scrollY);
    const deltaY = currentY - lastScrollY;
    lastScrollY = currentY;

    // Update glassmorphism state & compact morph on any scroll direction
    if (navPill) {
      navPill.classList.toggle('is-scrolled', currentY > 18);

      if (menuOpen || navHovering || navKeyboardFocused) {
        clearNavIdleTimer();
        setNavCompact(false);
      } else if (Math.abs(deltaY) > 1 && currentY > 8) {
        setNavCompact(true);
        scheduleNavExpand();
      } else if (currentY <= 8) {
        clearNavIdleTimer();
        setNavCompact(false);
      } else if (navPill.classList.contains('is-compact')) {
        scheduleNavExpand();
      }
    }

    // Update hero cards exit/re-enter progress
    updateHeroCards(currentY);
  }

  function handleScroll() {
    if (scrollTicking) return;
    scrollTicking = true;
    window.requestAnimationFrame(onScrollFrame);
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  window.addEventListener('resize', () => updateHeroCards(Math.max(0, window.scrollY)), { passive: true });

  // Sync initial state on load
  if (navPill) {
    navPill.classList.toggle('is-scrolled', window.scrollY > 18);
  }
  updateHeroCards(Math.max(0, window.scrollY));

  /* ------------------------------------------------------------------
     6. Subtle Scroll Reveal (respects prefers-reduced-motion)
     ------------------------------------------------------------------ */
  if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('js-ready');
    const revealTargets = Array.from(document.querySelectorAll('[data-reveal]'));

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.05 }
    );

    revealTargets.forEach((target) => revealObserver.observe(target));
  }
})();
