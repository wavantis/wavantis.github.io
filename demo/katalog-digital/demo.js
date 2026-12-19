const STORAGE_KEY = "wavantis-demo-katalog-v1";
const LANGUAGE_KEY = "wavantis-language";

const TRANSLATIONS = {
  id: {
    "demo.badge": "LIVE DEMO", "demo.ribbonPrefix": "Contoh web katalog UMKM siap pakai oleh",
    "demo.customerMode": "Mode Pelanggan", "demo.adminMode": "Mode Pengelola",
    "demo.storeKicker": "KATALOG DIGITAL • ORDER WHATSAPP", "demo.backToSite": "Buat untuk bisnis Anda ↗",
    "demo.searchLabel": "Cari produk", "demo.searchPlaceholder": "Cari menu atau paket...",
    "demo.storeSettings": "Pengaturan Toko (Simulasi)", "demo.localStorageNote": "Perubahan di sini tersimpan sementara di browser Anda untuk menguji kemudahan pengelolaan toko.",
    "demo.businessName": "Nama Usaha", "demo.shortDescription": "Deskripsi Singkat", "demo.saveStore": "Simpan Info Toko",
    "demo.resetDemo": "Reset Data Demo", "demo.addProduct": "Tambah Produk Baru", "demo.addProductNote": "Coba tambahkan item baru lalu kembali ke Mode Pelanggan untuk melihat hasilnya langsung.",
    "demo.productName": "Nama Produk", "demo.category": "Kategori", "demo.categoryCake": "Kue & Roti", "demo.categoryHampers": "Hampers",
    "demo.categoryDrinks": "Minuman", "demo.price": "Harga (Rp)", "demo.shortNote": "Keterangan Singkat", "demo.addToCatalog": "+ Tambah ke Katalog",
    "demo.inventory": "Daftar Produk & Stok", "demo.orderSummary": "Ringkasan Pesanan", "demo.close": "Tutup",
    "demo.customerName": "Nama Pemesan", "demo.customerPlaceholder": "Nama Anda", "demo.fulfilment": "Pengambilan",
    "demo.pickup": "Ambil di Toko", "demo.delivery": "Kirim Kurir", "demo.note": "Alamat / Catatan",
    "demo.notePlaceholder": "Mis. jam ambil 15.00 atau tulis kartu ucapan", "demo.previewLabel": "PREVIEW PESAN WHATSAPP",
    "demo.copyText": "Salin Teks", "demo.disclaimer": "Pada versi toko nyata, tombol di bawah langsung membuka WhatsApp pemilik usaha (wa.me/62...).",
    "demo.estimatedTotal": "Total Estimasi", "demo.simulateWhatsApp": "Simulasi Kirim ke WhatsApp ↗", "demo.all": "Semua",
    "demo.add": "+ Tambah", "demo.outOfStock": "Stok Habis", "demo.noResults": "Tidak ada produk yang cocok.",
    "demo.items": "item", "demo.products": "produk", "demo.stockOn": "Tandai Habis", "demo.stockOff": "Aktifkan Stok",
    "demo.saved": "Info toko diperbarui!", "demo.productAdded": "Produk ditambahkan ke katalog!", "demo.reset": "Data demo dikembalikan ke awal.",
    "demo.copied": "Teks pesanan disalin!", "demo.copyFallback": "Salin manual dari kotak preview.",
    "demo.simulated": "Simulasi selesai: di toko nyata tombol ini membuka WhatsApp pemilik."
  },
  en: {
    "demo.badge": "LIVE DEMO", "demo.ribbonPrefix": "A ready-to-use UMKM catalog example by",
    "demo.customerMode": "Customer mode", "demo.adminMode": "Manager mode",
    "demo.storeKicker": "DIGITAL CATALOG • WHATSAPP ORDER", "demo.backToSite": "Build one for your business ↗",
    "demo.searchLabel": "Search products", "demo.searchPlaceholder": "Search menu or package...",
    "demo.storeSettings": "Store Settings (Simulation)", "demo.localStorageNote": "Changes are stored temporarily in this browser to demonstrate day-to-day management.",
    "demo.businessName": "Business Name", "demo.shortDescription": "Short Description", "demo.saveStore": "Save Store Info",
    "demo.resetDemo": "Reset Demo Data", "demo.addProduct": "Add New Product", "demo.addProductNote": "Add an item, then switch to Customer mode to see it in the catalog.",
    "demo.productName": "Product Name", "demo.category": "Category", "demo.categoryCake": "Cakes & Bread", "demo.categoryHampers": "Hampers",
    "demo.categoryDrinks": "Drinks", "demo.price": "Price (IDR)", "demo.shortNote": "Short Note", "demo.addToCatalog": "+ Add to Catalog",
    "demo.inventory": "Products & Stock", "demo.orderSummary": "Order Summary", "demo.close": "Close",
    "demo.customerName": "Customer Name", "demo.customerPlaceholder": "Your name", "demo.fulfilment": "Fulfilment",
    "demo.pickup": "Pick up", "demo.delivery": "Courier delivery", "demo.note": "Address / Note",
    "demo.notePlaceholder": "For example: pickup at 3 PM or add a greeting card", "demo.previewLabel": "WHATSAPP MESSAGE PREVIEW",
    "demo.copyText": "Copy Text", "demo.disclaimer": "In a real store, the button below would open the owner's WhatsApp (wa.me/62...).",
    "demo.estimatedTotal": "Estimated Total", "demo.simulateWhatsApp": "Simulate WhatsApp Send ↗", "demo.all": "All",
    "demo.add": "+ Add", "demo.outOfStock": "Out of stock", "demo.noResults": "No matching products.",
    "demo.items": "items", "demo.products": "products", "demo.stockOn": "Mark out of stock", "demo.stockOff": "Enable stock",
    "demo.saved": "Store info updated!", "demo.productAdded": "Product added to catalog!", "demo.reset": "Demo data reset.",
    "demo.copied": "Order text copied!", "demo.copyFallback": "Copy the text manually from the preview.",
    "demo.simulated": "Simulation complete: a real store would open the owner's WhatsApp."
  }
};

