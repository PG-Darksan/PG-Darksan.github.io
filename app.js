/**
 * Darksan Works — Webサイト / ブラウザ拡張機能 2タブ切替・手動並び替え（永続化）・詳細モーダル
 */

(function () {
  "use strict";

  const DATA = window.PORTAL_DATA;
  const ORDER_KEY_PREFIX = "darksan-portal-order-v3-";
  const THEME_KEY = "darksan-portal-theme";

  const state = {
    activeTab: window.location.hash === "#extensions" ? "extensions" : "websites",
    reorderMode: false,
    orders: {
      websites: loadOrder("websites"),
      extensions: loadOrder("extensions"),
    },
    dragSourceId: null,
    activeModalId: null,
    lastFocusedEl: null,
  };

  const els = {
    tabWebsites: document.getElementById("tab-websites"),
    tabExtensions: document.getElementById("tab-extensions"),
    countWebsites: document.getElementById("count-websites"),
    countExtensions: document.getElementById("count-extensions"),
    reorderToggleBtn: document.getElementById("reorder-toggle-btn"),
    reorderBanner: document.getElementById("reorder-banner"),
    reorderResetBtn: document.getElementById("reorder-reset-btn"),
    reorderDoneBtn: document.getElementById("reorder-done-btn"),
    sitesGrid: document.getElementById("sites-grid"),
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
    modalRepoLink: document.getElementById("modal-repo-link"),
    modalVisitLink: document.getElementById("modal-visit-link"),
    toast: document.getElementById("toast"),
  };

  let toastTimer = null;

  /* ---------- Persistence ---------- */

  function getDefaultOrder(tab) {
    return (DATA[tab] || []).map((item) => item.id);
  }

  function loadOrder(tab) {
    const def = getDefaultOrder(tab);
    try {
      const raw = window.localStorage.getItem(ORDER_KEY_PREFIX + tab);
      if (!raw) return [...def];
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [...def];
      const valid = new Set(def);
      const cleaned = parsed.filter((id) => valid.has(id));
      for (const id of def) {
        if (!cleaned.includes(id)) cleaned.push(id);
      }
      return cleaned;
    } catch {
      return [...def];
    }
  }

  function saveOrder(tab) {
    try {
      window.localStorage.setItem(
        ORDER_KEY_PREFIX + tab,
        JSON.stringify(state.orders[tab])
      );
    } catch {
      // Ignore storage errors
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

  /* ---------- Data & Ordering ---------- */

  function getActiveItems() {
    const tab = state.activeTab;
    const items = DATA[tab] || [];
    const order = state.orders[tab] || [];
    const orderMap = new Map(order.map((id, i) => [id, i]));
    return [...items].sort(
      (a, b) => (orderMap.get(a.id) ?? 0) - (orderMap.get(b.id) ?? 0)
    );
  }

  function findItemById(id) {
    return (
      DATA.websites.find((x) => x.id === id) ||
      DATA.extensions.find((x) => x.id === id) ||
      null
    );
  }

  function moveItem(id, delta) {
    const tab = state.activeTab;
    const order = [...state.orders[tab]];
    const idx = order.indexOf(id);
    const target = idx + delta;
    if (idx < 0 || target < 0 || target >= order.length) return;
    const [moved] = order.splice(idx, 1);
    order.splice(target, 0, moved);
    state.orders[tab] = order;
    saveOrder(tab);
    render();
  }

  function moveItemToTarget(sourceId, targetId) {
    if (!sourceId || !targetId || sourceId === targetId) return;
    const tab = state.activeTab;
    const order = [...state.orders[tab]];
    const fromIdx = order.indexOf(sourceId);
    const toIdx = order.indexOf(targetId);
    if (fromIdx < 0 || toIdx < 0) return;
    const [moved] = order.splice(fromIdx, 1);
    order.splice(toIdx, 0, moved);
    state.orders[tab] = order;
    saveOrder(tab);
    render();
  }

  function setReorderMode(enabled) {
    state.reorderMode = enabled;
    els.reorderToggleBtn?.setAttribute("aria-pressed", String(enabled));
    if (els.reorderBanner) els.reorderBanner.hidden = !enabled;
    render();
  }

  function setActiveTab(tab) {
    if (tab !== "websites" && tab !== "extensions") return;
    state.activeTab = tab;
    if (window.history && window.history.replaceState) {
      const hash = tab === "extensions" ? "#extensions" : "#websites";
      window.history.replaceState(null, "", hash);
    }
    render();
  }

  /* ---------- Rendering ---------- */

  const ICONS = {
    external: `<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 4h5v5"/><path d="M16 4l-7 7"/><path d="M14 11v4a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h4"/></svg>`,
    copy: `<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="7" y="7" width="9" height="9" rx="2"/><path d="M13 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/></svg>`,
    grip: `<svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><circle cx="7" cy="5.5" r="1.4"/><circle cx="13" cy="5.5" r="1.4"/><circle cx="7" cy="10" r="1.4"/><circle cx="13" cy="10" r="1.4"/><circle cx="7" cy="14.5" r="1.4"/><circle cx="13" cy="14.5" r="1.4"/></svg>`,
  };

  function renderCard(item, index, total) {
    const metricsHtml = item.metrics
      .map((m) => `<span class="metric-chip">${escapeHtml(m)}</span>`)
      .join("");
    const isFirst = index === 0;
    const isLast = index === total - 1;
    const draggableAttr = state.reorderMode ? 'draggable="true"' : "";

    return `
      <article class="site-card" data-item-id="${escapeHtml(item.id)}" ${draggableAttr}>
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
              data-item-id="${escapeHtml(item.id)}"
              aria-label="${escapeHtml(item.title)} を前へ移動"
              title="前へ移動"
              ${isFirst ? "disabled" : ""}
            ><span>←</span></button>
            <button
              type="button"
              class="reorder-move-btn"
              data-action="move-next"
              data-item-id="${escapeHtml(item.id)}"
              aria-label="${escapeHtml(item.title)} を後ろへ移動"
              title="後ろへ移動"
              ${isLast ? "disabled" : ""}
            ><span>→</span></button>
          </div>
        </div>
        <div class="card-main">
          <a
            class="card-preview-link"
            href="${escapeHtml(item.url)}"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="${escapeHtml(item.title)} を開く"
            style="background: color-mix(in srgb, ${escapeHtml(item.swatch)} 10%, var(--bg-subtle))"
          >
            ${item.previewSvg}
            <span class="card-preview-badge">${escapeHtml(item.badge)}</span>
          </a>
          <div class="card-body">
            <div class="card-domain" title="${escapeHtml(item.url)}">${escapeHtml(item.domain)}</div>
            <h2 class="card-title">
              <a href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">
                ${escapeHtml(item.title)}
              </a>
            </h2>
            <p class="card-desc">${escapeHtml(item.summary)}</p>
            <div class="card-metrics">${metricsHtml}</div>
            <div class="card-actions">
              <a
                class="btn btn-primary"
                href="${escapeHtml(item.url)}"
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
                  data-item-id="${escapeHtml(item.id)}"
                >詳細</button>
                <button
                  type="button"
                  class="btn btn-ghost card-action-icon"
                  data-action="copy"
                  data-item-id="${escapeHtml(item.id)}"
                  title="URLコピー"
                  aria-label="${escapeHtml(item.title)} のURLをコピー"
                >${ICONS.copy}</button>
              </div>
            </div>
          </div>
        </div>
      </article>`;
  }

  function render() {
    const isExt = state.activeTab === "extensions";
    els.tabWebsites?.setAttribute("aria-selected", String(!isExt));
    els.tabExtensions?.setAttribute("aria-selected", String(isExt));
    if (els.countWebsites) els.countWebsites.textContent = String(DATA.websites.length);
    if (els.countExtensions) els.countExtensions.textContent = String(DATA.extensions.length);

    const list = getActiveItems();
    if (els.sitesGrid) {
      els.sitesGrid.classList.toggle("is-ext", isExt);
      els.sitesGrid.classList.toggle("is-reordering", state.reorderMode);
      els.sitesGrid.setAttribute(
        "aria-labelledby",
        isExt ? "tab-extensions" : "tab-websites"
      );
      els.sitesGrid.innerHTML = list
        .map((item, i) => renderCard(item, i, list.length))
        .join("");
    }
  }

  /* ---------- Detail Modal ---------- */

  function openModal(id) {
    const item = findItemById(id);
    if (!item || !els.modalBackdrop) return;

    state.activeModalId = id;
    state.lastFocusedEl = document.activeElement;

    els.modalKicker.textContent = `${item.badge} — ${item.subtitle}`;
    els.modalTitle.textContent = item.title;
    els.modalPreview.innerHTML = item.previewSvg;
    els.modalSummary.textContent = item.details;
    els.modalUrlText.textContent = item.url;

    els.modalFeatures.innerHTML = item.features
      .map((f) => `<li>${escapeHtml(f)}</li>`)
      .join("");

    els.modalMeta.innerHTML = `
      <span>公開: <code>${formatDate(item.createdAt)}</code></span>
      <span>更新: <code>${formatDate(item.updatedAt)}</code></span>`;

    if (item.repo) {
      els.modalRepoLink.href = item.repo;
      els.modalRepoLink.hidden = false;
    } else {
      els.modalRepoLink.hidden = true;
    }

    els.modalVisitLink.href = item.url;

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

  /* ---------- Drag & Drop ---------- */

  function initDragAndDrop() {
    if (!els.sitesGrid) return;

    els.sitesGrid.addEventListener("dragstart", (e) => {
      if (!state.reorderMode) return;
      const card = e.target.closest(".site-card");
      if (!card) return;
      state.dragSourceId = card.getAttribute("data-item-id");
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
      const targetId = card.getAttribute("data-item-id");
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
      const targetId = card?.getAttribute("data-item-id");
      if (targetId && targetId !== state.dragSourceId) {
        moveItemToTarget(state.dragSourceId, targetId);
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

  /* ---------- Events ---------- */

  function initEvents() {
    els.tabWebsites?.addEventListener("click", () => setActiveTab("websites"));
    els.tabExtensions?.addEventListener("click", () => setActiveTab("extensions"));

    els.reorderToggleBtn?.addEventListener("click", () => {
      setReorderMode(!state.reorderMode);
    });

    els.reorderDoneBtn?.addEventListener("click", () => {
      setReorderMode(false);
      showToast("表示順を保存しました");
    });

    els.reorderResetBtn?.addEventListener("click", () => {
      const tab = state.activeTab;
      state.orders[tab] = getDefaultOrder(tab);
      saveOrder(tab);
      render();
      showToast("初期順に戻しました");
    });

    document.addEventListener("click", (e) => {
      const actionBtn = e.target.closest("[data-action]");
      if (!actionBtn) return;
      const action = actionBtn.getAttribute("data-action");
      const id = actionBtn.getAttribute("data-item-id");
      const item = findItemById(id);
      if (!item) return;

      if (action === "detail") {
        openModal(item.id);
      } else if (action === "copy") {
        copyUrl(item.url, item.title);
      } else if (action === "move-prev") {
        moveItem(item.id, -1);
      } else if (action === "move-next") {
        moveItem(item.id, 1);
      }
    });

    els.modalClose?.addEventListener("click", closeModal);
    els.modalBackdrop?.addEventListener("click", (e) => {
      if (e.target === els.modalBackdrop) closeModal();
    });
    els.modalCopyBtn?.addEventListener("click", () => {
      const item = findItemById(state.activeModalId);
      if (item) copyUrl(item.url, item.title);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (state.activeModalId) {
          closeModal();
        } else if (state.reorderMode) {
          setReorderMode(false);
        }
      }
    });

    initDragAndDrop();
  }

  /* ---------- Init ---------- */

  initTheme();
  render();
  initEvents();
})();
