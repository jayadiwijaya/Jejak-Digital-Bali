/* =========================================================
   RENDER SELURUH SEKSI KONTEN & INTERAKSI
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
                <button type="button" class="btn btn--primary btn--sm btn--pill">Putar Info</button>
                <a class="btn btn--outline btn--sm btn--pill js-stop-flip" href="${dest.mapsUrl}" target="_blank" rel="noopener noreferrer">Maps</a>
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
              <a class="btn btn--light btn--sm btn--pill js-stop-flip" href="${dest.mapsUrl}" target="_blank" rel="noopener noreferrer">Buka Maps</a>
              <button type="button" class="btn btn--ghost-light btn--sm btn--pill js-save-ics js-stop-flip" data-id="${escapeHTML(dest.id)}">Simpan .ics</button>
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
          }, idx * 100);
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

    stage.style.height = `${contentWrap.offsetHeight}px`;
    contentWrap.classList.add("is-leaving");

    setTimeout(() => {
      contentWrap.innerHTML = buildHTML(nextKey);
      requestAnimationFrame(() => {
        stage.style.height = `${contentWrap.scrollHeight}px`;
        contentWrap.classList.remove("is-leaving");
      });
      setTimeout(() => {
        stage.style.height = "";
        state.ddAnimating = false;
      }, 420);
    }, 200);
  };

  tabs.forEach((btn) => btn.addEventListener("click", () => switchTab(btn.dataset.ddKey)));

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

    cardEl.style.transform = "";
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
      }, 420);
    }, 220);
  }

  prevBtn.addEventListener("click", () => transitionFact(state.factIndex - 1, "prev"));
  nextBtn.addEventListener("click", () => transitionFact(state.factIndex + 1, "next"));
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

  // Swipe responsif mengikuti tarikan jari/mouse (gaya iPhone stack)
  let dragStartX = null;
  let currentDx = 0;

  stage.addEventListener("pointerdown", (e) => {
    if (state.factAnimating) return;
    dragStartX = e.clientX;
    currentDx = 0;
    cardEl.classList.add("is-dragging");
  });

  stage.addEventListener("pointermove", (e) => {
    if (dragStartX === null) return;
    currentDx = e.clientX - dragStartX;
    const tilt = Math.max(Math.min(currentDx * 0.04, 6), -6);
    cardEl.style.transform = `translate3d(${currentDx * 0.55}px, 0, 0) rotate(${tilt}deg)`;
  });

  const endDrag = () => {
    if (dragStartX === null) return;
    cardEl.classList.remove("is-dragging");
    const dx = currentDx;
    dragStartX = null;
    currentDx = 0;
    if (Math.abs(dx) >= 48) {
      transitionFact(dx < 0 ? state.factIndex + 1 : state.factIndex - 1, dx < 0 ? "next" : "prev");
    } else {
      cardEl.style.transform = "";
    }
  };

  stage.addEventListener("pointerup", endDrag);
  stage.addEventListener("pointercancel", endDrag);
  stage.addEventListener("pointerleave", endDrag);

  fillFact(0);
}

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
  track.style.transform = "translateY(8px)";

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
              <button type="button" class="btn btn--outline btn--sm btn--pill js-read-article" data-id="${escapeHTML(article.id)}">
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
      track.style.transition = "opacity 0.36s ease, transform 0.46s cubic-bezier(0.22, 1, 0.36, 1)";
      track.style.opacity = "1";
      track.style.transform = "translateY(0)";
    });
  };

  if (resetScroll) setTimeout(populate, 140);
  else populate();
}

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
            class="btn btn--primary btn--sm btn--pill js-copy-contact"
            data-label="${escapeHTML(item.copyLabel)}"
            data-value="${escapeHTML(item.value)}"
          >${escapeHTML(item.copyLabel)}</button>
          <a class="btn btn--outline btn--sm btn--pill" href="${item.linkUrl}" target="_blank" rel="noopener noreferrer">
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