const DEFAULT_DATA = {
  storeName: "Dapur Melati",
  storeTagline: "Kue rumahan, hampers, & minuman segar. Pilih menu di bawah, pesan langsung rapi ke WhatsApp.",
  products: [
    { id: "p1", name: "Bolu Tape Keju Klasik", category: "Kue & Roti", price: 65000, desc: "Loyang 20x20 cm, lembut dengan parutan keju melimpah.", inStock: true },
    { id: "p2", name: "Roti Sobek Cokelat Lumer", category: "Kue & Roti", price: 38000, desc: "Isi 9 potong, dipanggang fresh setiap pagi.", inStock: true },
    { id: "p3", name: "Paket Hampers Sapaan", category: "Hampers", price: 145000, desc: "2 jar kue kering + kartu ucapan custom + pita.", inStock: true },
    { id: "p4", name: "Paket Arisan 20 Snack Box", category: "Hampers", price: 240000, desc: "Isi 3 kue basah + air mineral per kotak.", inStock: true },
    { id: "p5", name: "Kopi Susu Gula Aren 1L", category: "Minuman", price: 75000, desc: "Botol 1 liter, tahan hingga 3 hari di kulkas.", inStock: true },
    { id: "p6", name: "Matcha Oat Latte 500ml", category: "Minuman", price: 48000, desc: "Pure matcha dengan susu oat tanpa pemanis buatan.", inStock: false }
  ]
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.products)) return parsed;
    }
  } catch (error) {
    console.warn("Saved demo data could not be read; using defaults.", error);
  }
  return structuredClone(DEFAULT_DATA);
}

function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    console.warn("Demo data could not be saved in this browser.", error);
  }
}

let state = loadState();
let activeCategory = "Semua";
let searchQuery = "";
let language = resolveLanguage();
const cart = new Map(); // id -> qty

const rupiah = (n) => "Rp " + Number(n || 0).toLocaleString("id-ID");
const t = (key) => TRANSLATIONS[language][key] || TRANSLATIONS.id[key] || key;
const categoryLabel = (category) => ({
  "Kue & Roti": t("demo.categoryCake"),
  Hampers: t("demo.categoryHampers"),
  Minuman: t("demo.categoryDrinks")
}[category] || category);

