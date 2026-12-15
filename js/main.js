/*
  AgniLighters store settings and page interactions.
  Before publishing, replace the clearly marked contact and payment placeholders below.
*/
window.STORE_CONFIG = {
  // Use digits only, including the country code. Example format: 919876543210.
  whatsappNumber: "",
  // Replace this sample with the store's real customer support email.
  email: "your-email@example.com",
  // Replace this with the business UPI ID. The QR image is a visual placeholder until replaced.
  upiId: "yourname@upi",
  storeName: "AgniLighters"
};

(() => {
  "use strict";

  const CART_KEY = "agnilighters-cart-v1";
  const products = Array.isArray(window.PRODUCTS) ? window.PRODUCTS : [];
  const config = window.STORE_CONFIG;
  const money = (amount) => new Intl.NumberFormat("en-IN", {
    style: "currency", currency: "INR", maximumFractionDigits: 0
  }).format(Number(amount) || 0);
  const escapeHTML = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);

  function getCart() {
    try {
      const saved = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
      return Array.isArray(saved) ? saved.filter((line) => products.some((product) => product.id === String(line.id))) : [];
    } catch (error) {
      return [];
    }
  }

  function saveCart(cart) {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch (error) {
      showToast("Your browser could not save the cart. Try a regular browser tab.");
    }
    updateCartCounts();
  }

  function cartCount(cart = getCart()) {
    return cart.reduce((sum, line) => sum + Math.max(1, Number(line.quantity) || 1), 0);
  }

  function lineTotal(line) {
    const product = products.find((item) => item.id === String(line.id));
    return product ? product.price * (Number(line.quantity) || 1) : 0;
  }

  function updateCartCounts() {
    document.querySelectorAll("[data-cart-count]").forEach((node) => { node.textContent = cartCount(); });
    document.querySelectorAll(".cart-link").forEach((node) => { node.setAttribute("aria-label", `Shopping bag, ${cartCount()} items`); });
    document.querySelectorAll("[data-mobile-cart-link]").forEach((node) => { node.textContent = `Shopping bag (${cartCount()})`; });
  }

  function getWhatsappUrl(message = "Hello! I have a question about AgniLighters.") {
    const digits = String(config.whatsappNumber || "").replace(/\D/g, "");
    const base = digits ? `https://wa.me/${digits}` : "https://wa.me/";
    return `${base}?text=${encodeURIComponent(message)}`;
  }

  function mountSharedLayout() {
    const currentPage = location.pathname.split("/").pop() || "index.html";
    const navItems = [
      ["index.html", "Home"], ["shop.html", "Shop"], ["about.html", "Our story"], ["contact.html", "Contact"]
    ];
    const navMarkup = navItems.map(([href, label]) => {
      const active = currentPage === href ? ' aria-current="page"' : "";
      return `<a href="${href}"${active}>${label}</a>`;
    }).join("");
    const header = document.querySelector("[data-site-header]");
    if (header) {
      header.innerHTML = `
        <div class="announcement"><span>A little spark, made personal</span><a href="shop.html">Meet the collection</a></div>
        <div class="container header-inner">
          <a class="brand" href="index.html" aria-label="AgniLighters home"><span class="brand-mark" aria-hidden="true">a</span><span class="brand-name">Agni<span>Lighters</span></span></a>
          <nav class="primary-nav" aria-label="Main navigation">${navMarkup}</nav>
          <div class="nav-actions">
            <a class="cart-link" href="cart.html" aria-label="Shopping bag, ${cartCount()} items">Bag <span class="cart-count" data-cart-count>${cartCount()}</span></a>
            <button class="menu-toggle" type="button" aria-label="Open navigation menu" aria-expanded="false" aria-controls="mobile-navigation"><span></span></button>
          </div>
        </div>
        <nav id="mobile-navigation" class="nav-panel" aria-label="Mobile navigation">${navMarkup}<a href="cart.html" data-mobile-cart-link>Shopping bag (${cartCount()})</a></nav>`;
    }
    const footer = document.querySelector("[data-site-footer]");
    if (footer) {
      footer.innerHTML = `
        <div class="container">
          <div class="footer-grid">
            <div class="footer-brand">
              <a class="brand" href="index.html"><span class="brand-mark" aria-hidden="true">a</span><span class="brand-name">Agni<span>Lighters</span></span></a>
              <p>Small-batch custom lighters for everyday rituals, thoughtful gifts, and collections with a little personality.</p>
            </div>
            <div class="footer-col"><h2>Explore</h2><div class="footer-links"><a href="shop.html">Shop all</a><a href="about.html">Our story</a><a href="contact.html">Contact</a></div></div>
            <div class="footer-col"><h2>Need a hand?</h2><div class="footer-links"><a href="contact.html">Order questions</a><a href="contact.html">Shipping enquiries</a><a href="cart.html">Your bag</a></div></div>
            <div class="footer-col"><h2>Say hello</h2><div class="footer-links"><a data-email-link href="mailto:${escapeHTML(config.email)}">${escapeHTML(config.email)}</a><a data-whatsapp-link href="${getWhatsappUrl()}" target="_blank" rel="noopener">WhatsApp us</a></div></div>
          </div>
          <div class="footer-bottom"><span>© <span data-year></span> AgniLighters. Made with a little spark.</span><span>Thoughtful details, made to keep.</span></div>
        </div>`;
    }
    if (!document.querySelector(".whatsapp-float")) {
      const wa = document.createElement("a");
      wa.className = "whatsapp-float";
      wa.href = getWhatsappUrl();
      wa.target = "_blank";
      wa.rel = "noopener";
      wa.setAttribute("aria-label", "Chat with AgniLighters on WhatsApp");
      wa.innerHTML = '<svg viewBox="0 0 32 32" role="img" aria-hidden="true"><path d="M16.05 3A12.8 12.8 0 0 0 5.12 22.47L3.4 28.75l6.43-1.69A12.8 12.8 0 1 0 16.05 3Zm0 23.4a10.57 10.57 0 0 1-5.39-1.48l-.39-.23-3.81 1 1.02-3.71-.25-.4a10.6 10.6 0 1 1 8.82 4.82Zm5.82-7.94c-.32-.16-1.9-.94-2.2-1.05-.3-.11-.51-.16-.73.16-.21.32-.83 1.05-1.02 1.27-.19.21-.38.24-.7.08-.32-.16-1.36-.5-2.6-1.6-.96-.85-1.61-1.9-1.8-2.22-.19-.32-.02-.49.14-.65.14-.14.32-.38.48-.57.16-.19.21-.32.32-.54.11-.21.05-.4-.03-.56-.08-.16-.73-1.76-1-2.4-.26-.63-.53-.54-.73-.55h-.62c-.21 0-.56.08-.86.4-.3.32-1.13 1.1-1.13 2.68s1.16 3.1 1.32 3.31c.16.21 2.28 3.48 5.53 4.88.77.33 1.37.53 1.84.68.77.24 1.47.21 2.02.13.62-.09 1.9-.78 2.17-1.54.27-.76.27-1.41.19-1.54-.08-.13-.29-.21-.62-.38Z"/></svg>';
      document.body.appendChild(wa);
    }
    document.querySelectorAll("[data-year]").forEach((node) => { node.textContent = new Date().getFullYear(); });
    document.querySelectorAll("[data-whatsapp-link]").forEach((link) => { link.href = getWhatsappUrl(); });
    document.querySelectorAll("[data-email-link]").forEach((link) => {
      link.href = `mailto:${config.email}`;
      link.textContent = config.email;
    });
    updateCartCounts();
  }

  function showToast(message) {
    let toast = document.querySelector(".toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.className = "toast";
      toast.setAttribute("role", "status");
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(showToast.timer);
    showToast.timer = window.setTimeout(() => toast.classList.remove("is-visible"), 2400);
  }

  function productCard(product) {
    return `<article class="product-card">
      <a class="product-card__image" href="product.html?id=${encodeURIComponent(product.id)}" aria-label="View ${escapeHTML(product.name)}">
        <img src="${escapeHTML(product.image)}" alt="Illustrated placeholder image of ${escapeHTML(product.name)}, a custom lighter" loading="lazy">
        ${product.badge ? `<span class="product-badge">${escapeHTML(product.badge)}</span>` : ""}
      </a>
      <div class="product-card__body">
        <div class="product-card__meta"><h3><a href="product.html?id=${encodeURIComponent(product.id)}">${escapeHTML(product.name)}</a></h3><span class="product-card__price">${money(product.price)}</span></div>
        <p class="product-card__note">${escapeHTML(product.short)}</p>
        <button class="product-card__quick" type="button" data-add-to-cart="${escapeHTML(product.id)}">Add to bag</button>
      </div>
    </article>`;
  }

  function addToCart(id, personalisation = "") {
    const product = products.find((item) => item.id === String(id));
    if (!product) return;
    const cart = getCart();
    const cleanText = String(personalisation).trim().slice(0, 32);
    const existing = cart.find((line) => line.id === product.id && String(line.personalisation || "") === cleanText);
    if (existing) existing.quantity = (Number(existing.quantity) || 1) + 1;
    else cart.push({ id: product.id, quantity: 1, personalisation: cleanText });
    saveCart(cart);
    showToast(`${product.name} added to your bag`);
  }

  function renderHome() {
    const target = document.querySelector("[data-featured-products]");
    if (!target) return;
    const featured = ["1", "3", "5", "8"].map((id) => products.find((product) => product.id === id)).filter(Boolean);
    target.innerHTML = featured.map(productCard).join("");
  }

  function renderShop() {
    const grid = document.querySelector("[data-shop-grid]");
    if (!grid) return;
    const category = document.querySelector("[data-filter-category]");
    const search = document.querySelector("[data-product-search]");
    const result = document.querySelector("[data-shop-result]");
    const categories = [...new Set(products.map((product) => product.category))];
    if (category) category.innerHTML += categories.map((item) => `<option value="${escapeHTML(item)}">${escapeHTML(item)}</option>`).join("");
    const filter = () => {
      const query = (search?.value || "").trim().toLowerCase();
      const selected = category?.value || "all";
      const visible = products.filter((product) => (selected === "all" || product.category === selected)
        && `${product.name} ${product.category} ${product.short}`.toLowerCase().includes(query));
      grid.innerHTML = visible.length ? visible.map(productCard).join("") : '<div class="shop-empty">No lighters match that search. Try another word or category.</div>';
      if (result) result.textContent = `${visible.length} ${visible.length === 1 ? "design" : "designs"}`;
    };
    search?.addEventListener("input", filter);
    category?.addEventListener("change", filter);
    filter();
  }

  function renderProduct() {
    const target = document.querySelector("[data-product-detail]");
    if (!target) return;
    const params = new URLSearchParams(location.search);
    const product = products.find((item) => item.id === params.get("id"));
    if (!product) {
      target.innerHTML = `<div class="container"><div class="empty-cart"><p class="eyebrow">A little detour</p><h1 class="display">That lighter isn't here.</h1><p>Browse the full collection to find your next favourite.</p><a class="button" href="shop.html">Shop all lighters</a></div></div>`;
      return;
    }
    document.title = `${product.name} | AgniLighters`;
    const description = document.querySelector('meta[name="description"]');
    if (description) description.content = product.description;
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.content = `${product.name} | AgniLighters`;
    const ogDescription = document.querySelector('meta[property="og:description"]');
    if (ogDescription) ogDescription.content = product.description;
    target.innerHTML = `<div class="container">
      <nav class="breadcrumbs" aria-label="Breadcrumb"><a href="index.html">Home</a><span>/</span><a href="shop.html">Shop</a><span>/</span><span>${escapeHTML(product.name)}</span></nav>
      <div class="product-detail-grid">
        <div class="product-detail__image"><img src="${escapeHTML(product.image)}" alt="Illustrated placeholder image showing the ${escapeHTML(product.name)} custom lighter"></div>
        <div class="product-detail__copy">
          <p class="eyebrow">${escapeHTML(product.category)}${product.badge ? ` · ${escapeHTML(product.badge)}` : ""}</p>
          <h1>${escapeHTML(product.name)}</h1>
          <p class="detail-rating" aria-label="Customer reviews coming soon">✳ ✳ ✳ ✳ ✳ <span class="muted">New collection</span></p>
          <p class="detail-price">${money(product.price)}${product.compareAt ? `<span class="old-price">${money(product.compareAt)}</span>` : ""}</p>
          <p class="product-detail__description">${escapeHTML(product.description)}</p>
          <ul class="detail-points"><li>${escapeHTML(product.pattern)}</li><li>Personalisation available</li><li>Presented as a thoughtful gift</li></ul>
          <label class="personalise-label" for="personalisation">Add a name or short note (optional)</label>
          <input class="personalise-input" id="personalisation" maxlength="32" placeholder="Up to 32 characters" autocomplete="off">
          <p class="personalise-help">We’ll include your request with the WhatsApp order for confirmation.</p>
          <button class="button detail-add" type="button" data-add-detail="${escapeHTML(product.id)}">Add to bag · ${money(product.price)}</button>
          <p class="detail-confirmation" data-product-confirmation aria-live="polite"></p>
          <p class="shipping-note">Delivery details and any shipping charge are confirmed with you before payment.</p>
        </div>
      </div>
    </div>`;
  }

  function renderCart() {
    const target = document.querySelector("[data-cart-content]");
    if (!target) return;
    const cart = getCart();
    if (!cart.length) {
      target.innerHTML = `<div class="empty-cart"><p class="eyebrow">A bag with room for a spark</p><h2>Your bag is waiting.</h2><p>Choose a lighter that feels like you, then it will show up here.</p><a class="button" href="shop.html">Explore the collection</a></div>`;
      return;
    }
    const subtotal = cart.reduce((sum, line) => sum + lineTotal(line), 0);
    const rows = cart.map((line, index) => {
      const product = products.find((item) => item.id === line.id);
      if (!product) return "";
      return `<article class="cart-row">
        <a href="product.html?id=${encodeURIComponent(product.id)}"><img class="cart-row__image" src="${escapeHTML(product.image)}" alt="Illustrated placeholder image of ${escapeHTML(product.name)}"></a>
        <div class="cart-row__body">
          <h2><a href="product.html?id=${encodeURIComponent(product.id)}">${escapeHTML(product.name)}</a></h2>
          ${line.personalisation ? `<p class="cart-row__personal">Personalisation: ${escapeHTML(line.personalisation)}</p>` : ""}
          <p class="cart-row__price">${money(product.price * line.quantity)}</p>
          <div class="cart-row__controls">
            <div class="quantity-control" aria-label="Quantity for ${escapeHTML(product.name)}"><button type="button" data-cart-action="decrease" data-cart-index="${index}" aria-label="Decrease quantity">−</button><span>${line.quantity}</span><button type="button" data-cart-action="increase" data-cart-index="${index}" aria-label="Increase quantity">+</button></div>
            <button class="remove-button" type="button" data-cart-action="remove" data-cart-index="${index}">Remove</button>
          </div>
        </div>
      </article>`;
    }).join("");
    target.innerHTML = `<div class="cart-layout"><div class="cart-items">${rows}<a class="text-link" href="shop.html">← Keep exploring</a></div>
      <aside class="summary-card"><h2>Your order</h2><div class="summary-line"><span>Subtotal</span><strong>${money(subtotal)}</strong></div><div class="summary-line"><span>Delivery</span><span>Confirmed with you</span></div><div class="summary-line summary-total"><span>Estimated total</span><span>${money(subtotal)}</span></div><p class="summary-note">Delivery charges are confirmed before payment. No charge is collected on this page.</p><a class="button" href="checkout.html">Continue to checkout</a></aside></div>`;
  }

  function renderCheckout() {
    const itemsTarget = document.querySelector("[data-checkout-items]");
    if (!itemsTarget) return;
    const cart = getCart();
    const subtotal = cart.reduce((sum, line) => sum + lineTotal(line), 0);
    const upiValue = document.querySelector("[data-upi-id]");
    const upiLink = document.querySelector("[data-upi-link]");
    const validUpi = config.upiId && !/(yourname|example|placeholder)/i.test(config.upiId);
    if (!cart.length) {
      itemsTarget.innerHTML = '<p class="muted">Your bag is empty. Add a lighter before checkout.</p><a class="text-link" href="shop.html">Shop the collection →</a>';
      document.querySelectorAll("#order-form input, #order-form textarea, #order-form button[type=submit]").forEach((control) => { control.disabled = true; });
    } else {
      itemsTarget.innerHTML = cart.map((line) => {
        const product = products.find((item) => item.id === line.id);
        return product ? `<div class="checkout-item"><img src="${escapeHTML(product.image)}" alt="Illustrated placeholder image of ${escapeHTML(product.name)}"><div><strong>${escapeHTML(product.name)}</strong><small>Qty ${line.quantity}${line.personalisation ? ` · ${escapeHTML(line.personalisation)}` : ""}</small></div><span>${money(lineTotal(line))}</span></div>` : "";
      }).join("");
    }
    document.querySelectorAll("[data-checkout-total]").forEach((node) => { node.textContent = money(subtotal); });
    if (upiValue) upiValue.textContent = config.upiId;
    if (upiLink) {
      if (validUpi && cart.length) {
        const uri = `upi://pay?pa=${encodeURIComponent(config.upiId)}&pn=${encodeURIComponent(config.storeName)}&am=${subtotal.toFixed(2)}&cu=INR`;
        upiLink.href = uri;
        upiLink.hidden = false;
      } else {
        upiLink.hidden = true;
      }
    }
  }

  function orderMessage(formData) {
    const cart = getCart();
    const subtotal = cart.reduce((sum, line) => sum + lineTotal(line), 0);
    const lines = cart.map((line) => {
      const product = products.find((item) => item.id === line.id);
      return product ? `• ${product.name} × ${line.quantity}${line.personalisation ? ` (Personalisation: ${line.personalisation})` : ""} — ${money(lineTotal(line))}` : "";
    }).filter(Boolean);
    return [
      `Hello ${config.storeName}, I’d like to place an order:`, "", ...lines, "",
      `Estimated item total: ${money(subtotal)}`, "Delivery charges to be confirmed.",
      `Payment preference: ${formData.get("payment") === "cod" ? "Cash on delivery" : "UPI"}`, "",
      `Name: ${formData.get("name")}`, `Phone: ${formData.get("phone")}`,
      `Address: ${formData.get("address")}`,
      formData.get("notes") ? `Note: ${formData.get("notes")}` : "",
      "Please confirm availability, delivery charges, and the final amount."
    ].filter((line) => line !== "").join("\n");
  }

  function handleOrderSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const message = document.querySelector("[data-order-message]");
    if (!form.reportValidity()) return;
    const cart = getCart();
    if (!cart.length) {
      if (message) message.textContent = "Your bag is empty. Add a product before placing an order.";
      return;
    }
    const formData = new FormData(form);
    const url = getWhatsappUrl(orderMessage(formData));
    window.open(url, "_blank", "noopener,noreferrer");
    if (message) message.textContent = "Your order details are ready in WhatsApp. Send the message there to confirm your order.";
  }

  function handleContactSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const formData = new FormData(form);
    const subject = encodeURIComponent(`AgniLighters enquiry from ${formData.get("name")}`);
    const body = encodeURIComponent(`Name: ${formData.get("name")}\nEmail: ${formData.get("email")}\n\n${formData.get("message")}`);
    window.location.href = `mailto:${config.email}?subject=${subject}&body=${body}`;
    const status = document.querySelector("[data-contact-message]");
    if (status) status.textContent = "Your email app should open with the enquiry ready to send.";
  }

  function bindEvents() {
    document.addEventListener("click", (event) => {
      const menuButton = event.target.closest(".menu-toggle");
      if (menuButton) {
        const expanded = menuButton.getAttribute("aria-expanded") === "true";
        menuButton.setAttribute("aria-expanded", String(!expanded));
        menuButton.setAttribute("aria-label", expanded ? "Open navigation menu" : "Close navigation menu");
        document.querySelector(".nav-panel")?.classList.toggle("is-open", !expanded);
        return;
      }
      const addButton = event.target.closest("[data-add-to-cart]");
      if (addButton) { addToCart(addButton.dataset.addToCart); return; }
      const detailButton = event.target.closest("[data-add-detail]");
      if (detailButton) {
        addToCart(detailButton.dataset.addDetail, document.querySelector("#personalisation")?.value || "");
        const confirmation = document.querySelector("[data-product-confirmation]");
        if (confirmation) confirmation.textContent = "Added to your bag. Your personalisation request is saved with this item.";
        return;
      }
      const cartAction = event.target.closest("[data-cart-action]");
      if (cartAction) {
        const cart = getCart();
        const index = Number(cartAction.dataset.cartIndex);
        const line = cart[index];
        if (!line) return;
        if (cartAction.dataset.cartAction === "remove") cart.splice(index, 1);
        if (cartAction.dataset.cartAction === "increase") line.quantity = (Number(line.quantity) || 1) + 1;
        if (cartAction.dataset.cartAction === "decrease") {
          line.quantity = (Number(line.quantity) || 1) - 1;
          if (line.quantity < 1) cart.splice(index, 1);
        }
        saveCart(cart);
        renderCart();
      }
    });
    document.querySelector("#order-form")?.addEventListener("submit", handleOrderSubmit);
    document.querySelector("#contact-form")?.addEventListener("submit", handleContactSubmit);
    document.querySelectorAll('input[name="payment"]').forEach((input) => input.addEventListener("change", () => {
      const panel = document.querySelector("[data-upi-panel]");
      if (panel) panel.hidden = input.value !== "upi" || !input.checked;
    }));
  }

  document.addEventListener("DOMContentLoaded", () => {
    mountSharedLayout();
    renderHome();
    renderShop();
    renderProduct();
    renderCart();
    renderCheckout();
    bindEvents();
  });
})();
