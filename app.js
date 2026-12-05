/**
 * Darksan Works — Webサイト / ブラウザ拡張機能 2タブ切替・GitHub Pages 自動検出・手動並び替え
 *
 * 新しいリポジトリが GitHub Pages で公開された場合、ソースコードを変更しなくても
 * GitHub 公開 API ＋ raw.githubusercontent.com から URL / タイトル / 説明を自動取得し、
 * 専用サムネイル付きで一覧に追加表示します。
 */

(function () {
  "use strict";

  const DATA = window.PORTAL_DATA;
  const GITHUB_USER = DATA.githubUser || "PG-Darksan";
  const EXCLUDED = new Set(
    (DATA.excludedRepos || []).map((name) => name.toLowerCase())
  );

  const ORDER_KEY_PREFIX = "darksan-portal-order-v4-";
  const AUTO_CACHE_KEY = "darksan-portal-auto-sites-v1";
  const AUTO_CACHE_TTL_MS = 2 * 60 * 1000; // 2分キャッシュ（更新ボタンで即再取得可能）
  const THEME_KEY = "darksan-portal-theme";

  const AUTO_PALETTES = [
    { bg: "#EEF3F8", accent: "#245B77", soft: "#DCE9F2" },
    { bg: "#EEF6F2", accent: "#1D7A5F", soft: "#D7EFE5" },
    { bg: "#F7F2EC", accent: "#A85632", soft: "#F0DFD3" },
    { bg: "#F2F3FA", accent: "#3B52B5", soft: "#DFE4F8" },
    { bg: "#F8F3F5", accent: "#9E3B59", soft: "#F1DFE5" },
    { bg: "#F6F5EC", accent: "#8C6D1F", soft: "#EDE7CE" },
  ];

  // 既知サイト + キャッシュ済み自動検出サイトを結合した実行時リスト
  const runtime = {
    websites: mergeWebsites(DATA.websites, loadCachedAutoSites().items),
    extensions: [...DATA.extensions],
  };

  const state = {
    activeTab: window.location.hash === "#extensions" ? "extensions" : "websites",
    reorderMode: false,
    syncing: false,
    orders: {
      websites: [],
      extensions: [],
    },
    dragSourceId: null,
    activeModalId: null,
    lastFocusedEl: null,
  };

  state.orders.websites = loadOrder("websites");
  state.orders.extensions = loadOrder("extensions");

  const els = {
    tabWebsites: document.getElementById("tab-websites"),
    tabExtensions: document.getElementById("tab-extensions"),
    countWebsites: document.getElementById("count-websites"),
    countExtensions: document.getElementById("count-extensions"),
    syncBtn: document.getElementById("sync-btn"),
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

  /* ---------- Utilities ---------- */

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function decodeHtmlEntities(str) {
    const el = document.createElement("textarea");
    el.innerHTML = str;
    return el.value;
  }

  function formatDate(iso) {
    return iso ? String(iso).slice(0, 10).replace(/-/g, ".") : "";
  }

  function hashString(str) {
    let h = 0;
    for (let i = 0; i < str.length; i++) {
      h = (h * 31 + str.charCodeAt(i)) >>> 0;
    }
    return h;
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
      showToast(`コピーしました：${title}`);
    } catch {
      showToast("コピーに失敗しました");
    }
  }

  /* ---------- Auto-Discovered Site Helpers ---------- */

  function buildAutoPreviewSvg(site) {
    const palette = AUTO_PALETTES[hashString(site.repoName || site.id) % AUTO_PALETTES.length];
    const shortTitle =
      site.title.length > 16 ? `${site.title.slice(0, 15)}…` : site.title;
    const shortDomain =
      site.domain.length > 34 ? `${site.domain.slice(0, 33)}…` : site.domain;

    return `
      <svg class="card-preview-svg" viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${escapeHtml(site.title)} プレビュー">
        <rect width="480" height="300" fill="${palette.bg}"/>
        <circle cx="404" cy="242" r="110" fill="${palette.accent}" fill-opacity="0.09"/>
        <rect x="26" y="22" width="428" height="256" rx="12" fill="#FFFFFF" stroke="${palette.accent}" stroke-opacity="0.22" stroke-width="1.5"/>
        <rect x="26" y="22" width="428" height="34" rx="12" fill="${palette.soft}"/>
        <rect x="26" y="44" width="428" height="12" fill="${palette.soft}"/>
        <circle cx="44" cy="39" r="4" fill="${palette.accent}" fill-opacity="0.45"/>
        <circle cx="58" cy="39" r="4" fill="${palette.accent}" fill-opacity="0.3"/>
        <circle cx="72" cy="39" r="4" fill="${palette.accent}" fill-opacity="0.2"/>
        <rect x="120" y="31" width="240" height="16" rx="8" fill="#FFFFFF"/>
        <text x="240" y="42.5" text-anchor="middle" font-family="monospace" font-size="9.5" fill="#475569">${escapeHtml(shortDomain)}</text>
        <rect x="46" y="76" width="68" height="18" rx="9" fill="${palette.soft}"/>
        <rect x="58" y="83" width="44" height="4" rx="2" fill="${palette.accent}"/>
        <text x="46" y="126" font-family="sans-serif" font-weight="700" font-size="22" fill="#152028">${escapeHtml(shortTitle)}</text>
        <rect x="46" y="142" width="240" height="7" rx="3.5" fill="#64748B" fill-opacity="0.42"/>
        <rect x="46" y="156" width="188" height="7" rx="3.5" fill="#64748B" fill-opacity="0.30"/>
        <rect x="46" y="182" width="122" height="74" rx="9" fill="${palette.bg}" stroke="${palette.accent}" stroke-opacity="0.22"/>
        <rect x="179" y="182" width="122" height="74" rx="9" fill="${palette.bg}" stroke="${palette.accent}" stroke-opacity="0.22"/>
        <rect x="312" y="182" width="122" height="74" rx="9" fill="${palette.accent}" fill-opacity="0.12" stroke="${palette.accent}" stroke-opacity="0.3"/>
        <rect x="60" y="198" width="54" height="7" rx="3.5" fill="${palette.accent}"/>
        <rect x="60" y="214" width="92" height="5" rx="2.5" fill="#64748B" fill-opacity="0.45"/>
        <rect x="193" y="198" width="62" height="7" rx="3.5" fill="${palette.accent}"/>
        <rect x="193" y="214" width="88" height="5" rx="2.5" fill="#64748B" fill-opacity="0.45"/>
        <rect x="326" y="198" width="56" height="7" rx="3.5" fill="${palette.accent}"/>
        <rect x="326" y="214" width="90" height="5" rx="2.5" fill="#64748B" fill-opacity="0.45"/>
      </svg>`;
  }

  function hydrateAutoItem(raw) {
    const palette = AUTO_PALETTES[hashString(raw.repoName || raw.id) % AUTO_PALETTES.length];
    const item = {
      id: raw.id,
      repoName: raw.repoName,
      title: raw.title || raw.repoName,
      subtitle: raw.subtitle || "GitHub Pages 公開サイト",
      url: raw.url,
      domain: raw.domain,
      repo: raw.repo,
      badge: raw.badge || "Webサイト",
      updatedAt: raw.updatedAt || "",
      createdAt: raw.createdAt || "",
      swatch: raw.swatch || palette.accent,
      summary: raw.summary || `${raw.title || raw.repoName}（GitHub Pages 公開サイト）`,
      details: raw.details || raw.summary || `${raw.title || raw.repoName} の公開ページです。`,
      metrics: Array.isArray(raw.metrics) && raw.metrics.length > 0 ? raw.metrics : ["自動取得", "GitHub Pages"],
      features:
        Array.isArray(raw.features) && raw.features.length > 0
          ? raw.features
          : ["GitHub Pages の公開リポジトリから自動で検出・掲載されました"],
      autoDiscovered: true,
    };
    item.previewSvg = buildAutoPreviewSvg(item);
    return item;
  }

  function mergeWebsites(staticList, autoRawList) {
    const knownRepoNames = new Set(
      staticList.map((s) => (s.repoName || s.id).toLowerCase())
    );
    const extras = [];
    for (const raw of autoRawList || []) {
      const key = (raw.repoName || raw.id || "").toLowerCase();
      if (!key || knownRepoNames.has(key) || EXCLUDED.has(key)) continue;
      knownRepoNames.add(key);
      extras.push(hydrateAutoItem(raw));
    }
    // 新しく自動追加されたサイトを先頭に配置して気付きやすくする（並び替えで自由に移動可）
    return [...extras, ...staticList];
  }

  function loadCachedAutoSites() {
    try {
      const raw = window.localStorage.getItem(AUTO_CACHE_KEY);
      if (!raw) return { fetchedAt: 0, items: [] };
      const parsed = JSON.parse(raw);
      return {
        fetchedAt: Number(parsed.fetchedAt) || 0,
        items: Array.isArray(parsed.items) ? parsed.items : [],
      };
    } catch {
      return { fetchedAt: 0, items: [] };
    }
  }

  function saveCachedAutoSites(items) {
    try {
      window.localStorage.setItem(
        AUTO_CACHE_KEY,
        JSON.stringify({ fetchedAt: Date.now(), items })
      );
    } catch {
      // Ignore storage errors
    }
  }

  async function fetchTextSafe(url) {
    try {
      const res = await fetch(url, { cache: "no-store" });
      if (!res.ok) return null;
      return await res.text();
    } catch {
      return null;
    }
  }

  function parseTitleParts(rawTitle, fallback) {
    const clean = decodeHtmlEntities(rawTitle || "").replace(/\s+/g, " ").trim();
    if (!clean) return { title: fallback, subtitle: "GitHub Pages 公開サイト" };
    const parts = clean.split(/\s*[—–|｜]\s*|\s+-\s+/);
    if (parts.length >= 2) {
      return {
        title: parts[0].trim() || fallback,
        subtitle: parts.slice(1).join(" / ").trim(),
      };
    }
    return { title: clean, subtitle: "GitHub Pages 公開サイト" };
  }

  function extractHtmlMeta(html) {
    if (!html) return null;
    const isNoIndex = /<meta[^>]+name=["']robots["'][^>]+content=["'][^"']*noindex/i.test(
      html
    ) || /<meta[^>]+content=["'][^"']*noindex[^"']*["'][^>]+name=["']robots["']/i.test(html);

    const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    const descMatch =
      html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)["']/i) ||
      html.match(/<meta[^>]+content=["']([^"']*)["'][^>]+name=["']description["']/i);

    return {
      isNoIndex,
      title: titleMatch ? titleMatch[1].trim() : "",
      description: descMatch ? decodeHtmlEntities(descMatch[1]).trim() : "",
    };
  }

  function toDomainLabel(url) {
    try {
      const u = new URL(url);
      const path = u.pathname.replace(/\/$/, "");
      return path && path !== "/" ? `${u.host}${path}` : u.host;
    } catch {
      return url;
    }
  }

  async function enrichNewRepo(repo) {
    const branch = repo.default_branch || "main";
    const rawBase = `https://raw.githubusercontent.com/${encodeURIComponent(
      GITHUB_USER
    )}/${encodeURIComponent(repo.name)}/${encodeURIComponent(branch)}`;

    // CNAME と index.html を並行プローブ（raw.githubusercontent.com は API レート制限なし）
    const [cnameRoot, cnameDist, htmlRoot, htmlDist, htmlDocs] = await Promise.all([
      fetchTextSafe(`${rawBase}/CNAME`),
      fetchTextSafe(`${rawBase}/dist/CNAME`),
      fetchTextSafe(`${rawBase}/index.html`),
      fetchTextSafe(`${rawBase}/dist/index.html`),
      fetchTextSafe(`${rawBase}/docs/index.html`),
    ]);

    const htmlMeta = extractHtmlMeta(htmlRoot || htmlDist || htmlDocs);
    if (htmlMeta && htmlMeta.isNoIndex) {
      return null; // 閲覧制限 / noindex ページは自動除外
    }

    const cname = (cnameRoot || cnameDist || "").trim().split(/\s+/)[0];
    let liveUrl = "";
    if (cname && /^[a-z0-9.-]+\.[a-z]{2,}$/i.test(cname)) {
      liveUrl = `https://${cname}/`;
    } else if (repo.homepage && /^https?:\/\//i.test(repo.homepage.trim())) {
      liveUrl = repo.homepage.trim();
    } else {
      liveUrl = `https://${GITHUB_USER.toLowerCase()}.github.io/${repo.name}/`;
    }

    const parsed = parseTitleParts(
      (htmlMeta && htmlMeta.title) || "",
      repo.name
    );
    const desc =
      (htmlMeta && htmlMeta.description) ||
      (repo.description || "").trim() ||
      `${parsed.title} の公開ページです。`;
    const shortSummary = desc.length > 72 ? `${desc.slice(0, 71)}…` : desc;

    const palette = AUTO_PALETTES[hashString(repo.name) % AUTO_PALETTES.length];

    return {
      id: `auto-${repo.name.toLowerCase()}`,
      repoName: repo.name,
      title: parsed.title,
      subtitle: parsed.subtitle,
      url: liveUrl,
      domain: toDomainLabel(liveUrl),
      repo: repo.html_url,
      badge: "NEW",
      updatedAt: (repo.pushed_at || "").slice(0, 10),
      createdAt: (repo.created_at || "").slice(0, 10),
      swatch: palette.accent,
      summary: shortSummary,
      details: desc,
      metrics: ["自動検出", repo.language || "Web"],
      features: [
        `GitHub リポジトリ（${repo.name}）の GitHub Pages 公開を自動検出して表示`,
        `公開URL: ${liveUrl}`,
      ],
    };
  }

  async function syncFromGitHub(forceRefresh = false) {
    if (state.syncing) return;

    const cached = loadCachedAutoSites();
    if (!forceRefresh && Date.now() - cached.fetchedAt < AUTO_CACHE_TTL_MS) {
      return;
    }

    state.syncing = true;
    els.syncBtn?.classList.add("is-spinning");
    if (els.syncBtn) els.syncBtn.disabled = true;

    try {
      const repos = [];
      for (let page = 1; page <= 3; page++) {
        const res = await fetch(
          `https://api.github.com/users/${encodeURIComponent(
            GITHUB_USER
          )}/repos?per_page=100&sort=pushed&page=${page}`,
          { headers: { Accept: "application/vnd.github+json" } }
        );
        if (!res.ok) throw new Error(`GitHub API HTTP ${res.status}`);
        const batch = await res.json();
        if (!Array.isArray(batch) || batch.length === 0) break;
        repos.push(...batch);
        if (batch.length < 100) break;
      }

      const knownByRepo = new Map(
        DATA.websites.map((s) => [(s.repoName || s.id).toLowerCase(), s])
      );
      const prevAutoIds = new Set(
        runtime.websites.filter((s) => s.autoDiscovered).map((s) => s.id)
      );

      const candidates = [];
      for (const repo of repos) {
        if (!repo.has_pages || repo.archived) continue;
        const key = repo.name.toLowerCase();
        if (EXCLUDED.has(key)) continue;

        const existing = knownByRepo.get(key);
        if (existing) {
          if (repo.pushed_at) {
            existing.updatedAt = repo.pushed_at.slice(0, 10);
          }
          continue;
        }
        candidates.push(repo);
      }

      const enrichedResults = await Promise.all(candidates.map(enrichNewRepo));
      const discovered = enrichedResults.filter(Boolean);

      saveCachedAutoSites(discovered);

      runtime.websites = mergeWebsites(DATA.websites, discovered);
      reconcileOrder("websites");
      render();

      if (forceRefresh) {
        const newlyAdded = discovered.filter((d) => !prevAutoIds.has(d.id)).length;
        showToast(
          newlyAdded > 0
            ? `新しい公開ページを ${newlyAdded} 件追加しました`
            : `最新です（全 ${runtime.websites.length} サイト）`
        );
      }
    } catch {
      if (forceRefresh) {
        showToast("GitHub からの最新取得に失敗しました");
      }
    } finally {
      state.syncing = false;
      els.syncBtn?.classList.remove("is-spinning");
      if (els.syncBtn) els.syncBtn.disabled = false;
    }
  }

  /* ---------- Order Persistence ---------- */

  function getDefaultOrder(tab) {
    return (runtime[tab] || []).map((item) => item.id);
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
      // 自動追加された新規サイトは先頭へ、既知の未登録項目は末尾へ補完
      const autoFront = [];
      const tail = [];
      for (const item of runtime[tab] || []) {
        if (!cleaned.includes(item.id)) {
          if (item.autoDiscovered) autoFront.push(item.id);
          else tail.push(item.id);
        }
      }
      return [...autoFront, ...cleaned, ...tail];
    } catch {
      return [...def];
    }
  }

  function reconcileOrder(tab) {
    const items = runtime[tab] || [];
    const valid = new Set(items.map((x) => x.id));
    const current = (state.orders[tab] || []).filter((id) => valid.has(id));
    const newAuto = [];
    const missingStatic = [];
    for (const item of items) {
      if (!current.includes(item.id)) {
        if (item.autoDiscovered) newAuto.push(item.id);
        else missingStatic.push(item.id);
      }
    }
    state.orders[tab] = [...newAuto, ...current, ...missingStatic];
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

  /* ---------- Data & Reordering ---------- */

  function getActiveItems() {
    const tab = state.activeTab;
    const items = runtime[tab] || [];
    const order = state.orders[tab] || [];
    const orderMap = new Map(order.map((id, i) => [id, i]));
    return [...items].sort(
      (a, b) => (orderMap.get(a.id) ?? 0) - (orderMap.get(b.id) ?? 0)
    );
  }

  function findItemById(id) {
    return (
      runtime.websites.find((x) => x.id === id) ||
      runtime.extensions.find((x) => x.id === id) ||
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
    if (els.countWebsites) {
      els.countWebsites.textContent = String(runtime.websites.length);
    }
    if (els.countExtensions) {
      els.countExtensions.textContent = String(runtime.extensions.length);
    }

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

    els.syncBtn?.addEventListener("click", () => {
      syncFromGitHub(true);
    });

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
  // 起動時にバックグラウンドで GitHub の最新公開ページを自動確認
  syncFromGitHub(false);
})();
