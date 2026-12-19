/*
  Agni Lighters site settings and interactions.
  Update the contact and payment placeholders before accepting real orders.
*/
window.STORE_CONFIG = {
  // Enter digits only, including India's country code. Example format: 919876543210.
  whatsappNumber: "",
  // Replace with the real customer-support email address.
  email: "your-email@example.com",
  // Add the store's payment-link URL when it is ready.
  paymentLink: "",
  // UPI display details are placeholders until you add your real ID and QR image.
  upiId: "yourname@upi",
  storeName: "Agni Lighters"
};

(() => {
  "use strict";

  const CART_KEY = "agni-lighters-cart-v1";
  const products = Array.isArray(window.PRODUCTS) ? window.PRODUCTS : [];
  const config = window.STORE_CONFIG;
  const money = (amount) => new Intl.NumberFormat("en-IN", {
    style: "currency", currency: "INR", maximumFractionDigits: 0
  }).format(Number(amount) || 0);
  const safeText = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);

  function getCart() {
    try {
      const saved = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
      return Array.isArray(saved)
        ? saved.filter((line) => products.some((product) => product.id === String(line.id)))
        : [];
    } catch (error) {
      return [];
    }
  }

  function saveCart(cart) {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch (error) {
      showToast("Your browser could not save the bag. Try again in a regular browser tab.");
    }
    updateBagCount();
  }

  function itemCount(cart = getCart()) {
    return cart.reduce((total, line) => total + Math.max(1, Number(line.quantity) || 1), 0);
  }

  function subtotal(cart = getCart()) {
    return cart.reduce((total, line) => {
      const product = products.find((item) => item.id === String(line.id));
      return total + (product ? product.price * (Number(line.quantity) || 1) : 0);
    }, 0);
  }

  function updateBagCount() {
    const count = itemCount();
    document.querySelectorAll("[data-bag-count]").forEach((node) => { node.textContent = count; });
    document.querySelectorAll(".bag-link").forEach((node) => { node.setAttribute("aria-label", `Shopping bag, ${count} items`); });
    document.querySelectorAll("[data-mobile-bag]").forEach((node) => { node.textContent = `Bag (${count})`; });
  }

  function whatsAppUrl(message = "Hello, I have a question about Agni Lighters.") {
    const digits = String(config.whatsappNumber || "").replace(/\D/g, "");
    const base = digits ? `https://wa.me/${digits}` : "https://wa.me/";
    return `${base}?text=${encodeURIComponent(message)}`;
  }

  function mountHeader() {
    const header = document.querySelector("[data-site-header]");
    if (!header) return;
    const currentPage = location.pathname.split("/").pop() || "index.html";
    const links = [
      ["index.html", "Home"], ["shop.html", "Shop"], ["about.html", "The story"], ["contact.html", "Contact"]
    ];
    const nav = links.map(([url, label]) => `<a href="${url}"${currentPage === url ? ' aria-current="page"' : ""}>${label}</a>`).join("");
    const count = itemCount();
    header.innerHTML = `
      <div class="topline"><span>Personal accessories, with a little more character.</span><a href="shop.html">Explore the collection <span aria-hidden="true">↗</span></a></div>
      <div class="container header-inner">
        <a class="brand" href="index.html" aria-label="Agni Lighters home"><span class="brand-symbol" aria-hidden="true">A</span><span class="brand-wordmark">AGNI<span>LIGHTERS</span></span></a>
        <nav class="desktop-nav" aria-label="Main navigation">${nav}</nav>
        <div class="header-actions"><a class="bag-link" href="cart.html" aria-label="Shopping bag, ${count} items">Bag <span data-bag-count>${count}</span></a><button class="menu-toggle" type="button" aria-label="Open navigation menu" aria-expanded="false" aria-controls="mobile-nav"><i></i><i></i></button></div>
      </div>
      <nav class="mobile-nav" id="mobile-nav" aria-label="Mobile navigation">${nav}<a href="cart.html" data-mobile-bag>Bag (${count})</a></nav>`;
  }

  function mountFooter() {
    const footer = document.querySelector("[data-site-footer]");
    if (!footer) return;
    footer.innerHTML = `
      <div class="container footer-grid">
        <div class="footer-brand-block"><a class="brand" href="index.html"><span class="brand-symbol" aria-hidden="true">A</span><span class="brand-wordmark">AGNI<span>LIGHTERS</span></span></a><p>Dark, considered designs with room for your own mark. Meet the Agni Lighters collection.</p></div>
        <div class="footer-column"><h2>Explore</h2><a href="shop.html">Shop all</a><a href="about.html">Our story</a><a href="contact.html">Get in touch</a></div>
        <div class="footer-column"><h2>Order help</h2><a href="checkout.html">Payment and checkout</a><a href="contact.html#shipping">Shipping information</a><a href="contact.html#faq">FAQs</a></div>
        <div class="footer-column"><h2>Contact</h2><a data-email-link href="mailto:${safeText(config.email)}">${safeText(config.email)}</a><a data-whatsapp-link href="${whatsAppUrl()}" target="_blank" rel="noopener">WhatsApp ↗</a></div>
      </div>
      <div class="container footer-bottom"><span>© <span data-year></span> Agni Lighters</span><span>Made to be kept close.</span></div>`;
  }

  function mountWhatsAppButton() {
    if (document.querySelector(".whatsapp-float")) return;
    const button = document.createElement("a");
    button.className = "whatsapp-float";
    button.href = whatsAppUrl();
    button.target = "_blank";
    button.rel = "noopener";
    button.setAttribute("aria-label", "Chat with Agni Lighters on WhatsApp");
    button.innerHTML = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16.05 3A12.8 12.8 0 0 0 5.12 22.47L3.4 28.75l6.43-1.69A12.8 12.8 0 1 0 16.05 3Zm0 23.4a10.57 10.57 0 0 1-5.39-1.48l-.39-.23-3.81 1 1.02-3.71-.25-.4a10.6 10.6 0 1 1 8.82 4.82Zm5.82-7.94c-.32-.16-1.9-.94-2.2-1.05-.3-.11-.51-.16-.73.16-.21.32-.83 1.05-1.02 1.27-.19.21-.38.24-.7.08-.32-.16-1.36-.5-2.6-1.6-.96-.85-1.61-1.9-1.8-2.22-.19-.32-.02-.49.14-.65.14-.14.32-.38.48-.57.16-.19.21-.32.32-.54.11-.21.05-.4-.03-.56-.08-.16-.73-1.76-1-2.4-.26-.63-.53-.54-.73-.55h-.62c-.21 0-.56.08-.86.4-.3.32-1.13 1.1-1.13 2.68s1.16 3.1 1.32 3.31c.16.21 2.28 3.48 5.53 4.88.77.33 1.37.53 1.84.68.77.24 1.47.21 2.02.13.62-.09 1.9-.78 2.17-1.54.27-.76.27-1.41.19-1.54-.08-.13-.29-.21-.62-.38Z"/></svg>';
    document.body.appendChild(button);
  }

  function mountSharedLayout() {
    mountHeader();
    mountFooter();
    mountWhatsAppButton();
    document.querySelectorAll("[data-year]").forEach((node) => { node.textContent = new Date().getFullYear(); });
    document.querySelectorAll("[data-email-link]").forEach((node) => {
      node.href = `mailto:${config.email}`;
      node.textContent = config.email;
    });
    document.querySelectorAll("[data-whatsapp-link]").forEach((node) => { node.href = whatsAppUrl(); });
    updateBagCount();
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
    showToast.timer = window.setTimeout(() => toast.classList.remove("is-visible"), 2500);
  }

  function productCard(product) {
    return `<article class="product-card">
      <a class="product-card__image" href="product.html?id=${encodeURIComponent(product.id)}" aria-label="View ${safeText(product.name)}">
        <img src="${safeText(product.image)}" alt="Product photo from the supplied video for the ${safeText(product.name)} lighter" loading="lazy">
        ${product.badge ? `<span class="product-badge">${safeText(product.badge)}</span>` : ""}
      </a>
      <div class="product-card__details">
        <div class="product-card__title-row"><h3><a href="product.html?id=${encodeURIComponent(product.id)}">${safeText(product.name)}</a></h3><span>${money(product.price)}</span></div>
        <p>${safeText(product.short)}</p>
        <button type="button" class="quick-add" data-add-to-bag="${safeText(product.id)}">Add to bag <span aria-hidden="true">+</span></button>
      </div>
    </article>`;
  }

  function addToBag(id, personalisation = "") {
    const product = products.find((item) => item.id === String(id));
    if (!product) return;
    const note = String(personalisation).trim().slice(0, 32);
    const cart = getCart();
    const existing = cart.find((line) => line.id === product.id && String(line.personalisation || "") === note);
    if (existing) existing.quantity = (Number(existing.quantity) || 1) + 1;
    else cart.push({ id: product.id, quantity: 1, personalisation: note });
    saveCart(cart);
    showToast(`${product.name} added to your bag`);
  }

  function renderFeatured() {
    const target = document.querySelector("[data-featured-products]");
    if (!target) return;
    const featured = ["1", "6", "9", "13"].map((id) => products.find((item) => item.id === id)).filter(Boolean);
    target.innerHTML = featured.map(productCard).join("");
  }

  function renderShop() {
    const grid = document.querySelector("[data-shop-grid]");
    if (!grid) return;
    const categorySelect = document.querySelector("[data-category-filter]");
    const searchInput = document.querySelector("[data-product-search]");
    const countNode = document.querySelector("[data-result-count]");
    const categories = [...new Set(products.map((item) => item.category))];
    if (categorySelect) categorySelect.innerHTML += categories.map((category) => `<option value="${safeText(category)}">${safeText(category)}</option>`).join("");
    const update = () => {
      const query = String(searchInput?.value || "").trim().toLowerCase();
      const selected = categorySelect?.value || "all";
      const visible = products.filter((item) => (selected === "all" || item.category === selected)
        && `${item.name} ${item.category} ${item.short}`.toLowerCase().includes(query));
      grid.innerHTML = visible.length ? visible.map(productCard).join("") : '<p class="empty-filter">No designs found. Try a different search.</p>';
      if (countNode) countNode.textContent = `${visible.length} ${visible.length === 1 ? "design" : "designs"}`;
    };
    searchInput?.addEventListener("input", update);
    categorySelect?.addEventListener("change", update);
    update();
  }

  function renderProduct() {
    const target = document.querySelector("[data-product-detail]");
    if (!target) return;
    const id = new URLSearchParams(location.search).get("id");
    const product = products.find((item) => item.id === id);
    if (!product) {
      target.innerHTML = `<div class="container empty-state"><p class="eyebrow">A small detour</p><h1>We couldn't find that design.</h1><p>Visit the full collection to find another favourite.</p><a class="button" href="shop.html">Browse the collection</a></div>`;
      return;
    }
    document.title = `${product.name} lighter | Agni Lighters`;
    const description = document.querySelector('meta[name="description"]');
    const ogTitle = document.querySelector('meta[property="og:title"]');
    const ogDescription = document.querySelector('meta[property="og:description"]');
    if (description) description.content = `${product.name}: ${product.description}`;
    if (ogTitle) ogTitle.content = `${product.name} lighter | Agni Lighters`;
    if (ogDescription) ogDescription.content = product.description;
    // Use the product video as the main media. The illustration is its poster
    // (the still image shown before playback), and a fallback when no video exists.
    const media = product.video
      ? `<video class="product-detail-video" controls playsinline preload="metadata" poster="${safeText(product.image)}" aria-label="Product video for ${safeText(product.name)}"><source src="${safeText(product.video)}" type="video/mp4">Your browser does not support this video.</video>`
      : `<img class="product-detail-image" src="${safeText(product.image)}" alt="Product photo of the ${safeText(product.name)} lighter">`;
    target.innerHTML = `<div class="container">
      <nav class="breadcrumbs" aria-label="Breadcrumb"><a href="index.html">Home</a><span>/</span><a href="shop.html">Shop</a><span>/</span><span>${safeText(product.name)}</span></nav>
      <div class="product-detail-grid">
        <div class="product-media">${media}</div>
        <div class="product-detail-copy">
          <p class="eyebrow">${safeText(product.category)}${product.badge ? ` / ${safeText(product.badge)}` : ""}</p>
          <h1>${safeText(product.name)}</h1>
          <p class="review-note"><span aria-hidden="true">✦ ✦ ✦ ✦ ✦</span> Customer reviews will appear here as they arrive.</p>
          <p class="product-price">${money(product.price)}</p>
          <p class="product-description">${safeText(product.description)}</p>
          <ul class="product-points"><li>${safeText(product.detail)}</li><li>Personalisation request available</li><li>Delivery charge confirmed before payment</li></ul>
          ${product.personalise ? '<label class="field-label" for="personalisation">Name or short note <span>(optional)</span></label><input class="text-input" id="personalisation" maxlength="32" placeholder="Up to 32 characters" autocomplete="off"><p class="field-help">We’ll include your request with the WhatsApp order for confirmation.</p>' : ""}
          <button type="button" class="button button--gold add-detail" data-add-detail="${safeText(product.id)}">Add to bag · ${money(product.price)}</button>
          <p class="confirmation-note" data-product-confirmation aria-live="polite"></p>
          <p class="shipping-callout"><strong>Shipping information</strong><br>We’ll confirm delivery options and charges with you before payment.</p>
        </div>
      </div>
    </div>`;
  }

  function renderCart() {
    const target = document.querySelector("[data-cart-content]");
    if (!target) return;
    const cart = getCart();
    if (!cart.length) {
      target.innerHTML = `<div class="empty-state"><p class="eyebrow">Room for a new favourite</p><h2>Your bag is empty.</h2><p>Browse the Agni Lighters collection and choose a design to make your own.</p><a class="button button--gold" href="shop.html">Shop the collection</a></div>`;
      return;
    }
    const rows = cart.map((line, index) => {
      const product = products.find((item) => item.id === line.id);
      if (!product) return "";
      return `<article class="cart-row">
        <a href="product.html?id=${encodeURIComponent(product.id)}"><img src="${safeText(product.image)}" alt="Product photo from the supplied video for the ${safeText(product.name)} lighter"></a>
        <div class="cart-row-copy"><h2><a href="product.html?id=${encodeURIComponent(product.id)}">${safeText(product.name)}</a></h2>${line.personalisation ? `<p class="cart-personalisation">Note: ${safeText(line.personalisation)}</p>` : ""}<p class="cart-row-price">${money(product.price * line.quantity)}</p>
          <div class="cart-controls"><div class="quantity-control" aria-label="Quantity for ${safeText(product.name)}"><button type="button" data-cart-action="decrease" data-cart-index="${index}" aria-label="Decrease quantity">−</button><span>${line.quantity}</span><button type="button" data-cart-action="increase" data-cart-index="${index}" aria-label="Increase quantity">+</button></div><button type="button" class="remove-item" data-cart-action="remove" data-cart-index="${index}">Remove</button></div>
        </div>
      </article>`;
    }).join("");
    target.innerHTML = `<div class="cart-layout"><div class="cart-items">${rows}<a class="text-link" href="shop.html">← Continue browsing</a></div>
      <aside class="summary-card"><p class="eyebrow">Your selection</p><h2>Order summary</h2><div class="summary-line"><span>Items (${itemCount(cart)})</span><strong>${money(subtotal(cart))}</strong></div><div class="summary-line"><span>Shipping</span><span>Confirmed in WhatsApp</span></div><div class="summary-line summary-total"><span>Estimated total</span><span>${money(subtotal(cart))}</span></div><p class="summary-small">Final delivery charges are confirmed before payment.</p><a class="button button--gold" href="checkout.html">Continue to checkout</a></aside></div>`;
  }

  function renderCheckout() {
    const itemsTarget = document.querySelector("[data-checkout-items]");
    if (!itemsTarget) return;
    const cart = getCart();
    const total = subtotal(cart);
    itemsTarget.innerHTML = cart.length ? cart.map((line) => {
      const product = products.find((item) => item.id === line.id);
      return product ? `<div class="checkout-item"><img src="${safeText(product.image)}" alt="Product photo from the supplied video for the ${safeText(product.name)} lighter"><div><strong>${safeText(product.name)}</strong><small>Qty ${line.quantity}${line.personalisation ? ` · ${safeText(line.personalisation)}` : ""}</small></div><span>${money(product.price * line.quantity)}</span></div>` : "";
    }).join("") : '<p class="muted">Your bag is empty. Add a design before checkout.</p><a class="text-link" href="shop.html">Browse the collection →</a>';
    document.querySelectorAll("[data-checkout-total]").forEach((node) => { node.textContent = money(total); });
    document.querySelectorAll("[data-upi-id]").forEach((node) => { node.textContent = config.upiId; });
    const paymentLink = document.querySelector("[data-payment-link]");
    const paymentSetup = document.querySelector("[data-payment-link-note]");
    if (paymentLink) {
      if (config.paymentLink) {
        paymentLink.href = config.paymentLink;
        paymentLink.hidden = false;
        if (paymentSetup) paymentSetup.hidden = true;
      } else if (paymentSetup) paymentSetup.hidden = false;
    }
    const upiLink = document.querySelector("[data-upi-link]");
    const hasUpi = config.upiId && !/(yourname|example|placeholder)/i.test(config.upiId);
    if (upiLink && hasUpi && cart.length) {
      upiLink.href = `upi://pay?pa=${encodeURIComponent(config.upiId)}&pn=${encodeURIComponent(config.storeName)}&am=${total.toFixed(2)}&cu=INR`;
      upiLink.hidden = false;
    }
    if (!cart.length) document.querySelectorAll("#order-form input, #order-form textarea, #order-form button[type=submit]").forEach((field) => { field.disabled = true; });
  }

  function makeOrderMessage(formData) {
    const cart = getCart();
    const lines = cart.map((line) => {
      const product = products.find((item) => item.id === line.id);
      return product ? `${product.name} × ${line.quantity}${line.personalisation ? ` (Personal note: ${line.personalisation})` : ""} — ${money(product.price * line.quantity)}` : "";
    }).filter(Boolean);
    const payment = formData.get("payment") === "upi" ? "UPI" : "Payment link";
    return [
      `Hello ${config.storeName}, I’d like to place an order:`, "", ...lines, "",
      `Estimated item total: ${money(subtotal(cart))}`, "Shipping charge to be confirmed.",
      `Preferred payment: ${payment}`, "",
      `Name: ${formData.get("name")}`, `Phone: ${formData.get("phone")}`,
      `Delivery address: ${formData.get("address")}`,
      formData.get("notes") ? `Order note: ${formData.get("notes")}` : "",
      "Please confirm availability, delivery charges, and payment details."
    ].filter(Boolean).join("\n");
  }

  function submitOrder(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    if (!getCart().length) {
      const status = document.querySelector("[data-order-status]");
      if (status) status.textContent = "Your bag is empty. Add a product before checkout.";
      return;
    }
    const message = makeOrderMessage(new FormData(form));
    window.open(whatsAppUrl(message), "_blank", "noopener,noreferrer");
    const status = document.querySelector("[data-order-status]");
    if (status) status.textContent = "Your order is ready in WhatsApp. Send the message there to confirm it.";
  }

  function submitContact(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const values = new FormData(form);
    const subject = encodeURIComponent(`Agni Lighters enquiry from ${values.get("name")}`);
    const body = encodeURIComponent(`Name: ${values.get("name")}\nEmail: ${values.get("email")}\n\n${values.get("message")}`);
    window.location.href = `mailto:${config.email}?subject=${subject}&body=${body}`;
    const status = document.querySelector("[data-contact-status]");
    if (status) status.textContent = "Your email app should open with the message ready to send.";
  }

  function bindInteractions() {
    document.addEventListener("click", (event) => {
      const menuButton = event.target.closest(".menu-toggle");
      if (menuButton) {
        const isOpen = menuButton.getAttribute("aria-expanded") === "true";
        menuButton.setAttribute("aria-expanded", String(!isOpen));
        menuButton.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
        document.querySelector(".mobile-nav")?.classList.toggle("is-open", !isOpen);
        return;
      }
      const quickAdd = event.target.closest("[data-add-to-bag]");
      if (quickAdd) { addToBag(quickAdd.dataset.addToBag); return; }
      const detailAdd = event.target.closest("[data-add-detail]");
      if (detailAdd) {
        addToBag(detailAdd.dataset.addDetail, document.querySelector("#personalisation")?.value || "");
        const status = document.querySelector("[data-product-confirmation]");
        if (status) status.textContent = "Added to your bag. The personalisation request is saved with this item.";
        return;
      }
      const cartButton = event.target.closest("[data-cart-action]");
      if (cartButton) {
        const cart = getCart();
        const index = Number(cartButton.dataset.cartIndex);
        const line = cart[index];
        if (!line) return;
        if (cartButton.dataset.cartAction === "remove") cart.splice(index, 1);
        if (cartButton.dataset.cartAction === "increase") line.quantity = (Number(line.quantity) || 1) + 1;
        if (cartButton.dataset.cartAction === "decrease") {
          line.quantity = (Number(line.quantity) || 1) - 1;
          if (line.quantity < 1) cart.splice(index, 1);
        }
        saveCart(cart);
        renderCart();
      }
    });
    document.querySelector("#order-form")?.addEventListener("submit", submitOrder);
    document.querySelector("#contact-form")?.addEventListener("submit", submitContact);
    document.querySelectorAll('input[name="payment"]').forEach((radio) => radio.addEventListener("change", () => {
      document.querySelectorAll("[data-payment-panel]").forEach((panel) => { panel.hidden = panel.dataset.paymentPanel !== radio.value || !radio.checked; });
    }));
  }

  document.addEventListener("DOMContentLoaded", () => {
    mountSharedLayout();
    renderFeatured();
    renderShop();
    renderProduct();
    renderCart();
    renderCheckout();
    bindInteractions();
  });
})();