function resolveLanguage() {
  try {
    const stored = localStorage.getItem(LANGUAGE_KEY);
    return stored === "en" ? "en" : "id";
  } catch (error) {
    console.warn("Language preference unavailable.", error);
    return "id";
  }
}

function applyTranslations() {
  document.documentElement.lang = language;
  document.title = language === "en"
    ? "Live Demo: Digital Catalog & WhatsApp Orders — Wavantis"
    : "Live Demo: Katalog Digital & Order WhatsApp — Wavantis";
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const value = t(element.dataset.i18n);
    const anchor = element.querySelector(":scope > a");
    if (anchor) {
      const text = document.createTextNode(value + " ");
      element.replaceChildren(text, anchor);
    } else {
      element.textContent = value;
    }
  });
  document.querySelectorAll("[data-i18n-attr]").forEach((element) => {
    const [attribute, key] = element.dataset.i18nAttr.split("|");
    element.setAttribute(attribute, t(key));
  });
  document.querySelectorAll("[data-language]").forEach((button) => {
    const active = button.dataset.language === language;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
}

function showToast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => { el.hidden = true; }, 2400);
}

function productIcon(category) {
  if (category === "Minuman") {
    return `<svg width="54" height="54" viewBox="0 0 48 48" fill="none"><path d="M16 14h16l-2 24H18l-2-24z" stroke="#176b5d" stroke-width="2"/><path d="M14 14h20M26 14l4-7" stroke="#176b5d" stroke-width="2" stroke-linecap="round"/></svg>`;
  }
  if (category === "Hampers") {
    return `<svg width="54" height="54" viewBox="0 0 48 48" fill="none"><rect x="10" y="18" width="28" height="20" rx="2" stroke="#176b5d" stroke-width="2"/><path d="M10 25h28M24 18v20M24 18c-3-5-9-4-7 0h14c2-4-4-5-7 0z" stroke="#176b5d" stroke-width="2"/></svg>`;
  }
  return `<svg width="54" height="54" viewBox="0 0 48 48" fill="none"><circle cx="24" cy="25" r="12" stroke="#176b5d" stroke-width="2"/><path d="M16 23c3-2 13-2 16 0M24 13v-3" stroke="#176b5d" stroke-width="2" stroke-linecap="round"/></svg>`;
}

function renderStoreHeader() {
  document.getElementById("store-name").textContent = state.storeName;
  document.getElementById("store-tagline").textContent = state.storeTagline;
  document.getElementById("admin-store-name").value = state.storeName;
  document.getElementById("admin-store-tagline").value = state.storeTagline;
}

function renderCategories() {
  const categories = ["Semua", ...new Set(state.products.map((p) => p.category))];
  const wrap = document.getElementById("category-pills");
  wrap.replaceChildren(...categories.map((cat) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "pill-btn" + (activeCategory === cat ? " is-active" : "");
    btn.textContent = cat === "Semua" ? t("demo.all") : categoryLabel(cat);
    btn.addEventListener("click", () => {
      activeCategory = cat;
      renderCategories();
      renderProducts();
    });
    return btn;
  }));
}

function updateQty(id, delta) {
  const next = (cart.get(id) || 0) + delta;
  if (next <= 0) cart.delete(id);
  else cart.set(id, next);
  renderProducts();
  renderCartBar();
}

