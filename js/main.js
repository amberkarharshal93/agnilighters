/*
 * Agni Lighters shared site behavior.
 * This file stays dependency-free so the catalogue also works from index.html
 * opened directly in a browser.
 */
window.STORE_CONFIG = {
  storeName: "Agni Lighters",
  whatsappNumber: "919082444153", // Country code followed by digits, no + sign.
  email: "", // Add the real support email here when it is confirmed.
  siteUrl: "https://amberkarharshal93.github.io/agnilighters/"
};

(() => {
  "use strict";

  const CART_KEY = "agni-lighters-cart-v1";
  const allProducts = Array.isArray(window.PRODUCTS) ? window.PRODUCTS : [];
  const products = allProducts.filter((product) => product.status !== "pending");
  const config = window.STORE_CONFIG;
  const byId = new Map(products.map((product) => [String(product.id), product]));
  const allById = new Map(allProducts.map((product) => [String(product.id), product]));
  const safeText = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
  const productId = (id) => {
    const value = String(id ?? "").trim();
    if (/^\d{1,2}$/.test(value)) return `AG-${value.padStart(3, "0")}`;
    return value.toUpperCase();
  };
  const productFor = (id) => byId.get(productId(id));

  function getCart() {
    try {
      const saved = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
      if (!Array.isArray(saved)) return [];
      return saved.map((line) => ({
        id: productId(line?.id),
        quantity: Math.min(99, Math.max(1, Math.floor(Number(line?.quantity) || 1)))
      })).filter((line) => byId.has(line.id));
    } catch (error) {
      return [];
    }
  }

  function saveCart(cart) {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch (error) {
      showToast("This browser could not save your selection. Please try again in a regular browser tab.");
    }
    updateBagCount();
  }

  function itemCount(cart = getCart()) {
    return cart.reduce((sum, line) => sum + line.quantity, 0);
  }

  function whatsappUrl(message = "Hello Agni Lighters, I have a question about a design.") {
    const digits = String(config.whatsappNumber || "").replace(/\D/g, "");
    const base = digits ? `https://wa.me/${digits}` : "https://wa.me/";
    return `${base}?text=${encodeURIComponent(message)}`;
  }

  function mountHeader() {
    const header = document.querySelector("[data-site-header]");
    if (!header) return;
    const currentPage = location.pathname.split("/").pop() || "index.html";
    const links = [
      ["index.html", "Home"], ["shop.html", "Shop all"],
      ["about.html", "About us"], ["contact.html", "Contact"],
      ["contact.html#faq", "FAQs"], ["contact.html#shipping", "Shipping & returns"]
    ];
    const desktopLinks = links.slice(0, 4).map(([url, label]) =>
      `<a href="${url}"${currentPage === url ? ' aria-current="page"' : ""}>${label}</a>`).join("");
    const mobileLinks = links.map(([url, label]) =>
      `<a href="${url}"${currentPage === url ? ' aria-current="page"' : ""}>${label}</a>`).join("");
    const count = itemCount();

    header.innerHTML = `
      <div class="topline"><span>Handmade character, collected one design at a time.</span><a href="shop.html">Explore the collection <span aria-hidden="true">↗</span></a></div>
      <div class="container header-inner">
        <a class="brand" href="index.html" aria-label="Agni Lighters home"><span class="brand-symbol" aria-hidden="true">A</span><span class="brand-wordmark">AGNI<span>LIGHTERS</span></span></a>
        <nav class="desktop-nav" aria-label="Main navigation">${desktopLinks}</nav>
        <div class="header-actions">
          <a class="search-link" href="shop.html#product-search" aria-label="Search the collection">Search</a>
          <a class="bag-link" href="cart.html" aria-label="Your bag, ${count} items">Bag <span data-bag-count>${count}</span></a>
          <button class="menu-toggle" type="button" aria-label="Open navigation menu" aria-expanded="false" aria-controls="mobile-nav"><span></span><span></span></button>
        </div>
      </div>
      <button class="mobile-overlay" type="button" aria-label="Close navigation menu" tabindex="-1" hidden></button>
      <nav class="mobile-nav" id="mobile-nav" aria-label="Mobile navigation" aria-hidden="true" inert>
        <div class="mobile-nav-head"><span>Explore Agni</span><button class="menu-close" type="button" aria-label="Close navigation menu">×</button></div>
        ${mobileLinks}<a href="cart.html" data-mobile-bag>Cart (${count})</a>
      </nav>`;
  }

  function mountFooter() {
    const footer = document.querySelector("[data-site-footer]");
    if (!footer) return;
    const emailBlock = config.email
      ? `<a href="mailto:${safeText(config.email)}">${safeText(config.email)}</a>`
      : "";
    footer.innerHTML = `
      <div class="container footer-grid">
        <div class="footer-brand-block"><a class="brand" href="index.html"><span class="brand-symbol" aria-hidden="true">A</span><span class="brand-wordmark">AGNI<span>LIGHTERS</span></span></a><p>Handmade lighter designs with bold colour, texture, and individual character.</p></div>
        <div class="footer-column"><h2>Explore</h2><a href="shop.html">Shop all</a><a href="about.html">About Agni</a><a href="contact.html">Contact</a></div>
        <div class="footer-column"><h2>Order help</h2><a href="contact.html#faq">FAQs</a><a href="contact.html#shipping">Shipping & returns</a><a href="cart.html">Your cart</a></div>
        <div class="footer-column"><h2>Contact</h2>${emailBlock}<a href="${whatsappUrl()}" target="_blank" rel="noopener noreferrer">WhatsApp ↗</a></div>
      </div>
      <div class="container footer-bottom"><span>© <span data-year></span> Agni Lighters</span><span>Prices shared on request.</span></div>`;
  }

  function mountWhatsAppButton() {
    if (document.querySelector(".whatsapp-float")) return;
    const button = document.createElement("a");
    button.className = "whatsapp-float";
    button.href = whatsappUrl();
    button.target = "_blank";
    button.rel = "noopener noreferrer";
    button.setAttribute("aria-label", "Enquire with Agni Lighters on WhatsApp");
    button.innerHTML = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16.05 3A12.8 12.8 0 0 0 5.12 22.47L3.4 28.75l6.43-1.69A12.8 12.8 0 1 0 16.05 3Zm0 23.4a10.57 10.57 0 0 1-5.39-1.48l-.39-.23-3.81 1 1.02-3.71-.25-.4a10.6 10.6 0 1 1 8.82 4.82Zm5.82-7.94c-.32-.16-1.9-.94-2.2-1.05-.3-.11-.51-.16-.73.16-.21.32-.83 1.05-1.02 1.27-.19.21-.38.24-.7.08-.32-.16-1.36-.5-2.6-1.6-.96-.85-1.61-1.9-1.8-2.22-.19-.32-.02-.49.14-.65.14-.14.32-.38.48-.57.16-.19.21-.32.32-.54.11-.21.05-.4-.03-.56-.08-.16-.73-1.76-1-2.4-.26-.63-.53-.54-.73-.55h-.62c-.21 0-.56.08-.86.4-.3.32-1.13 1.1-1.13 2.68s1.16 3.1 1.32 3.31c.16.21 2.28 3.48 5.53 4.88.77.33 1.37.53 1.84.68.77.24 1.47.21 2.02.13.62-.09 1.9-.78 2.17-1.54.27-.76.27-1.41.19-1.54-.08-.13-.29-.21-.62-.38Z"/></svg>';
    document.body.appendChild(button);
  }

  function mountSharedLayout() {
    mountHeader();
    mountFooter();
    mountWhatsAppButton();
    document.querySelectorAll("[data-whatsapp-link]").forEach((link) => { link.href = whatsappUrl(); });
    document.querySelectorAll("[data-year]").forEach((node) => { node.textContent = new Date().getFullYear(); });
    updateBagCount();
  }

  function updateBagCount() {
    const count = itemCount();
    document.querySelectorAll("[data-bag-count]").forEach((node) => { node.textContent = count; });
    document.querySelectorAll(".bag-link").forEach((node) => node.setAttribute("aria-label", `Your bag, ${count} items`));
    document.querySelectorAll("[data-mobile-bag]").forEach((node) => { node.textContent = `Cart (${count})`; });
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
    clearTimeout(showToast.timer);
    showToast.timer = setTimeout(() => toast.classList.remove("is-visible"), 2400);
  }

  function card(product) {
    const image = product.image || "images/og-cover.svg";
    const alt = product.imageAlt || `Handmade lighter design: ${product.name}`;
    const hasVideo = Boolean(product.primaryVideo?.file || product.video);
    return `<article class="product-card" data-product-id="${safeText(product.id)}">
      <a class="product-card__image" data-product-link href="product.html?id=${encodeURIComponent(product.id)}" aria-label="View ${safeText(product.name)}">
        <img src="${safeText(image)}" alt="${safeText(alt)}" loading="lazy" decoding="async">
        ${hasVideo ? '<span class="play-indicator" aria-hidden="true"><span>▶</span><small>Watch</small></span>' : ""}
      </a>
      <div class="product-card__details">
        <div class="product-card__title-row"><h3><a data-product-link href="product.html?id=${encodeURIComponent(product.id)}">${safeText(product.name)}</a></h3><span>${safeText(product.id)}</span></div>
        <p>${safeText(product.summary || "A handcrafted design from the Agni Lighters collection.")}</p>
        <div class="product-card__actions"><span class="price-request">Price on Request</span><button type="button" class="quick-add" data-add-to-bag="${safeText(product.id)}">Add to cart <span aria-hidden="true">+</span></button></div>
      </div>
    </article>`;
  }

  function addToCart(id) {
    const product = productFor(id);
    if (!product) return;
    const cart = getCart();
    const line = cart.find((entry) => entry.id === product.id);
    if (line) line.quantity = Math.min(99, line.quantity + 1);
    else cart.push({ id: product.id, quantity: 1 });
    saveCart(cart);
    showToast(`${product.name} added to your cart`);
  }

  function renderFeatured() {
    const target = document.querySelector("[data-featured-products]");
    if (!target) return;
    const featured = products.slice(0, 4);
    target.innerHTML = featured.map(card).join("");
  }

  function renderShop() {
    const grid = document.querySelector("[data-shop-grid]");
    if (!grid) return;
    const input = document.querySelector("[data-product-search]");
    const sort = document.querySelector("[data-product-sort]");
    const count = document.querySelector("[data-result-count]");
    let returnState = null;
    try { returnState = JSON.parse(sessionStorage.getItem("agni-shop-return") || "null"); } catch (error) { returnState = null; }
    const params = new URLSearchParams(location.search);
    if (input) input.value = returnState?.query ?? params.get("q") ?? "";
    if (sort) sort.value = returnState?.sort ?? params.get("sort") ?? "id";
    const render = () => {
      const query = String(input?.value || "").trim().toLocaleLowerCase("en-IN");
      let visible = products.filter((product) => `${product.id} ${product.name} ${product.summary || ""}`.toLocaleLowerCase("en-IN").includes(query));
      if (sort?.value === "name") visible = [...visible].sort((a, b) => a.name.localeCompare(b.name));
      else visible = [...visible].sort((a, b) => a.id.localeCompare(b.id, undefined, { numeric: true }));
      grid.innerHTML = visible.length ? visible.map(card).join("") : '<p class="empty-filter">No designs matched that search. Try a name or ID such as AG-001.</p>';
      if (count) count.textContent = `${visible.length} ${visible.length === 1 ? "design" : "designs"}`;
    };
    input?.addEventListener("input", render);
    sort?.addEventListener("change", render);
    render();
    if (returnState?.restore) {
      requestAnimationFrame(() => window.scrollTo(0, Number(returnState.scrollY) || 0));
      try { sessionStorage.removeItem("agni-shop-return"); } catch (error) { /* storage is optional */ }
    }
  }

  function setProductMetadata(product) {
    document.title = `${product.name} | Agni Lighters`;
    const description = product.description || (product.summary
      ? `${product.name}, ${product.id}. ${product.summary} Ask Agni Lighters for price and availability.`
      : `${product.name}, ${product.id}. View its photographs and video, then ask Agni Lighters for the current price.`);
    const setMeta = (selector, value) => {
      const node = document.querySelector(selector);
      if (node) node.setAttribute("content", value);
    };
    setMeta('meta[name="description"]', description.slice(0, 300));
    setMeta('meta[property="og:title"]', `${product.name} | Agni Lighters`);
    setMeta('meta[property="og:description"]', description.slice(0, 300));
    setMeta('meta[property="og:image"]', new URL(product.image || "images/og-cover.svg", config.siteUrl).href);
    setMeta('meta[property="og:url"]', new URL(`product.html?id=${encodeURIComponent(product.id)}`, config.siteUrl).href);
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.href = new URL(`product.html?id=${encodeURIComponent(product.id)}`, config.siteUrl).href;
    const structuredData = {
      "@context": "https://schema.org",
      "@type": "Product",
      name: product.name,
      sku: product.id,
      description,
      image: new URL(product.image || "images/og-cover.svg", config.siteUrl).href,
      brand: { "@type": "Brand", name: config.storeName },
    };
    let script = document.querySelector("script[data-product-schema]");
    if (!script) {
      script = document.createElement("script");
      script.type = "application/ld+json";
      script.dataset.productSchema = "true";
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(structuredData);
  }

  function renderMedia(product) {
    const gallery = document.querySelector("[data-product-gallery]");
    const stage = document.querySelector("[data-gallery-stage]");
    if (!gallery || !stage) return;
    const primary = product.primaryVideo || (product.video ? { file: product.video } : null);
    const videos = [primary, ...(product.additionalVideos || [])].filter((media) => media?.file);
    const images = [
      { file: product.image, alt: product.imageAlt || `Handmade lighter design: ${product.name}`, kind: "image" },
      ...(product.galleryImages || []).map((item) => ({ ...item, kind: "image" }))
    ].filter((item) => item.file);
    const items = [...images, ...videos.map((video, index) => ({
      file: video.file, alt: `${product.name} product video${index ? `, alternate angle ${index}` : ""}`,
      kind: "video", poster: product.image, info: video
    }))];

    const showImage = (item) => {
      stage.innerHTML = `<img class="product-detail-image" src="${safeText(item.file)}" alt="${safeText(item.alt)}" fetchpriority="high">`;
    };
    const showVideo = (item) => {
      stage.innerHTML = `<video class="product-detail-video" controls playsinline muted preload="none" poster="${safeText(item.poster || product.image)}" aria-label="${safeText(item.alt)}"></video><p class="media-status" data-media-status aria-live="polite">Tap play to watch the product video.</p>`;
      const video = stage.querySelector("video");
      video.src = item.file;
      video.load();
      video.addEventListener("error", () => {
        stage.innerHTML = `<img class="product-detail-image" src="${safeText(product.image)}" alt="${safeText(product.imageAlt || `Handmade lighter design: ${product.name}`)}"><p class="media-status" role="status">This video could not load. The product photo is shown instead.</p>`;
      }, { once: true });
    };
    showImage(images[0] || { file: "images/og-cover.svg", alt: `${product.name} lighter design` });
    gallery.innerHTML = items.map((item, index) => `<button type="button" class="gallery-thumb${index === 0 ? " is-active" : ""}" data-gallery-index="${index}" aria-label="Show ${item.kind === "video" ? "video" : "photo"} ${index + 1} for ${safeText(product.name)}" aria-pressed="${index === 0}">
      ${item.kind === "video" ? `<span class="gallery-thumb-play" aria-hidden="true">▶</span>` : ""}<img src="${safeText(item.kind === "video" ? item.poster : item.file)}" alt="${safeText(item.alt)}" loading="lazy" decoding="async"><span class="gallery-thumb-label">${item.kind === "video" ? "Video" : "Photo"} ${item.kind === "video" ? videos.indexOf(item.info) + 1 : images.indexOf(item) + 1}</span></button>`).join("");
    gallery.addEventListener("click", (event) => {
      const button = event.target.closest("[data-gallery-index]");
      if (!button) return;
      const item = items[Number(button.dataset.galleryIndex)];
      if (!item) return;
      gallery.querySelectorAll(".gallery-thumb").forEach((thumb) => {
        const active = thumb === button;
        thumb.classList.toggle("is-active", active);
        thumb.setAttribute("aria-pressed", String(active));
      });
      item.kind === "video" ? showVideo(item) : showImage(item);
    });
  }

  function renderProduct() {
    const target = document.querySelector("[data-product-detail]");
    if (!target) return;
    const requested = new URLSearchParams(location.search).get("id");
    const product = allById.get(productId(requested));
    if (!product) {
      target.innerHTML = '<div class="container empty-state"><p class="eyebrow">A small detour</p><h1>We could not find that design.</h1><p>Use the collection to search by product name or ID.</p><a class="button button--gold" href="shop.html">Browse all designs</a></div>';
      return;
    }
    if (product.status === "pending") {
      setProductMetadata(product);
      document.title = `${product.name} | Product media pending | Agni Lighters`;
      document.querySelector('meta[name="robots"]')?.setAttribute("content", "noindex,follow");
      target.innerHTML = `<div class="container empty-state"><p class="eyebrow">${safeText(product.id)} / Match pending</p><h1>${safeText(product.name)}</h1><p class="product-price">Price on Request</p><p>This proposed catalogue item is waiting for a unique photo and video match. Ask Agni Lighters about the design before adding it to a selection.</p><a class="button button--gold" href="shop.html">Browse matched designs</a></div>`;
      return;
    }
    setProductMetadata(product);
    target.innerHTML = `<div class="container">
      <nav class="breadcrumbs" aria-label="Breadcrumb"><a href="index.html">Home</a><span aria-hidden="true">/</span><a href="shop.html">Shop all</a><span aria-hidden="true">/</span><span>${safeText(product.name)}</span></nav><a class="text-link product-back-link" href="shop.html" data-return-shop>← Back to results</a>
      <div class="product-detail-grid" data-product-id="${safeText(product.id)}">
        <div class="product-media"><div class="gallery-stage" data-gallery-stage></div><div class="product-gallery" data-product-gallery aria-label="Product photos and videos"></div></div>
        <div class="product-detail-copy"><p class="eyebrow">${safeText(product.id)} / Agni Lighters</p><h1>${safeText(product.name)}</h1><p class="product-price">Price on Request</p>
          <p class="product-description">${safeText(product.description || product.summary || "A handcrafted design from the Agni Lighters collection.")}</p>
          <p class="product-request-note">Ask us on WhatsApp for the current price and availability.</p>
          <div class="product-detail-actions"><button type="button" class="button button--gold" data-add-detail="${safeText(product.id)}">Add to cart</button><a class="button button--outline" data-product-enquiry href="${whatsappUrl()}">Enquire on WhatsApp <span aria-hidden="true">↗</span></a></div>
          <p class="confirmation-note" data-product-confirmation aria-live="polite"></p>
          <p class="shipping-callout"><strong>Before you enquire</strong><br>Price, availability, delivery options, and any delivery charge are confirmed with you directly.</p>
        </div>
      </div>
    </div>`;
    const enquiry = target.querySelector("[data-product-enquiry]");
    enquiry.href = whatsappUrl(`Hello Agni Lighters, please share the price and availability for ${product.name} (${product.id}).`);
    renderMedia(product);
  }

  function renderCart() {
    const target = document.querySelector("[data-cart-content]");
    if (!target) return;
    const cart = getCart();
    if (!cart.length) {
      target.innerHTML = '<div class="empty-state"><p class="eyebrow">Your selection</p><h2>Your cart is empty.</h2><p>Browse the collection and add designs you would like to ask about.</p><a class="button button--gold" href="shop.html">Shop all designs</a></div>';
      return;
    }
    const rows = cart.map((line, index) => {
      const product = productFor(line.id);
      if (!product) return "";
      return `<article class="cart-row"><a href="product.html?id=${encodeURIComponent(product.id)}"><img src="${safeText(product.image)}" alt="${safeText(product.imageAlt || `Handmade lighter design: ${product.name}`)}" loading="lazy"></a>
        <div class="cart-row-copy"><p class="eyebrow">${safeText(product.id)}</p><h2><a href="product.html?id=${encodeURIComponent(product.id)}">${safeText(product.name)}</a></h2><p class="cart-row-price">Price on Request</p>
          <div class="cart-controls"><div class="quantity-control" role="group" aria-label="Quantity for ${safeText(product.name)}"><button type="button" data-cart-action="decrease" data-cart-index="${index}" aria-label="Decrease ${safeText(product.name)} quantity">−</button><output aria-live="polite">${line.quantity}</output><button type="button" data-cart-action="increase" data-cart-index="${index}" aria-label="Increase ${safeText(product.name)} quantity">+</button></div><button type="button" class="remove-item" data-cart-action="remove" data-cart-index="${index}">Remove</button></div>
        </div></article>`;
    }).join("");
    target.innerHTML = `<div class="cart-layout"><div class="cart-items">${rows}<a class="text-link" href="shop.html">← Continue browsing</a></div>
      <aside class="summary-card"><p class="eyebrow">Your selection</p><h2>Ready to enquire?</h2><div class="summary-line"><span>Products</span><strong>${cart.length}</strong></div><div class="summary-line"><span>Quantity</span><strong>${itemCount(cart)}</strong></div><p class="summary-small">Each listed product is Price on Request. We will confirm availability and the price in WhatsApp.</p><a class="button button--gold" href="checkout.html">Send an enquiry</a></aside></div>`;
  }

  function renderCheckout() {
    const itemsTarget = document.querySelector("[data-checkout-items]");
    if (!itemsTarget) return;
    const cart = getCart();
    itemsTarget.innerHTML = cart.length ? cart.map((line) => {
      const product = productFor(line.id);
      return product ? `<div class="checkout-item"><img src="${safeText(product.image)}" alt="${safeText(product.imageAlt || `Handmade lighter design: ${product.name}`)}" loading="lazy"><div><strong>${safeText(product.name)}</strong><small>${safeText(product.id)} · Qty ${line.quantity}</small></div><span>Price on Request</span></div>` : "";
    }).join("") : '<p class="muted">Your cart is empty. Add a design before sending an enquiry.</p><a class="text-link" href="shop.html">Browse the collection →</a>';
    const submit = document.querySelector("#order-form button[type=submit]");
    if (submit) submit.disabled = !cart.length;
  }

  function makeOrderMessage(formData) {
    const lines = getCart().map((line) => {
      const product = productFor(line.id);
      return product ? `• ${product.name} (${product.id}) — Qty ${line.quantity} — Price on Request` : "";
    }).filter(Boolean);
    return [
      `Hello ${config.storeName}, I would like to enquire about these products:`, "", ...lines, "",
      `Name: ${String(formData.get("name") || "").trim()}`,
      `Phone: ${String(formData.get("phone") || "").trim()}`,
      `Delivery address: ${String(formData.get("address") || "").trim()}`,
      formData.get("notes") ? `Notes: ${String(formData.get("notes")).trim()}` : "",
      "Please confirm availability, price, and delivery details. I understand that sending this message does not confirm an order."
    ].filter(Boolean).join("\n");
  }

  function submitOrder(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const phoneInput = form.elements.phone;
    const phoneDigits = String(phoneInput?.value || "").replace(/\D/g, "");
    phoneInput?.setCustomValidity(phoneDigits.length < 10 || phoneDigits.length > 15 ? "Enter a mobile number with 10 to 15 digits." : "");
    if (!form.reportValidity()) return;
    if (!getCart().length) {
      document.querySelector("[data-order-status]").textContent = "Your cart is empty. Add a design before sending an enquiry.";
      return;
    }
    const opened = window.open(whatsappUrl(makeOrderMessage(new FormData(form))), "_blank", "noopener,noreferrer");
    const status = document.querySelector("[data-order-status]");
    status.textContent = opened ? "WhatsApp opened with your enquiry. Review and send the message there; your cart remains saved." : "Your enquiry is ready for WhatsApp. If it did not open, use the WhatsApp button below. Your cart remains saved.";
  }

  function submitContact(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const phoneInput = form.elements.phone;
    const phoneDigits = String(phoneInput?.value || "").replace(/\D/g, "");
    phoneInput?.setCustomValidity(phoneDigits.length < 10 || phoneDigits.length > 15 ? "Enter a mobile number with 10 to 15 digits." : "");
    if (!form.reportValidity()) return;
    const values = new FormData(form);
    const message = [
      `Hello ${config.storeName}, I have an enquiry.`, "",
      `Name: ${String(values.get("name") || "").trim()}`,
      `Phone: ${String(values.get("phone") || "").trim()}`,
      `Message: ${String(values.get("message") || "").trim()}`
    ].join("\n");
    window.open(whatsappUrl(message), "_blank", "noopener,noreferrer");
    const status = document.querySelector("[data-contact-status]");
    if (status) status.textContent = "WhatsApp opened with your message. Review and send it there.";
  }

  function setMenu(open, returnFocus = true) {
    const button = document.querySelector(".menu-toggle");
    const nav = document.querySelector(".mobile-nav");
    const overlay = document.querySelector(".mobile-overlay");
    if (!button || !nav || !overlay) return;
    button.setAttribute("aria-expanded", String(open));
    button.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
    nav.setAttribute("aria-hidden", String(!open));
    nav.inert = !open;
    nav.classList.toggle("is-open", open);
    overlay.hidden = !open;
    document.body.classList.toggle("menu-open", open);
    if (open) nav.querySelector(".menu-close")?.focus();
    else if (returnFocus) button.focus();
  }

  function bindInteractions() {
    document.addEventListener("click", (event) => {
      const productLink = event.target.closest("[data-product-link]");
      if (productLink && document.querySelector("[data-shop-grid]")) {
        const input = document.querySelector("[data-product-search]");
        const sort = document.querySelector("[data-product-sort]");
        try { sessionStorage.setItem("agni-shop-return", JSON.stringify({ query: input?.value || "", sort: sort?.value || "id", scrollY: window.scrollY, restore: true })); } catch (error) { /* return position is optional */ }
      }
      if (event.target.closest("[data-return-shop]")) {
        event.preventDefault();
        let state = null;
        try { state = JSON.parse(sessionStorage.getItem("agni-shop-return") || "null"); } catch (error) { state = null; }
        const params = new URLSearchParams();
        if (state?.query) params.set("q", state.query);
        if (state?.sort && state.sort !== "id") params.set("sort", state.sort);
        if (state) { state.restore = true; sessionStorage.setItem("agni-shop-return", JSON.stringify(state)); }
        const query = params.toString();
        location.href = `shop.html${query ? `?${query}` : ""}`;
        return;
      }
      if (event.target.closest(".menu-toggle")) { setMenu(true); return; }
      if (event.target.closest(".menu-close") || event.target.closest(".mobile-overlay")) { setMenu(false); return; }
      if (event.target.closest(".mobile-nav a")) { setMenu(false, false); return; }
      const addButton = event.target.closest("[data-add-to-bag], [data-add-detail]");
      if (addButton) {
        addToCart(addButton.dataset.addToBag || addButton.dataset.addDetail);
        const status = document.querySelector("[data-product-confirmation]");
        if (status) status.textContent = "Added to your cart. Price is on request.";
        return;
      }
      const cartButton = event.target.closest("[data-cart-action]");
      if (cartButton) {
        const cart = getCart();
        const index = Number(cartButton.dataset.cartIndex);
        const line = cart[index];
        if (!line) return;
        if (cartButton.dataset.cartAction === "remove") cart.splice(index, 1);
        if (cartButton.dataset.cartAction === "increase") line.quantity = Math.min(99, line.quantity + 1);
        if (cartButton.dataset.cartAction === "decrease") {
          line.quantity -= 1;
          if (line.quantity < 1) cart.splice(index, 1);
        }
        saveCart(cart);
        renderCart();
        renderCheckout();
      }
    });

    document.addEventListener("keydown", (event) => {
      const nav = document.querySelector(".mobile-nav");
      if (!nav || document.querySelector(".menu-toggle")?.getAttribute("aria-expanded") !== "true") return;
      if (event.key === "Escape") { event.preventDefault(); setMenu(false); return; }
      if (event.key !== "Tab") return;
      const focusable = [...nav.querySelectorAll('a[href], button:not([disabled])')];
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    });

    document.querySelector("#order-form")?.addEventListener("submit", submitOrder);
    document.querySelector("#contact-form")?.addEventListener("submit", submitContact);
    ["#order-form", "#contact-form"].forEach((selector) => {
      const phone = document.querySelector(`${selector} input[name="phone"]`);
      phone?.addEventListener("input", () => phone.setCustomValidity(""));
    });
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
