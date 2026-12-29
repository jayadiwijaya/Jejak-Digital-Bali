/* =========================================================
   JEJAKLESTARI BALI — INTERAKSI EDITORIAL SMOOTH (60FPS)
   Tanpa form, tanpa input user, tanpa backsound.
========================================================= */

const state = {
  activeCategory: "Semua",
  activeTabDD: Object.keys(DOS_DONTS_DATA)[0],
  factIndex: 0,
  factAnimating: false,
  slideIndex: 0,
  slidePaused: false,
  slideTimer: null,
  currentArticleId: null,
  ddAnimating: false,
  carousels: {}
};

/* =========================================================
   UTILITAS
========================================================= */
function escapeHTML(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

function pad2(num) {
  return String(num).padStart(2, "0");
}

let toastTimer = null;
function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2200);
}

async function copyText(text, successMessage = "Berhasil disalin") {
  try {
    await navigator.clipboard.writeText(text);
    showToast(successMessage);
  } catch {
    const temp = document.createElement("textarea");
    temp.value = text;
    document.body.appendChild(temp);
    temp.select();
    document.execCommand("copy");
    document.body.removeChild(temp);
    showToast(successMessage);
  }
}

function bindImageFallbacks(root = document) {
  root.querySelectorAll("img[data-fallback]").forEach((img) => {
    if (img.dataset.boundFallback === "1") return;
    img.dataset.boundFallback = "1";
    const apply = () => {
      if (img.dataset.fallbackApplied === "1") return;
      img.dataset.fallbackApplied = "1";
      img.src = img.dataset.fallback;
    };
    img.addEventListener("error", apply);
    if (img.complete && img.naturalWidth === 0) apply();
  });
}

/* =========================================================
   SLIDING INDICATOR HELPER (UNTUK TAB & FLOATING NAV)
========================================================= */
function moveIndicator(indicator, targetEl, immediate = false) {
  if (!indicator || !targetEl) return;
  if (immediate) indicator.style.transition = "none";
  indicator.style.width = `${targetEl.offsetWidth}px`;
  indicator.style.height = `${targetEl.offsetHeight}px`;
  indicator.style.transform = `translate3d(${targetEl.offsetLeft}px, ${targetEl.offsetTop}px, 0)`;
  if (immediate) {
    void indicator.offsetWidth;
    indicator.style.transition = "";
  }
}

/* =========================================================
   HERO SLIDESHOW
========================================================= */
function initHeroSlideshow() {
  const wrap = document.getElementById("hero-slideshow");
  const locationEl = document.getElementById("slideshow-location");
  const indexEl = document.getElementById("slideshow-index");
  const dotsWrap = document.getElementById("slideshow-dots");
  const progressBar = document.getElementById("slideshow-progress");
  const prevBtn = document.getElementById("slide-prev-btn");
  const nextBtn = document.getElementById("slide-next-btn");
  const toggleBtn = document.getElementById("slide-toggle-btn");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  wrap.innerHTML = HERO_SLIDES.map((s, idx) => `
    <img
      class="hero-slide ${idx === 0 ? "is-active" : ""}"
      src="${s.image}"
      data-fallback="${s.fallback}"
      alt="${escapeHTML(s.label)}"
      referrerpolicy="no-referrer"
    />
  `).join("");
  bindImageFallbacks(wrap);

  dotsWrap.innerHTML = HERO_SLIDES.map((s, idx) => `
    <button
      type="button"
      class="slideshow-dot ${idx === 0 ? "is-active" : ""}"
      aria-label="Tampilkan ${escapeHTML(s.label)}"
      data-slide-idx="${idx}"
    ></button>
  `).join("");

  const slideImgs = wrap.querySelectorAll(".hero-slide");
  const dots = dotsWrap.querySelectorAll(".slideshow-dot");

  function restartProgress() {
    progressBar.classList.remove("is-running", "is-paused");
    void progressBar.offsetWidth;
    if (!state.slidePaused && !reduceMotion) {
      progressBar.classList.add("is-running");
    }
  }

  function showSlide(nextIdx, animateCaption = true) {
    state.slideIndex = (nextIdx + HERO_SLIDES.length) % HERO_SLIDES.length;
    slideImgs.forEach((img, i) => img.classList.toggle("is-active", i === state.slideIndex));
    dots.forEach((dot, i) => dot.classList.toggle("is-active", i === state.slideIndex));
    indexEl.textContent = `${pad2(state.slideIndex + 1)} / ${pad2(HERO_SLIDES.length)}`;

    const nextLabel = HERO_SLIDES[state.slideIndex].label;
    if (!animateCaption) {
      locationEl.textContent = nextLabel;
    } else {
      locationEl.classList.add("is-changing");
      setTimeout(() => {
        locationEl.textContent = nextLabel;
        locationEl.classList.remove("is-changing");
      }, 220);
    }
    restartProgress();
  }

  function scheduleAuto() {
    clearInterval(state.slideTimer);
    if (state.slidePaused || reduceMotion) return;
    state.slideTimer = setInterval(() => showSlide(state.slideIndex + 1, true), 5600);
  }

  prevBtn.addEventListener("click", () => {
    showSlide(state.slideIndex - 1, true);
    scheduleAuto();
  });

  nextBtn.addEventListener("click", () => {
    showSlide(state.slideIndex + 1, true);
    scheduleAuto();
  });

  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      const target = Number(dot.dataset.slideIdx);
      if (target === state.slideIndex) return;
      showSlide(target, true);
      scheduleAuto();
    });
  });

  toggleBtn.addEventListener("click", () => {
    state.slidePaused = !state.slidePaused;
    toggleBtn.classList.toggle("is-paused", state.slidePaused);
    toggleBtn.setAttribute("aria-pressed", String(state.slidePaused));
    toggleBtn.setAttribute("aria-label", state.slidePaused ? "Putar slideshow" : "Jeda slideshow");
    if (state.slidePaused) {
      clearInterval(state.slideTimer);
      progressBar.classList.add("is-paused");
    } else {
      restartProgress();
      scheduleAuto();
    }
  });

  showSlide(0, false);
  scheduleAuto();
}

