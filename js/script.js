/* =========================================================
   JEJAKLESTARI BALI — LOGIKA INTERAKTIF & ANIMASI MODERN
   Tanpa backend: state tersimpan di localStorage browser
========================================================= */

const STORAGE_KEYS = {
  bookmarks: "jejaklestari_bookmarks_v2",
  checklist: "jejaklestari_checklist_v2",
  notes: "jejaklestari_notes_v2"
};

const state = {
  activeCategory: "Semua",
  searchQuery: "",
  currentArticleId: null,
  bookmarks: loadJSON(STORAGE_KEYS.bookmarks, []),
  checklist: loadJSON(STORAGE_KEYS.checklist, []),
  notes: loadJSON(STORAGE_KEYS.notes, DEFAULT_NOTES),
  audioCtx: null,
  audioGain: null,
  isPlaying: false,
  wasCompleted: false
};

/* =========================================================
   UTILITAS
========================================================= */
function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
}

function saveJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Abaikan jika browser membatasi storage
  }
}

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
  toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2400);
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

// Fallback gambar aman jika jaringan offline / Wikimedia lambat
function bindImageFallbacks(root = document) {
  root.querySelectorAll("img[data-fallback]").forEach((img) => {
    if (img.dataset.boundFallback === "1") return;
    img.dataset.boundFallback = "1";

    const applyFallback = () => {
      if (img.dataset.fallbackApplied === "1") return;
      img.dataset.fallbackApplied = "1";
      img.src = img.dataset.fallback;
    };

    img.addEventListener("error", applyFallback);
    if (img.complete && img.naturalWidth === 0) applyFallback();
  });
}

// Efek Ripple pada tombol saat diklik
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

// Efek 3D Tilt hover untuk kartu modern (khusus perangkat pointer/mouse)
function bindTiltCards(root = document) {
  if (!window.matchMedia("(pointer: fine)").matches) return;

  root.querySelectorAll(".tilt-card").forEach((card) => {
    if (card.dataset.tiltBound === "1") return;
    card.dataset.tiltBound = "1";

    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      const rotateY = (x - 0.5) * 9;
      const rotateX = (0.5 - y) * 9;
      card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });
}

