# Agni Lighters

Agni Lighters is a mobile-first product catalogue for custom lighter designs. It uses plain HTML, CSS, and browser JavaScript, so there is no build step or package installation.

## Pages and features

- Home, shop, product details, cart, WhatsApp enquiry, about, and contact pages
- Original product IDs run from `AG-001` through `AG-040`; `AG-028` is retired from the public catalogue, and `AG-041` through `AG-044` are pending identification placeholders
- Product photos and video galleries, with alternate clips grouped under their matching lighter
- Search by product name or ID and sort by ID or name
- Public listings show **Price on Request**; the cart tracks items and quantities without calculating money
- The cart is saved in browser `localStorage`
- Order enquiries open a prefilled WhatsApp message and leave the cart saved
- Accessible mobile navigation with close button, outside click, Escape key, focus management, and background scroll lock
- Responsive layout, social metadata, structured product metadata, a favicon, `robots.txt`, and `sitemap.xml`

## Preview

Open `index.html` in a browser. Product pages use URLs such as `product.html?id=AG-001`. The site also runs on a static host such as GitHub Pages.

## Settings and owner inputs

- The WhatsApp number is set in `js/main.js` as `919082444153`.
- Add the business email when it is confirmed in `js/main.js`.
- Replace the GitHub Pages base URL in the canonical and Open Graph tags, `robots.txt`, `sitemap.xml`, and `STORE_CONFIG.siteUrl` after the custom domain is supplied and configured.
- Confirm shipping, returns, privacy, and terms before adding final customer-facing policy pages.
- Review pending product records in `js/products.js`; pending products are not shown in the public catalogue.

## Main files

- `index.html`, `shop.html`, `product.html`, `cart.html`, `checkout.html`, `about.html`, and `contact.html` — pages
- `css/style.css` — responsive design and layout
- `js/main.js` — navigation, search, galleries, cart, and WhatsApp enquiries
- `js/products.js` — product catalogue and structured product-media manifest
- `images/source-photos/` — unique photos extracted from the supplied image archive
- `videos/` — supplied product videos