function renderProducts() {
  const grid = document.getElementById("product-grid");
  const q = searchQuery.trim().toLowerCase();
  const filtered = state.products.filter((p) => {
    const catOk = activeCategory === "Semua" || p.category === activeCategory;
    const textOk = !q || p.name.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q);
    return catOk && textOk;
  });

  if (!filtered.length) {
    const empty = document.createElement("p");
    empty.textContent = "Tidak ada produk yang cocok.";
    grid.replaceChildren(empty);
    return;
  }

  grid.replaceChildren(...filtered.map((p) => {
    const card = document.createElement("article");
    card.className = "product-card";
    const qty = cart.get(p.id) || 0;

    card.innerHTML = `
      <div class="product-thumb">
        <span class="product-cat-tag">${categoryLabel(p.category)}</span>
        ${productIcon(p.category)}
      </div>
      <div class="product-body">
        <h3 class="product-title"></h3>
        <p class="product-desc"></p>
        <div class="product-foot">
          <span class="product-price">${rupiah(p.price)}</span>
          <div class="product-action"></div>
        </div>
      </div>
    `;
    card.querySelector(".product-title").textContent = p.name;
    card.querySelector(".product-desc").textContent = p.desc || "";
    const action = card.querySelector(".product-action");

    if (!p.inStock) {
      const tag = document.createElement("span");
      tag.className = "sold-out-tag";
      tag.textContent = t("demo.outOfStock");
      action.append(tag);
    } else if (qty === 0) {
      const add = document.createElement("button");
      add.type = "button";
      add.className = "btn btn-primary";
      add.textContent = t("demo.add");
      add.addEventListener("click", () => updateQty(p.id, 1));
      action.append(add);
    } else {
      const ctrl = document.createElement("div");
      ctrl.className = "qty-control";
      const minus = document.createElement("button");
      minus.type = "button";
      minus.textContent = "−";
      minus.addEventListener("click", () => updateQty(p.id, -1));
      const count = document.createElement("span");
      count.textContent = String(qty);
      const plus = document.createElement("button");
      plus.type = "button";
      plus.textContent = "+";
      plus.addEventListener("click", () => updateQty(p.id, 1));
      ctrl.append(minus, count, plus);
      action.append(ctrl);
    }
    return card;
  }));
}

function getCartDetails() {
  const items = [];
  let total = 0;
  let count = 0;
  for (const [id, qty] of cart.entries()) {
    const product = state.products.find((p) => p.id === id);
    if (!product) continue;
    const subtotal = product.price * qty;
    items.push({ product, qty, subtotal });
    total += subtotal;
    count += qty;
  }
  return { items, total, count };
}

function renderCartBar() {
  const { count, total } = getCartDetails();
  const bar = document.getElementById("cart-bar");
  bar.hidden = count === 0;
  document.getElementById("cart-summary-count").textContent = `${count} ${t("demo.items")}`;
  document.getElementById("cart-summary-total").textContent = rupiah(total);
}

function buildWaMessage() {
  const { items, total } = getCartDetails();
  const custName = document.getElementById("cust-name").value.trim() || "(Nama Pemesan)";
  const deliveryValue = document.getElementById("cust-delivery").value;
  const delivery = language === "en"
    ? (deliveryValue === "Ambil di Toko" ? t("demo.pickup") : t("demo.delivery"))
    : deliveryValue;
  const note = document.getElementById("cust-note").value.trim();

  const lines = [
    `${language === "en" ? "Hello" : "Halo"} *${state.storeName}*, ${language === "en" ? "I would like to order:" : "saya mau pesan:"}`,
    "",
    ...items.map((i, idx) => `${idx + 1}. ${i.product.name} x${i.qty} = ${rupiah(i.subtotal)}`),
    "",
    `*Total Estimasi: ${rupiah(total)}*`,
    `${language === "en" ? "Name" : "Nama"}: ${custName}`,
    `${language === "en" ? "Fulfilment" : "Pengambilan"}: ${delivery}`
  ];
  if (note) lines.push(`${language === "en" ? "Note" : "Catatan"}: ${note}`);
  return lines.join("\n");
}

function renderModal() {
  const { items, total } = getCartDetails();
  const wrap = document.getElementById("cart-items");
  wrap.replaceChildren(...items.map(({ product, qty, subtotal }) => {
    const row = document.createElement("div");
    row.className = "cart-row";
    row.innerHTML = `<div><strong></strong><div class="admin-item-meta">${qty} x ${rupiah(product.price)}</div></div><strong>${rupiah(subtotal)}</strong>`;
    row.querySelector("strong").textContent = product.name;
    return row;
  }));
  document.getElementById("modal-total-price").textContent = rupiah(total);
  document.getElementById("wa-preview-text").textContent = buildWaMessage();
}