// Animasi hitung angka statistik Hero
function animateCounter(el, targetValue, duration = 900) {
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
   HERO & STAT COUNTER
========================================================= */
function initHero() {
  const heroImg = document.getElementById("hero-bg-img");
  heroImg.dataset.fallback = SITE_CONFIG.heroFallback;
  heroImg.src = SITE_CONFIG.heroImage || SITE_CONFIG.heroFallback;
  bindImageFallbacks(document.querySelector(".sticky-panel"));

  animateCounter(document.getElementById("stat-articles"), ARTICLES_DATA.length, 850);
  animateCounter(document.getElementById("stat-destinations"), DESTINATIONS_DATA.length, 950);
  animateCounter(document.getElementById("stat-pillars"), PILLARS_DATA.length, 750);
}

/* =========================================================
   TRI HITA KARANA — 3D FLIP BOXES SAAT DIKLIK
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
            <ul>
              ${item.tips.map((tip) => `<li>${escapeHTML(tip)}</li>`).join("")}
            </ul>
          </div>
          <span class="flip-back-hint">
            &#8634; Klik lagi untuk kembali
          </span>
        </div>
      </div>
    </div>
  `).join("");

  container.querySelectorAll(".flip-card").forEach((card) => {
    const toggleFlip = () => {
      const flipped = card.classList.toggle("is-flipped");
      card.setAttribute("aria-pressed", String(flipped));
    };
    card.addEventListener("click", toggleFlip);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggleFlip();
      }
    });
  });
}

/* =========================================================
   PILAR WISATA — 3D TILT + SPIN ICON + FILTER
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
      state.searchQuery = "";
      document.getElementById("search-input").value = "";
      document.getElementById("clear-search-btn").hidden = true;
      renderFilters();
      renderArticles();

      setTimeout(() => {
        document.getElementById("jurnal").scrollIntoView({ behavior: "smooth" });
      }, 260);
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
   LINIMASA ALUR PERJALANAN (KLIK UNTUK SOROT & PUTAR BADGE)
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
   DESTINASI — FOTO ASLI LOKASI + 3D FLIP INTERAKTIF
========================================================= */
function downloadDestinationICS(dest) {
  const now = new Date();
  const nextWeek = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
  const yyyy = nextWeek.getFullYear();
  const mm = String(nextWeek.getMonth() + 1).padStart(2, "0");
  const dd = String(nextWeek.getDate()).padStart(2, "0");
  const start = `${yyyy}${mm}${dd}T080000`;
  const end = `${yyyy}${mm}${dd}T103000`;

  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//JejakLestari Bali//Green Tourism//ID",
    "BEGIN:VEVENT",
    `UID:${dest.id}@jejaklestari-bali`,
    `DTSTART:${start}`,
    `DTEND:${end}`,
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
  const container = document.getElementById("destinations-grid");
  container.innerHTML = DESTINATIONS_DATA.map((dest) => `
    <div class="flip-card" data-dest-card="${escapeHTML(dest.id)}">
      <div class="flip-card__inner">
        <!-- SISI DEPAN: FOTO LOKASI & RINGKASAN -->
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
            <div class="card__meta">
              <span>${escapeHTML(dest.area)}</span>
            </div>
            <h3 class="card__title">${escapeHTML(dest.name)}</h3>
            <p class="card__desc">${escapeHTML(dest.description)}</p>
            <div class="card__actions">
              <button type="button" class="btn btn--primary btn--pill btn--sm ripple-target js-flip-dest">
                Putar Info &#8635;
              </button>
              <a class="btn btn--outline btn--pill btn--sm ripple-target js-stop-flip" href="${dest.mapsUrl}" target="_blank" rel="noopener noreferrer">
                Maps
              </a>
            </div>
          </div>
        </article>

        <!-- SISI BELAKANG: PANDUAN ETIKA & JADWAL -->
        <article class="flip-card__face flip-card__back dest-back">
          <div>
            <div class="dest-back__top">
              <div>
                <p class="dest-back__eyebrow">Panduan Lokasi</p>
                <h3 class="dest-back__title">${escapeHTML(dest.name)}</h3>
              </div>
              <button type="button" class="flip-close-btn js-flip-dest" aria-label="Kembali ke foto ${escapeHTML(dest.name)}">
                &#8634;
              </button>
            </div>

            <ul class="dest-info-list">
              <li>
                <strong>Etika &amp; Pakaian</strong>
                ${escapeHTML(dest.dressCode)}
              </li>
              <li>
                <strong>Waktu Kunjungan Ideal</strong>
                ${escapeHTML(dest.bestTime)}
              </li>
              <li>
                <strong>Keunggulan Lestari</strong>
                ${escapeHTML(dest.highlight)}
              </li>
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
  `).join("");

  bindImageFallbacks(container);

  container.querySelectorAll(".flip-card").forEach((card) => {
    card.addEventListener("click", (e) => {
      if (e.target.closest(".js-stop-flip")) return;
      card.classList.toggle("is-flipped");
    });
  });

  container.querySelectorAll(".js-save-ics").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const dest = DESTINATIONS_DATA.find((d) => d.id === btn.dataset.id);
      if (dest) downloadDestinationICS(dest);
    });
  });
}

/* =========================================================
   JURNAL, FILTER, PENCARIAN & BOOKMARK
========================================================= */
function renderFilters() {
  const container = document.getElementById("category-filters");
  const allTabs = [...CATEGORIES, "Tersimpan"];

  container.innerHTML = allTabs.map((cat) => {
    const activeClass = state.activeCategory === cat ? "is-active" : "";
    const countBadge = cat === "Tersimpan"
      ? `<span class="pill-count">${state.bookmarks.length}</span>`
      : "";
    return `
      <button type="button" class="filter-pill ripple-target ${activeClass}" role="tab" aria-selected="${state.activeCategory === cat}" data-category="${escapeHTML(cat)}">
        <span>${escapeHTML(cat)}</span>${countBadge}
      </button>
    `;
  }).join("");

  container.querySelectorAll(".filter-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      state.activeCategory = pill.dataset.category;
      renderFilters();
      renderArticles();
    });
  });
}

