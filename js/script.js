/* =========================================================
   JEJAKLESTARI BALI — INTERAKSI INFOGRAFIS PURE FRONTEND
   Tanpa form, tanpa input teks, dan tanpa penyimpanan server.
========================================================= */

const state = {
  activeCategory: "Semua",
  activeTabDD: Object.keys(DOS_DONTS_DATA)[0],
  factIndex: 0,
  slideIndex: 0,
  slidePaused: false,
  slideTimer: null,
  currentArticleId: null,
  audioCtx: null,
  audioGain: null,
  isPlaying: false
};

/* =========================================================
   UTILITAS UMUM
========================================================= */
function escapeHTML(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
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

async function copyText(text, successMessage = "Berhasil disalin!") {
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

function initRippleEffect() {
  document.addEventListener("click", (e) => {
    const target = e.target.closest(".ripple-target");
    if (!target) return;
    const rect = target.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const circle = document.createElement("span");
    circle.className = "ripple-circle";
    circle.style.width = `${size}px`;
    circle.style.height = `${size}px`;
    circle.style.left = `${e.clientX - rect.left - size / 2}px`;
    circle.style.top = `${e.clientY - rect.top - size / 2}px`;
    target.appendChild(circle);
    circle.addEventListener("animationend", () => circle.remove());
  });
}

function bindTiltCards(root = document) {
  if (!window.matchMedia("(pointer: fine)").matches) return;
  root.querySelectorAll(".tilt-card").forEach((card) => {
    if (card.dataset.tiltBound === "1") return;
    card.dataset.tiltBound = "1";
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      const rotateY = (x - 0.5) * 8;
      const rotateX = (0.5 - y) * 8;
      card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    });
    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });
}

function animateCounter(el, targetValue, duration = 850) {
  if (!el) return;
  const startTime = performance.now();
  const step = (now) => {
    const progress = Math.min((now - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(eased * targetValue);
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/* =========================================================
   HERO SLIDESHOW OTOMATIS + KONTROL
========================================================= */
function initHeroSlideshow() {
  const wrap = document.getElementById("hero-slideshow");
  const locationEl = document.getElementById("slideshow-location");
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

  function showSlide(nextIdx) {
    state.slideIndex = (nextIdx + HERO_SLIDES.length) % HERO_SLIDES.length;
    slideImgs.forEach((img, i) => img.classList.toggle("is-active", i === state.slideIndex));
    dots.forEach((dot, i) => dot.classList.toggle("is-active", i === state.slideIndex));
    locationEl.textContent = HERO_SLIDES[state.slideIndex].label;
    restartProgress();
  }

  function scheduleAuto() {
    clearInterval(state.slideTimer);
    if (state.slidePaused || reduceMotion) return;
    state.slideTimer = setInterval(() => showSlide(state.slideIndex + 1), 5200);
  }

  prevBtn.addEventListener("click", () => {
    showSlide(state.slideIndex - 1);
    scheduleAuto();
  });

  nextBtn.addEventListener("click", () => {
    showSlide(state.slideIndex + 1);
    scheduleAuto();
  });

  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      showSlide(Number(dot.dataset.slideIdx));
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

  animateCounter(document.getElementById("stat-articles"), ARTICLES_DATA.length, 800);
  animateCounter(document.getElementById("stat-destinations"), DESTINATIONS_DATA.length, 900);
  animateCounter(document.getElementById("stat-facts"), FACTS_DATA.length, 750);

  showSlide(0);
  scheduleAuto();
}

/* =========================================================
   HORIZONTAL SCROLL CAROUSEL HELPER
========================================================= */
function initCarousel({ trackId, prevId, nextId, dotsId, labelPrefix }) {
  const track = document.getElementById(trackId);
  const prevBtn = document.getElementById(prevId);
  const nextBtn = document.getElementById(nextId);
  const dotsWrap = document.getElementById(dotsId);
  if (!track) return;

  const slides = Array.from(track.children);
  if (slides.length === 0) return;

  if (dotsWrap) {
    dotsWrap.innerHTML = slides.map((_, i) => `
      <button type="button" class="carousel-dot ${i === 0 ? "is-active" : ""}" aria-label="${escapeHTML(labelPrefix)} ${i + 1}" data-index="${i}"></button>
    `).join("");
  }

  const dots = dotsWrap ? Array.from(dotsWrap.querySelectorAll(".carousel-dot")) : [];

  const updateState = () => {
    const maxScroll = track.scrollWidth - track.clientWidth;
    if (prevBtn) prevBtn.disabled = track.scrollLeft <= 4;
    if (nextBtn) nextBtn.disabled = track.scrollLeft >= maxScroll - 4;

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
      if (track.scrollLeft >= maxScroll - 6) activeIdx = slides.length - 1;
      dots.forEach((d, i) => d.classList.toggle("is-active", i === activeIdx));
    }
  };

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      const step = Math.max(track.clientWidth * 0.8, 260);
      track.scrollBy({ left: -step, behavior: "smooth" });
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      const step = Math.max(track.clientWidth * 0.8, 260);
      track.scrollBy({ left: step, behavior: "smooth" });
    });
  }

  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      const idx = Number(dot.dataset.index);
      const target = slides[idx];
      if (!target) return;
      track.scrollTo({ left: target.offsetLeft - track.offsetLeft, behavior: "smooth" });
    });
  });

  track.addEventListener("scroll", updateState, { passive: true });
  window.addEventListener("resize", updateState);
  updateState();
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
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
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
          <span class="flip-back-hint">&#8634; Klik untuk kembali</span>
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
   PILAR WISATA — TILT + SPIN ICON
