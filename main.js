


const API_URL = "products.json";         
const CURRENCY = "₦";
const WHATSAPP_NUMBER = "2349037230814";   
const CART_KEY = "slayed_cart";
const PRODUCTS_KEY = "slayed_products";


const FALLBACK_PRODUCTS = [
  { id: 1,  name: "Cajun Bone straight 22\"", category: "Bone Straight", texture: "Sleek", price: 320000, rating: 4.9, image: "/images/cajun-bonestraight.jpeg" },
  { id: 2,  name: "Blonde Bone Straight 10\"",     category: "Bobs & Short", texture: "Sleek", price: 185000, rating: 4.8, image: "/images/blonde...jpeg" },
  { id: 3,  name: "Deep Wave 30\" 300g Wig",         category: "Deep Waves",    texture: "Defined Wave",     price: 600000, rating: 4.7, image: "/images/deep wave wig.jpeg" },
  { id: 4,  name: "Piano Fringe Pixie 16\" ",             category: "Pixie Curls",  texture: "Soft Curls",    price: 230000, rating: 4.6, image: "/images/piano fringe.jpeg" },
  { id: 5,  name: "Chestnut Bone Straight 10\" ",              category: "Bobs & Short",    texture: "Sleek",     price: 140000, rating: 4.8, image: "/images/chestnut 10.jpeg" },
  { id: 6,  name: "Pixie Curl 20\" 6by5 Closure Wig",                 category: "Pixie Curls",   texture: "Soft Curls",    price: 300000,  rating: 4.5, image: "/images/pixy curl 20.jpeg" },
  { id: 7,  name: "Bone Straight 2tone 5by5 10\" Wig",                category: "Bobs & Short",   texture: "Sleek",   price: 185000, rating: 4.6, image: "/images/5by5 2tone.jpeg" },
  { id: 8,  name: "Cinamon Bumese Curl 5by5 26\" 300g ",      category: "Bumese curls",  texture: "Soft Curls", price: 660000,  rating: 4.9, image: "/images/cinamon pixy.jpeg" },
  { id: 9,  name: "Bone Straight 10\" 2by6 Closure",             category: "Bobs & Short",  texture: "Sleek",     price: 135000,  rating: 4.8, image: "/images/bob bonestraight.jpeg" },
  { id: 10, name: "Burgundy Pixie Curl 5by5 Closure 20\"" ,      category: "Pixie Curls ", texture: "Soft Curls", price: 290000, rating: 4.9, image: "/images/20 burgundy pxie.jpeg" },
  { id: 11, name: "Bone Straight Frontal 18\" 200g",            category: "Bone Straight ", texture: "Sleek",     price: 350000, rating: 4.9, image: "/images/frontal bonestraight.jpeg" },
  { id: 12, name: "Bouncy Wig 5by5 ",     category: "Vietnam Bounce ", texture: "Silky Bounce",     price: 225000, rating: 4.6, image: "/images/bouncy unit.jpeg" },
  { id: 13, name: "Pink Futura wig",      category:"Affordable Collections ", texture: "Sleek", price: 65000, rating: 4.9, image: "/images/pink layered futura.jpeg" },
  { id: 14, name: "Blonde Futura wig",            category: "Affordable Collections ", texture: "Sleek",     price: 65000, rating: 4.9, image: "/images/blonde futura wig.jpeg" },
  { id: 15, name: "Brown Futura wig",     category:"Affordable Collections ", texture: "Sleek",     price: 65000, rating: 4.6, image: "/images/brown layered futura.jpeg" },
  { id: 16, name: "Short Bob Futura Wig",      category:"Affordable Collections ", texture: "Sleek", price: 60000, rating: 4.9, image: "/images/honey brown.jpeg" },
  { id: 17, name: "Short Bob Futura wig",            category:"Affordable Collections ", texture: "Sleek",     price: 60000, rating: 4.9, image: "/images/black bob.jpeg" },
  { id: 18, name: "Short Bob Futura wig",     category:"Affordable Collections ", texture: "Sleek",     price: 60000, rating: 4.6, image: "/images/pink bob.jpeg" },
  { id: 19, name: "Futura Wig 32\"",            category:"Affordable Collections ", texture: "Sleek",     price: 65000, rating: 4.9, image: "/images/32 futura.jpeg" },
  { id: 20, name: "Futura Wig 32\"",     category:"Affordable Collections ", texture: "Sleek",     price: 65000, rating: 4.6, image: "/images/613 futura.jpeg" },
  { id: 21, name: "Futura Wig 32\"",      category:"Affordable Collections ", texture: "Sleek", price: 65000, rating: 4.9, image: "/images/colored futura wigg.jpeg" },
  { id: 22, name: "Futura Wig 32\"",            category:"Affordable Collections ", texture: "Sleek",     price: 65000, rating: 4.9, image: "/images/blonde & brown futura.jpeg" },
  { id: 23, name: "Futura Wig 32\"",     category:"Affordable Collections ", texture: "Sleek",     price: 65000, rating: 4.6, image: "/images/blue.jpeg" },
  { id: 24, name: "Latisha wig",            category:"Affordable Collections ", texture: "Sleek",     price: 65000, rating: 4.9, image: "/images/latisha wigg.jpeg" },
  
];




