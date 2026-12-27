/**
 * Yusfat Modest Wears — Storefront Application Script (app.js)
 *
 * Drop-in replacement for assets/js/app.js.
 * Works directly with the existing index.html and styles.css with zero required edits.
 *
 * Quick customization:
 *   - Update store phone, email, or delivery details in CONFIG.business below.
 *   - To enable live Naira prices & automatic bag subtotals, set `priceAmount`
 *     (e.g. `priceAmount: 25000`) on any item inside CONFIG.products.
 */
(function (global) {
  "use strict";

  /* --------------------------------------------------------------------------
   * 1. Configuration & Catalog Data
   * ----------------------------------------------------------------------- */
  const CONFIG = {
    business: {
      name: "Yusfat Modest Wears",
      phoneLocal: "08131590975",
      phoneIntl: "+234 813 159 0975",
      whatsappNumber: "2348131590975",
      email: "yusuffatimah1403@gmail.com",
      location: "Ilorin, Kwara State, Nigeria",
      delivery: "Nationwide Delivery (Across Nigeria)",
      paymentPolicy: "Payment Before Delivery",
      currency: "NGN",
    },
    storageKeys: {
      bag: "yusfat_modest_bag_v2",
      legacyBag: "yusfat_modest_bag",
      bagAddress: "yusfat_modest_bag_address_v2",
      chat: "yusfat_modest_chat_v2",
      draft: "yusfat_modest_inquiry_draft_v2",
    },
    ui: {
      toastMs: 2800,
      searchDebounceMs: 120,
      chatTypingMs: 360,
      maxBagQty: 99,
      maxChatHistory: 40,
      mobileBreakpoint: 820,
    },
    products: [
      {
        id: "mj-emerald-satin",
        name: "Emerald Satin Men's Jalabia",
        category: "mens-jalabia",
        tags: ["mens-jalabia", "jalabia", "men", "emerald", "satin", "gold"],
        categoryLabel: "Men's Jalabia",
        sizeLabel: "Sizes on request",
        sizes: ["54", "56", "58 XL", "60 XL", "62 XL"],
        priceAmount: null, // Set a number (e.g. 25000) to show ₦25,000 and auto-total the bag
        price: "Price on inquiry",
        image: "assets/images/products/mens-jalabia-emerald-satin.jpg",
        description:
          "Lustrous deep emerald green jalabia with structured mandarin collar, chest pocket, and gold diamond button detailing.",
      },
      {
        id: "mj-alafdal-58xl",
        name: "Alafdal Textured Emerald Jalabia",
        category: "mens-jalabia",
        tags: ["mens-jalabia", "jalabia", "men", "emerald", "alafdal", "58xl", "58"],
        categoryLabel: "Men's Jalabia",
        sizeLabel: "58 XL",
        sizes: ["58 XL", "56", "60 XL", "62 XL"],
        priceAmount: null,
        price: "Price on inquiry",
        image: "assets/images/products/mens-jalabia-emerald-58xl.jpg",
        description:
          "Boxed premium woven emerald jalabia (Alafdal, size 58 XL shown) featuring square crystal-and-gold buttons and neat collar trim.",
      },
      {
        id: "mj-alafdal-60xl",
        name: "Alafdal Deep Teal Jalabia",
        category: "mens-jalabia",
        tags: ["mens-jalabia", "jalabia", "men", "teal", "alafdal", "60xl", "60"],
        categoryLabel: "Men's Jalabia",
        sizeLabel: "60 XL",
        sizes: ["60 XL", "58 XL", "62 XL"],
        priceAmount: null,
        price: "Price on inquiry",
        image: "assets/images/products/mens-jalabia-teal-60xl.jpg",
        description:
          "Finely textured deep teal jalabia (Alafdal, size 60 XL shown) finished with gold-framed square buttons and chest pocket plate.",
      },
      {
        id: "mj-alafdal-62xl",
        name: "Alafdal Olive Green Jalabia",
        category: "mens-jalabia",
        tags: ["mens-jalabia", "jalabia", "men", "olive", "green", "alafdal", "62xl", "62"],
        categoryLabel: "Men's Jalabia",
        sizeLabel: "62 XL",
        sizes: ["62 XL", "58 XL", "60 XL"],
        priceAmount: null,
        price: "Price on inquiry",
        image: "assets/images/products/mens-jalabia-olive-62xl.jpg",
        description:
          "Rich olive green woven jalabia (Alafdal, size 62 XL shown) with gold square buttons, breathable fabric, and tailored cuffs.",
      },
      {
        id: "mj-forest-chain",
        name: "Forest Green Chain-Pin Jalabia",
        category: "mens-jalabia",
        tags: ["mens-jalabia", "jalabia", "men", "forest", "green", "chain"],
        categoryLabel: "Men's Jalabia",
        sizeLabel: "Sizes on request",
        sizes: ["54", "56", "58 XL", "60 XL", "62 XL"],
        priceAmount: null,
        price: "Price on inquiry",
        image: "assets/images/products/mens-jalabia-forest-chain.jpg",
        description:
          "Subtle striped forest green jalabia styled with a metallic chest chain pin, mandarin collar, and coordinated diamond buttons.",
      },
      {
        id: "wa-ombre-hijab",
        name: "Emerald Ombre Jalabia & Hijab Set",
        category: "womens-abaya",
        tags: ["womens-abaya", "hijab-set", "ladies", "women", "jalabia", "abaya", "hijab", "ombre", "green"],
        categoryLabel: "Abaya & Hijab Set",
        sizeLabel: "Includes Hijab",
        sizes: ["Standard", "M", "L", "XL", "XXL"],
        priceAmount: null,
        price: "Price on inquiry",
        image: "assets/images/products/womens-abaya-ombre-hijab.jpg",
        description:
          "Flowing emerald-to-ivory ombre ladies' jalabia / abaya with flared sleeves, paired with a matching deep green hijab.",
      },
      {
        id: "wa-emerald-124",
        name: "Embroidered Emerald Abaya (Code 124)",
        category: "womens-abaya",
        tags: ["womens-abaya", "women", "ladies", "abaya", "embroidered", "124", "emerald"],
        categoryLabel: "Women's Abaya",
        sizeLabel: "Code 124",
        sizes: ["Standard", "M", "L", "XL", "XXL"],
        priceAmount: null,
        price: "Price on inquiry",
        image: "assets/images/products/womens-abaya-emerald-124.jpg",
        description:
          "Full-length deep emerald abaya featuring ornate champagne-beige yoke embroidery, flared bell cuffs, and vertical front trim.",
      },
      {
        id: "wa-teal-1460",
        name: "Beaded Teal Abaya & Hijab (Code 1460)",
        category: "womens-abaya",
        tags: ["womens-abaya", "hijab-set", "women", "ladies", "abaya", "hijab", "1460", "teal", "beaded"],
        categoryLabel: "Abaya & Hijab Set",
        sizeLabel: "Code 1460",
        sizes: ["Standard", "M", "L", "XL", "XXL"],
        priceAmount: null,
        price: "Price on inquiry",
        image: "assets/images/products/womens-abaya-teal-1460.jpg",
        description:
          "Deep teal open-front style abaya decorated with floral beadwork on the bodice, waist, and cuffs, styled with a warm beige hijab.",
      },
      {
        id: "mc-geo-225",
        name: "Embroidered Geometric Men's Cap",
        category: "mens-cap",
        tags: ["mens-cap", "cap", "fila", "hula", "men", "22.5", "geometric"],
        categoryLabel: "Men's Cap",
        sizeLabel: "Size 22.5",
        sizes: ["22", "22.5", "23", "23.5"],
        priceAmount: null,
        price: "Price on inquiry",
        image: "assets/images/products/mens-cap-geometric-22-5.jpg",
        description:
          "Traditional woven men's cap (size 22.5 shown) crafted with multicolor geometric motifs in blue, gold, black, and cream.",
      },
      {
        id: "mc-navy-23",
        name: "Royal Navy & Gold Men's Cap",
        category: "mens-cap",
        tags: ["mens-cap", "cap", "fila", "hula", "men", "23", "navy", "gold"],
        categoryLabel: "Men's Cap",
        sizeLabel: "Size 23",
        sizes: ["22", "22.5", "23", "23.5"],
        priceAmount: null,
        price: "Price on inquiry",
        image: "assets/images/products/mens-cap-navy-gold-23.jpg",
        description:
          "Intricately patterned traditional men's cap (size 23 shown) in deep navy, royal blue, gold, and white geometric embroidery.",
      },
    ],
    categories: [
      { id: "all", label: "All Samples" },
      { id: "mens-jalabia", label: "Men's Jalabia" },
      { id: "womens-abaya", label: "Women's Abaya & Jalabia" },
      { id: "hijab-set", label: "Hijab Sets" },
      { id: "mens-cap", label: "Men's Caps" },
    ],
    quickReplies: [
      "Do you deliver to my state?",
      "Payment policy",
      "Available products",
      "Available sizes",
      "Contact WhatsApp",
    ],
  };

  /* Lookup map for O(1) product resolution */
  const PRODUCT_MAP = new Map(CONFIG.products.map((p) => [p.id, p]));
  const VALID_FILTER_IDS = new Set(CONFIG.categories.map((c) => c.id));

  /* --------------------------------------------------------------------------
   * 2. Utilities
   * ----------------------------------------------------------------------- */
  const $ = (selector, root = document) => root.querySelector(selector);
  const $id = (id) => document.getElementById(id);

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function debounce(fn, wait) {
    let timer = null;
    return function debounced(...args) {
      clearTimeout(timer);
      timer = setTimeout(() => fn.apply(this, args), wait);
    };
  }

  function formatNaira(amount) {
    if (typeof amount !== "number" || !Number.isFinite(amount) || amount <= 0) {
      return null;
    }
    try {
      return new Intl.NumberFormat("en-NG", {
        style: "currency",
        currency: CONFIG.business.currency,
        maximumFractionDigits: 0,
      }).format(amount);
    } catch (_) {
      return "₦" + Math.round(amount).toLocaleString("en-US");
    }
  }

  function getProductPriceText(product) {
    const formatted = formatNaira(product.priceAmount);
    return formatted || product.price || "Price on inquiry";
  }

  function getDefaultSize(product) {
    if (!product || !Array.isArray(product.sizes) || !product.sizes.length) {
      return product ? product.sizeLabel : "Standard";
    }
    const labelMatch = product.sizes.find(
      (s) => s.toLowerCase() === String(product.sizeLabel || "").toLowerCase()
    );
    return labelMatch || product.sizes[0];
  }

  function clampQty(qty) {
    const n = parseInt(qty, 10);
    if (!Number.isFinite(n) || n < 1) return 1;
    return Math.min(CONFIG.ui.maxBagQty, n);
  }

  function makeBagKey(id, size) {
    return `${id}::${size}`;
  }

  function formatTime(isoOrDate) {
    const d = isoOrDate instanceof Date ? isoOrDate : new Date(isoOrDate);
    if (Number.isNaN(d.getTime())) return "";
    try {
      return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    } catch (_) {
      return "";
    }
  }

  function waUrl(message) {
    return (
      "https://wa.me/" +
      CONFIG.business.whatsappNumber +
      "?text=" +
      encodeURIComponent(message || "")
    );
  }

  function mailtoUrl(subject, body) {
    return (
      "mailto:" +
      CONFIG.business.email +
      "?subject=" +
      encodeURIComponent(subject || "") +
      "&body=" +
      encodeURIComponent(body || "")
    );
  }

  const safeStorage = {
    get(key, fallback) {
      try {
        const raw = global.localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
      } catch (_) {
        return fallback;
      }
    },
    set(key, value) {
      try {
        global.localStorage.setItem(key, JSON.stringify(value));
      } catch (_) {
        // Ignore storage quota or sandbox restrictions
      }
    },
    remove(key) {
      try {
        global.localStorage.removeItem(key);
      } catch (_) {
        // Ignore
      }
    },
  };

  function getShareUrl(params) {
    try {
      const url = new URL(global.location.href);
      url.search = "";
      url.hash = params.product ? "products" : url.hash;
      Object.entries(params).forEach(([k, v]) => {
        if (v) url.searchParams.set(k, v);
      });
      return url.toString();
    } catch (_) {
      return global.location.href;
    }
  }

  function syncUrlParams(patch) {
    try {
      if (!global.history || !global.history.replaceState) return;
      const url = new URL(global.location.href);
      Object.entries(patch).forEach(([k, v]) => {
        if (v === null || v === undefined || v === "" || (k === "category" && v === "all")) {
          url.searchParams.delete(k);
        } else {
          url.searchParams.set(k, v);
        }
      });
      global.history.replaceState(null, "", url.pathname + url.search + url.hash);
    } catch (_) {
      // Ignore in restricted iframe/history environments
    }
  }

  /* --------------------------------------------------------------------------
   * 3. Subtle Self-Contained Style Enhancements (no CSS file edit required)
   * ----------------------------------------------------------------------- */
  function injectEnhancementStyles() {
    if ($id("ymw-enhanced-styles")) return;
    const style = document.createElement("style");
    style.id = "ymw-enhanced-styles";
    style.textContent = `
      .nav-links a.is-current { color: #0b5d44; font-weight: 700; }
      .ymw-bag-summary {
        display: flex; align-items: center; justify-content: space-between;
        gap: 0.5rem; padding: 0.55rem 0 0.7rem;
        border-bottom: 1px solid rgba(11, 93, 68, 0.12);
        margin-bottom: 0.65rem; font-size: 0.86rem; color: #31453e;
      }
      .ymw-bag-clear {
        background: none; border: 0; color: #9f2a2a; cursor: pointer;
        font-size: 0.8rem; font-weight: 600; padding: 0.2rem 0.4rem; border-radius: 6px;
      }
      .ymw-bag-clear:hover { background: rgba(159, 42, 42, 0.08); }
      .ymw-bag-size {
        font-size: 0.78rem; padding: 0.22rem 0.4rem; border-radius: 6px;
        border: 1px solid rgba(11, 93, 68, 0.22); background: #fff; color: #163028;
        max-width: 120px;
      }
      .ymw-msg-wrap { display: flex; flex-direction: column; gap: 0.18rem; }
      .ymw-msg-wrap.user { align-items: flex-end; }
      .ymw-msg-wrap.bot { align-items: flex-start; }
      .ymw-msg-wrap .msg { white-space: pre-line; margin: 0; }
      .ymw-msg-time { font-size: 0.68rem; opacity: 0.6; padding: 0 0.35rem; }
      .ymw-chat-action {
        margin-top: 0.35rem; align-self: flex-start; font-size: 0.76rem;
        padding: 0.28rem 0.6rem; border-radius: 999px; cursor: pointer;
        border: 1px solid #0b5d44; background: #f2f8f5; color: #0b5d44; font-weight: 600;
      }
      .ymw-chat-action:hover { background: #0b5d44; color: #fff; }
      .ymw-typing { display: inline-flex; gap: 4px; align-items: center; padding: 0.65rem 0.85rem; }
      .ymw-typing span {
        width: 6px; height: 6px; border-radius: 50%; background: #0b5d44; opacity: 0.4;
        animation: ymwPulse 1.1s infinite ease-in-out;
      }
      .ymw-typing span:nth-child(2) { animation-delay: 0.18s; }
      .ymw-typing span:nth-child(3) { animation-delay: 0.36s; }
      @keyframes ymwPulse {
        0%, 80%, 100% { transform: scale(0.8); opacity: 0.35; }
        40% { transform: scale(1.1); opacity: 1; }
      }
      .ymw-field-error {
        border-color: #b42318 !important;
        box-shadow: 0 0 0 3px rgba(180, 35, 24, 0.12) !important;
      }
      .ymw-error-text {
        display: block; color: #b42318; font-size: 0.76rem; margin-top: 0.28rem; font-weight: 500;
      }
      .ymw-chat-reset {
        background: none; border: 0; color: rgba(255,255,255,0.8); font-size: 0.72rem;
        cursor: pointer; text-decoration: underline; padding: 0; margin-left: auto; margin-right: 0.5rem;
      }
      .ymw-chat-reset:hover { color: #fff; }
      .ymw-share-btn {
        background: none; border: 1px dashed rgba(11, 93, 68, 0.35); color: #0b5d44;
        border-radius: 8px; padding: 0.45rem 0.75rem; font-size: 0.82rem; font-weight: 600;
        cursor: pointer;
      }
      .ymw-share-btn:hover { background: rgba(11, 93, 68, 0.06); }
      .ymw-empty-btn { margin-top: 0.85rem; }
      .product-media[role="button"] { cursor: pointer; }
      .product-media[role="button"]:focus-visible {
        outline: 3px solid #c9a24b; outline-offset: 2px;
      }
      .ymw-bag-hint {
        display: flex; align-items: center; justify-content: space-between; gap: 0.6rem;
        background: #f2f8f5; border: 1px solid rgba(11, 93, 68, 0.18);
        padding: 0.55rem 0.75rem; border-radius: 10px; font-size: 0.82rem;
        margin-bottom: 0.85rem; color: #163028;
      }
    `;
    document.head.appendChild(style);
  }

  /* --------------------------------------------------------------------------
   * 4. State Management
   * ----------------------------------------------------------------------- */
  function loadBag() {
    const raw =
      safeStorage.get(CONFIG.storageKeys.bag, null) ??
      safeStorage.get(CONFIG.storageKeys.legacyBag, []);
    if (!Array.isArray(raw)) return [];

    const merged = new Map();
    raw.forEach((entry) => {
      if (!entry || !PRODUCT_MAP.has(entry.id)) return;
      const product = PRODUCT_MAP.get(entry.id);
      const size =
        typeof entry.size === "string" && entry.size.trim()
          ? entry.size.trim()
          : getDefaultSize(product);
      const qty = clampQty(entry.qty);
      const key = makeBagKey(product.id, size);
      if (merged.has(key)) {
        merged.get(key).qty = clampQty(merged.get(key).qty + qty);
      } else {
        merged.set(key, { id: product.id, size, qty });
      }
    });
    return Array.from(merged.values());
  }

  function loadChatHistory() {
    const raw = safeStorage.get(CONFIG.storageKeys.chat, []);
    if (!Array.isArray(raw)) return [];
    return raw
      .filter((m) => m && (m.role === "bot" || m.role === "user") && typeof m.text === "string")
      .slice(-CONFIG.ui.maxChatHistory);
  }

  const state = {
    filter: "all",
    search: "",
    bag: loadBag(),
    activeProductId: null,
    modalQty: 1,
    chatHistory: loadChatHistory(),
    chatRendered: false,
    chatTimer: null,
    toastTimer: null,
    lastFocusedEl: null,
  };

  function saveBag() {
    safeStorage.set(CONFIG.storageKeys.bag, state.bag);
  }

  function saveChatHistory() {
    safeStorage.set(
      CONFIG.storageKeys.chat,
      state.chatHistory.slice(-CONFIG.ui.maxChatHistory)
    );
  }

  /* --------------------------------------------------------------------------
   * 5. Toast & Clipboard
   * ----------------------------------------------------------------------- */
  function showToast(text) {
    const el = $id("toast");
    if (!el) return;
    el.textContent = text;
    el.classList.add("show");
    clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(() => el.classList.remove("show"), CONFIG.ui.toastMs);
  }

  function fallbackCopy(text, label) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.top = "-9999px";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      const ok = document.execCommand("copy");
      showToast(ok ? (label || "Copied") + " copied to clipboard." : "Please copy: " + text);
    } catch (_) {
      showToast("Copy failed — please copy manually: " + text);
    } finally {
      document.body.removeChild(ta);
    }
  }

  function copyText(text, label) {
    if (navigator.clipboard && global.isSecureContext) {
      navigator.clipboard.writeText(text).then(
        () => showToast((label || "Copied") + " copied to clipboard."),
        () => fallbackCopy(text, label)
      );
    } else {
      fallbackCopy(text, label);
    }
  }

  /* --------------------------------------------------------------------------
   * 6. Product Filtering, Tokenized Search & Rendering
   * ----------------------------------------------------------------------- */
  function matchesCategory(product, filterId) {
    return (
      filterId === "all" ||
      product.category === filterId ||
      (Array.isArray(product.tags) && product.tags.includes(filterId))
    );
  }

  function countForFilter(filterId) {
    if (filterId === "all") return CONFIG.products.length;
    return CONFIG.products.filter((p) => matchesCategory(p, filterId)).length;
  }

  function getFilteredProducts() {
    const rawQuery = state.search.trim().toLowerCase();
    const tokens = rawQuery ? rawQuery.split(/\s+/).filter(Boolean) : [];

    const results = [];
    CONFIG.products.forEach((p, originalIndex) => {
      if (!matchesCategory(p, state.filter)) return;
      if (!tokens.length) {
        results.push({ product: p, score: 0, idx: originalIndex });
        return;
      }

      const nameLower = p.name.toLowerCase();
      const sizeLower = String(p.sizeLabel || "").toLowerCase();
      const haystack = [
        p.name,
        p.categoryLabel,
        p.sizeLabel,
        p.description,
        ...(p.sizes || []),
        ...(p.tags || []),
      ]
        .join(" ")
        .toLowerCase();

      const allMatch = tokens.every((tok) => haystack.includes(tok));
      if (!allMatch) return;

      let score = 0;
      tokens.forEach((tok) => {
        if (nameLower.includes(tok)) score += 3;
        if (sizeLower.includes(tok)) score += 2;
      });
      if (nameLower.includes(rawQuery)) score += 5;

      results.push({ product: p, score, idx: originalIndex });
    });

    results.sort((a, b) => b.score - a.score || a.idx - b.idx);
    return results.map((r) => r.product);
  }

  function renderFilters() {
    const wrap = $id("filterTabs");
    if (!wrap) return;
    wrap.innerHTML = CONFIG.categories
      .map((f) => {
        const isActive = state.filter === f.id;
        return (
          '<button type="button" class="filter-btn' +
          (isActive ? " active" : "") +
          '" role="tab" aria-selected="' +
          (isActive ? "true" : "false") +
          '" data-filter="' +
          escapeHtml(f.id) +
          '">' +
          escapeHtml(f.label) +
          " (" +
          countForFilter(f.id) +
          ")</button>"
        );
      })
      .join("");
  }

  function buildProductWaMessage(product, size, qty) {
    const lines = [
      `Assalamu Alaikum / Hello ${CONFIG.business.name},`,
      `I would like to inquire about: ${product.name}`,
      `Size: ${size || product.sizeLabel}`,
    ];
    if (qty && qty > 1) lines.push(`Quantity: ${qty}`);
    const priceFormatted = formatNaira(product.priceAmount);
    if (priceFormatted) {
      lines.push(`Listed Price: ${priceFormatted} each`);
    }
    lines.push("Please share the total price and nationwide delivery fee to my address.");
    lines.push(`I understand ${CONFIG.business.paymentPolicy.toLowerCase()}.`);
    return lines.join("\n");
  }

  function renderProducts() {
    const grid = $id("productsGrid");
    if (!grid) return;

    const list = getFilteredProducts();
    if (!list.length) {
      grid.innerHTML =
        '<div class="empty-state">' +
        "<strong>No matching samples found.</strong><br/>" +
        "Try clearing your search or switching back to all categories." +
        '<div class="ymw-empty-btn">' +
        '<button type="button" class="btn btn-outline btn-sm" data-action="reset-filters">Reset filters</button>' +
        "</div>" +
        "</div>";
      return;
    }

    grid.innerHTML = list
      .map((p) => {
        const waMsg = buildProductWaMessage(p, p.sizeLabel, 1);
        const priceText = getProductPriceText(p);
        return (
          '<article class="product-card" data-id="' + escapeHtml(p.id) + '">' +
          '<div class="product-media" role="button" tabindex="0" data-action="quick-view" data-id="' +
          escapeHtml(p.id) +
          '" aria-label="View details for ' + escapeHtml(p.name) + '">' +
          '<img src="' + escapeHtml(p.image) + '" alt="' + escapeHtml(p.name) + '" loading="lazy">' +
          '<span class="product-cat-badge">' + escapeHtml(p.categoryLabel) + "</span>" +
          '<span class="product-size-badge">' + escapeHtml(p.sizeLabel) + "</span>" +
          "</div>" +
          '<div class="product-body">' +
          '<h3 class="product-title">' + escapeHtml(p.name) + "</h3>" +
          '<p class="product-desc">' + escapeHtml(p.description) + "</p>" +
          '<div class="product-meta">' +
          '<span class="price-label">' + escapeHtml(priceText) + "</span>" +
          '<span class="size-note">Nationwide delivery</span>' +
          "</div>" +
          '<div class="product-actions">' +
          '<button type="button" class="btn btn-outline btn-sm" data-action="quick-view" data-id="' +
          escapeHtml(p.id) +
          '">Quick View</button>' +
          '<button type="button" class="btn btn-primary btn-sm" data-action="add-bag" data-id="' +
          escapeHtml(p.id) +
          '">+ Add to Bag</button>' +
          '<a class="btn btn-whatsapp btn-sm btn-wa-row" href="' +
          escapeHtml(waUrl(waMsg)) +
          '" target="_blank" rel="noopener">Order on WhatsApp</a>' +
          "</div>" +
          "</div>" +
          "</article>"
        );
      })
      .join("");
  }

  function setFilter(filterId) {
    const next = VALID_FILTER_IDS.has(filterId) ? filterId : "all";
    state.filter = next;
    renderFilters();
    renderProducts();
    syncUrlParams({ category: next });
  }

  function resetFilters() {
    state.filter = "all";
    state.search = "";
    const input = $id("productSearch");
    if (input) input.value = "";
    renderFilters();
    renderProducts();
    syncUrlParams({ category: null });
  }

  /* --------------------------------------------------------------------------
   * 7. Inquiry Bag Logic (keyed by product id + size)
   * ----------------------------------------------------------------------- */
  function findBagIndex(productId, size) {
    return state.bag.findIndex((item) => item.id === productId && item.size === size);
  }

  function addToBag(productId, size, qty) {
    const product = PRODUCT_MAP.get(productId);
    if (!product) return;
    const chosenSize = size || getDefaultSize(product);
    const amount = clampQty(qty);
    const idx = findBagIndex(productId, chosenSize);
    if (idx >= 0) {
      state.bag[idx].qty = clampQty(state.bag[idx].qty + amount);
    } else {
      state.bag.push({ id: productId, size: chosenSize, qty: amount });
    }
    saveBag();
    updateBagUI();
    showToast(`Added ${product.name} (${chosenSize}) to your inquiry bag.`);
  }

  function removeFromBag(key) {
    const before = state.bag.length;
    state.bag = state.bag.filter((item) => makeBagKey(item.id, item.size) !== key);
    if (state.bag.length !== before) {
      saveBag();
      updateBagUI();
      showToast("Item removed from bag.");
    }
  }

  function changeBagQty(key, delta) {
    const idx = state.bag.findIndex((item) => makeBagKey(item.id, item.size) === key);
    if (idx < 0) return;
    const nextQty = state.bag[idx].qty + delta;
    if (nextQty <= 0) {
      state.bag.splice(idx, 1);
    } else {
      state.bag[idx].qty = Math.min(CONFIG.ui.maxBagQty, nextQty);
    }
    saveBag();
    updateBagUI();
  }

  function changeBagItemSize(oldKey, newSize) {
    const idx = state.bag.findIndex((item) => makeBagKey(item.id, item.size) === oldKey);
    if (idx < 0) return;
    const item = state.bag[idx];
    if (item.size === newSize) return;

    const existingTargetIdx = findBagIndex(item.id, newSize);
    if (existingTargetIdx >= 0) {
      state.bag[existingTargetIdx].qty = clampQty(
        state.bag[existingTargetIdx].qty + item.qty
      );
      state.bag.splice(idx, 1);
    } else {
      item.size = newSize;
    }
    saveBag();
    updateBagUI();
  }

  function clearBag() {
    if (!state.bag.length) return;
    state.bag = [];
    saveBag();
    updateBagUI();
    showToast("Inquiry bag cleared.");
  }

  function totalBagItems() {
    return state.bag.reduce((sum, item) => sum + clampQty(item.qty), 0);
  }

  function getBagSubtotal() {
    let hasPriced = false;
    let allPriced = true;
    let total = 0;

    state.bag.forEach((item) => {
      const p = PRODUCT_MAP.get(item.id);
      if (!p) return;
      if (typeof p.priceAmount === "number" && p.priceAmount > 0) {
        hasPriced = true;
        total += p.priceAmount * clampQty(item.qty);
      } else {
        allPriced = false;
      }
    });

    return { hasPriced, allPriced, total };
  }

  function buildBagItemsText() {
    return state.bag
      .map((item, idx) => {
        const p = PRODUCT_MAP.get(item.id);
        if (!p) return null;
        const unit = formatNaira(p.priceAmount);
        const linePrice = unit ? ` | ${unit} each` : "";
        return `${idx + 1}. ${p.name} | Size: ${item.size} | Qty: ${item.qty}${linePrice}`;
      })
      .filter(Boolean);
  }

  function buildBagMessage() {
    const addressInput = $id("bagAddress");
    const addr = addressInput ? addressInput.value.trim() : "";
    const lines = [
      `Assalamu Alaikum / Hello ${CONFIG.business.name},`,
      "I would like to place an order inquiry for the following item(s):",
      "",
      ...buildBagItemsText(),
    ];
    const subtotal = getBagSubtotal();
    if (subtotal.hasPriced && subtotal.allPriced) {
      lines.push("", `Estimated Items Subtotal: ${formatNaira(subtotal.total)} (excluding delivery fee)`);
    }
    lines.push(
      "",
      `Delivery Address (Nigeria): ${addr || "[Please provide my delivery address]"}`,
      `Policy Note: I acknowledge ${CONFIG.business.paymentPolicy.toLowerCase()}.`
    );
    return lines.join("\n");
  }

  function updateBagUI() {
    const count = totalBagItems();
    const badge = $id("bagBadge");
    if (badge) badge.textContent = String(count);

    const body = $id("bagItems");
    const footerActions = $id("bagActions");
    if (!body) return;

    if (!state.bag.length) {
      body.innerHTML =
        '<div style="text-align:center;padding:2rem 1rem;color:#52625c;">' +
        "<strong>Your inquiry bag is empty.</strong><br/>" +
        "Add jalabias, abayas, hijabs, or caps from our collection to request prices and nationwide delivery." +
        "</div>";
      if (footerActions) footerActions.style.opacity = "0.55";
      renderBagFormHint();
      return;
    }

    if (footerActions) footerActions.style.opacity = "1";
    const subtotal = getBagSubtotal();
    const subtotalLabel =
      subtotal.hasPriced && subtotal.allPriced
        ? ` • Est. ${formatNaira(subtotal.total)}`
        : "";

    const summaryBar =
      '<div class="ymw-bag-summary">' +
      `<span><strong>${count}</strong> item${count === 1 ? "" : "s"}${escapeHtml(subtotalLabel)}</span>` +
      '<button type="button" class="ymw-bag-clear" data-bag-action="clear">Clear bag</button>' +
      "</div>";

    const itemsHtml = state.bag
      .map((item) => {
        const p = PRODUCT_MAP.get(item.id);
        if (!p) return "";
        const key = makeBagKey(item.id, item.size);
        const sizes = Array.isArray(p.sizes) && p.sizes.length ? p.sizes : [item.size];
        const sizeOptions = sizes
          .map(
            (s) =>
              `<option value="${escapeHtml(s)}"${s === item.size ? " selected" : ""}>${escapeHtml(s)}</option>`
          )
          .join("");
        const unitPrice = formatNaira(p.priceAmount);

        return (
          `<div class="bag-item" data-bag-key="${escapeHtml(key)}">` +
          `<img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)}">` +
          '<div class="bag-item-info">' +
          `<h4>${escapeHtml(p.name)}</h4>` +
          `<p>${escapeHtml(p.categoryLabel)}${unitPrice ? ` • ${escapeHtml(unitPrice)}` : ""}</p>` +
          '<div style="display:flex;align-items:center;gap:0.45rem;margin-bottom:0.45rem;flex-wrap:wrap;">' +
          '<label style="font-size:0.76rem;color:#52625c;">Size:</label>' +
          `<select class="ymw-bag-size" data-bag-size="${escapeHtml(key)}" aria-label="Size for ${escapeHtml(p.name)}">${sizeOptions}</select>` +
          "</div>" +
          '<div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;">' +
          '<div class="qty-stepper">' +
          `<button type="button" data-bag-action="dec" data-key="${escapeHtml(key)}" aria-label="Decrease quantity">−</button>` +
          `<span>${item.qty}</span>` +
          `<button type="button" data-bag-action="inc" data-key="${escapeHtml(key)}" aria-label="Increase quantity">+</button>` +
          "</div>" +
          `<button type="button" class="btn btn-outline btn-sm" data-bag-action="remove" data-key="${escapeHtml(key)}">Remove</button>` +
          "</div>" +
          "</div>" +
          "</div>"
        );
      })
      .join("");

    body.innerHTML = summaryBar + itemsHtml;
    renderBagFormHint();
  }

  function renderBagFormHint() {
    const form = $id("inquiryForm");
    if (!form) return;
    let hint = $id("ymwBagHint");
    const count = totalBagItems();
    if (!count) {
      if (hint) hint.remove();
      return;
    }
    if (!hint) {
      hint = document.createElement("div");
      hint.id = "ymwBagHint";
      hint.className = "ymw-bag-hint";
      form.insertBefore(hint, form.firstChild);
    }
    hint.innerHTML =
      `<span>You have <strong>${count}</strong> item${count === 1 ? "" : "s"} in your inquiry bag.</span>` +
      '<button type="button" class="btn btn-outline btn-sm" id="ymwPullBagBtn">Insert into Notes</button>';
    const pullBtn = $id("ymwPullBagBtn");
    if (pullBtn) {
      pullBtn.onclick = () => {
        const notes = $id("custNotes");
        if (!notes) return;
        const bagSummary = "Bag items:\n" + buildBagItemsText().join("\n");
        notes.value = notes.value.trim()
          ? notes.value.trim() + "\n\n" + bagSummary
          : bagSummary;
        saveInquiryDraft();
        showToast("Bag items added to your inquiry notes.");
      };
    }
  }

  /* --------------------------------------------------------------------------
   * 8. Scroll Lock, Quick View Modal & Bag Drawer
   * ----------------------------------------------------------------------- */
  function syncScrollLock() {
    const modalOpen = $id("productModalBackdrop")?.classList.contains("open");
    const bagOpen = $id("bagBackdrop")?.classList.contains("open");
    document.body.style.overflow = modalOpen || bagOpen ? "hidden" : "";
  }

  function ensureModalShareButton() {
    const addBtn = $id("modalAddBag");
    if (!addBtn || $id("modalShareBtn")) return;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.id = "modalShareBtn";
    btn.className = "ymw-share-btn";
    btn.textContent = "Copy Link";
    btn.addEventListener("click", () => {
      if (!state.activeProductId) return;
      copyText(getShareUrl({ product: state.activeProductId }), "Product link");
    });
    if (addBtn.parentElement) {
      addBtn.parentElement.appendChild(btn);
    }
  }

  function openQuickView(productId) {
    const p = PRODUCT_MAP.get(productId);
    const backdrop = $id("productModalBackdrop");
    if (!p || !backdrop) return;

    state.lastFocusedEl = document.activeElement;
    state.activeProductId = productId;
    state.modalQty = 1;

    const img = $id("modalImage");
    if (img) {
      img.src = p.image;
      img.alt = p.name;
    }
    const cat = $id("modalCat");
    if (cat) cat.textContent = p.categoryLabel;
    const title = $id("modalTitle");
    if (title) title.textContent = p.name;
    const desc = $id("modalDesc");
    if (desc) desc.textContent = p.description;
    const price = $id("modalPrice");
    if (price) price.textContent = getProductPriceText(p);
    const qtyEl = $id("modalQtyValue");
    if (qtyEl) qtyEl.textContent = "1";

    const select = $id("modalSize");
    if (select) {
      const preferred = getDefaultSize(p);
      select.innerHTML = (p.sizes || [preferred])
        .map(
          (s) =>
            `<option value="${escapeHtml(s)}"${s === preferred ? " selected" : ""}>${escapeHtml(s)}</option>`
        )
        .join("");
    }

    ensureModalShareButton();
    updateModalWaLink();
    backdrop.classList.add("open");
    backdrop.setAttribute("aria-hidden", "false");
    syncScrollLock();
    syncUrlParams({ product: p.id });

    const closeBtn = $id("modalClose");
    if (closeBtn) setTimeout(() => closeBtn.focus(), 60);
  }

  function updateModalWaLink() {
    const p = PRODUCT_MAP.get(state.activeProductId);
    const link = $id("modalWaBtn");
    const select = $id("modalSize");
    if (!p || !link) return;
    const chosenSize = select ? select.value : getDefaultSize(p);
    link.href = waUrl(buildProductWaMessage(p, chosenSize, state.modalQty));
  }

  function closeQuickView() {
    const backdrop = $id("productModalBackdrop");
    if (!backdrop || !backdrop.classList.contains("open")) return;
    backdrop.classList.remove("open");
    backdrop.setAttribute("aria-hidden", "true");
    syncScrollLock();
    syncUrlParams({ product: null });
    if (state.lastFocusedEl && typeof state.lastFocusedEl.focus === "function") {
      state.lastFocusedEl.focus();
      state.lastFocusedEl = null;
    }
  }

  function openBag() {
    state.lastFocusedEl = document.activeElement;
    updateBagUI();
    const el = $id("bagBackdrop");
    if (!el) return;
    el.classList.add("open");
    el.setAttribute("aria-hidden", "false");
    syncScrollLock();
    const closeBtn = $id("closeBagBtn");
    if (closeBtn) setTimeout(() => closeBtn.focus(), 60);
  }

  function closeBag() {
    const el = $id("bagBackdrop");
    if (!el || !el.classList.contains("open")) return;
    el.classList.remove("open");
    el.setAttribute("aria-hidden", "true");
    syncScrollLock();
    if (state.lastFocusedEl && typeof state.lastFocusedEl.focus === "function") {
      state.lastFocusedEl.focus();
      state.lastFocusedEl = null;
    }
  }

  /* --------------------------------------------------------------------------
   * 9. 24/7 Live Support Chat (Persisted + Product-Aware + Word Boundaries)
   * ----------------------------------------------------------------------- */
  function ensureChatResetButton() {
    const head = $(".chat-head");
    const closeBtn = $id("chatClose");
    if (!head || !closeBtn || $id("ymwChatReset")) return;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.id = "ymwChatReset";
    btn.className = "ymw-chat-reset";
    btn.textContent = "Clear";
    btn.addEventListener("click", () => {
      state.chatHistory = [];
      safeStorage.remove(CONFIG.storageKeys.chat);
      const container = $id("chatMessages");
      if (container) container.innerHTML = "";
      pushChatMessage(
        "bot",
        `Assalamu Alaikum & welcome back to ${CONFIG.business.name}! Ask us about nationwide delivery across Nigeria, payment before delivery, jalabias, abayas, hijabs, or men's caps.`
      );
    });
    head.insertBefore(btn, closeBtn);
  }

  function renderSingleChatMessage(entry) {
    const container = $id("chatMessages");
    if (!container) return;

    const wrap = document.createElement("div");
    wrap.className = "ymw-msg-wrap " + entry.role;

    const bubble = document.createElement("div");
    bubble.className = "msg " + entry.role;
    bubble.textContent = entry.text;
    wrap.appendChild(bubble);

    if (entry.productId && PRODUCT_MAP.has(entry.productId)) {
      const prod = PRODUCT_MAP.get(entry.productId);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "ymw-chat-action";
      btn.textContent = `View ${prod.name}`;
      btn.addEventListener("click", () => {
        closeChat();
        openQuickView(prod.id);
      });
      wrap.appendChild(btn);
    }

    if (entry.time) {
      const timeEl = document.createElement("span");
      timeEl.className = "ymw-msg-time";
      timeEl.textContent = formatTime(entry.time);
      wrap.appendChild(timeEl);
    }

    container.appendChild(wrap);
    container.scrollTop = container.scrollHeight;
  }

  function pushChatMessage(role, text, extra) {
    const entry = {
      role,
      text,
      time: new Date().toISOString(),
      productId: extra?.productId || null,
    };
    state.chatHistory.push(entry);
    saveChatHistory();
    renderSingleChatMessage(entry);
  }

  function showTypingIndicator() {
    const container = $id("chatMessages");
    if (!container || $id("ymwTypingIndicator")) return;
    const el = document.createElement("div");
    el.id = "ymwTypingIndicator";
    el.className = "msg bot ymw-typing";
    el.setAttribute("aria-label", "Support is typing");
    el.innerHTML = "<span></span><span></span><span></span>";
    container.appendChild(el);
    container.scrollTop = container.scrollHeight;
  }

  function hideTypingIndicator() {
    const el = $id("ymwTypingIndicator");
    if (el) el.remove();
  }

  function renderChatChips() {
    const wrap = $id("chatChips");
    if (!wrap) return;
    wrap.innerHTML = CONFIG.quickReplies
      .map(
        (label) =>
          `<button type="button" class="chip" data-chip="${escapeHtml(label)}">${escapeHtml(label)}</button>`
      )
      .join("");
  }

  function openChat() {
    const panel = $id("chatPanel");
    if (!panel) return;
    ensureChatResetButton();
    panel.classList.add("open");

    if (!state.chatRendered) {
      state.chatRendered = true;
      const container = $id("chatMessages");
      if (container) container.innerHTML = "";
      if (state.chatHistory.length) {
        state.chatHistory.forEach(renderSingleChatMessage);
      } else {
        pushChatMessage(
          "bot",
          `Assalamu Alaikum & welcome to ${CONFIG.business.name}! We offer 24/7 support from our Ilorin hub. Ask us about nationwide delivery, payment before delivery, jalabias, abayas, hijabs, or men's caps.`
        );
      }
      renderChatChips();
    }

    const input = $id("chatInput");
    if (input) setTimeout(() => input.focus(), 100);
  }

  function closeChat() {
    const panel = $id("chatPanel");
    if (panel) panel.classList.remove("open");
  }

  function findProductMention(text) {
    const t = text.toLowerCase();
    const specificCodes = [
      { pattern: /\b124\b/, id: "wa-emerald-124" },
      { pattern: /\b1460\b/, id: "wa-teal-1460" },
      { pattern: /\b58\s*xl\b|\b58\b/, id: "mj-alafdal-58xl" },
      { pattern: /\b60\s*xl\b|\b60\b/, id: "mj-alafdal-60xl" },
      { pattern: /\b62\s*xl\b|\b62\b/, id: "mj-alafdal-62xl" },
      { pattern: /\b22\.5\b/, id: "mc-geo-225" },
      { pattern: /\b23\b/, id: "mc-navy-23" },
      { pattern: /\bombre\b/, id: "wa-ombre-hijab" },
      { pattern: /\bchain\b|\bforest\b/, id: "mj-forest-chain" },
      { pattern: /\bsatin\b/, id: "mj-emerald-satin" },
    ];
    for (const rule of specificCodes) {
      if (rule.pattern.test(t) && PRODUCT_MAP.has(rule.id)) {
        return PRODUCT_MAP.get(rule.id);
      }
    }
    return null;
  }

  function getBotReply(rawText) {
    const t = rawText.trim().toLowerCase();

    // Check specific product codes/names first
    const matchedProduct = findProductMention(t);
    if (matchedProduct) {
      return {
        text:
          `${matchedProduct.name} (${matchedProduct.sizeLabel}): ${matchedProduct.description}\n\n` +
          `Price: ${getProductPriceText(matchedProduct)}. Tap below to inspect it or add it to your inquiry bag.`,
        productId: matchedProduct.id,
      };
    }

    if (/(deliver|ship|dispatch|nationwide|location|address|state|lagos|abuja|kano|ibadan|kaduna|port harcourt|enugu|ilorin|kwara)/i.test(t)) {
      return {
        text:
          `We dispatch from ${CONFIG.business.location} and deliver nationwide across every state in Nigeria!\n\n` +
          `Send your full delivery address on WhatsApp (${CONFIG.business.phoneLocal}) or in the Contact form to confirm your delivery fee.`,
      };
    }

    if (/(pay|payment|transfer|policy|before delivery|pod|cash on delivery|cod)/i.test(t)) {
      return {
        text:
          `Our policy is strictly ${CONFIG.business.paymentPolicy}. Once we confirm item availability, size, and delivery fee to your address, payment is completed before dispatch from Ilorin.`,
      };
    }

    if (/\b(size|sizes|sizing|fit|xl)\b/i.test(t)) {
      return {
        text:
          "Available sizes on our samples:\n" +
          "• Men's Jalabia: 54, 56, 58 XL, 60 XL, 62 XL (on request)\n" +
          "• Men's Embroidered Caps: 22, 22.5, 23, 23.5\n" +
          "• Women's Abaya & Ladies' Jalabia: Standard to XXL",
      };
    }

    if (/(price|cost|how much|naira|₦|quote|rate)/i.test(t)) {
      return {
        text:
          `Prices depend on the style, quantity, and delivery state. Tap "Order on WhatsApp" on any item or message us on ${CONFIG.business.phoneLocal} for a fast quote.`,
      };
    }

    if (/(whatsapp|phone|call|number|contact|reach)/i.test(t)) {
      return {
        text:
          `Reach us 24/7 on Phone & WhatsApp at ${CONFIG.business.phoneLocal} (${CONFIG.business.phoneIntl}), or email ${CONFIG.business.email}.`,
      };
    }

    if (/\b(email|mail|gmail)\b/i.test(t)) {
      return {
        text: `Our official business email is ${CONFIG.business.email}. You can also send your order summary straight from the Contact form on this page.`,
      };
    }

    if (/(product|sell|collection|jalabia|abaya|hijab|cap|fila|hula|offer|sample)/i.test(t)) {
      return {
        text:
          "Our current collection features:\n" +
          "• Men's Jalabia (Emerald, Teal, Olive & Forest Green)\n" +
          "• Women's Abaya & Ladies' Jalabia (including embroidered & ombre styles)\n" +
          "• Matching Hijabs\n" +
          "• Traditional Men's Embroidered Caps\n\n" +
          "Browse all 10 live samples right below the welcome banner!",
      };
    }

    if (/\b(hi|hello|hey|salam|salaam|assalamu|yo|good morning|good afternoon|good evening)\b/i.test(t)) {
      return {
        text:
          "Wa Alaikum Salam & welcome! How can we help you today? You can ask about our jalabias, abayas, hijabs, men's caps, nationwide delivery, or payment before delivery.",
      };
    }

    return {
      text:
        `Thanks for reaching out to ${CONFIG.business.name}! For exact pricing, custom sizes, or live order confirmation, tap the WhatsApp link below (${CONFIG.business.phoneLocal}) or email ${CONFIG.business.email}.`,
    };
  }

  function handleChatSend(text) {
    const clean = (text || "").trim();
    if (!clean) return;
    pushChatMessage("user", clean);

    const reply = getBotReply(clean);
    clearTimeout(state.chatTimer);
    showTypingIndicator();
    state.chatTimer = setTimeout(() => {
      hideTypingIndicator();
      pushChatMessage("bot", reply.text, { productId: reply.productId });
    }, CONFIG.ui.chatTypingMs);
  }

  /* --------------------------------------------------------------------------
   * 10. Contact & Delivery Inquiry Form (Validation + Draft Persistence)
   * ----------------------------------------------------------------------- */
  const FORM_FIELD_IDS = [
    "custName",
    "custPhone",
    "custProduct",
    "custRegion",
    "custAddress",
    "custNotes",
    "custAck",
  ];

  function saveInquiryDraft() {
    const draft = {};
    FORM_FIELD_IDS.forEach((id) => {
      const el = $id(id);
      if (!el) return;
      draft[id] = el.type === "checkbox" ? el.checked : el.value;
    });
    safeStorage.set(CONFIG.storageKeys.draft, draft);
  }

  function loadInquiryDraft() {
    const draft = safeStorage.get(CONFIG.storageKeys.draft, null);
    if (!draft || typeof draft !== "object") return;
    FORM_FIELD_IDS.forEach((id) => {
      const el = $id(id);
      if (!el || !(id in draft)) return;
      if (el.type === "checkbox") {
        el.checked = Boolean(draft[id]);
      } else if (typeof draft[id] === "string") {
        el.value = draft[id];
      }
    });
  }

  function clearFieldErrors() {
    document.querySelectorAll(".ymw-field-error").forEach((el) => {
      el.classList.remove("ymw-field-error");
      el.removeAttribute("aria-invalid");
    });
    document.querySelectorAll(".ymw-error-text").forEach((el) => el.remove());
  }

  function setFieldError(el, message) {
    if (!el) return;
    el.classList.add("ymw-field-error");
    el.setAttribute("aria-invalid", "true");
    const msg = document.createElement("span");
    msg.className = "ymw-error-text";
    msg.textContent = message;
    const host = el.closest(".field") || el.closest(".checkbox-row") || el.parentElement;
    if (host) host.appendChild(msg);
  }

  function readInquiryForm() {
    clearFieldErrors();
    const nameEl = $id("custName");
    const phoneEl = $id("custPhone");
    const productEl = $id("custProduct");
    const regionEl = $id("custRegion");
    const addressEl = $id("custAddress");
    const notesEl = $id("custNotes");
    const ackEl = $id("custAck");

    const name = (nameEl?.value || "").trim();
    const phone = (phoneEl?.value || "").trim();
    const product = (productEl?.value || "General Inquiry").trim();
    const region = (regionEl?.value || CONFIG.business.delivery).trim();
    const address = (addressEl?.value || "").trim();
    const notes = (notesEl?.value || "").trim();
    const ack = Boolean(ackEl?.checked);

    let firstInvalid = null;

    if (!name) {
      setFieldError(nameEl, "Please enter your full name.");
      firstInvalid = firstInvalid || nameEl;
    }
    if (phone) {
      const digits = phone.replace(/\D/g, "");
      if (digits.length < 7 || digits.length > 15) {
        setFieldError(phoneEl, "Enter a valid phone or WhatsApp number.");
        firstInvalid = firstInvalid || phoneEl;
      }
    }
    if (!address) {
      setFieldError(addressEl, "Please enter your delivery address in Nigeria.");
      firstInvalid = firstInvalid || addressEl;
    }
    if (!ack) {
      setFieldError(ackEl, "Please confirm payment before delivery.");
      firstInvalid = firstInvalid || ackEl;
    }

    if (firstInvalid) {
      firstInvalid.focus();
      showToast("Please check the highlighted form fields.");
      return null;
    }

    const msg = [
      `Assalamu Alaikum / Hello ${CONFIG.business.name},`,
      "New Order / Delivery Inquiry:",
      `Name: ${name}`,
      `Phone / WhatsApp: ${phone || "Not provided"}`,
      `Product / Category: ${product}`,
      `Delivery Zone: ${region}`,
      `Delivery Address: ${address}`,
      `Notes: ${notes || "None"}`,
      `Payment Policy: Acknowledged (${CONFIG.business.paymentPolicy}).`,
    ].join("\n");

    return { name, msg };
  }

  /* --------------------------------------------------------------------------
   * 11. Active Nav Tracking (IntersectionObserver)
   * ----------------------------------------------------------------------- */
  function initScrollSpy() {
    const links = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'));
    if (!links.length || !("IntersectionObserver" in global)) return;

    const sectionMap = new Map();
    links.forEach((a) => {
      const id = a.getAttribute("href").slice(1);
      const section = $id(id);
      if (section) sectionMap.set(section, a);
    });
    if (!sectionMap.size) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          links.forEach((a) => a.classList.remove("is-current"));
          const activeLink = sectionMap.get(entry.target);
          if (activeLink) activeLink.classList.add("is-current");
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );

    sectionMap.forEach((_, section) => observer.observe(section));
  }

  /* --------------------------------------------------------------------------
   * 12. Event Binding (Null-Safe)
   * ----------------------------------------------------------------------- */
  function on(el, event, handler) {
    if (el) el.addEventListener(event, handler);
  }

  function bindEvents() {
    // Category filters
    on($id("filterTabs"), "click", (e) => {
      const btn = e.target.closest("[data-filter]");
      if (!btn) return;
      setFilter(btn.dataset.filter);
    });

    // Debounced product search
    const handleSearch = debounce((value) => {
      state.search = value;
      renderProducts();
    }, CONFIG.ui.searchDebounceMs);

    on($id("productSearch"), "input", (e) => {
      handleSearch(e.target.value);
    });

    // Product grid delegation (click + keyboard Enter/Space on media)
    const grid = $id("productsGrid");
    on(grid, "click", (e) => {
      const trigger = e.target.closest("[data-action]");
      if (!trigger) return;
      const { action, id } = trigger.dataset;
      if (action === "quick-view") openQuickView(id);
      if (action === "add-bag") addToBag(id);
      if (action === "reset-filters") resetFilters();
    });
    on(grid, "keydown", (e) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      const trigger = e.target.closest('.product-media[data-action="quick-view"]');
      if (!trigger) return;
      e.preventDefault();
      openQuickView(trigger.dataset.id);
    });

    // Mobile menu
    const menuToggle = $id("menuToggle");
    const mobileMenu = $id("mobileMenu");
    if (menuToggle && mobileMenu) {
      on(menuToggle, "click", (e) => {
        e.stopPropagation();
        mobileMenu.classList.toggle("open");
      });
      on(mobileMenu, "click", (e) => {
        if (e.target.tagName === "A") mobileMenu.classList.remove("open");
      });
      on(document, "click", (e) => {
        if (
          mobileMenu.classList.contains("open") &&
          !mobileMenu.contains(e.target) &&
          !menuToggle.contains(e.target)
        ) {
          mobileMenu.classList.remove("open");
        }
      });
      on(global, "resize", () => {
        if (global.innerWidth > CONFIG.ui.mobileBreakpoint) {
          mobileMenu.classList.remove("open");
        }
      });
    }

    // Quick view modal
    on($id("modalClose"), "click", closeQuickView);
    on($id("productModalBackdrop"), "click", (e) => {
      if (e.target.id === "productModalBackdrop") closeQuickView();
    });
    on($id("modalSize"), "change", updateModalWaLink);
    on($id("modalQtyDec"), "click", () => {
      state.modalQty = Math.max(1, state.modalQty - 1);
      const qtyEl = $id("modalQtyValue");
      if (qtyEl) qtyEl.textContent = String(state.modalQty);
      updateModalWaLink();
    });
    on($id("modalQtyInc"), "click", () => {
      state.modalQty = clampQty(state.modalQty + 1);
      const qtyEl = $id("modalQtyValue");
      if (qtyEl) qtyEl.textContent = String(state.modalQty);
      updateModalWaLink();
    });
    on($id("modalAddBag"), "click", () => {
      const size = $id("modalSize")?.value;
      addToBag(state.activeProductId, size, state.modalQty);
      closeQuickView();
      openBag();
    });

    // Inquiry bag drawer
    on($id("openBagBtn"), "click", openBag);
    on($id("closeBagBtn"), "click", closeBag);
    on($id("bagBackdrop"), "click", (e) => {
      if (e.target.id === "bagBackdrop") closeBag();
    });

    const bagItems = $id("bagItems");
    on(bagItems, "click", (e) => {
      const btn = e.target.closest("[data-bag-action]");
      if (!btn) return;
      const action = btn.dataset.bagAction;
      if (action === "clear") return clearBag();
      const key = btn.dataset.key;
      if (action === "inc") changeBagQty(key, 1);
      if (action === "dec") changeBagQty(key, -1);
      if (action === "remove") removeFromBag(key);
    });
    on(bagItems, "change", (e) => {
      const sel = e.target.closest("[data-bag-size]");
      if (!sel) return;
      changeBagItemSize(sel.dataset.bagSize, sel.value);
    });

    const bagAddress = $id("bagAddress");
    if (bagAddress) {
      const savedAddr = safeStorage.get(CONFIG.storageKeys.bagAddress, "");
      if (typeof savedAddr === "string" && savedAddr) bagAddress.value = savedAddr;
      on(
        bagAddress,
        "input",
        debounce((e) => safeStorage.set(CONFIG.storageKeys.bagAddress, e.target.value), 200)
      );
    }

    on($id("bagSendWa"), "click", () => {
      if (!state.bag.length) return showToast("Add at least one product to your bag first.");
      const ack = $id("bagAck");
      if (ack && !ack.checked) return showToast("Please confirm payment before delivery.");
      global.open(waUrl(buildBagMessage()), "_blank", "noopener");
    });
    on($id("bagSendEmail"), "click", () => {
      if (!state.bag.length) return showToast("Add at least one product to your bag first.");
      global.location.href = mailtoUrl(`Order Inquiry - ${CONFIG.business.name}`, buildBagMessage());
    });

    // Copy buttons
    document.querySelectorAll("[data-copy]").forEach((btn) => {
      on(btn, "click", () => copyText(btn.dataset.copy, btn.dataset.label));
    });

    // Contact & delivery inquiry form
    FORM_FIELD_IDS.forEach((id) => {
      const el = $id(id);
      if (!el) return;
      const evt = el.type === "checkbox" || el.tagName === "SELECT" ? "change" : "input";
      on(el, evt, () => {
        el.classList.remove("ymw-field-error");
        el.removeAttribute("aria-invalid");
        const host = el.closest(".field") || el.closest(".checkbox-row");
        host?.querySelector(".ymw-error-text")?.remove();
        saveInquiryDraft();
      });
    });

    on($id("sendInquiryWa"), "click", () => {
      const data = readInquiryForm();
      if (!data) return;
      global.open(waUrl(data.msg), "_blank", "noopener");
      showToast("Opening WhatsApp with your delivery inquiry...");
    });
    on($id("sendInquiryEmail"), "click", () => {
      const data = readInquiryForm();
      if (!data) return;
      global.location.href = mailtoUrl(`Order & Delivery Inquiry from ${data.name}`, data.msg);
    });
    on($id("copyInquiryBtn"), "click", () => {
      const data = readInquiryForm();
      if (!data) return;
      copyText(data.msg, "Order summary");
    });

    // 24/7 Chat widget
    on($id("chatFab"), "click", () => {
      const panel = $id("chatPanel");
      if (!panel) return;
      if (panel.classList.contains("open")) closeChat();
      else openChat();
    });
    on($id("navChatBtn"), "click", openChat);
    on($id("chatClose"), "click", closeChat);
    on($id("chatChips"), "click", (e) => {
      const chip = e.target.closest("[data-chip]");
      if (chip) handleChatSend(chip.dataset.chip);
    });
    on($id("chatForm"), "submit", (e) => {
      e.preventDefault();
      const input = $id("chatInput");
      if (!input) return;
      handleChatSend(input.value);
      input.value = "";
    });

    // Populate product dropdown (avoid duplicates if re-run)
    const select = $id("custProduct");
    if (select && !select.dataset.ymwPopulated) {
      CONFIG.products.forEach((p) => {
        const opt = document.createElement("option");
        opt.value = `${p.name} (${p.sizeLabel})`;
        opt.textContent = `${p.name} — ${p.sizeLabel}`;
        select.appendChild(opt);
      });
      select.dataset.ymwPopulated = "true";
    }

    // Global Escape key
    on(document, "keydown", (e) => {
      if (e.key === "Escape") {
        closeQuickView();
        closeBag();
        closeChat();
        if (mobileMenu) mobileMenu.classList.remove("open");
      }
    });
  }

  /* --------------------------------------------------------------------------
   * 13. Initialization & Deep-Link Handling
   * ----------------------------------------------------------------------- */
  function applyInitialUrlParams() {
    try {
      const params = new URLSearchParams(global.location.search);
      const category = params.get("category");
      if (category && VALID_FILTER_IDS.has(category)) {
        state.filter = category;
      }
      const productId = params.get("product");
      if (productId && PRODUCT_MAP.has(productId)) {
        setTimeout(() => openQuickView(productId), 120);
      }
    } catch (_) {
      // Ignore malformed URLs
    }
  }

  function init() {
    injectEnhancementStyles();
    bindEvents();
    loadInquiryDraft();
    applyInitialUrlParams();
    renderFilters();
    renderProducts();
    updateBagUI();
    initScrollSpy();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  /* Lightweight public API for debugging or future extensions */
  global.YusfatApp = {
    openQuickView,
    openBag,
    openChat,
    setFilter,
    resetFilters,
    addToBag,
    clearBag,
    getState: () => ({
      filter: state.filter,
      search: state.search,
      bagCount: totalBagItems(),
      bag: state.bag.map((item) => ({ ...item })),
    }),
  };
})(window);