function getFilteredArticles() {
  const q = state.searchQuery.trim().toLowerCase();
  return ARTICLES_DATA.filter((article) => {
    const matchCategory =
      state.activeCategory === "Semua"
        ? true
        : state.activeCategory === "Tersimpan"
          ? state.bookmarks.includes(article.id)
          : article.category === state.activeCategory;

    const matchSearch = !q
      || article.title.toLowerCase().includes(q)
      || article.excerpt.toLowerCase().includes(q)
      || article.category.toLowerCase().includes(q)
      || article.source.toLowerCase().includes(q);

    return matchCategory && matchSearch;
  });
}

function toggleBookmark(articleId) {
  const idx = state.bookmarks.indexOf(articleId);
  if (idx >= 0) {
    state.bookmarks.splice(idx, 1);
    showToast("Dihapus dari daftar Tersimpan");
  } else {
    state.bookmarks.push(articleId);
    showToast("Artikel disimpan untuk dibaca nanti");
  }
  saveJSON(STORAGE_KEYS.bookmarks, state.bookmarks);
  renderFilters();
  renderArticles();
  updateModalBookmarkButton();
}

function renderArticles() {
  const grid = document.getElementById("articles-grid");
  const emptyState = document.getElementById("articles-empty");
  const emptyText = document.getElementById("empty-state-text");
  const list = getFilteredArticles();

  if (list.length === 0) {
    grid.innerHTML = "";
    emptyState.hidden = false;
    emptyText.textContent = state.activeCategory === "Tersimpan"
      ? "Belum ada artikel tersimpan. Tekan ikon pita pada kartu artikel untuk menyimpannya."
      : "Tidak ada artikel yang cocok dengan kata kunci atau filter tersebut.";
    return;
  }

  emptyState.hidden = true;
  grid.innerHTML = list.map((article) => {
    const isSaved = state.bookmarks.includes(article.id);
    return `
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
          <button
            type="button"
            class="bookmark-btn ${isSaved ? "is-saved" : ""}"
            data-bookmark="${escapeHTML(article.id)}"
            aria-label="${isSaved ? "Hapus simpanan artikel" : "Simpan artikel"}"
            title="${isSaved ? "Tersimpan" : "Simpan Artikel"}"
          >
            <svg viewBox="0 0 24 24" width="16" height="16" fill="${isSaved ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
            </svg>
          </button>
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
              Baca Panduan &rarr;
            </button>
          </div>
        </div>
      </article>
    `;
  }).join("");

  bindImageFallbacks(grid);
  bindTiltCards(grid);

  grid.querySelectorAll("[data-bookmark]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleBookmark(btn.dataset.bookmark);
    });
  });

  grid.querySelectorAll(".js-read-article").forEach((btn) => {
    btn.addEventListener("click", () => openArticleModal(btn.dataset.id));
  });
}

function initSearch() {
  const input = document.getElementById("search-input");
  const clearBtn = document.getElementById("clear-search-btn");
  const resetBtn = document.getElementById("reset-filter-btn");

  input.addEventListener("input", () => {
    state.searchQuery = input.value;
    clearBtn.hidden = input.value.length === 0;
    renderArticles();
  });

  clearBtn.addEventListener("click", () => {
    input.value = "";
    state.searchQuery = "";
    clearBtn.hidden = true;
    input.focus();
    renderArticles();
  });

  resetBtn.addEventListener("click", () => {
    input.value = "";
    state.searchQuery = "";
    state.activeCategory = "Semua";
    clearBtn.hidden = true;
    renderFilters();
    renderArticles();
  });
}