function renderAdminList() {
  const list = document.getElementById("admin-product-list");
  document.getElementById("admin-count").textContent = `${state.products.length} ${t("demo.products")}`;
  list.replaceChildren(...state.products.map((p) => {
    const row = document.createElement("div");
    row.className = "admin-item";
    const info = document.createElement("div");
    info.innerHTML = `<strong></strong><div class="admin-item-meta">${categoryLabel(p.category)} • ${rupiah(p.price)}</div>`;
    info.querySelector("strong").textContent = p.name;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = p.inStock ? "btn btn-ghost" : "btn btn-primary";
    btn.textContent = p.inStock ? t("demo.stockOn") : t("demo.stockOff");
    btn.addEventListener("click", () => {
      p.inStock = !p.inStock;
      if (!p.inStock) cart.delete(p.id);
      saveState(state);
      renderAdminList();
      renderProducts();
      renderCartBar();
    });

    row.append(info, btn);
    return row;
  }));
}

// Mode switcher
document.querySelectorAll(".mode-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const mode = btn.dataset.mode;
    document.querySelectorAll(".mode-btn").forEach((b) => {
      const active = b.dataset.mode === mode;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-selected", String(active));
    });

    document.getElementById("customer-view").hidden = mode !== "customer";
    document.getElementById("admin-view").hidden = mode !== "admin";
    document.getElementById("cart-bar").hidden = mode !== "customer" || getCartDetails().count === 0;
  });
});

document.querySelectorAll(".language-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const nextLanguage = btn.dataset.language;
    if (nextLanguage === language) return;
    try {
      localStorage.setItem(LANGUAGE_KEY, nextLanguage);
    } catch (error) {
      console.warn("Language preference could not be saved.", error);
    }
    window.location.reload();
  });
});

document.getElementById("search-input").addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderProducts();
});

document.getElementById("open-cart-btn").addEventListener("click", () => {
  renderModal();
  document.getElementById("cart-modal").hidden = false;
});
document.getElementById("close-cart-btn").addEventListener("click", () => {
  document.getElementById("cart-modal").hidden = true;
});

["cust-name", "cust-delivery", "cust-note"].forEach((id) => {
  document.getElementById(id).addEventListener("input", () => {
    document.getElementById("wa-preview-text").textContent = buildWaMessage();
  });
});

document.getElementById("copy-wa-btn").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(buildWaMessage());
    showToast(t("demo.copied"));
  } catch (error) {
    console.warn("Clipboard access unavailable.", error);
    showToast(t("demo.copyFallback"));
  }
});

document.getElementById("simulate-wa-btn").addEventListener("click", () => {
  showToast(t("demo.simulated"));
  document.getElementById("cart-modal").hidden = true;
});

document.getElementById("store-form").addEventListener("submit", (e) => {
  e.preventDefault();
  state.storeName = document.getElementById("admin-store-name").value.trim() || DEFAULT_DATA.storeName;
  state.storeTagline = document.getElementById("admin-store-tagline").value.trim() || DEFAULT_DATA.storeTagline;
  saveState(state);
  renderStoreHeader();
  showToast(t("demo.saved"));
});

document.getElementById("product-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("new-name").value.trim();
  const category = document.getElementById("new-category").value;
  const price = Number(document.getElementById("new-price").value);
  const desc = document.getElementById("new-desc").value.trim();
  if (!name || !price) return;
  state.products.unshift({ id: "p" + Date.now(), name, category, price, desc, inStock: true });
  saveState(state);
  e.target.reset();
  renderCategories();
  renderProducts();
  renderAdminList();
  showToast(t("demo.productAdded"));
});

document.getElementById("reset-demo-btn").addEventListener("click", () => {
  state = structuredClone(DEFAULT_DATA);
  cart.clear();
  saveState(state);
  renderStoreHeader();
  renderCategories();
  renderProducts();
  renderAdminList();
  renderCartBar();
  showToast(t("demo.reset"));
});

applyTranslations();
renderStoreHeader();
renderCategories();
renderProducts();
renderAdminList();
renderCartBar();
