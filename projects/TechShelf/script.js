/* ============================================
   1. DATA
   ============================================ */
const PRODUCTS = [
  [1, "MSI", "MSI Raider GE78 HX 14VIG Core i9 14th Gen RTX 4090 Gaming Laptop", "laptops", 1178602.25, 4.5,
    "Experience ultimate gaming power with the MSI Raider GE78 HX 14VIG, built for enthusiasts and professionals. The 17-inch QHD+ 240Hz display and per-key RGB keyboard make it equally at home in games and creative work.",
    ["Intel Core i9-14900HX, 24 cores / 32 threads", "NVIDIA GeForce RTX 4090, 16GB GDDR6", "64GB DDR5 5600MHz, 2TB NVMe Gen4 SSD", "17-inch QHD+ (2560×1600) 240Hz"],
    [["Battery", "99.9WHrs"], ["Display", "17-inch QHD+ (2560×1600) 240Hz"], ["Graphics", "NVIDIA GeForce RTX 4090 Laptop GPU 16GB GDDR6"], ["Storage", "2TB NVMe Gen4 SSD"], ["Processor", "Intel Core i9-14900HX (24 cores / 32 threads)"], ["RAM", "64GB DDR5 5600MHz"]]],
  [2, "Monova", "Monova 24 FHD 200Hz Gaming Monitor (MG246F1)", "gaming", 36875, 5],
  [3, "Micropack", "Micropack GS-01 Cupid RGB Gaming Speaker", "accessories", 7375, 4],
  [4, "AMD", "AMD Ryzen 5 7600X Socket AM5 Processor (Not Sold Separately – Systems Only)", "components", 51330, 5],
  [5, "Intel", "Intel Core i5 13400 Processor 20M Cache, up to 4.60 GHz (Not Sold Separately – Systems Only)", "components", 51035, 0],
  [6, "Gigabyte", "GIGABYTE Z790 AORUS MASTER X Motherboard", "components", 162250, 0],
  [7, "Aorus", "Gigabyte AORUS Radeon RX 6900XT XTREME WATERFORCE WB 16GB GDDR6 Graphics Card", "components", 112100, 0],
  [8, "WSG", "WSG Ultimate Gaming PC Intel Core i9", "gaming", 1327500, 0],
  [9, "Asus", "Asus TUF Gaming F15 FX507VV-i7", "laptops", 324500, 5],
  [10, "Logitech", "Logitech G331 Gaming Headset", "accessories", 11800, 0],
  [11, "Asus", "Asus ROG Strix G16 G614JVR Gaming – i9", "laptops", 560500, 0],
  [12, "Corsair", "Corsair DOMINATOR PLATINUM RGB 32GB DDR5 5200MHz Memory Kit – Black", "components", 50150, 0],
  [13, "Apple", "Apple iPhone 16", "phones", 236000, 0],
  [14, "JBL", "JBL PartyBox 110 Portable Party Speaker", "accessories", 112100, 0]
].map(a => ({
  id: a[0], brand: a[1], name: a[2], cat: a[3], price: a[4],
  rating: a[5], desc: a[6], hl: a[7], spec: a[8]
}));

const CATEGORIES = [
  ["laptops", "Laptops"],
  ["gaming", "Gaming"],
  ["components", "Components"],
  ["phones", "Phones"],
  ["accessories", "Accessories"],
  ["wearables", "Wearables"]
];

const IMG={
  1:"images/1.jpg",
  2:"images/2.jpg",
  3:"images/3.jpg",
  4:"images/4.jpg",
  5:"images/5.jpg",
  6:"images/6.jpg",
  7:"images/7.jpg",
  8:"images/8.jpg",
  9:"images/9.jpg",
  10:"images/10.jpg",
  11:"images/11.jpg",
  12:"images/12.jpg",
  13:"images/13.jpg",
  14:"images/14.jpg"
  
};
function pic(p){
  return IMG[p.id]
    ? `<img src="${IMG[p.id]}" alt="${p.name}" loading="lazy">`
    : mono(p.brand);
}