/* =========================================================
   MODAL BACA ARTIKEL (ANIMASI ZOOM SPRING)
========================================================= */
function updateModalBookmarkButton() {
  const btn = document.getElementById("modal-bookmark-btn");
  if (!btn || !state.currentArticleId) return;
  const isSaved = state.bookmarks.includes(state.currentArticleId);
  btn.textContent = isSaved ? "Tersimpan (Hapus)" : "Simpan Artikel";
}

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

  updateModalBookmarkButton();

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

  document.getElementById("modal-bookmark-btn").addEventListener("click", () => {
    if (state.currentArticleId) toggleBookmark(state.currentArticleId);
  });

  document.getElementById("modal-copy-btn").addEventListener("click", () => {
    const article = ARTICLES_DATA.find((a) => a.id === state.currentArticleId);
    if (!article) return;
    copyText(
      `${article.title}\n${article.excerpt}\n(Sumber: ${article.source} — JejakLestari Bali)`,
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
   UMKM & KONTAK RESMI (ANIMASI COPY MORPH)
========================================================= */
function renderUMKM() {
  const container = document.getElementById("umkm-grid");
  container.innerHTML = UMKM_DATA.map((item) => `
    <article class="card umkm-card tilt-card">
      <span class="umkm-card__type">${escapeHTML(item.type)}</span>
      <h3 class="card__title">${escapeHTML(item.title)}</h3>
      <p class="card__desc">${escapeHTML(item.description)}</p>
      <div class="umkm-card__value">${escapeHTML(item.value)}</div>
      <div class="card__actions" style="width: 100%;">
        <button type="button" class="btn btn--primary btn--pill btn--sm ripple-target js-copy-umkm" data-label="${escapeHTML(item.copyLabel)}" data-value="${escapeHTML(item.value)}">
          ${escapeHTML(item.copyLabel)}
        </button>
        <a class="btn btn--outline btn--pill btn--sm ripple-target" href="${item.linkUrl}" target="_blank" rel="noopener noreferrer">
          ${escapeHTML(item.linkLabel)}
        </a>
      </div>
    </article>
  `).join("");

  bindTiltCards(container);

  container.querySelectorAll(".js-copy-umkm").forEach((btn) => {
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
}

/* =========================================================
   CHECKLIST & CONFETTI CELEBRATION 100%
========================================================= */
function triggerCelebration() {
  const layer = document.getElementById("celebration-layer");
  if (!layer) return;
  const colors = ["#0b1f3b", "#1d4ed8", "#38bdf8", "#93c5fd", "#60a5fa", "#ffffff"];

  for (let i = 0; i < 36; i++) {
    const dot = document.createElement("span");
    dot.className = "confetti-dot";
    const angle = (Math.random() * Math.PI * 2);
    const dist = 70 + Math.random() * 190;
    dot.style.left = `${45 + Math.random() * 10}%`;
    dot.style.top = "35%";
    dot.style.background = colors[i % colors.length];
    dot.style.setProperty("--tx", `${Math.cos(angle) * dist}px`);
    dot.style.setProperty("--ty", `${Math.sin(angle) * dist - 40}px`);
    layer.appendChild(dot);
    dot.addEventListener("animationend", () => dot.remove());
  }
}

function updateChecklistProgress() {
  const total = CHECKLIST_DATA.length;
  const done = state.checklist.filter((id) => CHECKLIST_DATA.some((c) => c.id === id)).length;
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;

  document.getElementById("progress-bar-fill").style.width = `${pct}%`;
  document.getElementById("progress-bar").setAttribute("aria-valuenow", String(pct));
  document.getElementById("progress-text").textContent = `${done} dari ${total} selesai (${pct}%)`;

  const msgEl = document.getElementById("progress-message");
  if (pct === 0) {
    msgEl.textContent = "Mulai centang kebiasaan baik Anda untuk wisata Bali yang lebih bersih dan berbudaya.";
  } else if (pct < 100) {
    msgEl.textContent = "Bagus! Tinggal beberapa langkah lagi menuju perjalanan ramah lingkungan.";
  } else {
    msgEl.textContent = "Sempurna! Anda siap menjelajahi Bali secara beretika dan bertanggung jawab.";
    if (!state.wasCompleted) {
      triggerCelebration();
      showToast("100% Siap! Selamat menjelajahi Bali secara lestari!");
    }
  }
  state.wasCompleted = pct === 100;
}

function renderChecklist() {
  const container = document.getElementById("checklist-list");
  container.innerHTML = CHECKLIST_DATA.map((item) => {
    const checked = state.checklist.includes(item.id);
    return `
      <label class="check-item ${checked ? "is-done" : ""}">
        <input type="checkbox" data-check-id="${escapeHTML(item.id)}" ${checked ? "checked" : ""} />
        <span>
          <span class="check-item__title">${escapeHTML(item.title)}</span>
          <span class="check-item__sub">${escapeHTML(item.sub)}</span>
        </span>
      </label>
    `;
  }).join("");

  container.querySelectorAll("input[type='checkbox']").forEach((checkbox) => {
    checkbox.addEventListener("change", () => {
      const id = checkbox.dataset.checkId;
      if (checkbox.checked) {
        if (!state.checklist.includes(id)) state.checklist.push(id);
      } else {
        state.checklist = state.checklist.filter((item) => item !== id);
      }
      saveJSON(STORAGE_KEYS.checklist, state.checklist);
      checkbox.closest(".check-item").classList.toggle("is-done", checkbox.checked);
      updateChecklistProgress();
    });
  });

  state.wasCompleted = state.checklist.length === CHECKLIST_DATA.length;
  updateChecklistProgress();
}

function initChecklistReset() {
  document.getElementById("reset-checklist-btn").addEventListener("click", () => {
    state.checklist = [];
    state.wasCompleted = false;
    saveJSON(STORAGE_KEYS.checklist, state.checklist);
    renderChecklist();
    showToast("Checklist berhasil direset");
  });
}

/* =========================================================
   CATATAN & TIPS WISATAWAN
========================================================= */
function renderNotes() {
  const container = document.getElementById("notes-list");
  document.getElementById("notes-count").textContent = `${state.notes.length} catatan`;

  container.innerHTML = state.notes.map((note) => `
    <article class="note-card">
      <div class="note-card__top">
        <div>
          <p class="note-card__author">${escapeHTML(note.name)}</p>
          <p class="note-card__place">${escapeHTML(note.place)}</p>
        </div>
        <span class="note-card__tag">${escapeHTML(note.tag)}</span>
      </div>
      <p class="note-card__message">${escapeHTML(note.message)}</p>
      <div class="note-card__footer">
        <span>${escapeHTML(note.date || "2026")}</span>
        ${note.isUser ? `<button type="button" class="delete-note-btn" data-delete-id="${escapeHTML(note.id)}">Hapus</button>` : ""}
      </div>
    </article>
  `).join("");

  container.querySelectorAll("[data-delete-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.notes = state.notes.filter((n) => n.id !== btn.dataset.deleteId);
      saveJSON(STORAGE_KEYS.notes, state.notes);
      renderNotes();
      showToast("Catatan dihapus");
    });
  });
}

function initNoteForm() {
  const form = document.getElementById("note-form");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("note-name").value.trim();
    const place = document.getElementById("note-place").value.trim();
    const tag = document.getElementById("note-tag").value;
    const message = document.getElementById("note-message").value.trim();

    if (!name || !place || !message) {
      showToast("Mohon lengkapi nama, destinasi, dan pesan Anda.");
      return;
    }

    const today = new Date().toLocaleDateString("id-ID", {
      day: "numeric",
      month: "short",
      year: "numeric"
    });

    state.notes.unshift({
      id: `user-${Date.now()}`,
      name,
      place,
      tag,
      message,
      date: today,
      isUser: true
    });

    saveJSON(STORAGE_KEYS.notes, state.notes);
    renderNotes();
    form.reset();
    showToast("Terima kasih! Tips Anda tersimpan secara lokal.");
  });
}

/* =========================================================
   SUASANA ALAM / OMBAK PELAN (WEB AUDIO API)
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
   SCROLL PROGRESS, TIMELINE FILL, REVEAL & FLOATING NAV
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
      const viewH = window.innerHeight;
      const raw = (viewH * 0.72 - rect.top) / rect.height;
      const clamped = Math.min(Math.max(raw, 0), 1);
      timelineFill.style.transform = `scaleY(${clamped})`;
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
  const watchedIds = ["filosofi", "etika", "destinasi", "jurnal", "checklist"];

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
  initHero();
  initRippleEffect();
  renderHarmony();
  renderPillars();
  renderTimeline();
  renderDestinations();
  renderFilters();
  renderArticles();
  initSearch();
  initModal();
  renderUMKM();
  renderChecklist();
  initChecklistReset();
  renderNotes();
  initNoteForm();
  initAmbientAudio();
  initScrollProgress();
  initScrollEffects();
});