let products = [];
let affordable = [];
let cart = loadCart();
const filters = { category: "all", texture: "all", search: "", sort: "featured" };


const productContainer = document.getElementById("productContainer");
const cartItemsEl = document.getElementById("cartItems");
const cartIcon = document.getElementById("cart")
const cartTotalEl = document.getElementById("cartTotal");
const cartCountEl = document.getElementById("cartCount");
const searchInput = document.getElementById("searchInput");
const textureFilter = document.getElementById("textureFilter");
const sortFilter = document.getElementById("sortFilter");
const categoryPills = document.getElementById("categoryPills");
const checkoutBtn = document.getElementById("checkoutBtn");
const clearCartBtn = document.getElementById("clearCartBtn");


const formatPrice = (n) => CURRENCY + Number(n).toLocaleString("en-NG");

function escapeHTML(str) {
  const div = document.createElement("div");
  div.textContent = String(str);
  return div.innerHTML;
}


function placeholderImage(name) {
  const initials = name.split(" ").slice(0, 2).map((w) => w[0]).join("").toUpperCase();
  const svg =
    `<svg xmlns='http://www.w3.org/2000/svg' width='400' height='400'>` +
    `<rect width='100%' height='100%' fill='#1a1a1a'/>` +
    `<text x='50%' y='50%' fill='#d4af37' font-family='Georgia,serif' font-size='96' ` +
    `text-anchor='middle' dominant-baseline='central'>${initials}</text></svg>`;
  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

function safeParse(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function safeSave(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    console.warn("Could not save to localStorage:", err);
  }
}


async function fetchProducts() {
  productContainer.innerHTML = `<p class="status-message">Loading wigs...</p>`;
  try {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error("HTTP " + res.status);
    const data = await res.json();
    const list = Array.isArray(data) ? data : data.products;
    if (!Array.isArray(list) || !list.length) throw new Error("Empty product list");
    safeSave(PRODUCTS_KEY, list);          // cache for next time / offline
    return list;
  } catch (err) {
    console.warn("API failed, using cached or fallback products:", err);
    const cached = safeParse(PRODUCTS_KEY, null);
    return Array.isArray(cached) && cached.length ? cached : FALLBACK_PRODUCTS;
  }
}



(function () {
  const link = document.querySelector(".cart a");
  const section = document.getElementById("cart");
  if (!link) return;
  if (!section) {
    console.warn('No element with id="cart" found');
    return;
  }
  link.addEventListener("click", (e) => {
    e.preventDefault();
    section.scrollIntoView({ behavior: "smooth", block: "start" });
  });
})();



function getVisibleProducts() {
  const q = filters.search.trim().toLowerCase();

  let list = products.filter((p) => {
    const matchCat = filters.category === "all" || p.category === filters.category;
    const matchTex = filters.texture === "all" || p.texture === filters.texture;
    const matchSearch =
      !q || p.name.toLowerCase().includes(q) || String(p.texture).toLowerCase().includes(q);
    return matchCat && matchTex && matchSearch;
  });

  switch (filters.sort) {
    case "price-asc":  list = [...list].sort((a, b) => a.price - b.price); break;
    case "price-desc": list = [...list].sort((a, b) => b.price - a.price); break;
    case "rating":     list = [...list].sort((a, b) => b.rating - a.rating); break;
  }
  return list;
}


function renderProducts() {
  const list = getVisibleProducts();

  if (!list.length) {
    productContainer.innerHTML = `<p class="status-message">No wigs match your search. Try changing the filters.</p>`;
    return;
  }

  productContainer.innerHTML = list
    .map((p) => {
      const img = p.image || placeholderImage(p.name);
      return `
        <article class="product-card">
          <div class="product-image-wrapper">
            <img src="${escapeHTML(img)}" alt="${escapeHTML(p.name)}" loading="lazy" class="product-image">
          </div>
          <div class="product-info">
            <span class="product-texture">${escapeHTML(p.texture)}</span>
            <h3 class="product-name">${escapeHTML(p.name)}</h3>
            <p class="product-rating"><i class="fa-solid fa-star"></i> ${Number(p.rating).toFixed(1)}</p>
            <p class="product-price">${formatPrice(p.price)}</p>
            <button type="button" class="btn add-to-cart" data-id="${p.id}">Add to Cart</button>
          </div>
        </article>`;
    })
    .join("");
}


function loadCart() {
  const saved = safeParse(CART_KEY, []);
  return Array.isArray(saved) ? saved : [];
}

function saveCart() {
  safeSave(CART_KEY, cart);
}

function addToCart(id) {
  const product = products.find((p) => String(p.id) === String(id));
  if (!product) return;

  const existing = cart.find((item) => String(item.id) === String(id));
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image || "",
      qty: 1
    });
  }
  saveCart();
  renderCart();
}

