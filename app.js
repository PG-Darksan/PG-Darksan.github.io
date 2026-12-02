/**
 * Darksan Works — インタラクティブ制御（検索・カテゴリ絞込・並替・表示切替・詳細モーダル・テーマ切替）
 */

(function () {
  "use strict";

  const { categories, sites, extensions } = window.PORTAL_DATA;

  const state = {
    category: "all",
    query: "",
    sort: "recommended",
    view: "grid",
    activeModalId: null,
    lastFocusedEl: null,
  };

  // DOM refs
  const els = {
    filterTabs: document.getElementById("filter-tabs"),
    searchInput: document.getElementById("search-input"),
    searchClear: document.getElementById("search-clear"),
    sortSelect: document.getElementById("sort-select"),
    viewGridBtn: document.getElementById("view-grid-btn"),
    viewListBtn: document.getElementById("view-list-btn"),
    sitesGrid: document.getElementById("sites-grid"),
    resultCount: document.getElementById("result-count"),
    emptyState: document.getElementById("empty-state"),
    resetFiltersBtn: document.getElementById("reset-filters-btn"),
    extensionsGrid: document.getElementById("extensions-grid"),
    directoryList: document.getElementById("directory-list"),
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
    if (!iso) return "";
    return iso.replace(/-/g, ".");
  }

  function showToast(message) {
    if (!els.toast) return;
    els.toast.textContent = message;
    els.toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      els.toast.classList.remove("is-visible");
    }, 2200);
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
      showToast(`URLをコピーしました：${title}`);
    } catch {
      showToast("URLのコピーに失敗しました");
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
      saved = window.localStorage.getItem("darksan-portal-theme");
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
      const current = document.documentElement.getAttribute("data-theme");
      const next = current === "dark" ? "light" : "dark";
      applyTheme(next);
      try {
        window.localStorage.setItem("darksan-portal-theme", next);
      } catch {
        // Ignore storage errors
      }
    });
  }

  /* ---------- Filtering & Sorting ---------- */

  function matchesQuery(site, rawQuery) {
    const q = rawQuery.trim().toLowerCase();
    if (!q) return true;
    const tokens = q.split(/\s+/).filter(Boolean);
    const haystack = [
      site.title,
      site.subtitle,
      site.domain,
      site.url,
      site.categoryLabel,
      site.summary,
      site.details,
      ...(site.metrics || []),
      ...(site.features || []),
      ...(site.tags || []),
    ]
      .join(" ")
      .toLowerCase();
    return tokens.every((tok) => haystack.includes(tok));
  }

  function getFilteredSites() {
    const list = sites.filter((site) => {
      const catOk =
        state.category === "all" || site.category === state.category;
      return catOk && matchesQuery(site, state.query);
    });

    const sorted = [...list];
    switch (state.sort) {
      case "updated":
        sorted.sort(
          (a, b) =>
            b.updatedAt.localeCompare(a.updatedAt) || a.order - b.order
        );
        break;
      case "created":
        sorted.sort(
          (a, b) =>
            b.createdAt.localeCompare(a.createdAt) || a.order - b.order
        );
        break;
      case "name":
        sorted.sort((a, b) => a.title.localeCompare(b.title, "ja"));
        break;
      case "recommended":
      default:
        sorted.sort((a, b) => a.order - b.order);
        break;
    }
    return sorted;
  }

  function countForCategory(catId) {
    return sites.filter((site) => {
      const catOk = catId === "all" || site.category === catId;
      return catOk && matchesQuery(site, state.query);
    }).length;
  }

  /* ---------- Rendering ---------- */

  const ICONS = {
    external: `<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 4h5v5"/><path d="M16 4l-7 7"/><path d="M14 11v4a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h4"/></svg>`,
    copy: `<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="7" y="7" width="9" height="9" rx="2"/><path d="M13 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/></svg>`,
    info: `<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="10" cy="10" r="7.5"/><path d="M10 9v4.5"/><circle cx="10" cy="6.2" r="0.8" fill="currentColor" stroke="none"/></svg>`,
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

  function renderSiteCard(site) {
    const metricsHtml = site.metrics
      .map((m) => `<span class="metric-chip">${escapeHtml(m)}</span>`)
      .join("");

    return `
      <article class="site-card" data-site-id="${escapeHtml(site.id)}">
        <a
          class="card-preview-link"
          href="${escapeHtml(site.url)}"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="${escapeHtml(site.title)} を新しいタブで開く"
        >
          ${site.previewSvg}
          <span class="card-preview-badge">${escapeHtml(site.categoryLabel)}</span>
        </a>
        <div class="card-body">
          <div class="card-domain-row">
            <span class="card-domain" title="${escapeHtml(site.url)}">${escapeHtml(site.domain)}</span>
            <span class="card-updated">更新 ${formatDate(site.updatedAt)}</span>
          </div>
          <h3 class="card-title">
            <a href="${escapeHtml(site.url)}" target="_blank" rel="noopener noreferrer">
              ${escapeHtml(site.title)}
            </a>
          </h3>
          <p class="card-desc">${escapeHtml(site.summary)}</p>
          <div class="card-metrics">${metricsHtml}</div>
          <div class="card-actions">
            <a
              class="btn btn-primary"
              href="${escapeHtml(site.url)}"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>サイトを開く</span>
              ${ICONS.external}
            </a>
            <div class="card-actions-sub">
              <button
                type="button"
                class="btn btn-ghost"
                data-action="detail"
                data-site-id="${escapeHtml(site.id)}"
                aria-label="${escapeHtml(site.title)} の詳細を表示"
              >
                ${ICONS.info}
                <span>詳細</span>
              </button>
              <button
                type="button"
                class="btn btn-ghost card-action-icon"
                data-action="copy"
                data-site-id="${escapeHtml(site.id)}"
                title="URLをコピー"
                aria-label="${escapeHtml(site.title)} のURLをコピー"
              >
                ${ICONS.copy}
              </button>
            </div>
          </div>
        </div>
      </article>`;
  }

  function renderSites() {
    const filtered = getFilteredSites();
    renderFilterTabs();

    if (els.resultCount) {
      els.resultCount.textContent =
        filtered.length === sites.length
          ? `全 ${sites.length} サイト`
          : `${filtered.length} / ${sites.length} 件を表示`;
    }

    if (els.sitesGrid) {
      els.sitesGrid.classList.toggle("is-list", state.view === "list");
      els.sitesGrid.innerHTML = filtered.map(renderSiteCard).join("");
    }

    if (els.emptyState) {
      els.emptyState.hidden = filtered.length > 0;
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
          <span class="ext-tag">${escapeHtml(ext.tag)}</span>
          <h3 class="ext-title">${escapeHtml(ext.title)}</h3>
          <p class="ext-desc">${escapeHtml(ext.description)}</p>
          <span class="ext-link-row">
            <span>紹介ページを見る</span>
            ${ICONS.external}
          </span>
        </a>`
      )
      .join("");
  }

  function renderDirectory() {
    if (!els.directoryList) return;
    els.directoryList.innerHTML = sites
      .map(
        (site, i) => `
        <div class="directory-row">
          <span class="dir-index">${String(i + 1).padStart(2, "0")}</span>
          <span class="dir-name">
            <span class="dir-swatch" style="background:${escapeHtml(site.swatch)}"></span>
            <span>${escapeHtml(site.title)}</span>
          </span>
          <a
            class="dir-url"
            href="${escapeHtml(site.url)}"
            target="_blank"
            rel="noopener noreferrer"
          >${escapeHtml(site.url)}</a>
          <span class="dir-cat">${escapeHtml(site.categoryLabel)}</span>
          <div class="dir-actions">
            <button
              type="button"
              class="dir-mini-btn"
              data-action="copy"
              data-site-id="${escapeHtml(site.id)}"
            >コピー</button>
            <a
              class="dir-mini-btn"
              href="${escapeHtml(site.url)}"
              target="_blank"
              rel="noopener noreferrer"
            >開く ↗</a>
          </div>
        </div>`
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
      <span>公開日: <code>${formatDate(site.createdAt)}</code></span>
      <span>最終更新: <code>${formatDate(site.updatedAt)}</code></span>
      <span>ドメイン: <code>${escapeHtml(site.domain)}</code></span>`;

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
      if (!state.activeModalId) {
        els.modalBackdrop.hidden = true;
      }
    }, 200);

    if (state.lastFocusedEl && typeof state.lastFocusedEl.focus === "function") {
      state.lastFocusedEl.focus();
    }
  }

  /* ---------- URL Sync ---------- */

  function readQueryParams() {
    const params = new URLSearchParams(window.location.search);
    const cat = params.get("cat");
    const q = params.get("q");
    if (cat && categories.some((c) => c.id === cat)) {
      state.category = cat;
    }
    if (q) {
      state.query = q;
      if (els.searchInput) els.searchInput.value = q;
    }
  }

  function syncQueryParams() {
    const params = new URLSearchParams();
    if (state.category !== "all") params.set("cat", state.category);
    if (state.query.trim()) params.set("q", state.query.trim());
    const qs = params.toString();
    const nextUrl = qs ? `${window.location.pathname}?${qs}` : window.location.pathname;
    window.history.replaceState(null, "", nextUrl);
  }

  /* ---------- Event Wiring ---------- */

  function initEvents() {
    els.filterTabs?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-category]");
      if (!btn) return;
      state.category = btn.getAttribute("data-category") || "all";
      syncQueryParams();
      renderSites();
    });

    els.searchInput?.addEventListener("input", (e) => {
      state.query = e.target.value;
      syncQueryParams();
      renderSites();
    });

    els.searchClear?.addEventListener("click", () => {
      state.query = "";
      if (els.searchInput) {
        els.searchInput.value = "";
        els.searchInput.focus();
      }
      syncQueryParams();
      renderSites();
    });

    els.sortSelect?.addEventListener("change", (e) => {
      state.sort = e.target.value;
      renderSites();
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
      state.sort = "recommended";
      if (els.searchInput) els.searchInput.value = "";
      if (els.sortSelect) els.sortSelect.value = "recommended";
      syncQueryParams();
      renderSites();
    });

    // Delegated card & directory actions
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
      }
    });

    // Modal controls
    els.modalClose?.addEventListener("click", closeModal);
    els.modalBackdrop?.addEventListener("click", (e) => {
      if (e.target === els.modalBackdrop) closeModal();
    });
    els.modalCopyBtn?.addEventListener("click", () => {
      const site = sites.find((s) => s.id === state.activeModalId);
      if (site) copyUrl(site.url, site.title);
    });

    // Global keyboard shortcuts
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (state.activeModalId) {
          closeModal();
        } else if (document.activeElement === els.searchInput && state.query) {
          state.query = "";
          els.searchInput.value = "";
          syncQueryParams();
          renderSites();
        }
        return;
      }

      if (
        e.key === "/" &&
        !state.activeModalId &&
        document.activeElement?.tagName !== "INPUT" &&
        document.activeElement?.tagName !== "TEXTAREA" &&
        document.activeElement?.tagName !== "SELECT"
      ) {
        e.preventDefault();
        els.searchInput?.focus();
      }
    });
  }

  /* ---------- Init ---------- */

  initTheme();
  readQueryParams();
  renderSites();
  renderExtensions();
  renderDirectory();
  initEvents();
})();
