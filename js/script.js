/* =========================================================
   JEJAKLESTARI BALI — LOGIKA INTERAKTIF FRONTEND
   Tanpa backend: state tersimpan di localStorage browser
========================================================= */

const STORAGE_KEYS = {
  bookmarks: "jejaklestari_bookmarks_v1",
  checklist: "jejaklestari_checklist_v1",
  notes: "jejaklestari_notes_v1"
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
  isPlaying: false
};

/* =========================================================
   HELPER UTILITAS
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
  toastTimer = setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 2400);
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

/* =========================================================
   INISIALISASI SAMPUL & HERO
========================================================= */
function initCoverAndHero() {
  const cover = document.getElementById("cover");
  const openBtn = document.getElementById("open-cover-btn");
  const reopenBtn = document.getElementById("reopen-cover-btn");
  const guestNameEl = document.getElementById("guest-name");
  const coverArch = document.getElementById("cover-arch-art");
  const stickyArt = document.getElementById("sticky-hero-art");

  const coverImgSrc = SITE_CONFIG.coverImage || SITE_CONFIG.coverFallback;
  const heroImgSrc = SITE_CONFIG.heroImage || SITE_CONFIG.heroFallback;

  coverArch.innerHTML = `<img src="${coverImgSrc}" alt="Ilustrasi terasering alam Bali" />`;
  stickyArt.innerHTML = `<img src="${heroImgSrc}" alt="Ilustrasi lanskap hijau Bali" />`;

  document.getElementById("stat-articles").textContent = ARTICLES_DATA.length;
  document.getElementById("stat-destinations").textContent = DESTINATIONS_DATA.length;

  // Sapaan opsional dari parameter URL, misal ?tamu=Dosen+Penguji
  const params = new URLSearchParams(window.location.search);
  const tamu = params.get("tamu");
  if (tamu && tamu.trim().length > 0) {
    guestNameEl.textContent = tamu.trim().slice(0, 48);
  }

  openBtn.addEventListener("click", () => {
    cover.classList.add("is-open");
    document.body.classList.remove("cover-active");
    window.scrollTo({ top: 0, behavior: "instant" });
  });

  reopenBtn.addEventListener("click", () => {
    cover.classList.remove("is-open");
    document.body.classList.add("cover-active");
  });
}