function changeQty(id, delta) {
  const item = cart.find((i) => String(i.id) === String(id));
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter((i) => String(i.id) !== String(id));
  saveCart();
  renderCart();
}

function removeFromCart(id) {
  cart = cart.filter((i) => String(i.id) !== String(id));
  saveCart();
  renderCart();
}

function clearCart() {
  cart = [];
  saveCart();
  renderCart();
}

function renderCart() {
  const totalQty = cart.reduce((sum, i) => sum + i.qty, 0);
  const totalPrice = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

  cartCountEl.textContent = totalQty;
  cartTotalEl.textContent = formatPrice(totalPrice);
  checkoutBtn.disabled = cart.length === 0;
  clearCartBtn.disabled = cart.length === 0;

  if (!cart.length) {
    cartItemsEl.innerHTML = `<p class="status-message">Your cart is empty.</p>`;
    return;
  }

  cartItemsEl.innerHTML = cart
    .map((item) => {
      const img = item.image || placeholderImage(item.name);
      return `
        <div class="cart-item">
          <img class="cart-item-img" src="${escapeHTML(img)}" alt="${escapeHTML(item.name)}">
          <div class="cart-item-info">
            <h4>${escapeHTML(item.name)}</h4>
            <p>${formatPrice(item.price)}</p>
          </div>
          <div class="qty-controls">
            <button type="button" class="qty-btn" data-action="decrease" data-id="${item.id}" aria-label="Decrease quantity">&minus;</button>
            <span class="qty-value">${item.qty}</span>
            <button type="button" class="qty-btn" data-action="increase" data-id="${item.id}" aria-label="Increase quantity">+</button>
          </div>
          <p class="cart-item-subtotal">${formatPrice(item.price * item.qty)}</p>
          <button type="button" class="remove-btn" data-action="remove" data-id="${item.id}" aria-label="Remove item">
            <i class="fa-solid fa-trash"></i>
          </button>
        </div>`;
    })
    .join("");
}


function checkout() {
  if (!cart.length) return;

  const lines = cart.map(
    (i) => `• ${i.name} x${i.qty} - ${formatPrice(i.price * i.qty)}`
  );
  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const message =
    `Hello Slayed By Hademide, I'd like to order:\n\n${lines.join("\n")}\n\nTotal: ${formatPrice(total)}`;

  window.open(
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
    "_blank",
    "noopener"
  );
}


function setupEvents() {
  
  categoryPills.addEventListener("click", (e) => {
    const pill = e.target.closest(".cat-pill");
    if (!pill) return;
    categoryPills.querySelectorAll(".cat-pill").forEach((b) => b.classList.remove("active"));
    pill.classList.add("active");
    filters.category = pill.dataset.cat;
    renderProducts();
  });

 

searchInput.addEventListener("keydown", (event) => {

    if (event.key === "Enter") {

        filters.search = searchInput.value;

        renderProducts();

      const productsSection = document.querySelector("#products");

 const headerHeight = document.querySelector("header").offsetHeight;

 const topPosition = productsSection.getBoundingClientRect().top + window.scrollY;

 window.scrollTo({
    top: topPosition - headerHeight + 120,
    behavior: "smooth"
});

        }
});


  textureFilter.addEventListener("change", () => {
    filters.texture= textureFilter.value;
    renderProducts();
  });

  sortFilter.addEventListener("change", () => {
    filters.sort = sortFilter.value;
    renderProducts();
  });

  // Add to cart
  productContainer.addEventListener("click", (e) => {
    const btn = e.target.closest(".add-to-cart");
    if (btn) addToCart(btn.dataset.id);
  });

  // Cart buttons
  cartItemsEl.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-action]");
    if (!btn) return;
    const { action, id } = btn.dataset;
    if (action === "increase") changeQty(id, 1);
    if (action === "decrease") changeQty(id, -1);
    if (action === "remove") removeFromCart(id);
  });

  checkoutBtn.addEventListener("click", checkout);
  clearCartBtn.addEventListener("click", clearCart);

  
  window.addEventListener("storage", (e) => {
    if (e.key === CART_KEY) {
      cart = loadCart();
      renderCart();
    }
  });
}


async function init() {
  setupEvents();
  renderCart();
  products = await fetchProducts();
  renderProducts();
}

init();