========================================================= */
function renderPillars() {
  const container = document.getElementById("pillars-grid");
  container.innerHTML = PILLARS_DATA.map((item) => `
    <article class="pillar-card tilt-card ripple-target" tabindex="0" role="button" data-category="${escapeHTML(item.category)}">
      <div class="pillar-card__icon" aria-hidden="true">${item.icon}</div>
      <h3>${escapeHTML(item.title)}</h3>
      <p>${escapeHTML(item.description)}</p>
      <span class="pillar-card__link">Saring Artikel &rarr;</span>
    </article>
  `).join("");

  bindTiltCards(container);

  container.querySelectorAll(".pillar-card").forEach((card) => {
    const activate = () => {
      card.classList.remove("is-spinning");
      void card.offsetWidth;
      card.classList.add("is-spinning");
      state.activeCategory = card.dataset.category;
      renderFilters();
      renderArticles();
      setTimeout(() => {
        document.getElementById("jurnal").scrollIntoView({ behavior: "smooth" });
      }, 240);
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
  const now = new Date();
  const nextWeek = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
  const yyyy = nextWeek.getFullYear();
  const mm = String(nextWeek.getMonth() + 1).padStart(2, "0");
  const dd = String(nextWeek.getDate()).padStart(2, "0");

  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//JejakLestari Bali//Panduan//ID",
    "BEGIN:VEVENT",
    `UID:${dest.id}@jejaklestari-bali`,
    `DTSTART:${yyyy}${mm}${dd}T080000`,
    `DTEND:${yyyy}${mm}${dd}T103000`,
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
              <span class="card__badge">${escapeHTML(dest.badge)}</span>
            </div>
            <div class="card__body">
              <div class="card__meta"><span>${escapeHTML(dest.area)}</span></div>
              <h3 class="card__title">${escapeHTML(dest.name)}</h3>
              <p class="card__desc">${escapeHTML(dest.description)}</p>
              <div class="card__actions">
                <button type="button" class="btn btn--primary btn--pill btn--sm ripple-target">
                  Putar Info &#8635;
                </button>
                <a class="btn btn--outline btn--pill btn--sm ripple-target js-stop-flip" href="${dest.mapsUrl}" target="_blank" rel="noopener noreferrer">
                  Maps
                </a>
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
                <li><strong>Keunggulan Lestari</strong>${escapeHTML(dest.highlight)}</li>
              </ul>
              <p class="dest-credit">${escapeHTML(dest.credit)}</p>
            </div>
            <div class="card__actions">
              <a class="btn btn--light btn--pill btn--sm ripple-target js-stop-flip" href="${dest.mapsUrl}" target="_blank" rel="noopener noreferrer">
                Buka Maps
              </a>
              <button type="button" class="btn btn--glass btn--pill btn--sm ripple-target js-save-ics js-stop-flip" data-id="${escapeHTML(dest.id)}">
                Simpan .ics
              </button>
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

  initCarousel({
    trackId: "destinations-track",
    prevId: "dest-prev",
    nextId: "dest-next",
    dotsId: "dest-dots",
    labelPrefix: "Lihat destinasi"
  });
}

/* =========================================================
   ATLAS DAMPAK: RING SVG, DO'S & DON'TS, & DEK FAKTA
========================================================= */
function renderInfographicRings() {
  const container = document.getElementById("infographic-rings");
  const radius = 36;
  const circumference = 2 * Math.PI * radius;

  container.innerHTML = INFOGRAPHIC_RINGS.map((item) => `
    <article class="ring-card">
      <div class="ring-svg-wrap">
        <svg class="ring-svg" viewBox="0 0 92 92" aria-hidden="true">
          <circle class="ring-bg" cx="46" cy="46" r="${radius}" />
          <circle
            class="ring-fg"
            cx="46"
            cy="46"
            r="${radius}"
            stroke="${item.color}"
            stroke-dasharray="${circumference.toFixed(2)}"
            stroke-dashoffset="${circumference.toFixed(2)}"
            data-target-offset="${(circumference * (1 - item.progress / 100)).toFixed(2)}"
          />
        </svg>
        <div class="ring-center-val">${escapeHTML(item.value)}</div>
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
          }, idx * 120);
        });
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.25 }
  );

  observer.observe(container);
}

function renderDosDonts() {
  const tabsWrap = document.getElementById("dd-tabs");
  const contentWrap = document.getElementById("dd-content");
  const keys = Object.keys(DOS_DONTS_DATA);

  const renderPanel = () => {
    const data = DOS_DONTS_DATA[state.activeTabDD];
    contentWrap.style.animation = "none";
    void contentWrap.offsetWidth;
    contentWrap.style.animation = "";

    contentWrap.innerHTML = `
      <div class="dd-box dd-box--do">
        <h4 class="dd-box__title"><span>✓</span> Dianjurkan (Do's)</h4>
        <ul>${data.dos.map((d) => `<li><span class="dd-marker">✓</span><span>${escapeHTML(d)}</span></li>`).join("")}</ul>
      </div>
      <div class="dd-box dd-box--dont">
        <h4 class="dd-box__title"><span>×</span> Hindari (Don'ts)</h4>
        <ul>${data.donts.map((d) => `<li><span class="dd-marker">×</span><span>${escapeHTML(d)}</span></li>`).join("")}</ul>
      </div>
    `;
  };

  tabsWrap.innerHTML = keys.map((k) => `
    <button
      type="button"
      class="dd-tab ripple-target ${state.activeTabDD === k ? "is-active" : ""}"
      role="tab"
      aria-selected="${state.activeTabDD === k}"
      data-dd-key="${escapeHTML(k)}"
    >${escapeHTML(k)}</button>
  `).join("");

  tabsWrap.querySelectorAll(".dd-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.activeTabDD = btn.dataset.ddKey;
      tabsWrap.querySelectorAll(".dd-tab").forEach((b) => {
        const active = b.dataset.ddKey === state.activeTabDD;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      renderPanel();
    });
  });

  renderPanel();
}

function initFactDeck() {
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

  function renderFact(animate = true) {
    const f = FACTS_DATA[state.factIndex];
    const inject = () => {
      cardEl.innerHTML = `
        <span class="fact-badge">${escapeHTML(f.badge)}</span>
        <h4>${escapeHTML(f.title)}</h4>
        <p>${escapeHTML(f.text)}</p>
      `;
      counterEl.textContent = `${state.factIndex + 1} / ${FACTS_DATA.length}`;
      dots.forEach((d, i) => d.classList.toggle("is-active", i === state.factIndex));
    };

    if (!animate) {
      inject();
      return;
    }

    cardEl.classList.add("is-swapping");
    setTimeout(() => {
      inject();
      cardEl.classList.remove("is-swapping");
    }, 200);
  }

  prevBtn.addEventListener("click", () => {
    state.factIndex = (state.factIndex - 1 + FACTS_DATA.length) % FACTS_DATA.length;
    renderFact(true);
  });

  nextBtn.addEventListener("click", () => {
    state.factIndex = (state.factIndex + 1) % FACTS_DATA.length;
    renderFact(true);
  });

  shuffleBtn.addEventListener("click", () => {
    let next = state.factIndex;
    while (next === state.factIndex && FACTS_DATA.length > 1) {
      next = Math.floor(Math.random() * FACTS_DATA.length);
    }
    state.factIndex = next;
    renderFact(true);
  });

  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      state.factIndex = Number(dot.dataset.factIdx);
      renderFact(true);
    });
  });

  renderFact(false);
}

/* =========================================================
   LINIMASA ALUR PERJALANAN
========================================================= */
function renderTimeline() {
  const container = document.getElementById("timeline-list");
  container.innerHTML = TIMELINE_DATA.map((item, idx) => `
    <article class="timeline-item ${idx === 0 ? "is-active" : ""}" tabindex="0" role="button" aria-expanded="${idx === 0}">
      <div class="timeline-item__dot" aria-hidden="true">${escapeHTML(item.step)}</div>
      <p class="timeline-item__phase">${escapeHTML(item.phase)}</p>
      <h3>${escapeHTML(item.title)}</h3>
      <p>${escapeHTML(item.description)}</p>
      <div class="timeline-item__extra">${escapeHTML(item.extra)}</div>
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
   JURNAL & FILTER KATEGORI (TOMBOL, TANPA INPUT TEKS)
========================================================= */
function renderFilters() {
  const container = document.getElementById("category-filters");
  container.innerHTML = CATEGORIES.map((cat) => `
    <button
      type="button"
      class="filter-pill ripple-target ${state.activeCategory === cat ? "is-active" : ""}"
      role="tab"
      aria-selected="${state.activeCategory === cat}"
      data-category="${escapeHTML(cat)}"
    >${escapeHTML(cat)}</button>
  `).join("");

  container.querySelectorAll(".filter-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      state.activeCategory = pill.dataset.category;
      renderFilters();
      renderArticles();
    });
  });
}

function renderArticles() {
  const grid = document.getElementById("articles-grid");
  const list = state.activeCategory === "Semua"
    ? ARTICLES_DATA
    : ARTICLES_DATA.filter((a) => a.category === state.activeCategory);

  grid.innerHTML = list.map((article) => `
    <article class="card tilt-card">
      <div class="card__media">
        <img
          src="${article.image}"
          data-fallback="${article.fallbackArt}"
          alt="${escapeHTML(article.title)}"
          loading="lazy"
          referrerpolicy="no-referrer"
        />
        <span class="card__badge">${escapeHTML(article.tag)}</span>
      </div>
      <div class="card__body">
        <div class="card__meta">
          <span>${escapeHTML(article.category)}</span>
          <span class="meta-dot" aria-hidden="true"></span>
          <span>${escapeHTML(article.readTime)}</span>
        </div>
        <h3 class="card__title">${escapeHTML(article.title)}</h3>
        <p class="card__desc card__excerpt">${escapeHTML(article.excerpt)}</p>
        <div class="card__actions">
          <button type="button" class="btn btn--outline btn--pill btn--sm ripple-target js-read-article" data-id="${escapeHTML(article.id)}">
            Baca Artikel &rarr;
          </button>
        </div>
      </div>
    </article>
  `).join("");

  bindImageFallbacks(grid);
  bindTiltCards(grid);

  grid.querySelectorAll(".js-read-article").forEach((btn) => {
    btn.addEventListener("click", () => openArticleModal(btn.dataset.id));
  });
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
  document.getElementById("modal-meta").textContent = `${article.category}  •  ${article.readTime}  •  ${article.tag}`;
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
  }, 280);
}

function initModal() {
  document.getElementById("modal-close-btn").addEventListener("click", closeArticleModal);
  document.getElementById("modal-backdrop").addEventListener("click", closeArticleModal);

  document.getElementById("modal-copy-btn").addEventListener("click", () => {
    const article = ARTICLES_DATA.find((a) => a.id === state.currentArticleId);
    if (!article) return;
    copyText(
      `${article.title}\n${article.excerpt}\n(Referensi: ${article.source} — JejakLestari Bali)`,
      "Ringkasan artikel disalin!"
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
      <article class="card contact-card tilt-card">
        <div class="contact-card__icon" aria-hidden="true">${item.icon}</div>
        <span class="contact-card__type">${escapeHTML(item.type)}</span>
        <h3 class="card__title">${escapeHTML(item.title)}</h3>
        <p class="card__desc">${escapeHTML(item.description)}</p>
        <div class="contact-card__value">${escapeHTML(item.value)}</div>
        <div class="card__actions" style="width: 100%;">
          <button
            type="button"
            class="btn btn--primary btn--pill btn--sm ripple-target js-copy-contact"
            data-label="${escapeHTML(item.copyLabel)}"
            data-value="${escapeHTML(item.value)}"
          >${escapeHTML(item.copyLabel)}</button>
          <a class="btn btn--outline btn--pill btn--sm ripple-target" href="${item.linkUrl}" target="_blank" rel="noopener noreferrer">
            ${escapeHTML(item.linkLabel)}
          </a>
        </div>
      </article>
    </div>
  `).join("");

  bindTiltCards(track);

  track.querySelectorAll(".js-copy-contact").forEach((btn) => {
    btn.addEventListener("click", () => {
      copyText(btn.dataset.value, `Disalin: ${btn.dataset.value}`);
      btn.textContent = "Disalin ✓";
      btn.classList.add("is-copied");
      setTimeout(() => {
        btn.textContent = btn.dataset.label;
        btn.classList.remove("is-copied");
      }, 1500);
    });
  });

  initCarousel({
    trackId: "contacts-track",
    prevId: "contacts-prev",
    nextId: "contacts-next",
    dotsId: "contacts-dots",
    labelPrefix: "Lihat kontak"
  });
}

/* =========================================================
   SUASANA ALAM (WEB AUDIO API)
========================================================= */
function initAmbientAudio() {
  const btn = document.getElementById("audio-btn");

  btn.addEventListener("click", async () => {
    if (!state.audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) {
        showToast("Browser ini belum mendukung Web Audio.");
        return;
      }

      const ctx = new AudioContextClass();
      const bufferSize = ctx.sampleRate * 4;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);

      let lastOut = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        data[i] = (lastOut + 0.02 * white) / 1.02;
        lastOut = data[i];
        data[i] *= 0.85;
      }

      const source = ctx.createBufferSource();
      source.buffer = buffer;
      source.loop = true;

      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 340;

      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.frequency.value = 0.14;
      lfoGain.gain.value = 110;
      lfo.connect(lfoGain);
      lfoGain.connect(filter.frequency);
      lfo.start();

      const masterGain = ctx.createGain();
      masterGain.gain.value = 0.0;

      source.connect(filter);
      filter.connect(masterGain);
      masterGain.connect(ctx.destination);
      source.start();

      state.audioCtx = ctx;
      state.audioGain = masterGain;
    }

    if (state.audioCtx.state === "suspended") {
      await state.audioCtx.resume();
    }

    state.isPlaying = !state.isPlaying;
    const now = state.audioCtx.currentTime;
    state.audioGain.gain.cancelScheduledValues(now);
    state.audioGain.gain.setTargetAtTime(state.isPlaying ? 0.18 : 0.0, now, 0.4);

    btn.classList.toggle("is-playing", state.isPlaying);
    btn.setAttribute("aria-pressed", String(state.isPlaying));
    showToast(state.isPlaying ? "Suasana alam dinyalakan" : "Suasana alam dimatikan");
  });
}

/* =========================================================
   SCROLL PROGRESS, TIMELINE FILL, REVEAL & NAV AKTIF
========================================================= */
function initScrollProgress() {
  const topBar = document.getElementById("scroll-progress-bar");
  const timelineWrap = document.querySelector(".timeline");
  const timelineFill = document.getElementById("timeline-progress");

  const update = () => {
    const scrollTop = window.scrollY;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const pct = maxScroll > 0 ? Math.min(Math.max((scrollTop / maxScroll) * 100, 0), 100) : 0;
    if (topBar) topBar.style.width = `${pct}%`;

    if (timelineWrap && timelineFill) {
      const rect = timelineWrap.getBoundingClientRect();
      const raw = (window.innerHeight * 0.72 - rect.top) / rect.height;
      timelineFill.style.transform = `scaleY(${Math.min(Math.max(raw, 0), 1)})`;
    }
  };

  window.addEventListener("scroll", update, { passive: true });
  update();
}

function initScrollEffects() {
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

  document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

  const navItems = document.querySelectorAll(".floating-nav__item");
  const watchedIds = ["filosofi", "destinasi", "infografis", "jurnal", "kontak"];

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navItems.forEach((link) => {
          link.classList.toggle("is-active", link.dataset.section === entry.target.id);
        });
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
   MULAI APLIKASI
========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  initHeroSlideshow();
  initRippleEffect();
  renderHarmony();
  renderPillars();
  renderDestinations();
  renderInfographicRings();
  renderDosDonts();
  initFactDeck();
  renderTimeline();
  renderFilters();
  renderArticles();
  initModal();
  renderContacts();
  initAmbientAudio();
  initScrollProgress();
  initScrollEffects();
});
