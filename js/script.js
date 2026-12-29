/* ==========================================================================
   JEJAK LESTARI BALI — INTERACTION & FLUID MOTION ENGINE
   ========================================================================== */

(() => {
  "use strict";

  const data = window.JLB_DATA;
  if (!data) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  const STORAGE_KEYS = {
    theme: "jlb_theme_v2",
    saved: "jlb_saved_v2",
    joined: "jlb_joined_v2"
  };

  const state = {
    heroIndex: 0,
    heroTimer: null,
    heroDuration: 5200,
    heroDragging: false,
    heroSwipeDismissed: false,
    jurnalCategory: "semua",
    aksiCategory: "semua",
    savedIds: loadSet(STORAGE_KEYS.saved),
    joinedIds: loadSet(STORAGE_KEYS.joined),
    activeNav: "beranda",
    toastTimer: null,
    lastFocusedEl: null
  };

  /* -------------------- UTILITAS -------------------- */

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function loadSet(key) {
    try {
      const raw = JSON.parse(localStorage.getItem(key) || "[]");
      return new Set(Array.isArray(raw) ? raw : []);
    } catch {
      return new Set();
    }
  }

  function saveSet(key, setObj) {
    try {
      localStorage.setItem(key, JSON.stringify(Array.from(setObj)));
    } catch {
      /* Abaikan jika storage diblokir */
    }
  }

  function showToast(message) {
    const toast = $("#dynamicToast");
    const toastText = $("#toastText");
    if (!toast || !toastText) return;

    toastText.textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 2600);
  }

  function getCategoryLabel(catId) {
    const found = data.categories.find((c) => c.id === catId);
    return found ? found.label : catId;
  }

  /* -------------------- ILUSTRASI SVG TEMATIK BALI -------------------- */

  function createArtworkSVG(theme) {
    if (theme === "subak") {
      return `
        <svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <defs>
            <linearGradient id="skySubak" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#143d2c"/>
              <stop offset="48%" stop-color="#2c6f4f"/>
              <stop offset="100%" stop-color="#d7b46a"/>
            </linearGradient>
            <linearGradient id="hillA" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#26734d"/>
              <stop offset="100%" stop-color="#103626"/>
            </linearGradient>
            <linearGradient id="hillB" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#48a16b"/>
              <stop offset="100%" stop-color="#1a4e36"/>
            </linearGradient>
          </defs>
          <rect width="800" height="500" fill="url(#skySubak)"/>
          <circle cx="590" cy="145" r="78" fill="#f6dca0" fill-opacity="0.3"/>
          <circle cx="590" cy="145" r="44" fill="#fae8b8" fill-opacity="0.82"/>
          <path d="M0 245Q190 175 410 230T800 205V500H0Z" fill="#184733" fill-opacity="0.72"/>
          <path d="M0 285Q220 220 430 278T800 250V500H0Z" fill="url(#hillA)"/>
          <path d="M0 330Q180 280 390 332T800 300V500H0Z" fill="url(#hillB)"/>
          <path d="M0 375Q240 332 450 385T800 356V500H0Z" fill="#1f6142"/>
          <path d="M0 422Q210 386 460 432T800 404V500H0Z" fill="#123d2a"/>
          <path d="M0 342Q200 296 420 348T800 316" stroke="#f0d592" stroke-opacity="0.35" stroke-width="2.5" fill="none"/>
          <path d="M0 390Q230 352 465 400T800 370" stroke="#e4f2e8" stroke-opacity="0.28" stroke-width="2" fill="none"/>
          <path d="M128 242L144 242L148 272H124Z" fill="#0d291d"/>
          <path d="M136 218L118 242H154Z" fill="#0d291d"/>
        </svg>`;
    }

    if (theme === "budaya") {
      return `
        <svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <defs>
            <linearGradient id="bgBudaya" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#2c1d10"/>
              <stop offset="52%" stop-color="#5e3c16"/>
              <stop offset="100%" stop-color="#b9862c"/>
            </linearGradient>
            <radialGradient id="glowBudaya" cx="0.65" cy="0.35" r="0.6">
              <stop offset="0%" stop-color="#f8dfa0" stop-opacity="0.5"/>
              <stop offset="100%" stop-color="#f8dfa0" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <rect width="800" height="500" fill="url(#bgBudaya)"/>
          <rect width="800" height="500" fill="url(#glowBudaya)"/>
          <g fill="none" stroke="#f4d58d" stroke-opacity="0.22" stroke-width="2">
            <circle cx="520" cy="210" r="175"/>
            <circle cx="520" cy="210" r="130"/>
            <circle cx="520" cy="210" r="86"/>
          </g>
          <path d="M520 82C482 145 470 205 520 278C570 205 558 145 520 82Z" fill="#f7e1a6" fill-opacity="0.34"/>
          <path d="M520 120C445 150 412 195 430 250C476 238 505 224 520 278C535 224 564 238 610 250C628 195 595 150 520 120Z" fill="#f2cf78" fill-opacity="0.26"/>
          <path d="M0 370Q260 320 520 368T800 340V500H0Z" fill="#21150c" fill-opacity="0.72"/>
          <path d="M0 420Q280 385 520 425T800 398V500H0Z" fill="#170e07"/>
          <circle cx="200" cy="140" r="6" fill="#fae5a9" fill-opacity="0.45"/>
          <circle cx="265" cy="220" r="4" fill="#fae5a9" fill-opacity="0.35"/>
          <circle cx="675" cy="128" r="5" fill="#fae5a9" fill-opacity="0.4"/>
        </svg>`;
    }

    if (theme === "pesisir") {
      return `
        <svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <defs>
            <linearGradient id="skyCoast" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#0b2824"/>
              <stop offset="50%" stop-color="#195c4e"/>
              <stop offset="78%" stop-color="#c98e46"/>
              <stop offset="100%" stop-color="#12312a"/>
            </linearGradient>
          </defs>
          <rect width="800" height="500" fill="url(#skyCoast)"/>
          <circle cx="445" cy="252" r="95" fill="#f8d89c" fill-opacity="0.26"/>
          <circle cx="445" cy="252" r="54" fill="#fae4b4" fill-opacity="0.78"/>
          <rect y="285" width="800" height="215" fill="#0d312a" fill-opacity="0.86"/>
          <path d="M355 304H535M385 322H505M405 340H485" stroke="#f8dca0" stroke-opacity="0.45" stroke-width="4" stroke-linecap="round"/>
          <path d="M0 300L165 258L285 280L315 325L185 360L0 350Z" fill="#091d19"/>
          <path d="M175 232L192 204L209 232Z" fill="#091d19"/>
          <path d="M180 218L192 192L204 218Z" fill="#091d19"/>
          <path d="M185 204L192 182L199 204Z" fill="#091d19"/>
          <path d="M184 232H200V262H184Z" fill="#091d19"/>
          <path d="M0 392Q220 352 460 398T800 368V500H0Z" fill="#071915"/>
        </svg>`;
    }

    /* Default: Pura / Candi Bentar */
    return `
      <svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="skyPura" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#0b241b"/>
            <stop offset="48%" stop-color="#154d37"/>
            <stop offset="86%" stop-color="#759469"/>
            <stop offset="100%" stop-color="#e3be74"/>
          </linearGradient>
        </defs>
        <rect width="800" height="500" fill="url(#skyPura)"/>
        <circle cx="400" cy="240" r="120" fill="#f7e2aa" fill-opacity="0.24"/>
        <circle cx="400" cy="240" r="64" fill="#fbeac0" fill-opacity="0.72"/>
        <path d="M0 290L185 182L345 275L520 155L695 268L800 215V500H0Z" fill="#0f3425" fill-opacity="0.62"/>
        <!-- Siluet Candi Bentar -->
        <path d="M235 425L326 175L358 175L344 425Z" fill="#0b2319"/>
        <path d="M565 425L474 175L442 175L456 425Z" fill="#0b2319"/>
        <path d="M292 260H352M270 315H349M248 370H346" stroke="#e8c87e" stroke-opacity="0.34" stroke-width="2"/>
        <path d="M448 260H508M451 315H530M454 370H552" stroke="#e8c87e" stroke-opacity="0.34" stroke-width="2"/>
        <path d="M0 415H800V500H0Z" fill="#081a13"/>
        <path d="M0 390Q250 355 400 385T800 375V420H0Z" fill="#0d291d" fill-opacity="0.88"/>
      </svg>`;
  }

  function renderMediaMarkup(imageSrc, theme, altText) {
    if (imageSrc && imageSrc.trim()) {
      return `
        <img src="${escapeHtml(imageSrc)}" alt="${escapeHtml(altText)}" loading="lazy" decoding="async"
             onerror="this.style.display='none';this.nextElementSibling.style.display='block';" />
        <div style="display:none;width:100%;height:100%;">${createArtworkSVG(theme)}</div>
      `;
    }
    return createArtworkSVG(theme);
  }

  function iconMarkup(name) {
    const icons = {
      temple: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 21h16M7 21V11M17 21V11M10 21v-6h4v6M3 11l9-7 9 7"/></svg>`,
      leaf: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>`,
      users: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
      bookmark: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>`,
      arrow: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`,
      flip: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 2l4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="M7 22l-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/></svg>`
    };
    return icons[name] || "";
  }

  /* -------------------- LOGO & SPLASH -------------------- */

  function initBrandLogo() {
    const markSlot = $("#brandMarkSlot");
    const splashSlot = $("#splashLogoSlot");
    const footerSlot = $("#footerLogoSlot");
    if (!markSlot) return;

    if (data.brand.logoImage && data.brand.logoImage.trim()) {
      const imgTag = `<img src="${escapeHtml(data.brand.logoImage)}" alt="Logo ${escapeHtml(data.brand.name)}" />`;
      markSlot.innerHTML = imgTag;
    }

    const clonedMarkup = markSlot.innerHTML;
    if (splashSlot) splashSlot.innerHTML = clonedMarkup;
    if (footerSlot) footerSlot.innerHTML = clonedMarkup;
  }

  function initSplash() {
    const splash = $("#splashScreen");
    if (!splash) return;
    const delay = prefersReducedMotion ? 50 : 620;
    setTimeout(() => {
      splash.classList.add("is-hidden");
      setTimeout(() => splash.remove(), 750);
    }, delay);
  }

  /* -------------------- TEMA TERANG / GELAP -------------------- */

  function applyTheme(theme) {
    const valid = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", valid);
    const metaTheme = $("#metaThemeColor");
    if (metaTheme) metaTheme.setAttribute("content", valid === "dark" ? "#080d0a" : "#f6f4ee");
    const toggle = $("#themeToggle");
    if (toggle) toggle.setAttribute("aria-pressed", String(valid === "dark"));
  }

  function initTheme() {
    let saved = null;
    try {
      saved = localStorage.getItem(STORAGE_KEYS.theme);
    } catch {
      saved = null;
    }
    const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    applyTheme(saved || (systemDark ? "dark" : "light"));

    $("#themeToggle")?.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme");
      const next = current === "dark" ? "light" : "dark";
      applyTheme(next);
      try {
        localStorage.setItem(STORAGE_KEYS.theme, next);
      } catch {
        /* Abaikan */
      }
      requestAnimationFrame(() => {
        syncAllSlidingPills();
      });
      showToast(next === "dark" ? "Mode gelap diaktifkan" : "Mode terang diaktifkan");
    });
  }

  /* -------------------- SLIDING PILL HELPER -------------------- */

  function movePill(trackEl, indicatorEl, activeEl) {
    if (!trackEl || !indicatorEl || !activeEl) return;
    const left = activeEl.offsetLeft;
    const width = activeEl.offsetWidth;
    if (width <= 0) return;
    indicatorEl.style.opacity = "1";
    indicatorEl.style.width = `${width}px`;
    indicatorEl.style.transform = `translate3d(${left}px, 0, 0)`;
  }

  function syncAllSlidingPills() {
    const dTrack = $("#desktopNavTrack");
    const dActive = dTrack?.querySelector(".nav-link.is-active");
    movePill(dTrack, $("#desktopNavIndicator"), dActive);

    const mTrack = $("#mobileDockTrack");
    const mActive = mTrack?.querySelector(".dock-link.is-active");
    movePill(mTrack, $("#mobileDockIndicator"), mActive);

    const jTrack = $("#jurnalFilterTrack");
    const jActive = jTrack?.querySelector(".filter-btn.is-active");
    movePill(jTrack, $("#jurnalFilterIndicator"), jActive);

    const aTrack = $("#aksiFilterTrack");
    const aActive = aTrack?.querySelector(".filter-btn.is-active");
    movePill(aTrack, $("#aksiFilterIndicator"), aActive);
  }

  function setActiveNav(navId) {
    if (!navId || state.activeNav === navId) return;
    state.activeNav = navId;

    $$("[data-nav]").forEach((link) => {
      const match = link.getAttribute("data-nav") === navId;
      link.classList.toggle("is-active", match);
      if (match) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });

    syncAllSlidingPills();
  }

  function initScrollSpy() {
    const sectionIds = ["beranda", "jurnal", "aksi-nyata", "tahukah-kamu"];
    const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveNav(visible[0].target.id);
        }
      },
      { rootMargin: "-22% 0px -55% 0px", threshold: [0.1, 0.3, 0.6] }
    );

    sections.forEach((sec) => observer.observe(sec));

    $$("[data-nav]").forEach((link) => {
      link.addEventListener("click", () => {
        setActiveNav(link.getAttribute("data-nav"));
      });
    });
  }

  /* -------------------- HERO CAROUSEL (AUTO + SWIPE SAJA) -------------------- */

  function renderHero() {
    const track = $("#heroTrack");
    const dotsWrap = $("#heroDots");
    if (!track || !dotsWrap) return;

    track.innerHTML = data.heroSlides
      .map(
        (slide, idx) => `
        <article class="hero-slide ${idx === 0 ? "is-active" : ""}" data-slide="${idx}">
          <div class="hero-slide-media">
            ${renderMediaMarkup(slide.image, slide.artTheme, slide.title)}
          </div>
          <div class="hero-slide-overlay" aria-hidden="true"></div>
          <div class="hero-slide-content">
            <span class="hero-eyebrow">${escapeHtml(slide.eyebrow)}</span>
            <h1 class="hero-title">${escapeHtml(slide.title)}</h1>
            <p class="hero-subtitle">${escapeHtml(slide.subtitle)}</p>
            <div class="hero-cta-row">
              <a href="${escapeHtml(slide.ctaTarget)}" class="btn-primary btn-magnetic">
                ${escapeHtml(slide.ctaLabel)}
                ${iconMarkup("arrow")}
              </a>
              <a href="${escapeHtml(slide.secondaryTarget)}" class="btn-glass-light btn-magnetic">
                ${escapeHtml(slide.secondaryLabel)}
              </a>
            </div>
          </div>
        </article>`
      )
      .join("");

    dotsWrap.innerHTML = data.heroSlides
      .map(
        (_, idx) => `
        <button type="button" class="hero-dot ${idx === 0 ? "is-active" : ""}"
                role="tab" aria-selected="${idx === 0 ? "true" : "false"}"
                aria-label="Sorotan ${idx + 1}" data-hero-dot="${idx}">
          <span class="hero-dot-fill"></span>
        </button>`
      )
      .join("");

    dotsWrap.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-hero-dot]");
      if (!btn) return;
      goToHeroSlide(Number(btn.getAttribute("data-hero-dot")));
    });
  }

  function goToHeroSlide(nextIdx, fromAuto = false) {
    const total = data.heroSlides.length;
    const track = $("#heroTrack");
    if (!track || total === 0) return;

    state.heroIndex = ((nextIdx % total) + total) % total;
    track.classList.remove("is-dragging");
    track.style.transform = `translate3d(-${state.heroIndex * 100}%, 0, 0)`;

    $$(".hero-slide", track).forEach((el, idx) => {
      el.classList.toggle("is-active", idx === state.heroIndex);
    });

    $$("[data-hero-dot]").forEach((dot, idx) => {
      const active = idx === state.heroIndex;
      dot.classList.remove("is-active", "is-paused");
      dot.setAttribute("aria-selected", String(active));
      if (active) {
        /* Restart progres kapsul dengan bersih */
        void dot.offsetWidth;
        dot.classList.add("is-active");
      }
    });

    if (!fromAuto) dismissHeroHint();
    restartHeroAuto();
  }

  function dismissHeroHint() {
    if (state.heroSwipeDismissed) return;
    state.heroSwipeDismissed = true;
    $("#heroSwipeHint")?.classList.add("is-dismissed");
  }

  function pauseHeroAuto() {
    clearInterval(state.heroTimer);
    state.heroTimer = null;
    $(".hero-dot.is-active")?.classList.add("is-paused");
  }

  function restartHeroAuto() {
    clearInterval(state.heroTimer);
    state.heroTimer = null;
    if (prefersReducedMotion || document.hidden) return;
    $(".hero-dot.is-active")?.classList.remove("is-paused");
    state.heroTimer = setInterval(() => {
      goToHeroSlide(state.heroIndex + 1, true);
    }, state.heroDuration);
  }

  function initHeroSwipe() {
    const track = $("#heroTrack");
    if (!track) return;

    let startX = 0;
    let startY = 0;
    let currentDx = 0;
    let isPointerDown = false;
    let lockedAxis = null; // "x" | "y" | null
    let startTime = 0;

    track.addEventListener("pointerdown", (e) => {
      if (e.target.closest("a, button")) return;
      isPointerDown = true;
      lockedAxis = null;
      startX = e.clientX;
      startY = e.clientY;
      currentDx = 0;
      startTime = performance.now();
      pauseHeroAuto();
    });

    track.addEventListener("pointermove", (e) => {
      if (!isPointerDown) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;

      if (!lockedAxis) {
        if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
        lockedAxis = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
      }

      if (lockedAxis !== "x") return;
      state.heroDragging = true;
      currentDx = dx;
      track.classList.add("is-dragging");

      /* Efek rubber-band ringan di ujung slide */
      const atEdge =
        (state.heroIndex === 0 && dx > 0) ||
        (state.heroIndex === data.heroSlides.length - 1 && dx < 0);
      const dampedDx = atEdge ? dx * 0.32 : dx;

      track.style.transform = `translate3d(calc(-${state.heroIndex * 100}% + ${dampedDx}px), 0, 0)`;
    });

    function finishSwipe() {
      if (!isPointerDown) return;
      isPointerDown = false;
      const wasDragging = state.heroDragging;
      state.heroDragging = false;
      track.classList.remove("is-dragging");

      if (wasDragging) {
        const elapsed = Math.max(1, performance.now() - startTime);
        const velocity = Math.abs(currentDx) / elapsed;
        const shouldSlide = Math.abs(currentDx) > 54 || (velocity > 0.4 && Math.abs(currentDx) > 24);

        if (shouldSlide && currentDx < 0) {
          goToHeroSlide(state.heroIndex + 1);
        } else if (shouldSlide && currentDx > 0) {
          goToHeroSlide(state.heroIndex - 1);
        } else {
          goToHeroSlide(state.heroIndex);
        }
      } else {
        restartHeroAuto();
      }
      lockedAxis = null;
    }

    track.addEventListener("pointerup", finishSwipe);
    track.addEventListener("pointercancel", finishSwipe);
    track.addEventListener("pointerleave", finishSwipe);

    /* Aksesibilitas keyboard saat fokus berada di carousel */
    track.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") goToHeroSlide(state.heroIndex + 1);
      if (e.key === "ArrowLeft") goToHeroSlide(state.heroIndex - 1);
    });

    /* Jeda otomatis jika tab browser tidak terlihat */
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) pauseHeroAuto();
      else restartHeroAuto();
    });

    restartHeroAuto();
  }

  /* -------------------- STATS -------------------- */

  function renderStats() {
    const strip = $("#statsStrip");
    if (!strip) return;
    strip.innerHTML = data.stats
      .map(
        (item) => `
        <div class="stat-card">
          <div class="stat-icon">${iconMarkup(item.icon)}</div>
          <div>
            <div class="stat-value" data-counter="${item.value}" data-suffix="${escapeHtml(item.suffix)}">0${escapeHtml(item.suffix)}</div>
            <div class="stat-label">${escapeHtml(item.label)}</div>
          </div>
        </div>`
      )
      .join("");
  }

  function animateCounters() {
    const counters = $$("[data-counter]");
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          obs.unobserve(el);
          const target = Number(el.getAttribute("data-counter"));
          const suffix = el.getAttribute("data-suffix") || "";
          if (prefersReducedMotion) {
            el.textContent = `${target}${suffix}`;
            return;
          }
          const duration = 1150;
          const start = performance.now();
          const tick = (now) => {
            const p = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - p, 3);
            el.textContent = `${Math.round(target * eased)}${suffix}`;
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        });
      },
      { threshold: 0.4 }
    );
    counters.forEach((c) => observer.observe(c));
  }

  /* -------------------- FILTER & GRID KARTU (JURNAL & AKSI) -------------------- */

  function buildFilterBar(type) {
    const track = $(`#${type}FilterTrack`);
    const indicator = $(`#${type}FilterIndicator`);
    const list = type === "jurnal" ? data.jurnal : data.aksi;
    if (!track || !indicator) return;

    const buttonsHtml = data.categories
      .map((cat) => {
        const count =
          cat.id === "semua" ? list.length : list.filter((i) => i.category === cat.id).length;
        const active = (type === "jurnal" ? state.jurnalCategory : state.aksiCategory) === cat.id;
        return `
          <button type="button"
                  class="filter-btn ${active ? "is-active" : ""}"
                  role="tab"
                  aria-selected="${active ? "true" : "false"}"
                  data-filter-type="${type}"
                  data-filter-cat="${cat.id}">
            <span>${escapeHtml(cat.label)}</span>
            <span class="filter-count">${count}</span>
          </button>`;
      })
      .join("");

    track.innerHTML = `<span class="filter-pill-indicator" id="${type}FilterIndicator" aria-hidden="true"></span>${buttonsHtml}`;

    track.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-filter-cat]");
      if (!btn) return;
      const catId = btn.getAttribute("data-filter-cat");
      selectCategory(type, catId, btn);
    });

    updateFilterStatus(type);
  }

  function updateFilterStatus(type) {
    const statusEl = $(`#${type}FilterStatus`);
    if (!statusEl) return;
    const catId = type === "jurnal" ? state.jurnalCategory : state.aksiCategory;
    const list = type === "jurnal" ? data.jurnal : data.aksi;
    const total = catId === "semua" ? list.length : list.filter((i) => i.category === catId).length;
    const noun = type === "jurnal" ? "jurnal" : "aksi nyata";
    statusEl.innerHTML = `
      <span class="status-dot" aria-hidden="true"></span>
      <span>Sedang melihat: <strong>${escapeHtml(getCategoryLabel(catId))}</strong> · ${total} ${noun}</span>
    `;
  }

  function selectCategory(type, catId, clickedBtn) {
    const current = type === "jurnal" ? state.jurnalCategory : state.aksiCategory;
    if (current === catId) return;

    if (type === "jurnal") state.jurnalCategory = catId;
    else state.aksiCategory = catId;

    const track = $(`#${type}FilterTrack`);
    const indicator = $(`#${type}FilterIndicator`);
    $$(".filter-btn", track).forEach((b) => {
      const active = b.getAttribute("data-filter-cat") === catId;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-selected", String(active));
    });

    movePill(track, indicator, clickedBtn);
    clickedBtn.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    updateFilterStatus(type);

    /* Transisi Magic Move halus pada grid */
    const grid = $(`#${type}Grid`);
    if (!grid) return;
    grid.classList.add("is-switching");
    setTimeout(() => {
      renderCardsGrid(type);
      grid.classList.remove("is-switching");
    }, 200);
  }

  function renderCardsGrid(type) {
    const grid = $(`#${type}Grid`);
    if (!grid) return;
    const list = type === "jurnal" ? data.jurnal : data.aksi;
    const activeCat = type === "jurnal" ? state.jurnalCategory : state.aksiCategory;
    const filtered = activeCat === "semua" ? list : list.filter((i) => i.category === activeCat);

    grid.innerHTML = filtered
      .map((item, idx) => {
        const isSaved = state.savedIds.has(item.id);
        const isJoined = type === "aksi" && state.joinedIds.has(item.id);
        const liveParticipants = type === "aksi" ? item.participants + (isJoined ? 1 : 0) : 0;
        const pct = type === "aksi" ? Math.min(100, Math.round((liveParticipants / item.target) * 100)) : 0;

        return `
        <article class="media-card" style="--card-idx: ${idx}" data-card-type="${type}" data-card-id="${escapeHtml(item.id)}">
          <div class="card-thumb">
            ${renderMediaMarkup(item.image, item.artTheme, item.title)}
            <span class="card-chip ${item.category === "budaya" ? "cat-budaya" : ""}">${escapeHtml(getCategoryLabel(item.category))}</span>
            <button type="button"
                    class="card-bookmark-btn ${isSaved ? "is-saved" : ""}"
                    data-bookmark="${escapeHtml(item.id)}"
                    aria-label="${isSaved ? "Hapus dari tersimpan" : "Simpan"} ${escapeHtml(item.title)}"
                    aria-pressed="${isSaved ? "true" : "false"}">
              ${iconMarkup("bookmark")}
            </button>
          </div>
          <div class="card-body">
            <div class="card-meta">
              <span>${escapeHtml(item.location)}</span>
              <span class="card-meta-sep">•</span>
              <span>${escapeHtml(type === "jurnal" ? item.readTime : item.status)}</span>
            </div>
            <h3 class="card-title">${escapeHtml(item.title)}</h3>
            <p class="card-excerpt">${escapeHtml(item.excerpt)}</p>

            ${
              type === "aksi"
                ? `
              <div class="action-progress">
                <div class="action-progress-labels">
                  <span>${liveParticipants} dari ${item.target} peserta</span>
                  <span>${pct}%</span>
                </div>
                <div class="action-progress-track">
                  <div class="action-progress-fill" style="width:${pct}%"></div>
                </div>
              </div>`
                : ""
            }

            <div class="card-footer">
              <button type="button" class="card-read-btn" data-open-detail="${escapeHtml(item.id)}" data-detail-type="${type}">
                ${type === "jurnal" ? "Baca Jurnal" : "Lihat Detail"}
                ${iconMarkup("arrow")}
              </button>
              ${
                type === "aksi"
                  ? `<button type="button" class="card-join-btn ${isJoined ? "is-joined" : ""}" data-join="${escapeHtml(item.id)}" aria-pressed="${isJoined ? "true" : "false"}">
                      ${isJoined ? "Terdaftar" : "Ikut Aksi"}
                    </button>`
                  : `<span style="font-size:0.75rem;color:var(--text-muted);font-weight:600;">${escapeHtml(item.date)}</span>`
              }
            </div>
          </div>
        </article>`;
      })
      .join("");
  }

  /* Event Delegation Kartu */
  function initCardInteractions() {
    document.addEventListener("click", (e) => {
      const bmBtn = e.target.closest("[data-bookmark]");
      if (bmBtn) {
        e.stopPropagation();
        toggleBookmark(bmBtn.getAttribute("data-bookmark"));
        return;
      }

      const joinBtn = e.target.closest("[data-join]");
      if (joinBtn) {
        e.stopPropagation();
        toggleJoin(joinBtn.getAttribute("data-join"));
        return;
      }

      const detailBtn = e.target.closest("[data-open-detail]");
      if (detailBtn) {
        const id = detailBtn.getAttribute("data-open-detail");
        const type = detailBtn.getAttribute("data-detail-type");
        openDetailSheet(type, id, detailBtn);
        return;
      }

      /* Klik area gambar/judul kartu juga membuka detail */
      const card = e.target.closest(".media-card");
      if (card && !e.target.closest("button, a")) {
        openDetailSheet(card.getAttribute("data-card-type"), card.getAttribute("data-card-id"), card);
      }
    });

    /* Efek Spotlight Mengikuti Kursor di Desktop */
    if (isFinePointer && !prefersReducedMotion) {
      document.addEventListener("pointermove", (e) => {
        const card = e.target.closest(".media-card");
        if (!card) return;
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        card.style.setProperty("--my", `${e.clientY - rect.top}px`);
      }, { passive: true });
    }
  }

  function updateSavedBadge() {
    const badge = $("#savedBadge");
    if (!badge) return;
    const count = state.savedIds.size;
    badge.textContent = String(count);
    badge.hidden = count === 0;
  }

  function toggleBookmark(id) {
    if (state.savedIds.has(id)) {
      state.savedIds.delete(id);
      showToast("Dihapus dari daftar tersimpan");
    } else {
      state.savedIds.add(id);
      showToast("Disimpan ke arsip favoritmu");
    }
    saveSet(STORAGE_KEYS.saved, state.savedIds);
    updateSavedBadge();

    $$(`[data-bookmark="${id}"]`).forEach((btn) => {
      const saved = state.savedIds.has(id);
      btn.classList.toggle("is-saved", saved);
      btn.setAttribute("aria-pressed", String(saved));
    });
  }

  function toggleJoin(id) {
    if (state.joinedIds.has(id)) {
      state.joinedIds.delete(id);
      showToast("Pendaftaran aksi dibatalkan");
    } else {
      state.joinedIds.add(id);
      showToast("Terima kasih! Kamu terdaftar ikut aksi");
    }
    saveSet(STORAGE_KEYS.joined, state.joinedIds);
    renderCardsGrid("aksi");
  }

  /* -------------------- TAHUKAH KAMU? (3D TILT + SPRING FLIP) -------------------- */

  function renderFacts() {
    const grid = $("#factsGrid");
    const dots = $("#factsDots");
    if (!grid || !dots) return;

    grid.innerHTML = data.facts
      .map(
        (fact, idx) => `
        <div class="fact-tilt-layer ${idx === 0 ? "is-centered" : ""}" data-fact-wrap="${idx}">
          <div class="fact-card" role="button" tabindex="0" aria-pressed="false"
               aria-label="Fakta ${escapeHtml(fact.num)}: ${escapeHtml(fact.question)}. Ketuk untuk membalik."
               data-fact-card="${idx}">
            <div class="fact-card-inner">
              <div class="fact-face fact-front">
                <div class="fact-top">
                  <span class="fact-number">${escapeHtml(fact.num)}</span>
                  <span class="fact-badge">${escapeHtml(fact.tag)}</span>
                </div>
                <h3 class="fact-question">${escapeHtml(fact.question)}</h3>
                <span class="fact-tip">
                  ${iconMarkup("flip")}
                  Ketuk untuk membuka jawaban
                </span>
              </div>
              <div class="fact-face fact-back">
                <div class="fact-top">
                  <span class="fact-number">${escapeHtml(fact.num)}</span>
                  <span class="fact-badge">Penjelasan</span>
                </div>
                <p class="fact-answer">${escapeHtml(fact.answer)}</p>
                <span class="fact-tip">
                  ${iconMarkup("flip")}
                  Ketuk untuk kembali
                </span>
              </div>
            </div>
          </div>
        </div>`
      )
      .join("");

    dots.innerHTML = data.facts
      .map(
        (_, idx) =>
          `<button type="button" class="facts-dot ${idx === 0 ? "is-active" : ""}" aria-label="Kartu fakta ${idx + 1}" data-fact-dot="${idx}"></button>`
      )
      .join("");

    initFactInteractions();
  }

  function initFactInteractions() {
    const grid = $("#factsGrid");
    if (!grid) return;

    let pointerStartX = 0;
    let pointerStartY = 0;

    grid.addEventListener("pointerdown", (e) => {
      pointerStartX = e.clientX;
      pointerStartY = e.clientY;
    });

    grid.addEventListener("click", (e) => {
      const card = e.target.closest(".fact-card");
      if (!card) return;
      /* Jangan balik kartu saat pengguna sebenarnya sedang menggeser deck di HP */
      const moved = Math.hypot(e.clientX - pointerStartX, e.clientY - pointerStartY);
      if (moved > 10) return;

      const flipped = card.classList.toggle("is-flipped");
      card.setAttribute("aria-pressed", String(flipped));
    });

    grid.addEventListener("keydown", (e) => {
      const card = e.target.closest(".fact-card");
      if (!card) return;
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        const flipped = card.classList.toggle("is-flipped");
        card.setAttribute("aria-pressed", String(flipped));
      }
    });

    /* Klik dot fakta di mobile */
    $("#factsDots")?.addEventListener("click", (e) => {
      const dot = e.target.closest("[data-fact-dot]");
      if (!dot) return;
      const idx = Number(dot.getAttribute("data-fact-dot"));
      const target = grid.querySelector(`[data-fact-wrap="${idx}"]`);
      target?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    });

    /* Sinkronisasi Fokus-Tengah & Dot saat Scroll Deck Mobile */
    const updateCenteredFact = () => {
      if (window.innerWidth > 820) return;
      const gridRect = grid.getBoundingClientRect();
      const center = gridRect.left + gridRect.width / 2;
      let closestIdx = 0;
      let minDist = Infinity;

      $$(".fact-tilt-layer", grid).forEach((wrap, idx) => {
        const r = wrap.getBoundingClientRect();
        const dist = Math.abs(r.left + r.width / 2 - center);
        if (dist < minDist) {
          minDist = dist;
          closestIdx = idx;
        }
      });

      $$(".fact-tilt-layer", grid).forEach((wrap, idx) => {
        wrap.classList.toggle("is-centered", idx === closestIdx);
      });
      $$(".facts-dot").forEach((dot, idx) => {
        dot.classList.toggle("is-active", idx === closestIdx);
      });
    };

    let rafId = null;
    grid.addEventListener(
      "scroll",
      () => {
        if (rafId) return;
        rafId = requestAnimationFrame(() => {
          updateCenteredFact();
          rafId = null;
        });
      },
      { passive: true }
    );

    /* 3D Interactive Tilt Halus dengan LERP di Desktop */
    if (isFinePointer && !prefersReducedMotion) {
      $$(".fact-tilt-layer", grid).forEach((layer) => {
        let targetX = 0;
        let targetY = 0;
        let curX = 0;
        let curY = 0;
        let ticking = false;
        const frontFace = layer.querySelector(".fact-front");

        const renderTilt = () => {
          curX += (targetX - curX) * 0.14;
          curY += (targetY - curY) * 0.14;
          layer.style.transform = `perspective(1200px) rotateX(${curY.toFixed(2)}deg) rotateY(${curX.toFixed(2)}deg) translate3d(0, ${targetX || targetY ? -5 : 0}px, 0)`;

          if (Math.abs(targetX - curX) > 0.05 || Math.abs(targetY - curY) > 0.05) {
            requestAnimationFrame(renderTilt);
          } else {
            ticking = false;
            if (!targetX && !targetY) layer.style.transform = "";
          }
        };

        layer.addEventListener("pointermove", (e) => {
          const rect = layer.getBoundingClientRect();
          const px = (e.clientX - rect.left) / rect.width;
          const py = (e.clientY - rect.top) / rect.height;
          targetX = (px - 0.5) * 11;
          targetY = (0.5 - py) * 11;
          if (frontFace) {
            frontFace.style.setProperty("--fx", `${(px * 100).toFixed(1)}%`);
            frontFace.style.setProperty("--fy", `${(py * 100).toFixed(1)}%`);
          }
          if (!ticking) {
            ticking = true;
            requestAnimationFrame(renderTilt);
          }
        });

        layer.addEventListener("pointerleave", () => {
          targetX = 0;
          targetY = 0;
          if (!ticking) {
            ticking = true;
            requestAnimationFrame(renderTilt);
          }
        });
      });
    }
  }

  /* -------------------- MODAL / iOS BOTTOM SHEET -------------------- */

  function openSheet(htmlContent, triggerEl = null) {
    const backdrop = $("#sheetBackdrop");
    const content = $("#sheetContent");
    const panel = $("#sheetPanel");
    if (!backdrop || !content || !panel) return;

    state.lastFocusedEl = triggerEl || document.activeElement;
    content.innerHTML = htmlContent;
    panel.style.transform = "";
    backdrop.hidden = false;
    document.body.classList.add("sheet-open");

    requestAnimationFrame(() => {
      backdrop.classList.add("is-open");
      $("#sheetScroll").scrollTop = 0;
      $("#sheetCloseBtn")?.focus();
    });
  }

  function closeSheet() {
    const backdrop = $("#sheetBackdrop");
    const panel = $("#sheetPanel");
    if (!backdrop || backdrop.hidden) return;
    backdrop.classList.remove("is-open");
    document.body.classList.remove("sheet-open");
    setTimeout(() => {
      backdrop.hidden = true;
      if (panel) panel.style.transform = "";
      state.lastFocusedEl?.focus?.();
    }, 360);
  }

  function openDetailSheet(type, id, triggerEl) {
    const list = type === "jurnal" ? data.jurnal : data.aksi;
    const item = list.find((entry) => entry.id === id);
    if (!item) return;

    const isSaved = state.savedIds.has(item.id);
    const isJoined = type === "aksi" && state.joinedIds.has(item.id);

    openSheet(
      `
      <div class="sheet-hero">
        ${renderMediaMarkup(item.image, item.artTheme, item.title)}
      </div>
      <div class="sheet-body">
        <div class="card-meta">
          <span class="fact-badge">${escapeHtml(getCategoryLabel(item.category))}</span>
          <span>${escapeHtml(item.location)}</span>
          <span class="card-meta-sep">•</span>
          <span>${escapeHtml(type === "jurnal" ? item.readTime : item.status)}</span>
        </div>
        <h2 class="sheet-title" id="sheetTitle">${escapeHtml(item.title)}</h2>
        <div class="sheet-paragraphs">
          ${item.body.map((p) => `<p>${escapeHtml(p)}</p>`).join("")}
        </div>
        <div class="sheet-highlight">${escapeHtml(item.highlight)}</div>
        <div class="sheet-actions">
          ${
            type === "aksi"
              ? `<button type="button" class="btn-primary" id="sheetJoinBtn">${isJoined ? "Batalkan Keikutsertaan" : "Ikut Aksi Ini"}</button>`
              : ""
          }
          <button type="button" class="btn-outline" id="sheetSaveBtn">
            ${iconMarkup("bookmark")}
            ${isSaved ? "Tersimpan" : "Simpan"}
          </button>
          <button type="button" class="btn-outline" id="sheetCopyBtn">Salin Tautan</button>
        </div>
      </div>`,
      triggerEl
    );

    $("#sheetJoinBtn")?.addEventListener("click", (e) => {
      toggleJoin(item.id);
      e.currentTarget.textContent = state.joinedIds.has(item.id)
        ? "Batalkan Keikutsertaan"
        : "Ikut Aksi Ini";
    });

    $("#sheetSaveBtn")?.addEventListener("click", (e) => {
      toggleBookmark(item.id);
      e.currentTarget.innerHTML = `${iconMarkup("bookmark")} ${state.savedIds.has(item.id) ? "Tersimpan" : "Simpan"}`;
    });

    $("#sheetCopyBtn")?.addEventListener("click", () => copyCurrentLink(item.title));
  }

  function openSavedSheet() {
    const allItems = [
      ...data.jurnal.map((i) => ({ ...i, _type: "jurnal" })),
      ...data.aksi.map((i) => ({ ...i, _type: "aksi" }))
    ].filter((i) => state.savedIds.has(i.id));

    const bodyHtml = allItems.length
      ? `<div class="saved-list">
          ${allItems
            .map(
              (item) => `
            <div class="saved-item">
              <div>
                <h4>${escapeHtml(item.title)}</h4>
                <p>${escapeHtml(getCategoryLabel(item.category))} · ${escapeHtml(item.location)}</p>
              </div>
              <button type="button" class="btn-outline" style="min-height:36px;padding:0 14px;font-size:0.8rem;" data-open-saved-type="${item._type}" data-open-saved-id="${escapeHtml(item.id)}">Buka</button>
            </div>`
            )
            .join("")}
        </div>`
      : `<div class="saved-empty">Belum ada jurnal atau aksi yang disimpan. Ketuk ikon pita pada kartu untuk menyimpan bacaan favoritmu.</div>`;

    openSheet(
      `
      <div class="sheet-body" style="padding-top:34px;">
        <h2 class="sheet-title" id="sheetTitle">Daftar Tersimpan</h2>
        ${bodyHtml}
      </div>`,
      $("#openSavedBtn")
    );

    $$("[data-open-saved-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openDetailSheet(
          btn.getAttribute("data-open-saved-type"),
          btn.getAttribute("data-open-saved-id"),
          btn
        );
      });
    });
  }

  function initSheetControls() {
    const backdrop = $("#sheetBackdrop");
    const panel = $("#sheetPanel");
    const grabber = $("#sheetGrabber");

    $("#sheetCloseBtn")?.addEventListener("click", closeSheet);
    $("#openSavedBtn")?.addEventListener("click", openSavedSheet);

    backdrop?.addEventListener("click", (e) => {
      if (e.target === backdrop) closeSheet();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeSheet();
    });

    /* Drag-to-dismiss iOS Bottom Sheet di Mobile */
    if (grabber && panel) {
      let startY = 0;
      let dragging = false;
      let currentY = 0;

      grabber.addEventListener("pointerdown", (e) => {
        dragging = true;
        startY = e.clientY;
        currentY = 0;
        panel.classList.add("is-dragging");
        grabber.setPointerCapture(e.pointerId);
      });

      grabber.addEventListener("pointermove", (e) => {
        if (!dragging) return;
        currentY = Math.max(0, e.clientY - startY);
        panel.style.transform = `translate3d(0, ${currentY}px, 0)`;
      });

      const endDrag = () => {
        if (!dragging) return;
        dragging = false;
        panel.classList.remove("is-dragging");
        if (currentY > 110) closeSheet();
        else panel.style.transform = "";
      };

      grabber.addEventListener("pointerup", endDrag);
      grabber.addEventListener("pointercancel", endDrag);
    }
  }

  /* -------------------- SALIN TAUTAN -------------------- */

  async function copyCurrentLink(labelText) {
    const text = window.location.href || data.brand.name;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const temp = document.createElement("textarea");
        temp.value = text;
        temp.style.position = "fixed";
        temp.style.opacity = "0";
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        temp.remove();
      }
      showToast(labelText ? "Tautan disalin ke clipboard" : "Tautan website berhasil disalin");
    } catch {
      showToast("Gagal menyalin tautan");
    }
  }

  /* -------------------- SCROLL PROGRESS, REVEAL & MAGNETIC BUTTON -------------------- */

  function initScrollEffects() {
    const bar = $("#scrollProgressBar");
    const header = $("#siteHeader");
    let ticking = false;

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const scrollTop = window.scrollY;
        const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        if (bar) bar.style.transform = `scaleX(${Math.min(1, Math.max(0, scrollTop / maxScroll))})`;
        header?.classList.toggle("is-scrolled", scrollTop > 28);
        ticking = false;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    /* Staggered Blur-Lift Reveal */
    const reveals = $$("[data-reveal]");
    const revealObs = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );
    reveals.forEach((el) => revealObs.observe(el));
  }

  function initMagneticButtons() {
    if (!isFinePointer || prefersReducedMotion) return;
    document.addEventListener("pointermove", (e) => {
      const btn = e.target.closest(".btn-magnetic");
      if (!btn) return;
      const rect = btn.getBoundingClientRect();
      const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.14;
      const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.16;
      btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
    }, { passive: true });

    document.addEventListener("pointerout", (e) => {
      const btn = e.target.closest(".btn-magnetic");
      if (!btn) return;
      if (!e.relatedTarget || !btn.contains(e.relatedTarget)) {
        btn.style.transform = "";
      }
    });
  }

  /* -------------------- INISIALISASI -------------------- */

  function init() {
    const yearEl = $("#currentYear");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    initBrandLogo();
    initTheme();
    renderHero();
    renderStats();
    buildFilterBar("jurnal");
    buildFilterBar("aksi");
    renderCardsGrid("jurnal");
    renderCardsGrid("aksi");
    renderFacts();
    updateSavedBadge();

    initHeroSwipe();
    initCardInteractions();
    initSheetControls();
    initScrollSpy();
    initScrollEffects();
    animateCounters();
    initMagneticButtons();

    $("#copyInviteBtn")?.addEventListener("click", () => copyCurrentLink());

    /* Sinkronkan posisi seluruh kapsul setelah layout & font siap */
    requestAnimationFrame(() => {
      syncAllSlidingPills();
    });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(syncAllSlidingPills);
    }
    window.addEventListener("resize", () => requestAnimationFrame(syncAllSlidingPills));

    initSplash();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
