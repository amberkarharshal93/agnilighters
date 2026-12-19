# Agni Lighters

Agni Lighters is a static storefront for premium lighter designs with a dark-and-gold look. It is built with plain HTML, CSS, and JavaScript. There is no build step or package installation.

## Pages and features

- Home, shop, product, cart, checkout, about, and contact pages
- Forty editable sample designs at ₹500, ₹800, ₹1,000, and ₹1,200, each paired with a product video and a still photo captured from it
- Search and category filters on the shop page
- A cart saved in the browser with `localStorage`
- Product personalisation notes included with the WhatsApp order request
- Checkout with payment-link and UPI placeholders; cash on delivery is marked as a later feature
- FAQs, shipping information, offers contact, and an honest review placeholder
- Extracted product photos, dark-and-gold SVG placeholder artwork, and payment placeholders in `images/`

## Preview

Open `index.html` in a browser. Use the navigation to open the other pages. Product pages use URLs such as `product.html?id=1`.

## Before publishing

1. In `js/main.js`, add the WhatsApp number with country code and digits only, the customer-support email, the payment-link URL, and the real UPI ID.
2. Replace `images/upi-qr-placeholder.svg` with the store's real payment QR image.
3. The product photos are representative stills extracted from the supplied videos. Confirm the provisional product names and video order, then replace any mismatched stills with approved product photos.
4. The supplied 40 product videos are in `videos/` and connected to sample products in archive order. Confirm or change the product-to-video matches in `js/products.js` before launch.
5. Add the exact domain to the social-sharing image URLs in each page's `<head>` if your host needs absolute Open Graph image URLs.

The checkout prepares a message and opens WhatsApp; the customer confirms by sending it and receiving a reply. Payment is not collected by this site. Connect a payment provider separately if you later want card payments or automatic payment confirmation.

## Main files

- `index.html`, `shop.html`, `product.html`, `cart.html`, `checkout.html`, `about.html`, and `contact.html` — site pages
- `css/style.css` — responsive design and layout
- `js/main.js` — shared navigation, cart, filters, and checkout behavior
- `js/products.js` — the editable product list
- `images/` — product artwork and payment placeholders
