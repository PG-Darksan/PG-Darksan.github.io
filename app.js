/**
 * Darksan Works — 検索・絞込・手動並び替え（ドラッグ＆矢印＋永続化）・詳細モーダル・テーマ切替
 */

(function () {
  "use strict";

  const { categories, sites, extensions } = window.PORTAL_DATA;
  const ORDER_KEY = "darksan-portal-order-v2";
  const THEME_KEY = "darksan-portal-theme";

  const defaultOrder = sites.map((s) => s.id);

  const state = {
    category: "all",
    query: "",
    sort: "custom",
    view: "grid",
    reorderMode: false,
    customOrder: loadOrder(),
    dragSourceId: null,
    activeModalId: null,
    lastFocusedEl: null,
  };

  const els = {
    filterTabs: document.getElementById("filter-tabs"),
    searchInput: document.getElementById("search-input"),
    searchClear: document.getElementById("search-clear"),
    sortSelect: document.getElementById("sort-select"),
    reorderToggleBtn: document.getElementById("reorder-toggle-btn"),
    reorderBanner: document.getElementById("reorder-banner"),
    reorderResetBtn: document.getElementById("reorder-reset-btn"),
    reorderDoneBtn: document.getElementById("reorder-done-btn"),
    viewGridBtn: document.getElementById("view-grid-btn"),
    viewListBtn: document.getElementById("view-list-btn"),
    sitesGrid: document.getElementById("sites-grid"),
    resultCount: document.getElementById("result-count"),
    emptyState: document.getElementById("empty-state"),
    resetFiltersBtn: document.getElementById("reset-filters-btn"),
    extensionsGrid: document.getElementById("extensions-grid"),
    themeToggle: document.getElementById("theme-toggle"),
    themeLabel: document.getElementById("theme-label"),
    modalBackdrop: document.getElementById("detail-modal"),
    modalClose: document.getElementById("modal-close"),
    modalKicker: document.getElementById("modal-kicker"),
    modalTitle: document.getElementById("modal-title"),
    modalPreview: document.getElementById("modal-preview"),
    modalSummary: document.getElementById("modal-summary"),
    modalUrlText: document.getElementById("modal-url-text"),
    modalCopyBtn: document.getElementById("modal-copy-btn"),
    modalFeatures: document.getElementById("modal-features"),
    modalMeta: document.getElementById("modal-meta"),
    modalExtraLinks: document.getElementById("modal-extra-links"),
    modalRepoLink: document.getElementById("modal-repo-link"),
    modalVisitLink: document.getElementById("modal-visit-link"),
    toast: document.getElementById("toast"),
  };

  let toastTimer = null;

  /* ---------- Persistence ---------- */

  function loadOrder() {
    try {
      const raw = window.localStorage.getItem(ORDER_KEY);
      if (!raw) return [...defaultOrder];
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [...defaultOrder];
      const validIds = new Set(defaultOrder);
      const cleaned = parsed.filter((id) => validIds.has(id));
      for (const id of defaultOrder) {
        if (!cleaned.includes(id)) cleaned.push(id);
      }
      return cleaned;
    } catch {
      return [...defaultOrder];
    }
  }

  function saveOrder() {
    try {
      window.localStorage.setItem(ORDER_KEY, JSON.stringify(state.customOrder));
    } catch {
      // Ignore storage quota errors
    }
  }

  /* ---------- Utilities ---------- */

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatDate(iso) {
    return iso ? iso.replace(/-/g, ".") : "";
  }

  function showToast(message) {
    if (!els.toast) return;
    els.toast.textContent = message;
    els.toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      els.toast.classList.remove("is-visible");
    }, 2000);
  }

  async function copyUrl(url, title) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(url);
      } else {
        const ta = document.createElement("textarea");
        ta.value = url;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      showToast(`コピーしました：${title}`);
    } catch {
      showToast("コピーに失敗しました");
    }
  }

  /* ---------- Theme ---------- */

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    if (els.themeLabel) {
      els.themeLabel.textContent = theme === "dark" ? "ライト" : "ダーク";
    }
    if (els.themeToggle) {
      els.themeToggle.setAttribute(
        "aria-label",
        theme === "dark" ? "ライトテーマに切り替え" : "ダークテーマに切り替え"
      );
      els.themeToggle.setAttribute("aria-pressed", String(theme === "dark"));
    }
  }

  function initTheme() {
    let saved = null;
    try {
      saved = window.localStorage.getItem(THEME_KEY);
    } catch {
      saved = null;
    }
    if (saved === "dark" || saved === "light") {
      applyTheme(saved);
    } else if (
      window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches
    ) {
      applyTheme("dark");
    } else {
      applyTheme("light");
    }

    els.themeToggle?.addEventListener("click", () => {
      const next =
        document.documentElement.getAttribute("data-theme") === "dark"
          ? "light"
          : "dark";
      applyTheme(next);
      try {
        window.localStorage.setItem(THEME_KEY, next);
      } catch {
        // Ignore
      }
    });
  }

  /* ---------- Ordering & Filtering ---------- */

  function matchesQuery(site, rawQuery) {
    const q = rawQuery.trim().toLowerCase();
    if (!q) return true;
    const tokens = q.split(/\s+/).filter(Boolean);
    const haystack = [
      site.title,
      site.subtitle,
      site.domain,
      site.categoryLabel,
      site.summary,
      site.details,
      ...(site.metrics || []),
      ...(site.tags || []),
    ]
      .join(" ")
      .toLowerCase();
    return tokens.every((tok) => haystack.includes(tok));
  }

  function getOrderedSites() {
    const orderIndex = new Map(state.customOrder.map((id, i) => [id, i]));
    const list = state.reorderMode
      ? [...sites]
      : sites.filter((site) => {
          const catOk =
            state.category === "all" || site.category === state.category;
          return catOk && matchesQuery(site, state.query);
        });

    const sortMode = state.reorderMode ? "custom" : state.sort;
    switch (sortMode) {
      case "updated":
        list.sort(
          (a, b) =>
            b.updatedAt.localeCompare(a.updatedAt) ||
            (orderIndex.get(a.id) ?? 0) - (orderIndex.get(b.id) ?? 0)
        );
        break;
      case "name":
        list.sort((a, b) => a.title.localeCompare(b.title, "ja"));
        break;
      case "custom":
      default:
        list.sort(
          (a, b) => (orderIndex.get(a.id) ?? 0) - (orderIndex.get(b.id) ?? 0)
        );
        break;
    }
    return list;
  }

  function countForCategory(catId) {
    return sites.filter((site) => {
      const catOk = catId === "all" || site.category === catId;
      return catOk && matchesQuery(site, state.query);
    }).length;
  }

  function moveSite(siteId, delta) {
    const idx = state.customOrder.indexOf(siteId);
    const target = idx + delta;
    if (idx < 0 || target < 0 || target >= state.customOrder.length) return;
    const copy = [...state.customOrder];
    const [item] = copy.splice(idx, 1);
    copy.splice(target, 0, item);
    state.customOrder = copy;
    state.sort = "custom";
    if (els.sortSelect) els.sortSelect.value = "custom";
    saveOrder();
    renderSites();
  }

  function moveSiteToTarget(sourceId, targetId) {
    if (!sourceId || !targetId || sourceId === targetId) return;
    const fromIdx = state.customOrder.indexOf(sourceId);
    const toIdx = state.customOrder.indexOf(targetId);
    if (fromIdx < 0 || toIdx < 0) return;
    const copy = [...state.customOrder];
    const [item] = copy.splice(fromIdx, 1);
    copy.splice(toIdx, 0, item);
    state.customOrder = copy;
    state.sort = "custom";
    if (els.sortSelect) els.sortSelect.value = "custom";
    saveOrder();
    renderSites();
  }

  function setReorderMode(enabled) {
    state.reorderMode = enabled;
    if (enabled) {
      state.category = "all";
      state.query = "";
      state.sort = "custom";
      if (els.searchInput) els.searchInput.value = "";
      if (els.sortSelect) els.sortSelect.value = "custom";
    }
    els.reorderToggleBtn?.setAttribute("aria-pressed", String(enabled));
    if (els.reorderBanner) els.reorderBanner.hidden = !enabled;
    renderSites();
  }

  /* ---------- Rendering ---------- */

  const ICONS = {
    external: `<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 4h5v5"/><path d="M16 4l-7 7"/><path d="M14 11v4a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h4"/></svg>`,
    copy: `<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="7" y="7" width="9" height="9" rx="2"/><path d="M13 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/></svg>`,
    grip: `<svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><circle cx="7" cy="5.5" r="1.4"/><circle cx="13" cy="5.5" r="1.4"/><circle cx="7" cy="10" r="1.4"/><circle cx="13" cy="10" r="1.4"/><circle cx="7" cy="14.5" r="1.4"/><circle cx="13" cy="14.5" r="1.4"/></svg>`,
  };

  function renderFilterTabs() {
    if (!els.filterTabs) return;
    els.filterTabs.innerHTML = categories
      .map((cat) => {
        const count = countForCategory(cat.id);
        const pressed = state.category === cat.id;
        return `
          <button
            type="button"
            class="filter-tab"
            id="cat-tab-${cat.id}"
            data-category="${cat.id}"
            aria-pressed="${pressed}"
          >
            <span>${escapeHtml(cat.label)}</span>
            <span class="filter-tab-count">${count}</span>
          </button>`;
      })
      .join("");
  }

  function renderSiteCard(site, index, total) {
    const metricsHtml = site.metrics
      .map((m) => `<span class="metric-chip">${escapeHtml(m)}</span>`)
      .join("");
    const isFirst = index === 0;
    const isLast = index === total - 1;
    const draggableAttr = state.reorderMode ? 'draggable="true"' : "";

    return `
      <article class="site-card" data-site-id="${escapeHtml(site.id)}" ${draggableAttr}>
        <div class="card-reorder-bar">
          <span class="reorder-handle">
            ${ICONS.grip}
            <span>${String(index + 1).padStart(2, "0")}</span>
          </span>
          <div class="reorder-arrows">
            <button
              type="button"
              class="reorder-move-btn"
              data-action="move-prev"
              data-site-id="${escapeHtml(site.id)}"
              aria-label="${escapeHtml(site.title)} を前へ移動"
              title="前へ移動"
              ${isFirst ? "disabled" : ""}
            ><span>←</span></button>
            <button
              type="button"
              class="reorder-move-btn"
              data-action="move-next"
              data-site-id="${escapeHtml(site.id)}"
              aria-label="${escapeHtml(site.title)} を後ろへ移動"
              title="後ろへ移動"
              ${isLast ? "disabled" : ""}
            ><span>→</span></button>
          </div>
        </div>
        <div class="card-main">
          <a
            class="card-preview-link"
            href="${escapeHtml(site.url)}"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="${escapeHtml(site.title)} を開く"
            style="background: color-mix(in srgb, ${escapeHtml(site.swatch)} 10%, var(--bg-subtle))"
          >
            ${site.previewSvg}
            <span class="card-preview-badge">${escapeHtml(site.categoryLabel)}</span>
          </a>
          <div class="card-body">
            <div class="card-text-group">
              <div class="card-domain" title="${escapeHtml(site.url)}">${escapeHtml(site.domain)}</div>
              <h2 class="card-title">
                <a href="${escapeHtml(site.url)}" target="_blank" rel="noopener noreferrer">
                  ${escapeHtml(site.title)}
                </a>
              </h2>
              <p class="card-desc">${escapeHtml(site.summary)}</p>
              <div class="card-metrics">${metricsHtml}</div>
            </div>
            <div class="card-actions">
              <a
                class="btn btn-primary"
                href="${escapeHtml(site.url)}"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>開く</span>
                ${ICONS.external}
              </a>
              <div class="card-actions-sub">
                <button
                  type="button"
                  class="btn btn-ghost"
                  data-action="detail"
                  data-site-id="${escapeHtml(site.id)}"
                >詳細</button>
                <button
                  type="button"
                  class="btn btn-ghost card-action-icon"
                  data-action="copy"
                  data-site-id="${escapeHtml(site.id)}"
                  title="URLコピー"
                  aria-label="${escapeHtml(site.title)} のURLをコピー"
                >${ICONS.copy}</button>
              </div>
            </div>
          </div>
        </div>
      </article>`;
  }

  function renderSites() {
    const list = getOrderedSites();
    renderFilterTabs();

    if (els.resultCount) {
      els.resultCount.textContent =
        list.length === sites.length
          ? `全${sites.length}サイト`
          : `${list.length} / ${sites.length}件`;
    }

    if (els.sitesGrid) {
      els.sitesGrid.classList.toggle("is-list", state.view === "list");
      els.sitesGrid.classList.toggle("is-reordering", state.reorderMode);
      els.sitesGrid.innerHTML = list
        .map((site, i) => renderSiteCard(site, i, list.length))
        .join("");
    }

    if (els.emptyState) {
      els.emptyState.hidden = list.length > 0;
    }

    if (els.searchClear) {
      els.searchClear.hidden = state.query.length === 0;
    }
  }

  function renderExtensions() {
    if (!els.extensionsGrid) return;
    els.extensionsGrid.innerHTML = extensions
      .map(
        (ext) => `
        <a class="ext-card" href="${escapeHtml(ext.url)}" target="_blank" rel="noopener noreferrer">
          <div class="ext-card-text">
            <div class="ext-title">${escapeHtml(ext.title)}</div>
            <div class="ext-desc">${escapeHtml(ext.description)}</div>
          </div>
          <svg class="ext-arrow" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M11 4h5v5"/><path d="M16 4l-7 7"/><path d="M14 11v4a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h4"/>
          </svg>
        </a>`
      )
      .join("");
  }

  /* ---------- Detail Modal ---------- */

  function openModal(siteId) {
    const site = sites.find((s) => s.id === siteId);
    if (!site || !els.modalBackdrop) return;

    state.activeModalId = siteId;
    state.lastFocusedEl = document.activeElement;

    els.modalKicker.textContent = `${site.categoryLabel} — ${site.subtitle}`;
    els.modalTitle.textContent = site.title;
    els.modalPreview.innerHTML = site.previewSvg;
    els.modalSummary.textContent = site.details;
    els.modalUrlText.textContent = site.url;

    els.modalFeatures.innerHTML = site.features
      .map((f) => `<li>${escapeHtml(f)}</li>`)
      .join("");

    els.modalMeta.innerHTML = `
      <span>公開: <code>${formatDate(site.createdAt)}</code></span>
      <span>更新: <code>${formatDate(site.updatedAt)}</code></span>`;

    if (site.extraLinks && site.extraLinks.length > 0) {
      els.modalExtraLinks.innerHTML = site.extraLinks
        .map(
          (link) => `
          <a class="btn btn-secondary" href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer">
            <span>${escapeHtml(link.label)}</span>
            ${ICONS.external}
          </a>`
        )
        .join("");
      els.modalExtraLinks.hidden = false;
    } else {
      els.modalExtraLinks.innerHTML = "";
      els.modalExtraLinks.hidden = true;
    }

    els.modalRepoLink.href = site.repo;
    els.modalVisitLink.href = site.url;

    els.modalBackdrop.hidden = false;
    document.body.style.overflow = "hidden";
    window.requestAnimationFrame(() => {
      els.modalBackdrop.classList.add("is-open");
      els.modalClose?.focus();
    });
  }

  function closeModal() {
    if (!els.modalBackdrop || els.modalBackdrop.hidden) return;
    els.modalBackdrop.classList.remove("is-open");
    document.body.style.overflow = "";
    state.activeModalId = null;

    window.setTimeout(() => {
      if (!state.activeModalId) els.modalBackdrop.hidden = true;
    }, 180);

    if (state.lastFocusedEl && typeof state.lastFocusedEl.focus === "function") {
      state.lastFocusedEl.focus();
    }
  }

  /* ---------- Events ---------- */

  function initDragAndDrop() {
    if (!els.sitesGrid) return;

    els.sitesGrid.addEventListener("dragstart", (e) => {
      if (!state.reorderMode) return;
      const card = e.target.closest(".site-card");
      if (!card) return;
      state.dragSourceId = card.getAttribute("data-site-id");
      card.classList.add("is-dragging");
      if (e.dataTransfer) {
        e.dataTransfer.effectAllowed = "move";
        e.dataTransfer.setData("text/plain", state.dragSourceId || "");
      }
    });

    els.sitesGrid.addEventListener("dragover", (e) => {
      if (!state.reorderMode || !state.dragSourceId) return;
      const card = e.target.closest(".site-card");
      if (!card) return;
      e.preventDefault();
      if (e.dataTransfer) e.dataTransfer.dropEffect = "move";
      const targetId = card.getAttribute("data-site-id");
      els.sitesGrid
        .querySelectorAll(".site-card.is-drag-over")
        .forEach((el) => el.classList.remove("is-drag-over"));
      if (targetId && targetId !== state.dragSourceId) {
        card.classList.add("is-drag-over");
      }
    });

    els.sitesGrid.addEventListener("drop", (e) => {
      if (!state.reorderMode || !state.dragSourceId) return;
      e.preventDefault();
      const card = e.target.closest(".site-card");
      const targetId = card?.getAttribute("data-site-id");
      if (targetId && targetId !== state.dragSourceId) {
        moveSiteToTarget(state.dragSourceId, targetId);
        showToast("表示順を変更しました");
      }
      state.dragSourceId = null;
    });

    els.sitesGrid.addEventListener("dragend", () => {
      state.dragSourceId = null;
      els.sitesGrid
        .querySelectorAll(".site-card.is-dragging, .site-card.is-drag-over")
        .forEach((el) => el.classList.remove("is-dragging", "is-drag-over"));
    });
  }

  function initEvents() {
    els.filterTabs?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-category]");
      if (!btn) return;
      if (state.reorderMode) setReorderMode(false);
      state.category = btn.getAttribute("data-category") || "all";
      renderSites();
    });

    els.searchInput?.addEventListener("input", (e) => {
      if (state.reorderMode) setReorderMode(false);
      state.query = e.target.value;
      renderSites();
    });

    els.searchClear?.addEventListener("click", () => {
      state.query = "";
      if (els.searchInput) {
        els.searchInput.value = "";
        els.searchInput.focus();
      }
      renderSites();
    });

    els.sortSelect?.addEventListener("change", (e) => {
      if (state.reorderMode && e.target.value !== "custom") {
        setReorderMode(false);
      }
      state.sort = e.target.value;
      renderSites();
    });

    els.reorderToggleBtn?.addEventListener("click", () => {
      setReorderMode(!state.reorderMode);
    });

    els.reorderDoneBtn?.addEventListener("click", () => {
      setReorderMode(false);
      showToast("表示順を保存しました");
    });

    els.reorderResetBtn?.addEventListener("click", () => {
      state.customOrder = [...defaultOrder];
      state.sort = "custom";
      if (els.sortSelect) els.sortSelect.value = "custom";
      saveOrder();
      renderSites();
      showToast("初期順に戻しました");
    });

    els.viewGridBtn?.addEventListener("click", () => {
      state.view = "grid";
      els.viewGridBtn.setAttribute("aria-pressed", "true");
      els.viewListBtn?.setAttribute("aria-pressed", "false");
      renderSites();
    });

    els.viewListBtn?.addEventListener("click", () => {
      state.view = "list";
      els.viewListBtn.setAttribute("aria-pressed", "true");
      els.viewGridBtn?.setAttribute("aria-pressed", "false");
      renderSites();
    });

    els.resetFiltersBtn?.addEventListener("click", () => {
      state.category = "all";
      state.query = "";
      if (els.searchInput) els.searchInput.value = "";
      renderSites();
    });

    document.addEventListener("click", (e) => {
      const actionBtn = e.target.closest("[data-action]");
      if (!actionBtn) return;
      const action = actionBtn.getAttribute("data-action");
      const siteId = actionBtn.getAttribute("data-site-id");
      const site = sites.find((s) => s.id === siteId);
      if (!site) return;

      if (action === "detail") {
        openModal(site.id);
      } else if (action === "copy") {
        copyUrl(site.url, site.title);
      } else if (action === "move-prev") {
        moveSite(site.id, -1);
      } else if (action === "move-next") {
        moveSite(site.id, 1);
      }
    });

    els.modalClose?.addEventListener("click", closeModal);
    els.modalBackdrop?.addEventListener("click", (e) => {
      if (e.target === els.modalBackdrop) closeModal();
    });
    els.modalCopyBtn?.addEventListener("click", () => {
      const site = sites.find((s) => s.id === state.activeModalId);
      if (site) copyUrl(site.url, site.title);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (state.activeModalId) {
          closeModal();
        } else if (state.reorderMode) {
          setReorderMode(false);
        }
        return;
      }

      if (
        e.key === "/" &&
        !state.activeModalId &&
        document.activeElement?.tagName !== "INPUT" &&
        document.activeElement?.tagName !== "SELECT"
      ) {
        e.preventDefault();
        els.searchInput?.focus();
      }
    });

    initDragAndDrop();
  }

  /* ---------- Init ---------- */

  initTheme();
  renderSites();
  renderExtensions();
  initEvents();
})();