/* =========================================================
   RENDER PILAR, LINIMASA, & DESTINASI
========================================================= */
function renderPillars() {
  const container = document.getElementById("pillars-grid");
  container.innerHTML = PILLARS_DATA.map((item) => `
    <article class="pillar-card" tabindex="0" role="button" data-category="${escapeHTML(item.category)}">
      <div class="pillar-card__icon" aria-hidden="true">${item.icon}</div>
      <h3>${escapeHTML(item.title)}</h3>
      <p>${escapeHTML(item.description)}</p>
      <span class="pillar-card__link">Lihat Artikel &rarr;</span>
    </article>
  `).join("");

  container.querySelectorAll(".pillar-card").forEach((card) => {
    const activate = () => {
      state.activeCategory = card.dataset.category;
      state.searchQuery = "";
      document.getElementById("search-input").value = "";
      document.getElementById("clear-search-btn").hidden = true;
      renderFilters();
      renderArticles();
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

function renderTimeline() {
  const container = document.getElementById("timeline-list");
  container.innerHTML = TIMELINE_DATA.map((item) => `
    <article class="timeline-item">
      <div class="timeline-item__dot" aria-hidden="true">${escapeHTML(item.step)}</div>
      <p class="timeline-item__phase">${escapeHTML(item.phase)}</p>
      <h3>${escapeHTML(item.title)}</h3>
      <p>${escapeHTML(item.description)}</p>
    </article>
  `).join("");
}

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
  container.innerHTML = DESTINATIONS_DATA.map((dest) => {
    const imgSrc = dest.image || dest.fallbackArt;
    return `
      <article class="card">
        <div class="card__media">
          <img src="${imgSrc}" alt="${escapeHTML(dest.name)}" loading="lazy" />
          <span class="card__badge">${escapeHTML(dest.badge)}</span>
        </div>
        <div class="card__body">
          <div class="card__meta">
            <span>${escapeHTML(dest.area)}</span>
          </div>
          <h3 class="card__title">${escapeHTML(dest.name)}</h3>
          <p class="card__desc">${escapeHTML(dest.description)}</p>
          <ul class="card__info-list">
            <li><strong>Etika &amp; Pakaian:</strong> <span>${escapeHTML(dest.dressCode)}</span></li>
            <li><strong>Waktu Ideal:</strong> <span>${escapeHTML(dest.bestTime)}</span></li>
          </ul>
          <div class="card__actions">
            <a class="btn btn--primary btn--pill btn--sm" href="${dest.mapsUrl}" target="_blank" rel="noopener noreferrer">
              Lihat Lokasi
            </a>
            <button type="button" class="btn btn--outline btn--pill btn--sm js-save-ics" data-id="${escapeHTML(dest.id)}">
              Simpan Jadwal
            </button>
          </div>
        </div>
      </article>
    `;
  }).join("");

  container.querySelectorAll(".js-save-ics").forEach((btn) => {
    btn.addEventListener("click", () => {
      const dest = DESTINATIONS_DATA.find((d) => d.id === btn.dataset.id);
      if (dest) downloadDestinationICS(dest);
    });
  });
}

/* =========================================================
   FILTER, PENCARIAN, BOOKMARK & ARTIKEL JURNAL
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
      <button type="button" class="filter-pill ${activeClass}" role="tab" aria-selected="${state.activeCategory === cat}" data-category="${escapeHTML(cat)}">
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
      ? "Belum ada artikel yang disimpan. Tekan ikon pita pada kartu artikel untuk menyimpannya."
      : "Tidak ada artikel yang cocok dengan kata kunci atau filter tersebut.";
    return;
  }

  emptyState.hidden = true;
  grid.innerHTML = list.map((article) => {
    const imgSrc = article.image || article.fallbackArt;
    const isSaved = state.bookmarks.includes(article.id);
    return `
      <article class="card">
        <div class="card__media">
          <img src="${imgSrc}" alt="${escapeHTML(article.title)}" loading="lazy" />
          <span class="card__badge">${escapeHTML(article.tag)}</span>
          <button
            type="button"
            class="bookmark-btn ${isSaved ? "is-saved" : ""}"
            data-bookmark="${escapeHTML(article.id)}"
            aria-label="${isSaved ? "Hapus simpanan artikel" : "Simpan artikel"}"
            title="${isSaved ? "Tersimpan" : "Simpan Artikel"}"
          >
            <svg viewBox="0 0 24 24" width="16" height="16" fill="${isSaved ? "currentColor" : "none"}" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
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
            <button type="button" class="btn btn--outline btn--pill btn--sm js-read-article" data-id="${escapeHTML(article.id)}">
              Baca Panduan &rarr;
            </button>
          </div>
        </div>
      </article>
    `;
  }).join("");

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
   MODAL BACA ARTIKEL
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
  document.getElementById("modal-art").src = article.image || article.fallbackArt;
  document.getElementById("modal-art").alt = article.title;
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
  modal.querySelector(".modal__panel").scrollTop = 0;
}

function closeArticleModal() {
  const modal = document.getElementById("article-modal");
  modal.hidden = true;
  document.body.classList.remove("modal-open");
  state.currentArticleId = null;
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
    if (e.key === "Escape" && !document.getElementById("article-modal").hidden) {
      closeArticleModal();
    }
  });
}

/* =========================================================
   UMKM & KONTAK RESMI
========================================================= */
function renderUMKM() {
  const container = document.getElementById("umkm-grid");
  container.innerHTML = UMKM_DATA.map((item) => `
    <article class="card umkm-card">
      <span class="umkm-card__type">${escapeHTML(item.type)}</span>
      <h3 class="card__title">${escapeHTML(item.title)}</h3>
      <p class="card__desc">${escapeHTML(item.description)}</p>
      <div class="umkm-card__value">${escapeHTML(item.value)}</div>
      <div class="card__actions" style="width: 100%;">
        <button type="button" class="btn btn--primary btn--pill btn--sm js-copy-umkm" data-value="${escapeHTML(item.value)}">
          ${escapeHTML(item.copyLabel)}
        </button>
        <a class="btn btn--outline btn--pill btn--sm" href="${item.linkUrl}" target="_blank" rel="noopener noreferrer">
          ${escapeHTML(item.linkLabel)}
        </a>
      </div>
    </article>
  `).join("");

  container.querySelectorAll(".js-copy-umkm").forEach((btn) => {
    btn.addEventListener("click", () => copyText(btn.dataset.value, `Disalin: ${btn.dataset.value}`));
  });
}

/* =========================================================
   CHECKLIST WISATAWAN HIJAU (LOCALSTORAGE)
========================================================= */
function updateChecklistProgress() {
  const total = CHECKLIST_DATA.length;
  const done = state.checklist.filter((id) => CHECKLIST_DATA.some((c) => c.id === id)).length;
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;

  document.getElementById("progress-bar-fill").style.width = `${pct}%`;
  document.getElementById("progress-bar").setAttribute("aria-valuenow", String(pct));
  document.getElementById("progress-text").textContent = `${done} dari ${total} selesai (${pct}%)`;

  const msgEl = document.getElementById("progress-message");
  if (pct === 0) {
    msgEl.textContent = "Mulai centang langkah kecil Anda untuk wisata Bali yang lebih bersih dan berbudaya.";
  } else if (pct < 100) {
    msgEl.textContent = "Langkah yang bagus! Tinggal beberapa persiapan lagi menuju perjalanan ramah lingkungan.";
  } else {
    msgEl.textContent = "Luar biasa! Anda sudah siap menjelajahi Bali secara beretika dan bertanggung jawab.";
  }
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

  updateChecklistProgress();
}

function initChecklistReset() {
  document.getElementById("reset-checklist-btn").addEventListener("click", () => {
    state.checklist = [];
    saveJSON(STORAGE_KEYS.checklist, state.checklist);
    renderChecklist();
    showToast("Checklist berhasil direset");
  });
}

/* =========================================================
   CATATAN & TIPS WISATAWAN (BUKU TAMU LOKAL)
========================================================= */
function renderNotes() {
  const container = document.getElementById("notes-list");
  const countEl = document.getElementById("notes-count");
  countEl.textContent = `${state.notes.length} catatan`;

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

    const newNote = {
      id: `user-${Date.now()}`,
      name,
      place,
      tag,
      message,
      date: today,
      isUser: true
    };

    state.notes.unshift(newNote);
    saveJSON(STORAGE_KEYS.notes, state.notes);
    renderNotes();
    form.reset();
    showToast("Terima kasih! Tips Anda tersimpan secara lokal.");
  });
}

/* =========================================================
   SUASANA ALAM (WEB AUDIO API — 100% LOKAL TANPA MP3)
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

      // Noise lembut menyerupai desir angin sawah / ombak pelan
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
   ANIMASI REVEAL & NAVIGASI AKTIF SAAT SCROLL
========================================================= */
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
    { threshold: 0.12 }
  );

  document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

  const navItems = document.querySelectorAll(".floating-nav__item");
  const watchedIds = ["filosofi", "etika", "jurnal", "umkm", "checklist"];

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const activeId = entry.target.id;
        navItems.forEach((link) => {
          link.classList.toggle("is-active", link.dataset.section === activeId);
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
  initCoverAndHero();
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
  initScrollEffects();
});