/* =========================================================
   REUSABLE CAROUSEL DENGAN CLEANUP (AMAN SAAT RE-FILTER)
========================================================= */
function setupCarousel({ key, trackId, prevId, nextId, dotsId, labelPrefix }) {
  if (state.carousels[key]) {
    state.carousels[key].abort();
  }
  const controller = new AbortController();
  state.carousels[key] = controller;
  const { signal } = controller;

  const track = document.getElementById(trackId);
  const prevBtn = document.getElementById(prevId);
  const nextBtn = document.getElementById(nextId);
  const dotsWrap = document.getElementById(dotsId);
  if (!track) return;

  const slides = Array.from(track.children);
  track.classList.toggle("is-single", slides.length === 1);

  if (dotsWrap) {
    dotsWrap.innerHTML = slides.length > 1
      ? slides.map((_, i) => `
          <button
            type="button"
            class="carousel-dot ${i === 0 ? "is-active" : ""}"
            aria-label="${escapeHTML(labelPrefix)} ${i + 1}"
            data-index="${i}"
          ></button>
        `).join("")
      : "";
  }

  const dots = dotsWrap ? Array.from(dotsWrap.querySelectorAll(".carousel-dot")) : [];

  const updateState = () => {
    const maxScroll = Math.max(track.scrollWidth - track.clientWidth, 0);
    if (prevBtn) prevBtn.disabled = slides.length <= 1 || track.scrollLeft <= 4;
    if (nextBtn) nextBtn.disabled = slides.length <= 1 || track.scrollLeft >= maxScroll - 4;

    if (dots.length > 0) {
      const origin = track.scrollLeft + track.offsetLeft;
      let activeIdx = 0;
      let bestDist = Infinity;
      slides.forEach((slide, i) => {
        const dist = Math.abs(slide.offsetLeft - origin);
        if (dist < bestDist) {
          bestDist = dist;
          activeIdx = i;
        }
      });
      if (maxScroll > 0 && track.scrollLeft >= maxScroll - 6) {
        activeIdx = slides.length - 1;
      }
      dots.forEach((d, i) => d.classList.toggle("is-active", i === activeIdx));
    }
  };

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      const firstSlide = slides[0];
      const step = firstSlide ? firstSlide.getBoundingClientRect().width + 16 : 300;
      track.scrollBy({ left: -step, behavior: "smooth" });
    }, { signal });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      const firstSlide = slides[0];
      const step = firstSlide ? firstSlide.getBoundingClientRect().width + 16 : 300;
      track.scrollBy({ left: step, behavior: "smooth" });
    }, { signal });
  }

  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      const target = slides[Number(dot.dataset.index)];
      if (!target) return;
      track.scrollTo({ left: target.offsetLeft - track.offsetLeft, behavior: "smooth" });
    }, { signal });
  });

  track.addEventListener("scroll", updateState, { passive: true, signal });
  window.addEventListener("resize", updateState, { signal });
  requestAnimationFrame(updateState);
}

