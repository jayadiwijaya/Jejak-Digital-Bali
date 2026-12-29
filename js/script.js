/**
 * ============================================================================
 * JejakLestari Bali — js/script.js
 * Motion & Interaction Engine (macOS / iOS-inspired spring physics)
 * Terinspirasi dari struktur & tab lovebali.baliprov.go.id
 * ============================================================================
 */
(() => {
  'use strict';

  const CONFIG = {
    heroAutoplayMs: 5600,
    heroSwipeThresholdPx: 52,
    heroFlickVelocity: 0.35,
    heroDragResistance: 0.28,
    headerScrollThreshold: 48,
    backToTopThreshold: 420,
    parallaxStrength: 0.16,
    tiltMaxDeg: 6.5,
    tiltLerp: 0.14,
    filterExitMs: 180,
    staggerStepMs: 55,
    staggerCapMs: 385,
  };

  const prefersReducedMotion = () =>
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const isFinePointer = () =>
    window.matchMedia &&
    window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  const clamp = (val, min, max) => Math.min(max, Math.max(min, val));
  const lerp = (start, end, amt) => start + (end - start) * amt;
  const pad2 = (n) => String(n).padStart(2, '0');
  const qs = (sel, root = document) => root.querySelector(sel);
  const qsa = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const debounce = (fn, wait = 120) => {
    let timer;
    return (...args) => {
      clearTimeout(timer);
      timer = setTimeout(() => fn(...args), wait);
    };
  };

  // Simpan callback scroll agar cukup 1 loop requestAnimationFrame (60–120fps)
  const scrollSubscribers = new Set();
  let scrollTicking = false;

  function onScrollFrame(callback) {
    scrollSubscribers.add(callback);
    callback(window.scrollY);
  }

  function bindMasterScrollEngine() {
    const run = () => {
      const y = window.scrollY || window.pageYOffset || 0;
      scrollSubscribers.forEach((cb) => cb(y));
      scrollTicking = false;
    };

    window.addEventListener(
      'scroll',
      () => {
        if (!scrollTicking) {
          scrollTicking = true;
          window.requestAnimationFrame(run);
        }
      },
      { passive: true }
    );

    window.addEventListener(
      'resize',
      debounce(() => {
        if (!scrollTicking) {
          scrollTicking = true;
          window.requestAnimationFrame(run);
        }
      }, 100),
      { passive: true }
    );
  }

  /* ==========================================================================
   * 1. HEADER, NAV TABS (ala Love Bali), DROPDOWN, MOBILE DRAWER & SCROLL-SPY
   * ========================================================================== */
  function initHeaderAndTabs() {
    const header = qs('[data-header], .site-header, header');
    const progressBar = qs('[data-scroll-progress], .scroll-progress');
    const navList = qs('[data-nav-list], .nav-links');
    const navLinks = navList ? qsa('a[href^="#"]', navList) : [];
    const navIndicator = navList ? ensureChild(navList, 'span', 'jl-nav-indicator') : null;

    // 1a. Scroll state header (transparan di hero -> frosted putih saat di-scroll)
    if (header) {
      onScrollFrame((y) => {
        const scrolled = y > CONFIG.headerScrollThreshold;
        header.classList.toggle('is-scrolled', scrolled);
      });
    }

    // 1b. Garis progres baca tipis di atas layar
    if (progressBar) {
      onScrollFrame((y) => {
        const maxScroll = Math.max(
          document.documentElement.scrollHeight - window.innerHeight,
          1
        );
        const ratio = clamp(y / maxScroll, 0, 1);
        progressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
      });
    }

    // 1c. Indikator pil/underline geser halus pada tab navbar desktop
    function moveNavIndicator(targetEl) {
      if (!navIndicator || !navList) return;
      if (!targetEl || window.innerWidth < 960) {
        navIndicator.style.opacity = '0';
        return;
      }
      const x = targetEl.offsetLeft;
      const w = targetEl.offsetWidth;
      navIndicator.style.opacity = '1';
      navIndicator.style.width = `${w}px`;
      navIndicator.style.transform = `translate3d(${x}px, 0, 0)`;
    }

    // Hover preview lembut di desktop
    navLinks.forEach((link) => {
      link.addEventListener('pointerenter', () => {
        if (isFinePointer()) moveNavIndicator(link);
      });
    });

    if (navList) {
      navList.addEventListener('pointerleave', () => {
        const active = qs('.is-active', navList);
        if (active) moveNavIndicator(active);
        else if (navIndicator) navIndicator.style.opacity = '0';
      });
    }

    // 1d. Scroll-spy otomatis mengikuti section yang terlihat
    const spySections = navLinks
      .map((link) => {
        const id = link.getAttribute('href');
        if (!id || id === '#') return null;
        const section = qs(id);
        return section ? { link, section } : null;
      })
      .filter(Boolean);

    if (spySections.length && 'IntersectionObserver' in window) {
      const visibleMap = new Map();
      const setActiveNav = (activeLink) => {
        navLinks.forEach((l) => {
          const match = l === activeLink;
          l.classList.toggle('is-active', match);
          if (match) l.setAttribute('aria-current', 'page');
          else l.removeAttribute('aria-current');
        });
        moveNavIndicator(activeLink);
      };

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              visibleMap.set(entry.target, entry.intersectionRatio);
            } else {
              visibleMap.delete(entry.target);
            }
          });

          let best = null;
          let bestRatio = 0;
          visibleMap.forEach((ratio, sec) => {
            if (ratio > bestRatio) {
              bestRatio = ratio;
              best = sec;
            }
          });

          if (best) {
            const match = spySections.find((item) => item.section === best);
            if (match) setActiveNav(match.link);
          }
        },
        {
          rootMargin: '-25% 0px -55% 0px',
          threshold: [0.05, 0.2, 0.45, 0.7],
        }
      );

      spySections.forEach(({ section }) => observer.observe(section));
      window.addEventListener(
        'resize',
        debounce(() => {
          const active = navList ? qs('.is-active', navList) : null;
          if (active) moveNavIndicator(active);
        }, 120),
        { passive: true }
      );
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => {
          const active = navList ? qs('.is-active', navList) : null;
          if (active) moveNavIndicator(active);
        });
      }
    }

    // 1e. Dropdown tab (seperti "Tourist Levy ▾", "Partner ▾" di Love Bali)
    const dropdowns = qsa('[data-dropdown], .nav-dropdown');
    const closeAllDropdowns = (except = null) => {
      dropdowns.forEach((dd) => {
        if (dd === except) return;
        dd.classList.remove('is-open');
        const trigger = qs('[data-dropdown-trigger], button, .dropdown-toggle', dd);
        if (trigger) trigger.setAttribute('aria-expanded', 'false');
      });
    };

    dropdowns.forEach((dd) => {
      const trigger = qs('[data-dropdown-trigger], button, .dropdown-toggle', dd);
      if (!trigger) return;
      let leaveTimer;

      trigger.setAttribute('aria-expanded', 'false');
      trigger.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const willOpen = !dd.classList.contains('is-open');
        closeAllDropdowns(dd);
        dd.classList.toggle('is-open', willOpen);
        trigger.setAttribute('aria-expanded', String(willOpen));
      });

      dd.addEventListener('pointerenter', () => {
        if (!isFinePointer()) return;
        clearTimeout(leaveTimer);
        closeAllDropdowns(dd);
        dd.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
      });

      dd.addEventListener('pointerleave', () => {
        if (!isFinePointer()) return;
        leaveTimer = setTimeout(() => {
          dd.classList.remove('is-open');
          trigger.setAttribute('aria-expanded', 'false');
        }, 140);
      });
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('[data-dropdown], .nav-dropdown')) {
        closeAllDropdowns();
      }
    });

    // 1f. Drawer menu mobile + animasi item bertingkat
    const menuBtn = qs('[data-menu-toggle], .menu-toggle, .hamburger');
    const drawer = qs('[data-mobile-drawer], .mobile-drawer, .nav-drawer');
    const drawerBackdrop = qs('[data-drawer-backdrop], .drawer-backdrop');

    const setDrawerOpen = (open) => {
      if (!drawer || !menuBtn) return;
      drawer.classList.toggle('is-open', open);
      menuBtn.classList.toggle('is-open', open);
      menuBtn.setAttribute('aria-expanded', String(open));
      drawer.setAttribute('aria-hidden', String(!open));
      if (drawerBackdrop) drawerBackdrop.classList.toggle('is-open', open);
      document.body.classList.toggle('is-scroll-locked', open);

      if (open) {
        const items = qsa('a, button', drawer);
        items.forEach((el, i) => {
          el.style.setProperty('--drawer-i', String(i));
        });
      }
    };

    if (menuBtn && drawer) {
      menuBtn.setAttribute('aria-expanded', 'false');
      menuBtn.addEventListener('click', () => {
        setDrawerOpen(!drawer.classList.contains('is-open'));
      });

      if (drawerBackdrop) {
        drawerBackdrop.addEventListener('click', () => setDrawerOpen(false));
      }

      qsa('[data-drawer-close], a[href^="#"]', drawer).forEach((el) => {
        el.addEventListener('click', () => setDrawerOpen(false));
      });

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
          setDrawerOpen(false);
          menuBtn.focus();
        }
      });
    }
  }

  /* ==========================================================================
   * 2. HERO COVER SLIDER — Auto-Rotate + Swipe/Drag Pegas (TANPA Play/Pause & Panah)
   * ========================================================================== */
  function initHeroSlider() {
    const hero = qs('[data-hero], .hero-slider, .hero');
    if (!hero) return;

    // Bersihkan / sembunyikan kontrol play/pause & panah kiri-kanan lama jika masih ada
    qsa(
      '.hero-controls, .hero-prev, .hero-next, .hero-play, .hero-pause, [data-hero-prev], [data-hero-next], [data-hero-toggle]',
      hero
    ).forEach((el) => el.remove());

    const slides = qsa('[data-hero-slide], .hero-slide', hero);
    if (!slides.length) return;

    const track = qs('[data-hero-track], .hero-slides', hero) || slides[0].parentElement;
    const counterEl = qs('[data-hero-counter], .hero-counter', hero);
    const progressFill = qs('[data-hero-progress], .hero-progress-fill', hero);
    const dotsWrap = qs('[data-hero-dots], .hero-dots', hero);
    const eyebrowEl = qs('[data-hero-eyebrow], .hero-eyebrow, .hero-location', hero);
    const titleEl = qs('[data-hero-title], .hero-title', hero);
    const descEl = qs('[data-hero-desc], .hero-desc', hero);

    // Pastikan scroll vertikal di layar sentuh tetap native & mulus
    hero.style.touchAction = 'pan-y';

    let dots = dotsWrap ? qsa('button, .hero-dot', dotsWrap) : [];
    if (dotsWrap && dots.length !== slides.length) {
      dotsWrap.innerHTML = '';
      dots = slides.map((_, idx) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'hero-dot';
        dot.setAttribute('aria-label', `Tampilkan sampul ${idx + 1} dari ${slides.length}`);
        dotsWrap.appendChild(dot);
        return dot;
      });
    }

    let current = slides.findIndex((s) => s.classList.contains('is-active'));
    if (current < 0) current = 0;

    let rafId = null;
    let progressStart = performance.now();
    let isDragging = false;
    let isPageHidden = document.hidden;

    const updateCopyFromSlide = (slide) => {
      const nextEyebrow = slide.dataset.eyebrow || slide.dataset.location;
      const nextTitle = slide.dataset.title;
      const nextDesc = slide.dataset.desc;

      const swapText = (el, html, useText = true) => {
        if (!el || html === undefined) return;
        if (prefersReducedMotion()) {
          if (useText) el.textContent = html;
          else el.innerHTML = html;
          return;
        }
        el.classList.remove('is-text-enter');
        el.classList.add('is-text-exit');
        setTimeout(() => {
          if (useText) el.textContent = html;
          else el.innerHTML = html;
          el.classList.remove('is-text-exit');
          void el.offsetWidth;
          el.classList.add('is-text-enter');
        }, 160);
      };

      if (nextEyebrow) swapText(eyebrowEl, nextEyebrow, true);
      if (nextTitle) swapText(titleEl, nextTitle, false);
      if (nextDesc) swapText(descEl, nextDesc, true);
    };

    const renderSlideState = (nextIdx, animateCopy = true) => {
      const total = slides.length;
      const safeIdx = ((nextIdx % total) + total) % total;
      const prevIdx = current;
      current = safeIdx;

      slides.forEach((slide, i) => {
        const active = i === current;
        slide.classList.toggle('is-active', active);
        slide.classList.toggle('is-prev', i === prevIdx && i !== current);
        slide.setAttribute('aria-hidden', String(!active));
      });

      dots.forEach((dot, i) => {
        const active = i === current;
        dot.classList.toggle('is-active', active);
        dot.setAttribute('aria-current', active ? 'true' : 'false');
      });

      if (counterEl) {
        counterEl.textContent = `${pad2(current + 1)} / ${pad2(total)}`;
      }

      if (animateCopy && prevIdx !== current) {
        updateCopyFromSlide(slides[current]);
      }

      progressStart = performance.now();
      if (progressFill) {
        progressFill.style.transform = 'scaleX(0)';
      }
    };

    const tickProgress = (now) => {
      if (slides.length > 1 && !isDragging && !isPageHidden) {
        const elapsed = now - progressStart;
        const pct = clamp(elapsed / CONFIG.heroAutoplayMs, 0, 1);

        if (progressFill) {
          progressFill.style.transform = `scaleX(${pct.toFixed(4)})`;
        }

        if (elapsed >= CONFIG.heroAutoplayMs) {
          renderSlideState(current + 1, true);
        }
      } else {
        // Bekukan progres saat user sedang menggeser atau tab tidak aktif
        progressStart = now - (getCurrentProgressRatio() * CONFIG.heroAutoplayMs);
      }
      rafId = window.requestAnimationFrame(tickProgress);
    };

    const getCurrentProgressRatio = () => {
      if (!progressFill) return 0;
      const match = /scaleX\(([\d.]+)\)/.exec(progressFill.style.transform || '');
      return match ? clamp(parseFloat(match[1]), 0, 1) : 0;
    };

    // Navigasi klik lewat dot indicator
    dots.forEach((dot, idx) => {
      dot.addEventListener('click', () => {
        if (idx !== current) renderSlideState(idx, true);
      });
    });

    // Swipe / drag dengan pointer events + rubber-band feel iOS
    let pointerId = null;
    let startX = 0;
    let startY = 0;
    let startTime = 0;
    let deltaX = 0;
    let dragAxis = null; // null | 'x' | 'y'

    const resetTrackTransform = (spring = true) => {
      if (!track || prefersReducedMotion()) return;
      track.style.transition = spring
        ? 'transform 560ms cubic-bezier(0.22, 1, 0.36, 1)'
        : 'none';
      track.style.transform = 'translate3d(0, 0, 0)';
    };

    hero.addEventListener('pointerdown', (e) => {
      if (slides.length <= 1) return;
      if (e.button !== undefined && e.button !== 0 && e.pointerType === 'mouse') return;
      if (e.target.closest('a, button, input, select, textarea, [data-no-swipe]')) return;

      pointerId = e.pointerId;
      startX = e.clientX;
      startY = e.clientY;
      startTime = performance.now();
      deltaX = 0;
      dragAxis = null;
    });

    hero.addEventListener('pointermove', (e) => {
      if (pointerId === null || e.pointerId !== pointerId) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;

      if (dragAxis === null && (Math.abs(dx) > 8 || Math.abs(dy) > 8)) {
        dragAxis = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y';
        if (dragAxis === 'x') {
          isDragging = true;
          hero.classList.add('is-dragging');
          if (hero.setPointerCapture) {
            try {
              hero.setPointerCapture(pointerId);
            } catch (_) {
              /* abaikan jika browser tidak mendukung capture */
            }
          }
          if (track) track.style.transition = 'none';
        }
      }

      if (dragAxis === 'x') {
        deltaX = dx;
        if (track && !prefersReducedMotion()) {
          const offset = deltaX * CONFIG.heroDragResistance;
          track.style.transform = `translate3d(${offset.toFixed(2)}px, 0, 0)`;
        }
      }
    });

    const endDrag = (e) => {
      if (pointerId === null || (e && e.pointerId !== undefined && e.pointerId !== pointerId)) {
        return;
      }

      if (dragAxis === 'x') {
        const elapsed = Math.max(performance.now() - startTime, 1);
        const velocity = Math.abs(deltaX) / elapsed;
        const shouldSlide =
          Math.abs(deltaX) > CONFIG.heroSwipeThresholdPx ||
          (velocity > CONFIG.heroFlickVelocity && Math.abs(deltaX) > 22);

        if (shouldSlide) {
          renderSlideState(deltaX < 0 ? current + 1 : current - 1, true);
        }
        resetTrackTransform(true);
      }

      pointerId = null;
      dragAxis = null;
      isDragging = false;
      hero.classList.remove('is-dragging');
    };

    hero.addEventListener('pointerup', endDrag);
    hero.addEventListener('pointercancel', endDrag);
    hero.addEventListener('pointerleave', (e) => {
      if (e.pointerType === 'mouse' && isDragging) endDrag(e);
    });

    // Parallax halus hero saat halaman di-scroll
    if (track && !prefersReducedMotion()) {
      onScrollFrame((y) => {
        const heroHeight = hero.offsetHeight || window.innerHeight;
        if (y <= heroHeight + 80) {
          const py = clamp(y * CONFIG.parallaxStrength, 0, 140);
          hero.style.setProperty('--hero-parallax-y', `${py.toFixed(2)}px`);
          hero.style.setProperty(
            '--hero-fade-opacity',
            clamp(1 - y / (heroHeight * 1.15), 0.15, 1).toFixed(3)
          );
        }
      });
    }

    document.addEventListener('visibilitychange', () => {
      isPageHidden = document.hidden;
      if (!isPageHidden) progressStart = performance.now() - (getCurrentProgressRatio() * CONFIG.heroAutoplayMs);
    });

    // Inisialisasi awal
    renderSlideState(current, false);
    if (!prefersReducedMotion() || slides.length > 1) {
      rafId = window.requestAnimationFrame(tickProgress);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }

  /* ==========================================================================
   * 3. SPOTLIGHT MASTER-DETAIL (ala "Places of Interest" & "Events" Love Bali)
   *    Klik thumbnail kanan -> kartu utama kiri morph/crossfade halus
   * ========================================================================== */
  function initSpotlightShowcase() {
    qsa('[data-spotlight], .spotlight-section').forEach((section) => {
      const stage = qs('[data-spotlight-stage], .spotlight-main', section);
      const thumbs = qsa('[data-spotlight-item], .spotlight-thumb', section);
      if (!stage || !thumbs.length) return;

      const stageImg = qs('[data-spotlight-img], img', stage);
      const stageTag = qs('[data-spotlight-tag], .spotlight-tag', stage);
      const stageTitle = qs('[data-spotlight-title], h3, h4', stage);
      const stageLoc = qs('[data-spotlight-location], .spotlight-location', stage);
      const stageDesc = qs('[data-spotlight-desc], p', stage);
      const stageLink = qs('[data-spotlight-link], a', stage);

      let swapTimer = null;

      const activate = (item, immediate = false) => {
        thumbs.forEach((t) => {
          const active = t === item;
          t.classList.toggle('is-active', active);
          t.setAttribute('aria-pressed', String(active));
        });

        const data = item.dataset;
        const apply = () => {
          if (stageImg && data.img) {
            stageImg.src = data.img;
            stageImg.alt = data.title || 'Destinasi Bali';
          }
          if (stageTag && data.tag) stageTag.textContent = data.tag;
          if (stageTitle && data.title) stageTitle.textContent = data.title;
          if (stageLoc && data.location) stageLoc.textContent = data.location;
          if (stageDesc && data.desc) stageDesc.textContent = data.desc;
          if (stageLink && data.href) stageLink.setAttribute('href', data.href);
        };

        if (immediate || prefersReducedMotion()) {
          apply();
          return;
        }

        clearTimeout(swapTimer);
        stage.classList.remove('is-swapping-in');
        stage.classList.add('is-swapping-out');

        swapTimer = setTimeout(() => {
          apply();
          stage.classList.remove('is-swapping-out');
          void stage.offsetWidth;
          stage.classList.add('is-swapping-in');
        }, 170);
      };

      thumbs.forEach((item) => {
        item.addEventListener('click', (e) => {
          if (item.classList.contains('is-active')) return;
          e.preventDefault();
          activate(item, false);
        });
      });

      const initial = thumbs.find((t) => t.classList.contains('is-active')) || thumbs[0];
      if (initial) activate(initial, true);
    });
  }

  /* ==========================================================================
   * 4. FILTER KATEGORI JURNAL & AKSI NYATA (Mobile-First + Sliding Liquid Pill)
   *    Jelas terlihat aktif di mobile, auto-center tanpa menggeser halaman vertikal
   * ========================================================================== */
  function initSegmentedFilters() {
    const groups = qsa(
      '[data-filter-group], .journal-filters, .aksi-filters, .category-filters'
    );

    groups.forEach((group, groupIndex) => {
      const groupName = group.dataset.filterGroup || `group-${groupIndex}`;
      const bar = qs('[data-filter-bar], .filter-bar, .filter-pills', group) || group;
      const buttons = qsa('[data-filter], .filter-btn, .category-pill', bar);
      if (!buttons.length) return;

      // Cari target grid kartu yang sesuai (via selector data-filter-target atau saudara terdekat)
      let grid = null;
      if (group.dataset.filterTarget) {
        grid = qs(group.dataset.filterTarget);
      } else {
        const parentSec = group.closest('section') || document;
        grid = qs(`[data-filter-items="${groupName}"]`, parentSec) ||
          qs('[data-filter-items], .journal-grid, .aksi-grid, .cards-grid', parentSec);
      }
      if (!grid) return;

      const items = qsa('[data-category]', grid);
      const statusEl =
        qs(`[data-filter-status="${groupName}"]`) ||
        qs('[data-filter-status]', group.closest('section') || group);
      const emptyEl = qs('[data-filter-empty]', group.closest('section') || grid.parentElement);

      // Pastikan posisi relative & buat elemen sliding pill otomatis
      const barStyle = window.getComputedStyle(bar);
      if (barStyle.position === 'static') bar.style.position = 'relative';

      const pill = ensureChild(bar, 'span', 'jl-filter-pill');
      pill.setAttribute('aria-hidden', 'true');

      let runId = 0;

      const syncPillPosition = (activeBtn, smooth = true) => {
        if (!activeBtn) return;
        const x = activeBtn.offsetLeft;
        const y = activeBtn.offsetTop;
        const w = activeBtn.offsetWidth;
        const h = activeBtn.offsetHeight;

        if (!smooth || prefersReducedMotion()) {
          pill.style.transition = 'none';
        } else {
          pill.style.transition = '';
        }

        pill.style.width = `${w}px`;
        pill.style.height = `${h}px`;
        pill.style.transform = `translate3d(${x}px, ${y}px, 0)`;

        if (!smooth) {
          void pill.offsetWidth;
          pill.style.transition = '';
        }
      };

      // Tengahkan tombol aktif secara horizontal di mobile TANPA scroll vertikal halaman
      const centerButtonInBar = (btn) => {
        if (!btn || bar.scrollWidth <= bar.clientWidth + 4) return;
        const targetLeft = btn.offsetLeft - bar.clientWidth / 2 + btn.offsetWidth / 2;
        const maxLeft = bar.scrollWidth - bar.clientWidth;
        bar.scrollTo({
          left: clamp(targetLeft, 0, maxLeft),
          behavior: prefersReducedMotion() ? 'auto' : 'smooth',
        });
      };

      const updateScrollFadeEdges = () => {
        const overflow = bar.scrollWidth > bar.clientWidth + 4;
        bar.classList.toggle('is-scrollable', overflow);
        bar.classList.toggle('has-scroll-left', overflow && bar.scrollLeft > 6);
        bar.classList.toggle(
          'has-scroll-right',
          overflow && bar.scrollLeft < bar.scrollWidth - bar.clientWidth - 6
        );
      };

      const matchesCategory = (item, filterVal) => {
        const normalized = (filterVal || 'all').toLowerCase().trim();
        if (normalized === 'all' || normalized === 'semua') return true;
        const raw = (item.dataset.category || '').toLowerCase();
        return raw
          .split(/[,|]+/)
          .map((s) => s.trim())
          .includes(normalized);
      };

      const applyFilter = (btn, instant = false) => {
        const filterVal = btn.dataset.filter || 'semua';
        const labelText = (btn.dataset.label || btn.textContent || filterVal).trim();
        const myRunId = ++runId;

        buttons.forEach((b) => {
          const isActive = b === btn;
          b.classList.toggle('is-active', isActive);
          b.setAttribute('aria-pressed', String(isActive));
          b.setAttribute('aria-selected', String(isActive));
        });

        syncPillPosition(btn, !instant);
        centerButtonInBar(btn);

        const matched = items.filter((item) => matchesCategory(item, filterVal));
        const unmatched = items.filter((item) => !matched.includes(item));

        if (statusEl) {
          statusEl.textContent = `${labelText} · ${matched.length} item`;
          statusEl.dataset.activeCategory = filterVal;
        }

        if (emptyEl) {
          emptyEl.hidden = matched.length > 0;
        }

        if (instant || prefersReducedMotion()) {
          unmatched.forEach((el) => {
            el.hidden = true;
            el.classList.remove('is-filter-enter', 'is-filter-exit');
          });
          matched.forEach((el) => {
            el.hidden = false;
            el.classList.remove('is-filter-exit');
            el.classList.add('is-filter-enter');
          });
          return;
        }

        // Fase keluar yang halus
        items.forEach((el) => {
          if (!el.hidden) {
            el.classList.remove('is-filter-enter');
            el.classList.add('is-filter-exit');
          }
        });

        setTimeout(() => {
          if (myRunId !== runId) return; // cegah race condition saat user tap cepat

          unmatched.forEach((el) => {
            el.hidden = true;
            el.classList.remove('is-filter-exit', 'is-filter-enter');
          });

          matched.forEach((el, i) => {
            el.hidden = false;
            el.style.setProperty('--stagger-delay', `${Math.min(i * CONFIG.staggerStepMs, CONFIG.staggerCapMs)}ms`);
            el.classList.remove('is-filter-exit');
            void el.offsetWidth;
            el.classList.add('is-filter-enter');
          });
        }, CONFIG.filterExitMs);
      };

      buttons.forEach((btn) => {
        btn.addEventListener('click', () => {
          if (btn.classList.contains('is-active')) {
            centerButtonInBar(btn);
            return;
          }
          applyFilter(btn, false);
        });
      });

      bar.addEventListener('scroll', updateScrollFadeEdges, { passive: true });

      const recalc = () => {
        const active = buttons.find((b) => b.classList.contains('is-active')) || buttons[0];
        syncPillPosition(active, false);
        updateScrollFadeEdges();
      };

      if ('ResizeObserver' in window) {
        const ro = new ResizeObserver(debounce(recalc, 60));
        ro.observe(bar);
      } else {
        window.addEventListener('resize', debounce(recalc, 100), { passive: true });
      }

      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(recalc);
      }

      const initialBtn = buttons.find((b) => b.classList.contains('is-active')) || buttons[0];
      applyFilter(initialBtn, true);
      window.requestAnimationFrame(() => updateScrollFadeEdges());
    });
  }

  /* ==========================================================================
   * 5. SCROLL REVEAL STAGGER & ANIMASI ANGKA STATISTIK
   * ========================================================================== */
  function initScrollReveals() {
    const revealEls = qsa(
      '[data-reveal], .reveal, .fact-card, .journal-card, .aksi-card, .dest-card, .editorial-block'
    );

    if (revealEls.length) {
      if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
        revealEls.forEach((el) => el.classList.add('is-visible'));
      } else {
        // Beri stagger delay otomatis antar kartu yang bersebelahan
        const parentCounters = new WeakMap();
        revealEls.forEach((el) => {
          const parent = el.parentElement;
          const idx = parent ? (parentCounters.get(parent) || 0) : 0;
          if (parent) parentCounters.set(parent, idx + 1);
          const delay = Math.min(idx * CONFIG.staggerStepMs, CONFIG.staggerCapMs);
          if (!el.style.getPropertyValue('--reveal-delay')) {
            el.style.setProperty('--reveal-delay', `${delay}ms`);
          }
        });

        const io = new IntersectionObserver(
          (entries, obs) => {
            entries.forEach((entry) => {
              if (!entry.isIntersecting) return;
              entry.target.classList.add('is-visible');
              obs.unobserve(entry.target);
            });
          },
          {
            threshold: 0.12,
            rootMargin: '0px 0px -6% 0px',
          }
        );

        revealEls.forEach((el) => io.observe(el));
      }
    }

    // Animated counter angka fakta/statistik (contoh: data-count-to="120")
    const counters = qsa('[data-count-to]');
    if (counters.length && 'IntersectionObserver' in window) {
      const animateCount = (el) => {
        const target = parseFloat(el.dataset.countTo || '0');
        const decimals = parseInt(el.dataset.decimals || '0', 10);
        const suffix = el.dataset.suffix || '';
        const prefix = el.dataset.prefix || '';
        const duration = 1100;

        if (prefersReducedMotion()) {
          el.textContent = `${prefix}${target.toLocaleString('id-ID', {
            minimumFractionDigits: decimals,
            maximumFractionDigits: decimals,
          })}${suffix}`;
          return;
        }

        const start = performance.now();
        const step = (now) => {
          const t = clamp((now - start) / duration, 0, 1);
          // Ease-out expo ala animasi angka iOS
          const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
          const currentVal = target * eased;
          el.textContent = `${prefix}${currentVal.toLocaleString('id-ID', {
            minimumFractionDigits: decimals,
            maximumFractionDigits: decimals,
          })}${suffix}`;
          if (t < 1) window.requestAnimationFrame(step);
        };
        window.requestAnimationFrame(step);
      };

      const countIo = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            animateCount(entry.target);
            obs.unobserve(entry.target);
          });
        },
        { threshold: 0.45 }
      );
      counters.forEach((c) => countIo.observe(c));
    }
  }

  /* ==========================================================================
   * 6. APPLE GLASS 3D TILT + SPECULAR GLINT + TACTILE PRESS PHYSICS
   *    Berlaku pada kartu Tahukah Kamu, Jurnal, Aksi Nyata, Destinasi, Spotlight
   * ========================================================================== */
  function initAppleCardPhysics() {
    const cards = qsa(
      '[data-tilt], .fact-card, .journal-card, .aksi-card, .dest-card, .spotlight-thumb, .glass-card'
    );
    if (!cards.length) return;

    const enableTilt = isFinePointer() && !prefersReducedMotion();

    cards.forEach((card) => {
      // Tactile spring press di desktop & mobile
      card.addEventListener(
        'pointerdown',
        () => card.classList.add('is-pressed'),
        { passive: true }
      );
      ['pointerup', 'pointercancel', 'pointerleave'].forEach((ev) => {
        card.addEventListener(
          ev,
          () => card.classList.remove('is-pressed'),
          { passive: true }
        );
      });

      if (!enableTilt) return;

      let rect = null;
      let targetRx = 0;
      let targetRy = 0;
      let currentRx = 0;
      let currentRy = 0;
      let targetMx = 50;
      let targetMy = 50;
      let currentMx = 50;
      let currentMy = 50;
      let raf = null;

      const maxDeg = parseFloat(card.dataset.tiltMax || String(CONFIG.tiltMaxDeg));

      const render = () => {
        currentRx = lerp(currentRx, targetRx, CONFIG.tiltLerp);
        currentRy = lerp(currentRy, targetRy, CONFIG.tiltLerp);
        currentMx = lerp(currentMx, targetMx, CONFIG.tiltLerp * 1.4);
        currentMy = lerp(currentMy, targetMy, CONFIG.tiltLerp * 1.4);

        card.style.setProperty('--rx', `${currentRx.toFixed(2)}deg`);
        card.style.setProperty('--ry', `${currentRy.toFixed(2)}deg`);
        card.style.setProperty('--mx', `${currentMx.toFixed(1)}%`);
        card.style.setProperty('--my', `${currentMy.toFixed(1)}%`);

        const settled =
          Math.abs(targetRx - currentRx) < 0.04 &&
          Math.abs(targetRy - currentRy) < 0.04 &&
          Math.abs(targetMx - currentMx) < 0.15 &&
          Math.abs(targetMy - currentMy) < 0.15;

        if (!settled) {
          raf = window.requestAnimationFrame(render);
        } else {
          raf = null;
        }
      };

      const startLoop = () => {
        if (!raf) raf = window.requestAnimationFrame(render);
      };

      card.addEventListener('pointerenter', () => {
        rect = card.getBoundingClientRect();
        card.classList.add('is-tilting');
      });

      card.addEventListener('pointermove', (e) => {
        if (!rect) rect = card.getBoundingClientRect();
        const px = clamp((e.clientX - rect.left) / Math.max(rect.width, 1), 0, 1);
        const py = clamp((e.clientY - rect.top) / Math.max(rect.height, 1), 0, 1);

        targetRy = (px - 0.5) * 2 * maxDeg;
        targetRx = (0.5 - py) * 2 * maxDeg;
        targetMx = px * 100;
        targetMy = py * 100;
        startLoop();
      });

      card.addEventListener('pointerleave', () => {
        rect = null;
        targetRx = 0;
        targetRy = 0;
        targetMx = 50;
        targetMy = 50;
        card.classList.remove('is-tilting');
        startLoop();
      });
    });
  }

  /* ==========================================================================
   * 7. TAHUKAH KAMU — Flip / Expand Kartu Halus + Swipe Carousel
   * ========================================================================== */
  function initTahukahKamu() {
    // 7a. Kartu flip / accordion halus
    const factCards = qsa('[data-fact-card], .fact-card');
    factCards.forEach((card) => {
      const toggleFlip = (e) => {
        if (e && e.target.closest('a, [data-fact-ignore], button:not([data-fact-flip])')) {
          return;
        }
        const willFlip = !card.classList.contains('is-flipped');
        card.classList.toggle('is-flipped', willFlip);
        card.setAttribute('aria-expanded', String(willFlip));

        // Dukungan panel expand dengan transisi tinggi smooth
        const detail = qs('[data-fact-detail], .fact-detail', card);
        if (detail) {
          detail.style.maxHeight = willFlip ? `${detail.scrollHeight}px` : '0px';
        }
      };

      card.setAttribute('aria-expanded', String(card.classList.contains('is-flipped')));
      card.addEventListener('click', toggleFlip);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggleFlip(e);
        }
      });
    });

    // 7b. Track horizontal swipe/drag lembut (jika pakai carousel "Tahukah Kamu")
    qsa('[data-fact-track], .facts-track').forEach((track) => {
      const container = track.closest('[data-facts-section]') || track.parentElement;
      const dotsWrap = container ? qs('[data-fact-dots], .facts-dots', container) : null;
      const slides = Array.from(track.children);
      if (slides.length <= 1) return;

      let dots = [];
      if (dotsWrap) {
        dotsWrap.innerHTML = '';
        dots = slides.map((_, idx) => {
          const d = document.createElement('button');
          d.type = 'button';
          d.className = 'fact-dot';
          d.setAttribute('aria-label', `Fakta ${idx + 1} dari ${slides.length}`);
          d.addEventListener('click', () => {
            const targetSlide = slides[idx];
            track.scrollTo({
              left: targetSlide.offsetLeft - track.offsetLeft,
              behavior: prefersReducedMotion() ? 'auto' : 'smooth',
            });
          });
          dotsWrap.appendChild(d);
          return d;
        });
      }

      const updateActiveDot = () => {
        const center = track.scrollLeft + track.clientWidth / 2;
        let closestIdx = 0;
        let minDiff = Infinity;
        slides.forEach((s, idx) => {
          const sCenter = s.offsetLeft - track.offsetLeft + s.offsetWidth / 2;
          const diff = Math.abs(center - sCenter);
          if (diff < minDiff) {
            minDiff = diff;
            closestIdx = idx;
          }
        });

        slides.forEach((s, i) => s.classList.toggle('is-centered', i === closestIdx));
        dots.forEach((d, i) => d.classList.toggle('is-active', i === closestIdx));
      };

      track.addEventListener('scroll', debounce(updateActiveDot, 40), { passive: true });
      updateActiveDot();
    });
  }

  /* ==========================================================================
   * 8. MODAL / SHEET INFOGRAFIS & ARTIKEL (Apple Sheet Spring Transition)
   * ========================================================================== */
  function initGlassModals() {
    const modal = qs('[data-modal], #jl-modal, .jl-modal');
    if (!modal) return;

    const modalTitle = qs('[data-modal-title]', modal);
    const modalTag = qs('[data-modal-tag]', modal);
    const modalBody = qs('[data-modal-body]', modal);
    const modalImg = qs('[data-modal-img]', modal);
    let lastTrigger = null;

    const closeModal = () => {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('is-scroll-locked');
      if (lastTrigger && typeof lastTrigger.focus === 'function') {
        lastTrigger.focus();
      }
    };

    const openModalFromTrigger = (trigger) => {
      lastTrigger = trigger;
      const d = trigger.dataset;
      if (modalTitle && d.title) modalTitle.textContent = d.title;
      if (modalTag) modalTag.textContent = d.tag || d.category || 'JejakLestari Bali';
      if (modalBody && d.body) modalBody.textContent = d.body;
      if (modalImg) {
        if (d.img) {
          modalImg.src = d.img;
          modalImg.alt = d.title || 'Visual JejakLestari Bali';
          modalImg.hidden = false;
        } else {
          modalImg.hidden = true;
        }
      }

      modal.setAttribute('aria-hidden', 'false');
      void modal.offsetWidth;
      modal.classList.add('is-open');
      document.body.classList.add('is-scroll-locked');
    };

    document.addEventListener('click', (e) => {
      const opener = e.target.closest('[data-modal-open]');
      if (opener) {
        e.preventDefault();
        openModalFromTrigger(opener);
        return;
      }
      if (
        e.target.closest('[data-modal-close]') ||
        (e.target === modal && modal.classList.contains('is-open'))
      ) {
        closeModal();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('is-open')) {
        closeModal();
      }
    });
  }

  /* ==========================================================================
   * 9. SMOOTH ANCHOR SCROLL & TOMBOL BACK-TO-TOP (ala Love Bali kanan bawah)
   * ========================================================================== */
  function initSmoothAnchorsAndBackToTop() {
    const header = qs('[data-header], .site-header, header');
    const backBtn = qs('[data-back-to-top], .back-to-top');

    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const hash = link.getAttribute('href');
      if (!hash || hash === '#') return;

      const target = qs(hash);
      if (!target) return;

      e.preventDefault();
      const offset = header ? header.offsetHeight + 16 : 0;
      const top = Math.max(target.getBoundingClientRect().top + window.scrollY - offset, 0);

      window.scrollTo({
        top,
        behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      });
    });

    if (backBtn) {
      onScrollFrame((y) => {
        backBtn.classList.toggle('is-visible', y > CONFIG.backToTopThreshold);
      });

      backBtn.addEventListener('click', () => {
        window.scrollTo({
          top: 0,
          behavior: prefersReducedMotion() ? 'auto' : 'smooth',
        });
      });
    }
  }

  /* ==========================================================================
   * 10. HELPER & HOOK DATA OPSIONAL (aman walau data.js belum disambung)
   * ========================================================================== */
  function ensureChild(parent, tag, className) {
    let el = qs(`.${className}`, parent);
    if (!el) {
      el = document.createElement(tag);
      el.className = className;
      parent.appendChild(el);
    }
    return el;
  }

  function hydrateOptionalData() {
    // Jika data.js mengekspor window.JEJAK_DATA di tahap berikutnya,
    // hook ini siap mengisi atau menyegarkan konten dinamis tanpa error.
    if (window.JEJAK_DATA && typeof window.JEJAK_DATA.onReady === 'function') {
      window.JEJAK_DATA.onReady();
    }
  }

  /* ==========================================================================
   * BOOTSTRAP
   * ========================================================================== */
  function boot() {
    hydrateOptionalData();
    bindMasterScrollEngine();
    initHeaderAndTabs();
    initHeroSlider();
    initSpotlightShowcase();
    initSegmentedFilters();
    initScrollReveals();
    initAppleCardPhysics();
    initTahukahKamu();
    initGlassModals();
    initSmoothAnchorsAndBackToTop();
    document.documentElement.classList.add('jl-ready');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

  // Ekspor API ringan jika butuh re-init setelah render dinamis dari data.js
  window.JejakLestariApp = {
    refreshFilters: initSegmentedFilters,
    refreshReveals: initScrollReveals,
    refreshCards: initAppleCardPhysics,
    refreshFacts: initTahukahKamu,
  };
})();
