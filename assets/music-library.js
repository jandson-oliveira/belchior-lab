/* Busca local e paginação dos arquivos musicais. Sem servidor, dependências ou rastreamento. */
(() => {
  "use strict";
  const list = document.getElementById("library-post-list");
  const search = document.getElementById("library-search");
  const nav = document.querySelector(".library-pagination");
  const message = document.getElementById("library-no-results");
  const previous = document.getElementById("library-prev");
  const next = document.getElementById("library-next");
  const label = document.querySelector("[data-page-label]");
  if (!list || !search || !nav || !message || !previous || !next || !label) return;
  const cards = Array.from(list.querySelectorAll("[data-library-item]"));
  const pageSize = 8;
  let page = 1;
  const normalize = text => text.toLocaleLowerCase("pt-BR").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  function render() {
    if (!cards.length) {
      message.hidden = true;
      nav.hidden = true;
      return;
    }
    const term = normalize(search.value.trim());
    const matching = cards.filter(card => normalize(card.textContent || "").includes(term));
    const pageCount = Math.max(1, Math.ceil(matching.length / pageSize));
    page = Math.min(page, pageCount);
    const visible = new Set(matching.slice((page - 1) * pageSize, page * pageSize));
    cards.forEach(card => { card.hidden = !visible.has(card); });
    message.hidden = matching.length !== 0;
    nav.hidden = matching.length <= pageSize;
    previous.disabled = page <= 1;
    next.disabled = page >= pageCount;
    label.textContent = "Página " + page + " de " + pageCount + " · " + matching.length + " artigo(s)";
  }
  search.addEventListener("input", () => { page = 1; render(); });
  previous.addEventListener("click", () => { if (page > 1) { page--; render(); } });
  next.addEventListener("click", () => { page++; render(); });
  render();
})();