const ICONS = {
  laptops: '<path d="M5 6h14v9H5zM3 18h18"/>',
  gaming: '<rect x="3" y="8" width="18" height="9" rx="4"/><path d="M8 11v3M6.500 12.500h3M16 12h.01M18 13.500h.01"/>',
  components: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3"/>',
  phones: '<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 18h2"/>',
  accessories: '<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4" height="6" rx="1"/><rect x="17" y="14" width="4" height="6" rx="1"/>',
  wearables: '<rect x="7" y="6" width="10" height="12" rx="3"/><path d="M9 6l1-3h4l1 3M9 18l1 3h4l1-3"/>'
};

/* ============================================
   2. HELPERS
   ============================================ */
const $ = (s) => document.querySelector(s);
const OLD_PRICE = (p) => p.price / 0.9;
const fmt = (n) => "Rs. " + n.toLocaleString("en-LK", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const mono = (b) => (b.length > 8 ? b.slice(0, 3) : b);

function toast(m) {
  const t = $("#toast");
  t.textContent = m;
  t.classList.add("on");
  clearTimeout(toast.t);
  toast.t = setTimeout(() => t.classList.remove("on"), 1800);
}

function stars(r) {
  if (!r) return '<div class="stars"></div>';
  const f = Math.round(r);
  return (
    '<div class="stars" aria-label="Rated ' + r + ' out of 5">' +
    "★".repeat(f) + "☆".repeat(5 - f) +
    "<small>" + r.toFixed(1) + "</small></div>"
  );
}

function productCard(p) {
  return `
    <article class="card">
      <span class="off">-10%</span>
      <button class="heart ${wishlist.has(p.id) ? "on" : ""}" aria-label="Save to wishlist" onclick="toggleHeart(${p.id}, this)">
        <svg viewBox="0 0 24 24"><path d="M12 20s-7-4.500-7-10a4 4 0 0 1 7-2.500A4 4 0 0 1 19 10c0 5.500-7 10-7 10z"/></svg>
      </button>
      <a href="#product-${p.id}" class="thumb" aria-label="${p.name}">${pic(p)}</a>
      <div class="brand">${p.brand}</div>
      <h3><a href="#product-${p.id}">${p.name}</a></h3>
      ${stars(p.rating)}
      <div class="price">${fmt(p.price)}</div>
      <button class="btn" onclick="addToCart(${p.id})">Add to cart</button>
    </article>`;
}

/* ============================================
   3. STATE
   ============================================ */
let cartItems = [];
let user = null;
let coupon = 0;
let mode = "in";
let wishlist = new Set();
let qty = 1;

let state = {
  cat: "all",
  sort: "feat",
  max: 1400000,
  brands: new Set(),
  q: "",
  page: 0
};

/* ============================================
   4. CART / WISHLIST
   ============================================ */
try {
  cartItems = JSON.parse(localStorage.getItem("ts_cart") || "[]");
} catch (e) {}

function saveCart() {
  try {
    localStorage.setItem("ts_cart", JSON.stringify(cartItems));
  } catch (e) {}
}

function cartCount() {
  return cartItems.reduce((a, i) => a + i.qty, 0);
}

function updateBadge() {
  document.querySelectorAll(".cc").forEach((b) => (b.textContent = cartCount()));
}

function addToCart(id, n = 1) {
  const item = cartItems.find((x) => x.id === id);
  if (item) {
    item.qty = Math.min(9, item.qty + n);
  } else {
    cartItems.push({ id, qty: n });
  }
  saveCart();
  updateBadge();
  toast("Added to cart");
}

function toggleHeart(id, el) {
  wishlist.has(id) ? wishlist.delete(id) : wishlist.add(id);
  el.classList.toggle("on");
  const w = $("#wcount");
  w.hidden = !wishlist.size;
  w.textContent = wishlist.size;
}

/* ============================================
   5. NAVIGATION
   ============================================ */
function getCounts() {
  const counts = {};
  PRODUCTS.forEach((p) => (counts[p.cat] = (counts[p.cat] || 0) + 1));
  return counts;
}

function renderNavCategories() {
  const counts = getCounts();
  $("#catnav").innerHTML =
    '<a href="#shop" data-c="all">All products</a>' +
    CATEGORIES.filter((c) => counts[c[0]])
      .map((c) => `<a href="#shop-${c[0]}" data-c="${c[0]}">${c[1]}</a>`)
      .join("");
}

/* ============================================
   6. PAGES — HOME
   ============================================ */
function homePage() {
  const counts = getCounts();
  const deals = PRODUCTS.filter((p) => p.rating || p.price < 60000).slice(0, 8);
  const top = [...PRODUCTS].sort((a, b) => b.rating - a.rating).slice(0, 8);

  return `
    <section class="hero">
      <div class="hero-media" aria-hidden="true">
        <img src="hero/Hero.png" alt="" width="1032" height="572" fetchpriority="high">
      </div>
      <div class="wrap">
        <div class="hero-copy">
          <h1>Gear up for less. <span>Up to 40% off.</span></h1>
          <p>Laptops, GPUs, monitors and more from trusted brands, delivered fast across Sri Lanka. Save more with coupons all month.</p>
          <div class="row">
            <a class="btn" href="#shop">Shop deals</a>
            <a class="btn out" style="color:#fff;box-shadow:inset 0 0 0 1.5px #fff" href="#product-1"> Best Deal </a>
          </div>
        </div>
      </div>
    </section>

    <div class="trust">
      <div class="wrap">
        <div><svg viewBox="0 0 24 24"><path d="M2 6h12v9H2zM14 9h4l3 3v3h-7"/><circle cx="6" cy="17" r="1.800"/><circle cx="17" cy="17" r="1.800"/></svg><span><b>Fast delivery</b>Efficient and quick</span></div>
        <div><svg viewBox="0 0 24 24"><path d="M12 3l8 3v6c0 5-3.500 8-8 9-4.500-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/></svg><span><b>Secure payment</b>Your data is protected</span></div>
        <div><svg viewBox="0 0 24 24"><path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="14" width="4" height="6" rx="1"/><rect x="17" y="14" width="4" height="6" rx="1"/></svg><span><b>24/7 support</b>Anytime, anywhere</span></div>
        <div><svg viewBox="0 0 24 24"><path d="M20 12l-8 8-9-9V3h8z"/><circle cx="8" cy="8" r="1.200"/></svg><span><b>Best deals</b>Prices 10% off</span></div>
      </div>
    </div>

    <div class="wrap">
      <section class="s">
        <div class="sh"><div><h2>Shop by category</h2></div></div>
        <div class="tiles">
          ${CATEGORIES.map((c) => `
            <a class="tile" href="#shop-${c[0]}">
              <svg viewBox="0 0 24 24">${ICONS[c[0]]}</svg>
              ${c[1]}
              <small>${counts[c[0]] ? counts[c[0]] + " items" : "Coming soon"}</small>
            </a>`).join("")}
        </div>
      </section>

      <section class="s">
        <div class="sh">
          <div><h2>This month's deals</h2><p>Every price below is already 10% off.</p></div>
          <a class="link" href="#shop">View all</a>
        </div>
        <div class="rail">${deals.map(productCard).join("")}</div>
      </section>

      <div class="promo">
        <div><h2>Buy 2, get 60% off</h2><p>The best deal for new tech customers.</p></div>
        <a class="btn light" href="#shop">Start saving</a>
      </div>

      <section class="s">
        <div class="sh"><div><h2>Top rated</h2></div></div>
        <div class="rail">${top.map(productCard).join("")}</div>
      </section>

      <div class="merch">
        <div><h3 style="font-size:20px">Sell on TechShelf</h3><p style="color:var(--muted)">Become a merchant and grow your business with us.</p></div>
        <a class="btn out" href="#home">Become a merchant</a>
      </div>
    </div>`;
}

/* ============================================
   7. PAGES — SHOP
   ============================================ */
function shopPage(cat) {
  state.cat = cat || "all";
  const brands = [...new Set(PRODUCTS.map((p) => p.brand))].sort();

  return `
    <div class="wrap">
      <div class="page-h">
        <div>
          <h1>${state.cat === "all" ? "All products" : CATEGORIES.find((x) => x[0] === state.cat)[1]}</h1>
          <p id="rc"></p>
        </div>
        <button class="btn out fbtn" onclick="toggleFilters(true)" aria-controls="filters">Filters</button>
        <label>Sort
          <select id="sort" onchange="state.sort=this.value;updateList()">
            <option value="feat">Featured</option>
            <option value="lo">Price: low to high</option>
            <option value="hi">Price: high to low</option>
            <option value="rate">Top rated</option>
          </select>
        </label>
      </div>

      <div class="shop">
        <div class="scrim" onclick="toggleFilters(false)"></div>
        <aside class="filters" id="filters" aria-label="Filters">
          <div>
            <h4>Max price</h4>
            <input type="range" min="10000" max="1400000" step="10000" value="${state.max}"
              oninput="state.max=+this.value;$('#pv').textContent=fmt(state.max);updateList()"
              aria-label="Maximum price">
            <small id="pv" style="color:var(--muted)">${fmt(state.max)}</small>
          </div>
          <div>
            <h4>Brand</h4>
            ${brands.map((b) => `
              <label>
                <input type="checkbox" ${state.brands.has(b) ? "checked" : ""}
                  onchange="this.checked ? state.brands.add('${b}') : state.brands.delete('${b}');updateList()">
                ${b}
              </label>`).join("")}
          </div>
          <div>
            <h4>Rating</h4>
            <label><input type="checkbox" ${state.rated ? "checked" : ""} onchange="state.rated=this.checked;updateList()">Rated products only</label>
          </div>
          <button class="btn fdone" onclick="toggleFilters(false)">Show results</button>
        </aside>
        <div><div class="grid" id="list"></div></div>
      </div>
    </div>`;
}

function toggleFilters(open) {
  const f = $("#filters");
  if (!f) return;
  f.classList.toggle("open", open);
  document.body.classList.toggle("locked", open);
  (open ? $(".fdone") : $(".fbtn")).focus({ preventScroll: true });
}

function updateList() {
  let results = PRODUCTS.filter(
    (p) =>
      (state.cat === "all" || p.cat === state.cat) &&
      p.price <= state.max &&
      (!state.brands.size || state.brands.has(p.brand)) &&
      (!state.rated || p.rating) &&
      (!state.q || (p.name + p.brand).toLowerCase().includes(state.q))
  );

  if (state.sort === "lo") results.sort((a, b) => a.price - b.price);
  if (state.sort === "hi") results.sort((a, b) => b.price - a.price);
  if (state.sort === "rate") results.sort((a, b) => b.rating - a.rating);

  $("#rc").textContent = results.length + " product" + (results.length === 1 ? "" : "s");
  $(".fdone").textContent = "Show " + results.length + (results.length === 1 ? " product" : " products");
  $("#list").innerHTML = results.length
    ? results.map(productCard).join("")
    : `<div class="empty">
         <h3>No products match</h3>
         <p style="color:var(--muted);margin:6px 0 14px">Try a higher price or clear a brand filter.</p>
         <button class="btn" onclick="state.brands.clear();state.max=1400000;state.q='';state.rated=false;route()">Clear filters</button>
       </div>`;
}

/* ============================================
   8. PAGES — PRODUCT DETAIL
   ============================================ */
function productPage(id) {
  const p = PRODUCTS.find((x) => x.id === id) || PRODUCTS[0];
  qty = 1;

  const spec = p.spec || [
    ["Brand", p.brand],
    ["Category", CATEGORIES.find((x) => x[0] === p.cat)[1]],
    ["Price", fmt(p.price)]
  ];
  const highlights = p.hl || [
    p.brand + " quality, backed by TechShelf delivery",
    "Prices already 10% off",
    "Secure checkout"
  ];
  const related = PRODUCTS
    .filter((x) => x.id !== p.id && (x.cat === p.cat || x.brand === p.brand))
    .concat(PRODUCTS.filter((x) => x.cat !== p.cat))
    .slice(0, 8);

  return `
    <div class="wrap">
      <div class="crumb">
        <a href="#home">Home</a> / <a href="#shop-${p.cat}">${CATEGORIES.find((x) => x[0] === p.cat)[1]}</a> / ${p.brand}
      </div>

      <div class="pd">
        <div>
          <div class="thumb">${pic(p)}</div>
          <div class="thumbs"><span></span><span></span><span></span><span></span></div>
        </div>
        <div class="buy">
          <a class="link" href="#shop">${p.brand}</a>
          <h1>${p.name}</h1>
          ${p.rating ? stars(p.rating) : '<div class="stars" style="color:var(--muted);letter-spacing:0;font-size:14px">No reviews yet</div>'}
          <div class="price">${fmt(p.price)}</div>
          <div style="color:var(--muted)"><s>${fmt(OLD_PRICE(p))}</s> · 10% off</div>
          <div class="stock" style="margin-top:8px">In stock</div>

          <div class="opts">
            <div>
              <b>Colour</b>
              <div class="sw" role="radiogroup" aria-label="Colour">
                <button class="on" style="background:#05070d" aria-label="Black" onclick="selectColor(this)"></button>
                <button style="background:#1550e6" aria-label="Blue" onclick="selectColor(this)"></button>
                <button style="background:#fff" aria-label="White" onclick="selectColor(this)"></button>
              </div>
            </div>
            <div>
              <b>Quantity</b>
              <div class="qty">
                <button aria-label="Decrease" onclick="changeQty(-1)">−</button>
                <span id="qn">1</span>
                <button aria-label="Increase" onclick="changeQty(1)">+</button>
              </div>
            </div>
          </div>

          <div class="acts">
            <button class="btn" onclick="addToCart(${p.id}, qty)">Add to cart</button>
            <button class="btn out" onclick="addToCart(${p.id}, qty); location.hash='#cart'">Buy now</button>
          </div>
          <p style="margin-top:12px"><a class="link" href="#shop">Visit the store</a></p>

          <ul class="hl">${highlights.map((h) => `<li>${h}</li>`).join("")}</ul>

          <div class="info">
            <div><b>Delivery</b>2–4 working days</div>
            <div><b>Returns</b>7-day returns</div>
            <div><b>Warranty</b>Brand warranty</div>
          </div>
        </div>
      </div>

      <div class="tabs" role="tablist">
        <button class="on" onclick="showTab(this, 0)">Description</button>
        <button onclick="showTab(this, 1)">Specifications</button>
        <button onclick="showTab(this, 2)">Reviews</button>
      </div>
      <div class="pane" id="pane"></div>

      <section class="s">
        <div class="sh"><h2>You may also like</h2></div>
        <div class="rail">${related.map(productCard).join("")}</div>
      </section>
    </div>

    <script type="application/json" id="pdata">${JSON.stringify({
      d: p.desc || "A reliable pick from " + p.brand + ", priced 10% below list.",
      s: spec
    })}<\/script>`;
}

function showTab(btn, index) {
  document.querySelectorAll(".tabs button").forEach((x) => x.classList.remove("on"));
  btn.classList.add("on");
  renderPane(index);
}

function renderPane(index) {
  const data = JSON.parse($("#pdata").textContent);
  if (index === 0) {
    $("#pane").innerHTML = `<p>${data.d}</p>`;
  } else if (index === 1) {
    $("#pane").innerHTML = `<table>${data.s.map((r) => `<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join("")}</table>`;
  } else {
    $("#pane").innerHTML = `
      <h3 style="font-size:20px">Reviews</h3>
      <p style="color:var(--muted);margin:8px 0 14px">No written reviews yet. Bought this? Tell others what you think.</p>
      <button class="btn out" onclick="toast('Sign in to write a review')">Write a review</button>`;
  }
}

function selectColor(btn) {
  btn.parentNode.querySelectorAll("button").forEach((x) => x.classList.remove("on"));
  btn.classList.add("on");
}

function changeQty(delta) {
  qty = Math.max(1, Math.min(9, qty + delta));
  $("#qn").textContent = qty;
}

/* ============================================
   9. PAGES — CART
   ============================================ */
function cartPage() {
  const rows = cartItems
    .map((i) => ({ p: PRODUCTS.find((x) => x.id === i.id), q: i.qty }))
    .filter((r) => r.p);

  if (!rows.length) {
    return `<div class="wrap">
      <div class="empty" style="margin:48px 0">
        <h2>Your cart is empty</h2>
        <p style="color:var(--muted);margin:8px 0 18px">Add a few products and they will show up here.</p>
        <a class="btn" href="#shop">Start shopping</a>
      </div>
    </div>`;
  }

  const subtotal = rows.reduce((a, r) => a + r.p.price * r.q, 0);
  const discount = subtotal * coupon;
  const count = cartCount();

  return `<div class="wrap">
    <div class="page-h">
      <div><h1>Shopping cart</h1><p>${count} item${count === 1 ? "" : "s"}</p></div>
    </div>
    <div class="cart">
      <div>
        ${rows.map((r) => `
          <div class="ci">
            <a href="#product-${r.p.id}" class="thumb" aria-label="${r.p.name}">${pic(r.p)}</a>
            <div>
              <span class="brand">${r.p.brand}</span>
              <b>${r.p.name}</b>
              <button class="rm" onclick="removeItem(${r.p.id})">Remove</button>
            </div>
            <div class="qty">
              <button aria-label="Decrease" onclick="changeCartQty(${r.p.id}, -1)">−</button>
              <span>${r.q}</span>
              <button aria-label="Increase" onclick="changeCartQty(${r.p.id}, 1)">+</button>
            </div>
            <div class="price">${fmt(r.p.price * r.q)}</div>
          </div>`).join("")}
        <a class="link" href="#shop">← Continue shopping</a>
      </div>

      <aside class="sum">
        <h3>Order summary</h3>
        <div class="row"><span>Subtotal</span><b>${fmt(subtotal)}</b></div>
        ${coupon ? `<div class="row"><span>Coupon (5% off)</span><b>−${fmt(discount)}</b></div>` : ""}
        <div class="row"><span>Delivery</span><b>Free</b></div>
        <div class="tot"><span>Total</span><span>${fmt(subtotal - discount)}</span></div>
        <div class="coupon fld">
          <input id="cc" autocapitalize="characters" autocomplete="off" placeholder="Coupon code" aria-label="Coupon code">
          <button class="btn out" onclick="applyCoupon()">Apply</button>
        </div>
        <button class="btn" onclick="checkout()">Proceed to checkout</button>
        <small style="color:var(--muted)">Secure payment · 7-day returns</small>
      </aside>
    </div>
  </div>`;
}

function changeCartQty(id, delta) {
  const item = cartItems.find((x) => x.id === id);
  item.qty = Math.max(1, Math.min(9, item.qty + delta));
  saveCart();
  updateBadge();
  $("#app").innerHTML = cartPage();
}

function removeItem(id) {
  cartItems = cartItems.filter((x) => x.id !== id);
  saveCart();
  updateBadge();
  $("#app").innerHTML = cartPage();
}

function applyCoupon() {
  if ($("#cc").value.trim().toUpperCase() === "TECH5") {
    coupon = 0.05;
    toast("Coupon applied");
    $("#app").innerHTML = cartPage();
  } else {
    toast("Invalid coupon code");
  }
}

function checkout() {
  if (!user) {
    toast("Sign in to check out");
    location.hash = "#login";
    return;
  }
  cartItems = [];
  saveCart();
  updateBadge();
  toast("Order placed (demo)");
  location.hash = "#home";
}

/* ============================================
   10. PAGES — LOGIN
   ============================================ */
function loginPage() {
  const isSignUp = mode === "up";

  return `<div class="login">
    <div class="lp">
      <h1>${isSignUp ? "Join TechShelf." : "Welcome back to TechShelf."}</h1>
      <p>Sign in to track orders, save your wishlist and check out faster.</p>
      <span class="pill">Up to 40% off this month</span>
    </div>
    <div class="lf">
      <form class="lc" onsubmit="return handleLogin(event)" novalidate>
        <div class="lt">
          <button type="button" class="${isSignUp ? "" : "on"}" onclick="setMode('in')">Sign in</button>
          <button type="button" class="${isSignUp ? "on" : ""}" onclick="setMode('up')">Create account</button>
        </div>
        <h2>${isSignUp ? "Create account" : "Sign in"}</h2>

        ${isSignUp ? '<div class="fld"><label for="nm">Full name</label><input id="nm" autocomplete="name"></div>' : ""}
        <div class="fld">
          <label for="em">Email</label>
          <input id="em" type="email" inputmode="email" autocapitalize="none" placeholder="you@example.com" autocomplete="email">
        </div>
        <div class="fld">
          <label for="pw">Password</label>
          <input id="pw" type="password" placeholder="${isSignUp ? "At least 8 characters" : "Enter your password"}" autocomplete="${isSignUp ? "new-password" : "current-password"}">
        </div>

        ${isSignUp ? "" : `<div class="lrow">
          <label><input type="checkbox"> Remember me</label>
          <a class="link" href="#login" onclick="toast('Password reset is not set up yet')">Forgot password?</a>
        </div>`}

        <div class="err" id="err" role="alert"></div>
        <button class="btn">${isSignUp ? "Create account" : "Sign in"}</button>
        <div class="or">or</div>
        <button type="button" class="btn out" onclick="toast('Google sign-in is not connected yet')">Continue with Google</button>
      </form>
    </div>
  </div>`;
}

function setMode(m) {
  mode = m;
  $("#app").innerHTML = loginPage();
}

function handleLogin(e) {
  e.preventDefault();
  const email = $("#em").value.trim();
  const password = $("#pw").value;
  const name = mode === "up" ? $("#nm").value.trim() : "";

  let error = "";
  if (!/^\S+@\S+\.\S+$/.test(email)) error = "Enter a valid email address.";
  else if (password.length < 8) error = "Password must be at least 8 characters.";
  else if (mode === "up" && !name) error = "Enter your name.";

  if (error) {
    $("#err").textContent = error;
    return false;
  }

  user = { email };
  toast(mode === "up" ? "Account created" : "Signed in");
  location.hash = cartItems.length ? "#cart" : "#home";
  return false;
}

/* ============================================
   11. ROUTER
   ============================================ */
function markNav(cat) {
  document.querySelectorAll("#catnav a").forEach((a) => {
    a.classList.toggle("on", a.dataset.c === cat);
  });
}

function route() {
  const hash = location.hash.slice(1) || "home";
  const app = $("#app");
  const page = hash.split("-")[0];
  document.body.classList.remove("locked");
  document.body.classList.toggle("has-buybar", page === "product");
  document.querySelectorAll(".tabbar a").forEach((a) => {
    const on = a.dataset.t === (page === "product" ? "shop" : page);
    on ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current");
  });

  if (hash.startsWith("product-")) {
    app.innerHTML = productPage(+hash.split("-")[1]);
    renderPane(0);
    markNav("");
  } else if (hash.startsWith("shop")) {
    app.innerHTML = shopPage(hash.split("-")[1]);
    updateList();
    markNav(state.cat);
  } else if (hash === "cart") {
    app.innerHTML = cartPage();
    markNav("");
  } else if (hash === "login") {
    app.innerHTML = loginPage();
    markNav("");
  } else {
    app.innerHTML = homePage();
    markNav("home");
  }

  if (!hash.startsWith("shop") && state.q) {
    state.q = "";
    $("#q").value = "";
  }

  window.scrollTo(0, 0);
}

/* ============================================
   12. SEARCH
   ============================================ */
function handleSearch(e) {
  e.preventDefault();
  $("#q").blur(); // close the phone keyboard so results are visible
  state.q = $("#q").value.trim().toLowerCase();
  state.cat = "all";
  if (location.hash === "#shop") route();
  else location.hash = "#shop";
  return false;
}

/* ============================================
   13. INIT
   ============================================ */
$("#yr").textContent = new Date().getFullYear();
updateBadge();
renderNavCategories();
addEventListener("hashchange", route);
addEventListener("keydown", (e) => e.key === "Escape" && document.body.classList.contains("locked") && toggleFilters(false));
matchMedia("(max-width: 640px)").addEventListener("change", (e) => !e.matches && toggleFilters(false));
route();