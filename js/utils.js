/* =========================================================
   UTILITAS, STATE GLOBAL & ENGINE CAROUSEL
========================================================= */
const state = {
  activeCategory: "Semua",
  activeTabDD: Object.keys(DOS_DONTS_DATA)[0],
  factIndex: 0,
  factAnimating: false,
  slideIndex: 0,
  slideTimer: null,
  currentArticleId: null,
  ddAnimating: false,
  carousels: {}
};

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

function setupCarousel({ key, trackId, prevId, nextId, dotsId, labelPrefix }) {
  if (state.carousels[key]) state.carousels[key].abort();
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
      const step = slides[0] ? slides[0].getBoundingClientRect().width + 18 : 320;
      track.scrollBy({ left: -step, behavior: "smooth" });
    }, { signal });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      const step = slides[0] ? slides[0].getBoundingClientRect().width + 18 : 320;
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
