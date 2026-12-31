/* =========================================================
   HERO SLIDESHOW (Auto-advance + Swipe, Tanpa < || >)
========================================================= */
function initHeroSlideshow() {
  const hero = document.getElementById("hero-section");
  const wrap = document.getElementById("hero-slideshow");
  const locationEl = document.getElementById("slideshow-location");
  const indexEl = document.getElementById("slideshow-index");
  const dotsWrap = document.getElementById("slideshow-dots");
  const progressBar = document.getElementById("slideshow-progress");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!hero || !wrap) return;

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
    progressBar.classList.remove("is-running");
    void progressBar.offsetWidth;
    if (!reduceMotion) progressBar.classList.add("is-running");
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
    if (reduceMotion) return;
    state.slideTimer = setInterval(() => showSlide(state.slideIndex + 1, true), 5800);
  }

  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      const target = Number(dot.dataset.slideIdx);
      if (target === state.slideIndex) return;
      showSlide(target, true);
      scheduleAuto();
    });
  });

  // Dukungan swipe horizontal langsung di sampul
  let startX = null;
  hero.addEventListener("pointerdown", (e) => {
    if (e.target.closest("a, button")) return;
    startX = e.clientX;
  });

  hero.addEventListener("pointerup", (e) => {
    if (startX === null) return;
    const dx = e.clientX - startX;
    startX = null;
    if (Math.abs(dx) < 46) return;
    showSlide(dx < 0 ? state.slideIndex + 1 : state.slideIndex - 1, true);
    scheduleAuto();
  });

  hero.addEventListener("pointercancel", () => {
    startX = null;
  });

  showSlide(0, false);
  scheduleAuto();
}