/* =========================================================
   TRI HITA KARANA — 3D FLIP
========================================================= */
function renderHarmony() {
  const container = document.getElementById("harmony-grid");
  container.innerHTML = HARMONY_DATA.map((item) => `
    <div class="flip-card" tabindex="0" role="button" aria-pressed="false" aria-label="Putar kartu ${escapeHTML(item.title)}">
      <div class="flip-card__inner">
        <div class="flip-card__face harmony-face-front">
          <span class="harmony-num">${escapeHTML(item.num)}</span>
          <h3>${escapeHTML(item.title)}</h3>
          <p>${escapeHTML(item.summary)}</p>
          <span class="flip-hint">
            <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M21 12a9 9 0 1 1-2.64-6.36" />
              <path d="M21 3v6h-6" />
            </svg>
            <span>Klik untuk putar</span>
          </span>
        </div>

        <div class="flip-card__face flip-card__back harmony-face-back">
          <div>
            <p class="harmony-face-back__label">${escapeHTML(item.backLabel)}</p>
            <h4>${escapeHTML(item.backTitle)}</h4>
            <ul>${item.tips.map((tip) => `<li>${escapeHTML(tip)}</li>`).join("")}</ul>
          </div>
          <span class="flip-back-hint">&larr; Klik untuk kembali</span>
        </div>
      </div>
    </div>
  `).join("");

  container.querySelectorAll(".flip-card").forEach((card) => {
    const toggle = () => {
      const flipped = card.classList.toggle("is-flipped");
      card.setAttribute("aria-pressed", String(flipped));
    };
    card.addEventListener("click", toggle);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggle();
      }
    });
  });
}

/* =========================================================
   FOKUS WISATA BERETIKA
========================================================= */
function renderPillars() {
  const container = document.getElementById("pillars-grid");
  container.innerHTML = PILLARS_DATA.map((item) => `
    <article class="pillar-card" tabindex="0" role="button" data-category="${escapeHTML(item.category)}">
      <div class="pillar-card__icon" aria-hidden="true">${item.icon}</div>
      <h3>${escapeHTML(item.title)}</h3>
      <p>${escapeHTML(item.description)}</p>
      <span class="pillar-card__link">Saring Jurnal &rarr;</span>
    </article>
  `).join("");

  container.querySelectorAll(".pillar-card").forEach((card) => {
    const activate = () => {
      state.activeCategory = card.dataset.category;
      renderFilters();
      renderArticles(true);
      document.getElementById("jurnal").scrollIntoView({ behavior: "smooth" });
    };
    card.addEventListener("click", activate);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        activate();
      }
    });
  });
}

