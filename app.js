(function () {
  "use strict";

  const BUSINESS = {
    name: "Yusfat Modest Wears",
    phoneLocal: "08131590975",
    phoneIntl: "+234 813 159 0975",
    whatsappNumber: "2348131590975",
    email: "yusuffatimah1403@gmail.com",
    location: "Ilorin, Kwara State, Nigeria",
    delivery: "Nationwide Delivery (Across Nigeria)",
    paymentPolicy: "Payment Before Delivery",
  };

  const PRODUCTS = [
    {
      id: "mj-emerald-satin",
      name: "Emerald Satin Men's Jalabia",
      category: "mens-jalabia",
      tags: ["mens-jalabia", "jalabia", "men", "emerald", "satin", "gold"],
      categoryLabel: "Men's Jalabia",
      sizeLabel: "Sizes on request",
      sizes: ["54", "56", "58 XL", "60 XL", "62 XL"],
      price: "Price on inquiry",
      image: "assets/images/products/mens-jalabia-emerald-satin.jpg",
      description: "Lustrous deep emerald green jalabia with structured mandarin collar, chest pocket, and gold diamond button detailing.",
    },
    {
      id: "mj-alafdal-58xl",
      name: "Alafdal Textured Emerald Jalabia",
      category: "mens-jalabia",
      tags: ["mens-jalabia", "jalabia", "men", "emerald", "alafdal", "58xl", "58"],
      categoryLabel: "Men's Jalabia",
      sizeLabel: "58 XL",
      sizes: ["58 XL", "56", "60 XL", "62 XL"],
      price: "Price on inquiry",
      image: "assets/images/products/mens-jalabia-emerald-58xl.jpg",
      description: "Boxed premium woven emerald jalabia (Alafdal, size 58 XL shown) featuring square crystal-and-gold buttons and neat collar trim.",
    },
    {
      id: "mj-alafdal-60xl",
      name: "Alafdal Deep Teal Jalabia",
      category: "mens-jalabia",
      tags: ["mens-jalabia", "jalabia", "men", "teal", "alafdal", "60xl", "60"],
      categoryLabel: "Men's Jalabia",
      sizeLabel: "60 XL",
      sizes: ["60 XL", "58 XL", "62 XL"],
      price: "Price on inquiry",
      image: "assets/images/products/mens-jalabia-teal-60xl.jpg",
      description: "Finely textured deep teal jalabia (Alafdal, size 60 XL shown) finished with gold-framed square buttons and chest pocket plate.",
    },
    {
      id: "mj-alafdal-62xl",
      name: "Alafdal Olive Green Jalabia",
      category: "mens-jalabia",
      tags: ["mens-jalabia", "jalabia", "men", "olive", "green", "alafdal", "62xl", "62"],
      categoryLabel: "Men's Jalabia",
      sizeLabel: "62 XL",
      sizes: ["62 XL", "58 XL", "60 XL"],
      price: "Price on inquiry",
      image: "assets/images/products/mens-jalabia-olive-62xl.jpg",
      description: "Rich olive green woven jalabia (Alafdal, size 62 XL shown) with gold square buttons, breathable fabric, and tailored cuffs.",
    },
    {
      id: "mj-forest-chain",
      name: "Forest Green Chain-Pin Jalabia",
      category: "mens-jalabia",
      tags: ["mens-jalabia", "jalabia", "men", "forest", "green", "chain"],
      categoryLabel: "Men's Jalabia",
      sizeLabel: "Sizes on request",
      sizes: ["54", "56", "58 XL", "60 XL", "62 XL"],
      price: "Price on inquiry",
      image: "assets/images/products/mens-jalabia-forest-chain.jpg",
      description: "Subtle striped forest green jalabia styled with a metallic chest chain pin, mandarin collar, and coordinated diamond buttons.",
    },
    {
      id: "wa-ombre-hijab",
      name: "Emerald Ombre Jalabia & Hijab Set",
      category: "womens-abaya",
      tags: ["womens-abaya", "hijab-set", "ladies", "women", "jalabia", "abaya", "hijab", "ombre", "green"],
      categoryLabel: "Abaya & Hijab Set",
      sizeLabel: "Includes Hijab",
      sizes: ["Standard", "M", "L", "XL", "XXL"],
      price: "Price on inquiry",
      image: "assets/images/products/womens-abaya-ombre-hijab.jpg",
      description: "Flowing emerald-to-ivory ombre ladies' jalabia / abaya with flared sleeves, paired with a matching deep green hijab.",
    },
    {
      id: "wa-emerald-124",
      name: "Embroidered Emerald Abaya (Code 124)",
      category: "womens-abaya",
      tags: ["womens-abaya", "women", "ladies", "abaya", "embroidered", "124", "emerald"],
      categoryLabel: "Women's Abaya",
      sizeLabel: "Code 124",
      sizes: ["Standard", "M", "L", "XL", "XXL"],
      price: "Price on inquiry",
      image: "assets/images/products/womens-abaya-emerald-124.jpg",
      description: "Full-length deep emerald abaya featuring ornate champagne-beige yoke embroidery, flared bell cuffs, and vertical front trim.",
    },
    {
      id: "wa-teal-1460",
      name: "Beaded Teal Abaya & Hijab (Code 1460)",
      category: "womens-abaya",
      tags: ["womens-abaya", "hijab-set", "women", "ladies", "abaya", "hijab", "1460", "teal", "beaded"],
      categoryLabel: "Abaya & Hijab Set",
      sizeLabel: "Code 1460",
      sizes: ["Standard", "M", "L", "XL", "XXL"],
      price: "Price on inquiry",
      image: "assets/images/products/womens-abaya-teal-1460.jpg",
      description: "Deep teal open-front style abaya decorated with floral beadwork on the bodice, waist, and cuffs, styled with a warm beige hijab.",
    },
    {
      id: "mc-geo-225",
      name: "Embroidered Geometric Men's Cap",
      category: "mens-cap",
      tags: ["mens-cap", "cap", "fila", "hula", "men", "22.5", "geometric"],
      categoryLabel: "Men's Cap",
      sizeLabel: "Size 22.5",
      sizes: ["22", "22.5", "23", "23.5"],
      price: "Price on inquiry",
      image: "assets/images/products/mens-cap-geometric-22-5.jpg",
      description: "Traditional woven men's cap (size 22.5 shown) crafted with multicolor geometric motifs in blue, gold, black, and cream.",
    },
    {
      id: "mc-navy-23",
      name: "Royal Navy & Gold Men's Cap",
      category: "mens-cap",
      tags: ["mens-cap", "cap", "fila", "hula", "men", "23", "navy", "gold"],
      categoryLabel: "Men's Cap",
      sizeLabel: "Size 23",
      sizes: ["22", "22.5", "23", "23.5"],
      price: "Price on inquiry",
      image: "assets/images/products/mens-cap-navy-gold-23.jpg",
      description: "Intricately patterned traditional men's cap (size 23 shown) in deep navy, royal blue, gold, and white geometric embroidery.",
    },
  ];

  const CATEGORY_FILTERS = [
    { id: "all", label: "All Samples" },
    { id: "mens-jalabia", label: "Men's Jalabia" },
    { id: "womens-abaya", label: "Women's Abaya & Jalabia" },
    { id: "hijab-set", label: "Hijab Sets" },
    { id: "mens-cap", label: "Men's Caps" },
  ];

  const CHAT_QUICK_REPLIES = [
    "Do you deliver to my state?",
    "Payment policy",
    "Available products",
    "Available sizes",
    "Contact WhatsApp",
  ];

  const state = {
    filter: "all",
    search: "",
    bag: loadBag(),
    activeProductId: null,
    modalQty: 1,
    chatInitialized: false,
  };

  function loadBag() {
    try {
      const raw = localStorage.getItem("yusfat_modest_bag");
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
      return [];
    }
  }

  function saveBag() {
    try {
      localStorage.setItem("yusfat_modest_bag", JSON.stringify(state.bag));
    } catch (_) {
      // ignore storage errors in restricted previews
    }
  }

  function waUrl(message) {
    return "https://wa.me/" + BUSINESS.whatsappNumber + "?text=" + encodeURIComponent(message);
  }

  function mailtoUrl(subject, body) {
    return "mailto:" + BUSINESS.email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
  }

  function showToast(text) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = text;
    el.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  function copyText(text, label) {
    if (navigator.clipboard && globalThis.isSecureContext) {
      navigator.clipboard.writeText(text).then(
        () => showToast((label || "Copied") + " copied to clipboard."),
        () => fallbackCopy(text, label)
      );
    } else {
      fallbackCopy(text, label);
    }
  }

  function fallbackCopy(text, label) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast((label || "Copied") + " copied to clipboard.");
    } catch (_) {
      showToast("Copy failed — please copy manually: " + text);
    }
    document.body.removeChild(ta);
  }

  function getFilteredProducts() {
    const q = state.search.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      const matchesFilter =
        state.filter === "all" ||
        p.category === state.filter ||
        p.tags.includes(state.filter);
      if (!matchesFilter) return false;
      if (!q) return true;
      const haystack = [p.name, p.categoryLabel, p.sizeLabel, p.description, ...p.tags].join(" ").toLowerCase();
      return haystack.includes(q);
    });
  }

  function countForFilter(filterId) {
    if (filterId === "all") return PRODUCTS.length;
    return PRODUCTS.filter((p) => p.category === filterId || p.tags.includes(filterId)).length;
  }

  function renderFilters() {
    const wrap = document.getElementById("filterTabs");
    if (!wrap) return;
    wrap.innerHTML = CATEGORY_FILTERS.map((f) => {
      const active = state.filter === f.id ? " active" : "";
      return (
        '<button type="button" class="filter-btn' + active + '" data-filter="' + f.id + '">' +
        f.label + " (" + countForFilter(f.id) + ")</button>"
      );
    }).join("");
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderProducts() {
    const grid = document.getElementById("productsGrid");
    if (!grid) return;
    const list = getFilteredProducts();
    if (!list.length) {
      grid.innerHTML =
        '<div class="empty-state"><strong>No matching samples found.</strong><br/>Try clearing your search or selecting another category.</div>';
      return;
    }

    grid.innerHTML = list.map((p) => {
      const waMsg =
        "Assalamu Alaikum / Hello " + BUSINESS.name + ",\n" +
        "I would like to inquire about: " + p.name + " (" + p.sizeLabel + ").\n" +
        "Please share the price and nationwide delivery fee to my address.\n" +
        "I understand payment is before delivery.";
      return (
        '<article class="product-card" data-id="' + p.id + '">' +
          '<div class="product-media" data-action="quick-view" data-id="' + p.id + '">' +
            '<img src="' + p.image + '" alt="' + escapeHtml(p.name) + '" loading="lazy">' +
            '<span class="product-cat-badge">' + escapeHtml(p.categoryLabel) + '</span>' +
            '<span class="product-size-badge">' + escapeHtml(p.sizeLabel) + '</span>' +
          '</div>' +
          '<div class="product-body">' +
            '<h3 class="product-title">' + escapeHtml(p.name) + '</h3>' +
            '<p class="product-desc">' + escapeHtml(p.description) + '</p>' +
            '<div class="product-meta">' +
              '<span class="price-label">' + escapeHtml(p.price) + '</span>' +
              '<span class="size-note">Nationwide delivery</span>' +
            '</div>' +
            '<div class="product-actions">' +
              '<button type="button" class="btn btn-outline btn-sm" data-action="quick-view" data-id="' + p.id + '">Quick View</button>' +
              '<button type="button" class="btn btn-primary btn-sm" data-action="add-bag" data-id="' + p.id + '">+ Add to Bag</button>' +
              '<a class="btn btn-whatsapp btn-sm btn-wa-row" href="' + waUrl(waMsg) + '" target="_blank" rel="noopener">Order on WhatsApp</a>' +
            '</div>' +
          '</div>' +
        '</article>'
      );
    }).join("");
  }

  function addToBag(productId, size, qty) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;
    const chosenSize = size || product.sizeLabel;
    const amount = Math.max(1, Number(qty) || 1);
    const existing = state.bag.find((item) => item.id === productId && item.size === chosenSize);
    if (existing) {
      existing.qty += amount;
    } else {
      state.bag.push({ id: productId, size: chosenSize, qty: amount });
    }
    saveBag();
    updateBagUI();
    showToast("Added " + product.name + " to your inquiry bag.");
  }

  function removeFromBag(index) {
    state.bag.splice(index, 1);
    saveBag();
    updateBagUI();
  }

  function changeBagQty(index, delta) {
    const item = state.bag[index];
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
      state.bag.splice(index, 1);
    }
    saveBag();
    updateBagUI();
  }

  function totalBagItems() {
    return state.bag.reduce((sum, item) => sum + item.qty, 0);
  }

  function buildBagMessage() {
    const addressInput = document.getElementById("bagAddress");
    const addr = addressInput ? addressInput.value.trim() : "";
    const lines = [
      "Assalamu Alaikum / Hello " + BUSINESS.name + ",",
      "I would like to place an order inquiry for the following item(s):",
      "",
    ];
    state.bag.forEach((item, idx) => {
      const p = PRODUCTS.find((x) => x.id === item.id);
      if (!p) return;
      lines.push((idx + 1) + ". " + p.name + " | Size: " + item.size + " | Qty: " + item.qty);
    });
    lines.push("");
    lines.push("Delivery Address (Nigeria): " + (addr || "[Please provide my delivery address]"));
    lines.push("Policy Note: I acknowledge payment before delivery.");
    return lines.join("\n");
  }

  function updateBagUI() {
    const count = totalBagItems();
    const badge = document.getElementById("bagBadge");
    if (badge) badge.textContent = String(count);

    const body = document.getElementById("bagItems");
    const footerActions = document.getElementById("bagActions");
    if (!body) return;

    if (!state.bag.length) {
      body.innerHTML =
        '<div style="text-align:center;padding:2rem 1rem;color:#52625c;">' +
        '<strong>Your inquiry bag is empty.</strong><br/>' +
        'Add jalabias, abayas, hijabs, or caps from our collection to request prices and nationwide delivery.' +
        '</div>';
      if (footerActions) footerActions.style.opacity = "0.55";
      return;
    }

    if (footerActions) footerActions.style.opacity = "1";
    body.innerHTML = state.bag.map((item, idx) => {
      const p = PRODUCTS.find((x) => x.id === item.id);
      if (!p) return "";
      return (
        '<div class="bag-item">' +
          '<img src="' + p.image + '" alt="' + escapeHtml(p.name) + '">' +
          '<div class="bag-item-info">' +
            '<h4>' + escapeHtml(p.name) + '</h4>' +
            '<p>' + escapeHtml(p.categoryLabel) + ' • Size: ' + escapeHtml(item.size) + '</p>' +
            '<div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;">' +
              '<div class="qty-stepper">' +
                '<button type="button" data-bag-action="dec" data-idx="' + idx + '" aria-label="Decrease quantity">−</button>' +
                '<span>' + item.qty + '</span>' +
                '<button type="button" data-bag-action="inc" data-idx="' + idx + '" aria-label="Increase quantity">+</button>' +
              '</div>' +
              '<button type="button" class="btn btn-outline btn-sm" data-bag-action="remove" data-idx="' + idx + '">Remove</button>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }).join("");
  }

  function openQuickView(productId) {
    const p = PRODUCTS.find((x) => x.id === productId);
    if (!p) return;
    state.activeProductId = productId;
    state.modalQty = 1;

    const modal = document.getElementById("productModal");
    const backdrop = document.getElementById("productModalBackdrop");
    if (!modal || !backdrop) return;

    document.getElementById("modalImage").src = p.image;
    document.getElementById("modalImage").alt = p.name;
    document.getElementById("modalCat").textContent = p.categoryLabel;
    document.getElementById("modalTitle").textContent = p.name;
    document.getElementById("modalDesc").textContent = p.description;
    document.getElementById("modalPrice").textContent = p.price;
    document.getElementById("modalQtyValue").textContent = "1";

    const select = document.getElementById("modalSize");
    select.innerHTML = p.sizes.map((s) => '<option value="' + escapeHtml(s) + '">' + escapeHtml(s) + '</option>').join("");

    updateModalWaLink();
    backdrop.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function updateModalWaLink() {
    const p = PRODUCTS.find((x) => x.id === state.activeProductId);
    const link = document.getElementById("modalWaBtn");
    const select = document.getElementById("modalSize");
    if (!p || !link || !select) return;
    const msg =
      "Assalamu Alaikum / Hello " + BUSINESS.name + ",\n" +
      "I want to order: " + p.name + "\n" +
      "Size: " + select.value + "\n" +
      "Quantity: " + state.modalQty + "\n" +
      "Please share total price and nationwide delivery fee. I understand payment is before delivery.";
    link.href = waUrl(msg);
  }

  function closeQuickView() {
    const backdrop = document.getElementById("productModalBackdrop");
    if (backdrop) backdrop.classList.remove("open");
    document.body.style.overflow = "";
  }

  function openBag() {
    updateBagUI();
    const el = document.getElementById("bagBackdrop");
    if (el) el.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeBag() {
    const el = document.getElementById("bagBackdrop");
    if (el) el.classList.remove("open");
    document.body.style.overflow = "";
  }

  /* 24hr Live Chat Support */
  function openChat() {
    const panel = document.getElementById("chatPanel");
    if (!panel) return;
    panel.classList.add("open");
    if (!state.chatInitialized) {
      state.chatInitialized = true;
      addChatMessage(
        "bot",
        "Assalamu Alaikum & welcome to " + BUSINESS.name + "! We offer 24/7 support from our Ilorin hub. Ask us about nationwide delivery, payment before delivery, jalabias, abayas, hijabs, or men's caps."
      );
      renderChatChips();
    }
    const input = document.getElementById("chatInput");
    if (input) setTimeout(() => input.focus(), 100);
  }

  function closeChat() {
    const panel = document.getElementById("chatPanel");
    if (panel) panel.classList.remove("open");
  }

  function addChatMessage(role, text) {
    const container = document.getElementById("chatMessages");
    if (!container) return;
    const div = document.createElement("div");
    div.className = "msg " + role;
    div.textContent = text;
    container.appendChild(div);
    container.scrollTop = container.scrollHeight;
  }

  function renderChatChips() {
    const wrap = document.getElementById("chatChips");
    if (!wrap) return;
    wrap.innerHTML = CHAT_QUICK_REPLIES.map(
      (label) => '<button type="button" class="chip" data-chip="' + escapeHtml(label) + '">' + escapeHtml(label) + '</button>'
    ).join("");
  }

  function getBotReply(rawText) {
    const t = rawText.toLowerCase();
    if (t.includes("deliver") || t.includes("ship") || t.includes("state") || t.includes("nation") || t.includes("location") || t.includes("ilorin") || t.includes("address")) {
      return "We are based in Ilorin, Kwara State, Nigeria, and we deliver nationwide across all states in Nigeria!\n\nSend your full delivery address on WhatsApp (" + BUSINESS.phoneLocal + ") or through the Contact form so we can confirm your delivery fee.";
    }
    if (t.includes("pay") || t.includes("transfer") || t.includes("pod") || t.includes("policy") || t.includes("before")) {
      return "Our policy is strictly Payment Before Delivery. Once we confirm your selected items, size, and delivery fee to your address, payment is completed before your order is dispatched.";
    }
    if (t.includes("size")) {
      return "Sample sizes currently shown include Men's Jalabia (58 XL, 60 XL, 62 XL and additional sizes on request), Men's Embroidered Caps (22.5 and 23), and Women's Abaya & Jalabia styles (Standard to XXL on inquiry).";
    }
    if (t.includes("price") || t.includes("cost") || t.includes("how much") || t.includes("naira")) {
      return "Prices depend on the selected style, quantity, and delivery state. Tap 'Order on WhatsApp' on any product or message us at " + BUSINESS.phoneLocal + " for an instant quote.";
    }
    if (t.includes("whatsapp") || t.includes("phone") || t.includes("call") || t.includes("number") || t.includes("contact")) {
      return "You can reach us 24/7 on Phone & WhatsApp at " + BUSINESS.phoneLocal + " (" + BUSINESS.phoneIntl + "), or email " + BUSINESS.email + ".";
    }
    if (t.includes("email") || t.includes("mail")) {
      return "Our official business email is " + BUSINESS.email + ". You can also send your order summary directly using the contact form on this page.";
    }
    if (t.includes("product") || t.includes("sell") || t.includes("jalabia") || t.includes("abaya") || t.includes("hijab") || t.includes("cap") || t.includes("offer")) {
      return "We offer:\n• Men's Jalabia (Emerald, Teal, Olive & Forest Green)\n• Women's Abaya & Ladies' Jalabia (including embroidered & ombre styles)\n• Matching Hijabs\n• Traditional Men's Embroidered Caps\n\nScroll right below the welcome banner to browse all 10 live samples!";
    }
    if (t.includes("hi") || t.includes("hello") || t.includes("salam") || t.includes("hey") || t.includes("yo")) {
      return "Hello and welcome! How can we help you today? You can ask about our jalabias, abayas, hijabs, men's caps, nationwide delivery, or payment before delivery.";
    }
    return "Thanks for reaching out to " + BUSINESS.name + "! For exact pricing, custom sizes, or live order confirmation, tap the green WhatsApp button below to chat directly with us on " + BUSINESS.phoneLocal + ", or email " + BUSINESS.email + ".";
  }

  function handleChatSend(text) {
    const clean = (text || "").trim();
    if (!clean) return;
    addChatMessage("user", clean);
    const reply = getBotReply(clean);
    setTimeout(() => addChatMessage("bot", reply), 260);
  }

  /* Contact & Delivery Form */
  function readInquiryForm() {
    const name = (document.getElementById("custName").value || "").trim();
    const phone = (document.getElementById("custPhone").value || "").trim();
    const product = (document.getElementById("custProduct").value || "").trim();
    const region = (document.getElementById("custRegion").value || "").trim();
    const address = (document.getElementById("custAddress").value || "").trim();
    const notes = (document.getElementById("custNotes").value || "").trim();
    const ack = document.getElementById("custAck").checked;

    if (!name || !address) {
      showToast("Please enter your name and delivery address.");
      return null;
    }
    if (!ack) {
      showToast("Please confirm the payment before delivery policy.");
      return null;
    }

    const msg = [
      "Assalamu Alaikum / Hello " + BUSINESS.name + ",",
      "New Order / Delivery Inquiry:",
      "Name: " + name,
      "Phone / WhatsApp: " + (phone || "Not provided"),
      "Product / Category: " + product,
      "Delivery Zone: " + region,
      "Delivery Address: " + address,
      "Notes: " + (notes || "None"),
      "Payment Policy: Acknowledged (Payment Before Delivery).",
    ].join("\n");

    return { name, msg };
  }

  function bindEvents() {
    // Filter buttons
    const filterTabs = document.getElementById("filterTabs");
    if (filterTabs) {
      filterTabs.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-filter]");
        if (!btn) return;
        state.filter = btn.dataset.filter;
        renderFilters();
        renderProducts();
      });
    }

    // Search input
    const searchInput = document.getElementById("productSearch");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        state.search = e.target.value;
        renderProducts();
      });
    }

    // Product grid delegation
    const grid = document.getElementById("productsGrid");
    if (grid) {
      grid.addEventListener("click", (e) => {
        const trigger = e.target.closest("[data-action]");
        if (!trigger) return;
        const action = trigger.dataset.action;
        const id = trigger.dataset.id;
        if (action === "quick-view") openQuickView(id);
        if (action === "add-bag") addToBag(id);
      });
    }

    // Mobile menu
    const menuToggle = document.getElementById("menuToggle");
    const mobileMenu = document.getElementById("mobileMenu");
    if (menuToggle && mobileMenu) {
      menuToggle.addEventListener("click", () => mobileMenu.classList.toggle("open"));
      mobileMenu.addEventListener("click", (e) => {
        if (e.target.tagName === "A") mobileMenu.classList.remove("open");
      });
    }

    // Quick view modal events
    document.getElementById("modalClose").addEventListener("click", closeQuickView);
    document.getElementById("productModalBackdrop").addEventListener("click", (e) => {
      if (e.target.id === "productModalBackdrop") closeQuickView();
    });
    document.getElementById("modalSize").addEventListener("change", updateModalWaLink);
    document.getElementById("modalQtyDec").addEventListener("click", () => {
      state.modalQty = Math.max(1, state.modalQty - 1);
      document.getElementById("modalQtyValue").textContent = String(state.modalQty);
      updateModalWaLink();
    });
    document.getElementById("modalQtyInc").addEventListener("click", () => {
      state.modalQty += 1;
      document.getElementById("modalQtyValue").textContent = String(state.modalQty);
      updateModalWaLink();
    });
    document.getElementById("modalAddBag").addEventListener("click", () => {
      const size = document.getElementById("modalSize").value;
      addToBag(state.activeProductId, size, state.modalQty);
      closeQuickView();
      openBag();
    });

    // Inquiry bag drawer
    document.getElementById("openBagBtn").addEventListener("click", openBag);
    document.getElementById("closeBagBtn").addEventListener("click", closeBag);
    document.getElementById("bagBackdrop").addEventListener("click", (e) => {
      if (e.target.id === "bagBackdrop") closeBag();
    });
    document.getElementById("bagItems").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-bag-action]");
      if (!btn) return;
      const idx = Number(btn.dataset.idx);
      const act = btn.dataset.bagAction;
      if (act === "inc") changeBagQty(idx, 1);
      if (act === "dec") changeBagQty(idx, -1);
      if (act === "remove") removeFromBag(idx);
    });
    document.getElementById("bagSendWa").addEventListener("click", () => {
      if (!state.bag.length) return showToast("Add at least one product to your bag first.");
      const ack = document.getElementById("bagAck");
      if (ack && !ack.checked) return showToast("Please confirm payment before delivery.");
      globalThis.open(waUrl(buildBagMessage()), "_blank", "noopener");
    });
    document.getElementById("bagSendEmail").addEventListener("click", () => {
      if (!state.bag.length) return showToast("Add at least one product to your bag first.");
      globalThis.location.href = mailtoUrl("Order Inquiry - " + BUSINESS.name, buildBagMessage());
    });

    // Copy buttons
    document.querySelectorAll("[data-copy]").forEach((btn) => {
      btn.addEventListener("click", () => copyText(btn.dataset.copy, btn.dataset.label));
    });

    // Inquiry form buttons
    document.getElementById("sendInquiryWa").addEventListener("click", () => {
      const data = readInquiryForm();
      if (!data) return;
      globalThis.open(waUrl(data.msg), "_blank", "noopener");
      showToast("Opening WhatsApp with your delivery inquiry...");
    });
    document.getElementById("sendInquiryEmail").addEventListener("click", () => {
      const data = readInquiryForm();
      if (!data) return;
      globalThis.location.href = mailtoUrl("Order & Delivery Inquiry from " + data.name, data.msg);
    });
    document.getElementById("copyInquiryBtn").addEventListener("click", () => {
      const data = readInquiryForm();
      if (!data) return;
      copyText(data.msg, "Order summary");
    });

    // 24hr Chat widget
    document.getElementById("chatFab").addEventListener("click", () => {
      const panel = document.getElementById("chatPanel");
      if (panel.classList.contains("open")) closeChat();
      else openChat();
    });
    document.getElementById("navChatBtn").addEventListener("click", openChat);
    document.getElementById("chatClose").addEventListener("click", closeChat);
    document.getElementById("chatChips").addEventListener("click", (e) => {
      const chip = e.target.closest("[data-chip]");
      if (chip) handleChatSend(chip.dataset.chip);
    });
    document.getElementById("chatForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const input = document.getElementById("chatInput");
      handleChatSend(input.value);
      input.value = "";
    });

    // Populate product dropdown in contact form
    const select = document.getElementById("custProduct");
    if (select) {
      PRODUCTS.forEach((p) => {
        const opt = document.createElement("option");
        opt.value = p.name + " (" + p.sizeLabel + ")";
        opt.textContent = p.name + " — " + p.sizeLabel;
        select.appendChild(opt);
      });
    }

    // Close modals with Escape
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeQuickView();
        closeBag();
        closeChat();
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderFilters();
    renderProducts();
    updateBagUI();
    bindEvents();
  });
})();
