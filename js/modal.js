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