/* =========================================================
   DESTINASI — HORIZONTAL CAROUSEL + 3D FLIP
========================================================= */
function downloadDestinationICS(dest) {
  const nextWeek = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
  const y = nextWeek.getFullYear();
  const m = pad2(nextWeek.getMonth() + 1);
  const d = pad2(nextWeek.getDate());

  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//JejakLestari Bali//Panduan//ID",
    "BEGIN:VEVENT",
    `UID:${dest.id}@jejaklestari-bali`,
    `DTSTART:${y}${m}${d}T080000`,
    `DTEND:${y}${m}${d}T103000`,
    `SUMMARY:Kunjungan Lestari - ${dest.name}`,
    `LOCATION:${dest.name}, ${dest.area}`,
    `DESCRIPTION:${dest.description} | Panduan: ${dest.dressCode}`,
    "END:VEVENT",
    "END:VCALENDAR"
  ].join("\r\n");

  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `jejaklestari-${dest.id}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
  showToast(`Jadwal ${dest.name} diunduh (.ics)`);
}

function renderDestinations() {
  const track = document.getElementById("destinations-track");
  track.innerHTML = DESTINATIONS_DATA.map((dest) => `
    <div class="carousel-slide">
      <div class="flip-card" data-dest-card="${escapeHTML(dest.id)}">
        <div class="flip-card__inner">
          <article class="flip-card__face dest-front">
            <div class="card__media">
              <img
                src="${dest.image}"
                data-fallback="${dest.fallbackArt}"
                alt="${escapeHTML(dest.name)}"
                loading="lazy"
                referrerpolicy="no-referrer"
              />
              <span class="card__tag">${escapeHTML(dest.tag)}</span>
            </div>
            <div class="card__body">
              <div class="card__meta"><span>${escapeHTML(dest.area)}</span></div>
              <h3 class="card__title">${escapeHTML(dest.name)}</h3>
              <p class="card__desc">${escapeHTML(dest.description)}</p>
              <div class="card__actions">
                <button type="button" class="btn btn--primary btn--sm">Putar Info</button>
                <a class="btn btn--outline btn--sm js-stop-flip" href="${dest.mapsUrl}" target="_blank" rel="noopener noreferrer">Maps</a>
              </div>
            </div>
          </article>

          <article class="flip-card__face flip-card__back dest-back">
            <div>
              <div class="dest-back__top">
                <div>
                  <p class="dest-back__eyebrow">Panduan Lokasi</p>
                  <h3 class="dest-back__title">${escapeHTML(dest.name)}</h3>
                </div>
                <button type="button" class="flip-close-btn" aria-label="Kembali ke foto ${escapeHTML(dest.name)}">&#8634;</button>
              </div>
              <ul class="dest-info-list">
                <li><strong>Etika &amp; Pakaian</strong>${escapeHTML(dest.dressCode)}</li>
                <li><strong>Waktu Ideal</strong>${escapeHTML(dest.bestTime)}</li>
                <li><strong>Keunggulan</strong>${escapeHTML(dest.highlight)}</li>
              </ul>
              <p class="dest-credit">${escapeHTML(dest.credit)}</p>
            </div>
            <div class="card__actions">
              <a class="btn btn--light btn--sm js-stop-flip" href="${dest.mapsUrl}" target="_blank" rel="noopener noreferrer">Buka Maps</a>
              <button type="button" class="btn btn--ghost-light btn--sm js-save-ics js-stop-flip" data-id="${escapeHTML(dest.id)}">Simpan .ics</button>
            </div>
          </article>
        </div>
      </div>
    </div>
  `).join("");

  bindImageFallbacks(track);

  track.querySelectorAll(".flip-card").forEach((card) => {
    card.addEventListener("click", (e) => {
      if (e.target.closest(".js-stop-flip")) return;
      card.classList.toggle("is-flipped");
    });
  });

  track.querySelectorAll(".js-save-ics").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const dest = DESTINATIONS_DATA.find((d) => d.id === btn.dataset.id);
      if (dest) downloadDestinationICS(dest);
    });
  });

  setupCarousel({
    key: "dest",
    trackId: "destinations-track",
    prevId: "dest-prev",
    nextId: "dest-next",
    dotsId: "dest-dots",
    labelPrefix: "Destinasi"
  });
}

/* =========================================================
   ATLAS DAMPAK: RING SVG 2×2, DO'S & DON'TS SMOOTH, DEK FAKTA
========================================================= */
function renderInfographicRings() {
  const container = document.getElementById("infographic-rings");
  const radius = 48;
  const circumference = 2 * Math.PI * radius;

  container.innerHTML = INFOGRAPHIC_RINGS.map((item) => `
    <article class="ring-card">
      <div class="ring-svg-wrap">
        <svg class="ring-svg" viewBox="0 0 116 116" aria-hidden="true">
          <circle class="ring-bg" cx="58" cy="58" r="${radius}" />
          <circle
            class="ring-fg"
            cx="58"
            cy="58"
            r="${radius}"
            stroke="${item.color}"
            stroke-dasharray="${circumference.toFixed(2)}"
            stroke-dashoffset="${circumference.toFixed(2)}"
            data-target-offset="${(circumference * (1 - item.progress / 100)).toFixed(2)}"
          />
        </svg>
        <div class="ring-center">
          <strong>${escapeHTML(item.main)}</strong>
          <span>${escapeHTML(item.unit)}</span>
        </div>
      </div>
      <h3>${escapeHTML(item.title)}</h3>
      <p>${escapeHTML(item.desc)}</p>
    </article>
  `).join("");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        container.querySelectorAll(".ring-fg").forEach((circle, idx) => {
          setTimeout(() => {
            circle.style.strokeDashoffset = circle.dataset.targetOffset;
          }, idx * 110);
        });
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.2 }
  );

  observer.observe(container);
}

function renderDosDonts() {
  const tabsWrap = document.getElementById("dd-tabs");
  const indicator = document.getElementById("dd-tab-indicator");
  const stage = document.querySelector(".dd-stage");
  const contentWrap = document.getElementById("dd-content");
  const keys = Object.keys(DOS_DONTS_DATA);

  keys.forEach((k) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `dd-tab ${state.activeTabDD === k ? "is-active" : ""}`;
    btn.setAttribute("role", "tab");
    btn.setAttribute("aria-selected", String(state.activeTabDD === k));
    btn.dataset.ddKey = k;
    btn.textContent = k;
    tabsWrap.appendChild(btn);
  });

  const tabs = Array.from(tabsWrap.querySelectorAll(".dd-tab"));

  const buildHTML = (key) => {
    const data = DOS_DONTS_DATA[key];
    return `
      <div class="dd-box dd-box--do">
        <h4 class="dd-box__title"><span>&#10003;</span> Dianjurkan (Do's)</h4>
        <ul>${data.dos.map((d) => `<li><span class="dd-marker">&#10003;</span><span>${escapeHTML(d)}</span></li>`).join("")}</ul>
      </div>
      <div class="dd-box dd-box--dont">
        <h4 class="dd-box__title"><span>&times;</span> Hindari (Don'ts)</h4>
        <ul>${data.donts.map((d) => `<li><span class="dd-marker">&times;</span><span>${escapeHTML(d)}</span></li>`).join("")}</ul>
      </div>
    `;
  };

  const syncTabIndicator = (immediate = false) => {
    const active = tabs.find((b) => b.dataset.ddKey === state.activeTabDD);
    if (active) moveIndicator(indicator, active, immediate);
  };

  const switchTab = (nextKey) => {
    if (nextKey === state.activeTabDD || state.ddAnimating) return;
    state.ddAnimating = true;
    state.activeTabDD = nextKey;

    tabs.forEach((b) => {
      const isActive = b.dataset.ddKey === nextKey;
      b.classList.toggle("is-active", isActive);
      b.setAttribute("aria-selected", String(isActive));
    });
    syncTabIndicator(false);

    const startHeight = contentWrap.offsetHeight;
    stage.style.height = `${startHeight}px`;
    contentWrap.classList.add("is-leaving");

    setTimeout(() => {
      contentWrap.innerHTML = buildHTML(nextKey);
      const nextHeight = contentWrap.scrollHeight;
      requestAnimationFrame(() => {
        stage.style.height = `${nextHeight}px`;
        contentWrap.classList.remove("is-leaving");
      });
      setTimeout(() => {
        stage.style.height = "";
        state.ddAnimating = false;
      }, 420);
    }, 200);
  };

  tabs.forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.ddKey));
  });

  contentWrap.innerHTML = buildHTML(state.activeTabDD);
  requestAnimationFrame(() => syncTabIndicator(true));
  window.addEventListener("resize", () => syncTabIndicator(true));
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => syncTabIndicator(true));
  }
}

function initFactDeck() {
  const stage = document.getElementById("fact-deck-stage");
  const cardEl = document.getElementById("fact-card");
  const counterEl = document.getElementById("fact-counter");
  const dotsWrap = document.getElementById("fact-dots");
  const prevBtn = document.getElementById("fact-prev-btn");
  const nextBtn = document.getElementById("fact-next-btn");
  const shuffleBtn = document.getElementById("fact-shuffle-btn");

  dotsWrap.innerHTML = FACTS_DATA.map((_, i) => `
    <button type="button" class="carousel-dot ${i === 0 ? "is-active" : ""}" aria-label="Fakta ${i + 1}" data-fact-idx="${i}"></button>
  `).join("");
  const dots = dotsWrap.querySelectorAll(".carousel-dot");

  function fillFact(idx) {
    const f = FACTS_DATA[idx];
    cardEl.innerHTML = `
      <span class="fact-label">${escapeHTML(f.label)}</span>
      <h4>${escapeHTML(f.title)}</h4>
      <p>${escapeHTML(f.text)}</p>
    `;
    counterEl.textContent = `${pad2(idx + 1)} / ${pad2(FACTS_DATA.length)}`;
    dots.forEach((d, i) => d.classList.toggle("is-active", i === idx));
  }

  function transitionFact(nextIdx, direction = "next") {
    if (state.factAnimating || nextIdx === state.factIndex) return;
    state.factAnimating = true;

    const exitClass = `is-exit-${direction}`;
    const enterClass = `is-enter-${direction}`;

    cardEl.classList.add(exitClass);

    setTimeout(() => {
      state.factIndex = (nextIdx + FACTS_DATA.length) % FACTS_DATA.length;
      cardEl.style.transition = "none";
      cardEl.classList.remove(exitClass);
      cardEl.classList.add(enterClass);
      fillFact(state.factIndex);

      void cardEl.offsetWidth;
      cardEl.style.transition = "";
      cardEl.classList.remove(enterClass);

      setTimeout(() => {
        state.factAnimating = false;
      }, 380);
    }, 220);
  }

  prevBtn.addEventListener("click", () => {
    transitionFact(state.factIndex - 1, "prev");
  });

  nextBtn.addEventListener("click", () => {
    transitionFact(state.factIndex + 1, "next");
  });

  shuffleBtn.addEventListener("click", () => {
    let next = state.factIndex;
    while (next === state.factIndex && FACTS_DATA.length > 1) {
      next = Math.floor(Math.random() * FACTS_DATA.length);
    }
    transitionFact(next, "shuffle");
  });

  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      const target = Number(dot.dataset.factIdx);
      transitionFact(target, target > state.factIndex ? "next" : "prev");
    });
  });

  /* Dukungan swipe jari/pointer */
  let pointerStartX = null;
  stage.addEventListener("pointerdown", (e) => {
    pointerStartX = e.clientX;
  });

  stage.addEventListener("pointerup", (e) => {
    if (pointerStartX === null) return;
    const dx = e.clientX - pointerStartX;
    pointerStartX = null;
    if (Math.abs(dx) < 42) return;
    if (dx < 0) transitionFact(state.factIndex + 1, "next");
    else transitionFact(state.factIndex - 1, "prev");
  });

  stage.addEventListener("pointercancel", () => {
    pointerStartX = null;
  });

  fillFact(0);
}

/* =========================================================
   TIMELINE (GRID-ROWS SMOOTH ACCORDION)
========================================================= */
function renderTimeline() {
  const container = document.getElementById("timeline-list");
  container.innerHTML = TIMELINE_DATA.map((item, idx) => `
    <article class="timeline-item ${idx === 0 ? "is-active" : ""}" tabindex="0" role="button" aria-expanded="${idx === 0}">
      <div class="timeline-item__dot" aria-hidden="true">${escapeHTML(item.step)}</div>
      <p class="timeline-item__phase">${escapeHTML(item.phase)}</p>
      <h3>${escapeHTML(item.title)}</h3>
      <p>${escapeHTML(item.description)}</p>
      <div class="timeline-item__extra-wrap">
        <div class="timeline-item__extra-inner">
          <div class="timeline-item__extra">${escapeHTML(item.extra)}</div>
        </div>
      </div>
    </article>
  `).join("");

  const items = container.querySelectorAll(".timeline-item");
  items.forEach((el) => {
    const toggle = () => {
      const willOpen = !el.classList.contains("is-active");
      items.forEach((other) => {
        other.classList.remove("is-active");
        other.setAttribute("aria-expanded", "false");
      });
      if (willOpen) {
        el.classList.add("is-active");
        el.setAttribute("aria-expanded", "true");
      }
    };
    el.addEventListener("click", toggle);
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggle();
      }
    });
  });
}

/* =========================================================
   JURNAL & AKSI NYATA (FILTER + HORIZONTAL CAROUSEL)
========================================================= */
function renderFilters() {
  const container = document.getElementById("category-filters");
  container.innerHTML = CATEGORIES.map((cat) => `
    <button
      type="button"
      class="filter-tab ${state.activeCategory === cat ? "is-active" : ""}"
      role="tab"
      aria-selected="${state.activeCategory === cat}"
      data-category="${escapeHTML(cat)}"
    >${escapeHTML(cat)}</button>
  `).join("");

  container.querySelectorAll(".filter-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      if (tab.dataset.category === state.activeCategory) return;
      state.activeCategory = tab.dataset.category;
      renderFilters();
      renderArticles(true);
    });
  });
}

function renderArticles(resetScroll = false) {
  const track = document.getElementById("articles-track");
  const list = state.activeCategory === "Semua"
    ? ARTICLES_DATA
    : ARTICLES_DATA.filter((a) => a.category === state.activeCategory);

  track.style.opacity = "0";
  track.style.transform = "translateY(6px)";

  const populate = () => {
    track.innerHTML = list.map((article) => `
      <div class="carousel-slide">
        <article class="card">
          <div class="card__media">
            <img
              src="${article.image}"
              data-fallback="${article.fallbackArt}"
              alt="${escapeHTML(article.title)}"
              loading="lazy"
              referrerpolicy="no-referrer"
            />
            <span class="card__tag">${escapeHTML(article.tag)}</span>
          </div>
          <div class="card__body">
            <div class="card__meta">
              <span>${escapeHTML(article.category)}</span>
              <span>&middot;</span>
              <span>${escapeHTML(article.readTime)}</span>
            </div>
            <h3 class="card__title">${escapeHTML(article.title)}</h3>
            <p class="card__desc card__excerpt">${escapeHTML(article.excerpt)}</p>
            <div class="card__actions">
              <button type="button" class="btn btn--outline btn--sm js-read-article" data-id="${escapeHTML(article.id)}">
                Baca Artikel &rarr;
              </button>
            </div>
          </div>
        </article>
      </div>
    `).join("");

    bindImageFallbacks(track);
    track.querySelectorAll(".js-read-article").forEach((btn) => {
      btn.addEventListener("click", () => openArticleModal(btn.dataset.id));
    });

    if (resetScroll) track.scrollLeft = 0;

    setupCarousel({
      key: "articles",
      trackId: "articles-track",
      prevId: "articles-prev",
      nextId: "articles-next",
      dotsId: "articles-dots",
      labelPrefix: "Artikel"
    });

    requestAnimationFrame(() => {
      track.style.transition = "opacity 0.35s ease, transform 0.45s cubic-bezier(0.16, 1, 0.3, 1)";
      track.style.opacity = "1";
      track.style.transform = "translateY(0)";
    });
  };

  if (resetScroll) setTimeout(populate, 140);
  else populate();
}

/* =========================================================
   MODAL BACA ARTIKEL
========================================================= */
function openArticleModal(articleId) {
  const index = ARTICLES_DATA.findIndex((a) => a.id === articleId);
  if (index === -1) return;

  const article = ARTICLES_DATA[index];
  state.currentArticleId = article.id;

  const modal = document.getElementById("article-modal");
  const modalImg = document.getElementById("modal-art");
  modalImg.dataset.fallbackApplied = "0";
  modalImg.dataset.fallback = article.fallbackArt;
  modalImg.src = article.image;
  modalImg.alt = article.title;
  bindImageFallbacks(modal);

  document.getElementById("modal-credit").textContent = article.credit;
  document.getElementById("modal-meta").textContent = `${article.category} · ${article.readTime}`;
  document.getElementById("modal-title").textContent = article.title;
  document.getElementById("modal-source").textContent = `Referensi: ${article.source}`;
  document.getElementById("modal-body").innerHTML = article.bodyHtml;

  const prevBtn = document.getElementById("modal-prev-btn");
  const nextBtn = document.getElementById("modal-next-btn");
  prevBtn.disabled = index === 0;
  nextBtn.disabled = index === ARTICLES_DATA.length - 1;
  prevBtn.dataset.target = index > 0 ? ARTICLES_DATA[index - 1].id : "";
  nextBtn.dataset.target = index < ARTICLES_DATA.length - 1 ? ARTICLES_DATA[index + 1].id : "";

  modal.hidden = false;
  document.body.classList.add("modal-open");
  requestAnimationFrame(() => modal.classList.add("is-open"));
  modal.querySelector(".modal__panel").scrollTop = 0;
}

function closeArticleModal() {
  const modal = document.getElementById("article-modal");
  if (modal.hidden) return;
  modal.classList.remove("is-open");
  document.body.classList.remove("modal-open");
  setTimeout(() => {
    if (!modal.classList.contains("is-open")) {
      modal.hidden = true;
      state.currentArticleId = null;
    }
  }, 300);
}

function initModal() {
  document.getElementById("modal-close-btn").addEventListener("click", closeArticleModal);
  document.getElementById("modal-backdrop").addEventListener("click", closeArticleModal);

  document.getElementById("modal-copy-btn").addEventListener("click", () => {
    const article = ARTICLES_DATA.find((a) => a.id === state.currentArticleId);
    if (!article) return;
    copyText(
      `${article.title}\n${article.excerpt}\n(${article.source} — JejakLestari Bali)`,
      "Ringkasan artikel disalin"
    );
  });

  document.getElementById("modal-prev-btn").addEventListener("click", (e) => {
    if (e.currentTarget.dataset.target) openArticleModal(e.currentTarget.dataset.target);
  });

  document.getElementById("modal-next-btn").addEventListener("click", (e) => {
    if (e.currentTarget.dataset.target) openArticleModal(e.currentTarget.dataset.target);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeArticleModal();
  });
}

/* =========================================================
   KONTAK RESMI & DIREKTORI (HORIZONTAL CAROUSEL)
========================================================= */
function renderContacts() {
  const track = document.getElementById("contacts-track");
  track.innerHTML = CONTACTS_DATA.map((item) => `
    <div class="carousel-slide">
      <article class="card contact-card">
        <div class="contact-card__head">
          <div class="contact-card__icon" aria-hidden="true">${item.icon}</div>
          <span class="contact-card__type">${escapeHTML(item.type)}</span>
        </div>
        <h3 class="card__title">${escapeHTML(item.title)}</h3>
        <p class="card__desc">${escapeHTML(item.description)}</p>
        <div class="contact-card__value">${escapeHTML(item.value)}</div>
        <div class="card__actions">
          <button
            type="button"
            class="btn btn--primary btn--sm js-copy-contact"
            data-label="${escapeHTML(item.copyLabel)}"
            data-value="${escapeHTML(item.value)}"
          >${escapeHTML(item.copyLabel)}</button>
          <a class="btn btn--outline btn--sm" href="${item.linkUrl}" target="_blank" rel="noopener noreferrer">
            ${escapeHTML(item.linkLabel)}
          </a>
        </div>
      </article>
    </div>
  `).join("");

  track.querySelectorAll(".js-copy-contact").forEach((btn) => {
    btn.addEventListener("click", () => {
      copyText(btn.dataset.value, `Disalin: ${btn.dataset.value}`);
      btn.textContent = "Disalin";
      btn.classList.add("is-copied");
      setTimeout(() => {
        btn.textContent = btn.dataset.label;
        btn.classList.remove("is-copied");
      }, 1500);
    });
  });

  setupCarousel({
    key: "contacts",
    trackId: "contacts-track",
    prevId: "contacts-prev",
    nextId: "contacts-next",
    dotsId: "contacts-dots",
    labelPrefix: "Kontak"
  });
}

/* =========================================================
   SCROLL PROGRESS, TIMELINE FILL, REVEAL & SLIDING NAV
========================================================= */
function initScrollEffects() {
  const topBar = document.getElementById("scroll-progress-bar");
  const timelineWrap = document.querySelector(".timeline");
  const timelineFill = document.getElementById("timeline-progress");

  let ticking = false;
  const updateProgress = () => {
    const scrollTop = window.scrollY;
    const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
    if (topBar) {
      topBar.style.transform = `scaleX(${Math.min(Math.max(scrollTop / maxScroll, 0), 1)})`;
    }
    if (timelineWrap && timelineFill) {
      const rect = timelineWrap.getBoundingClientRect();
      const raw = (window.innerHeight * 0.72 - rect.top) / Math.max(rect.height, 1);
      timelineFill.style.transform = `scaleY(${Math.min(Math.max(raw, 0), 1)})`;
    }
    ticking = false;
  };

  window.addEventListener("scroll", () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(updateProgress);
    }
  }, { passive: true });
  updateProgress();

  /* Reveal halus */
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

  /* Navigasi bawah dengan sliding capsule indicator */
  const navItems = Array.from(document.querySelectorAll(".floating-nav__item"));
  const navIndicator = document.getElementById("nav-indicator");
  const watchedIds = ["filosofi", "destinasi", "infografis", "jurnal", "kontak"];

  const setActiveNav = (id, immediate = false) => {
    let activeEl = null;
    navItems.forEach((link) => {
      const match = link.dataset.section === id;
      link.classList.toggle("is-active", match);
      if (match) activeEl = link;
    });
    if (activeEl) moveIndicator(navIndicator, activeEl, immediate);
  };

  requestAnimationFrame(() => setActiveNav("filosofi", true));
  window.addEventListener("resize", () => {
    const current = navItems.find((l) => l.classList.contains("is-active"));
    if (current) moveIndicator(navIndicator, current, true);
  });
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      const current = navItems.find((l) => l.classList.contains("is-active"));
      if (current) moveIndicator(navIndicator, current, true);
    });
  }

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveNav(entry.target.id, false);
        }
      });
    },
    { rootMargin: "-35% 0px -50% 0px" }
  );

  watchedIds.forEach((id) => {
    const el = document.getElementById(id);
    if (el) sectionObserver.observe(el);
  });
}

/* =========================================================
   MULAI
========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  initHeroSlideshow();
  renderHarmony();
  renderPillars();
  renderDestinations();
  renderInfographicRings();
  renderDosDonts();
  initFactDeck();
  renderTimeline();
  renderFilters();
  renderArticles(false);
  initModal();
  renderContacts();
  initScrollEffects();
});
