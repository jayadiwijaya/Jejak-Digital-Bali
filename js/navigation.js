/* =========================================================
   NAVBAR BIRU BLUR, MENU MOBILE, SCROLLSPY & PROGRES
========================================================= */
function initScrollEffects() {
  const header = document.getElementById("site-header");
  const hero = document.getElementById("hero-section");
  const topBar = document.getElementById("scroll-progress-bar");
  const timelineWrap = document.querySelector(".timeline");
  const timelineFill = document.getElementById("timeline-progress");

  const brandLink = document.querySelector(".brand-lockup");
  const navToggle = document.getElementById("nav-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  const desktopItems = Array.from(document.querySelectorAll(".top-nav__item"));
  const mobileItems = Array.from(document.querySelectorAll(".mobile-menu__item"));
  const navIndicator = document.getElementById("top-nav-indicator");
  const watchedIds = ["filosofi", "destinasi", "infografis", "jurnal", "kontak"];

  let currentSectionId = null;
  let isProgrammaticScroll = false;
  let unlockTimer = null;

  const setMobileOpen = (open) => {
    if (!navToggle || !mobileMenu || !header) return;
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Tutup menu navigasi" : "Buka menu navigasi");
    mobileMenu.hidden = !open;
    header.classList.toggle("is-menu-open", open);
  };

  if (navToggle) {
    navToggle.addEventListener("click", () => {
      setMobileOpen(navToggle.getAttribute("aria-expanded") !== "true");
    });
  }

  const syncDesktopIndicator = (immediate = false) => {
    const active = desktopItems.find((l) => l.dataset.section === currentSectionId);
    if (!active || !navIndicator) {
      if (navIndicator) navIndicator.classList.remove("is-visible");
      return;
    }
    const snap = immediate || !navIndicator.classList.contains("is-visible");
    moveIndicator(navIndicator, active, snap);
    navIndicator.classList.add("is-visible");
  };

  const setActiveNav = (id, immediate = false) => {
    if (id === currentSectionId && !immediate) return;
    currentSectionId = id;
    desktopItems.forEach((l) => l.classList.toggle("is-active", l.dataset.section === id));
    mobileItems.forEach((l) => l.classList.toggle("is-active", l.dataset.section === id));
    syncDesktopIndicator(immediate);
  };

  const clearUnlockTimer = () => {
    if (unlockTimer) {
      clearTimeout(unlockTimer);
      unlockTimer = null;
    }
  };

  const unlockProgrammaticScroll = () => {
    isProgrammaticScroll = false;
    clearUnlockTimer();
  };

  const scheduleUnlock = (delay = 220) => {
    clearUnlockTimer();
    unlockTimer = setTimeout(unlockProgrammaticScroll, delay);
  };

  const scrollToTarget = (targetId, hash) => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const targetEl = targetId ? document.getElementById(targetId) : null;

    isProgrammaticScroll = true;
    setActiveNav(targetId, false);
    scheduleUnlock(350);

    if (targetEl) {
      targetEl.scrollIntoView({
        behavior: reduceMotion ? "auto" : "smooth",
        block: "start"
      });
    } else {
      window.scrollTo({
        top: 0,
        behavior: reduceMotion ? "auto" : "smooth"
      });
    }

    if (history.replaceState && hash) {
      history.replaceState(null, "", hash);
    }
  };

  desktopItems.forEach((link) => {
    link.addEventListener("click", (e) => {
      const targetId = link.dataset.section;
      if (!targetId || !document.getElementById(targetId)) return;
      e.preventDefault();
      scrollToTarget(targetId, `#${targetId}`);
    });
  });

  mobileItems.forEach((link) => {
    link.addEventListener("click", (e) => {
      const targetId = link.dataset.section;
      setMobileOpen(false);
      if (!targetId || !document.getElementById(targetId)) return;
      e.preventDefault();
      scrollToTarget(targetId, `#${targetId}`);
    });
  });

  if (brandLink) {
    brandLink.addEventListener("click", (e) => {
      e.preventDefault();
      setMobileOpen(false);
      scrollToTarget(null, "#top");
    });
  }

  const getCurrentSectionId = () => {
    const scrollY = window.scrollY;
    const heroBottom = hero ? hero.offsetHeight * 0.55 : 320;
    if (scrollY < heroBottom) return null;

    const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 0);
    if (maxScroll > 0 && scrollY >= maxScroll - 24) {
      return watchedIds[watchedIds.length - 1];
    }

    const triggerY = window.innerHeight * 0.35;
    let activeId = watchedIds[0];
    for (const id of watchedIds) {
      const el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top <= triggerY) {
        activeId = id;
      }
    }
    return activeId;
  };

  let ticking = false;
  const updateScroll = () => {
    const scrollY = window.scrollY;
    const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);

    // Transisi navbar transparan -> biru frosted blur
    if (header) header.classList.toggle("is-scrolled", scrollY > 48);

    // Jangan ubah kapsul saat smooth scroll dipicu dari klik navbar
    if (!isProgrammaticScroll) {
      setActiveNav(getCurrentSectionId(), false);
    }

    if (topBar) {
      topBar.style.transform = `scaleX(${Math.min(Math.max(scrollY / maxScroll, 0), 1)})`;
    }

    if (timelineWrap && timelineFill) {
      const rect = timelineWrap.getBoundingClientRect();
      const raw = (window.innerHeight * 0.72 - rect.top) / Math.max(rect.height, 1);
      timelineFill.style.transform = `scaleY(${Math.min(Math.max(raw, 0), 1)})`;
    }

    ticking = false;
  };

  window.addEventListener("scroll", () => {
    if (isProgrammaticScroll) scheduleUnlock(220);
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(updateScroll);
    }
  }, { passive: true });

  window.addEventListener("wheel", unlockProgrammaticScroll, { passive: true });
  window.addEventListener("touchmove", unlockProgrammaticScroll, { passive: true });

  const scrollKeys = new Set(["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "]);
  window.addEventListener("keydown", (e) => {
    if (scrollKeys.has(e.key)) unlockProgrammaticScroll();
  }, { passive: true });

  window.addEventListener("resize", () => {
    if (window.innerWidth >= 768) setMobileOpen(false);
    syncDesktopIndicator(true);
  });

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => syncDesktopIndicator(true));
  }

  // Reveal halus saat masuk viewport
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );
  document.querySelectorAll(".reveal, .reveal-stagger").forEach((el) => revealObserver.observe(el));

  updateScroll();
}
