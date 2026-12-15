# AgniLighters

AgniLighters is a small online storefront for custom lighters. It uses plain HTML, CSS, and JavaScript, so it has no build step or package installation.

## What’s included

- Home, shop, product, cart, checkout, about, and contact pages
- Eight example products in `js/products.js`
- A cart saved in the browser with `localStorage`
- Checkout that prepares an order message for WhatsApp
- UPI and cash-on-delivery choices
- Local SVG illustrations to use until real product photos are ready

## Preview the site

Open `index.html` in a web browser. Use the navigation to visit the other pages. Product details use URLs such as `product.html?id=1`.

## Before publishing

1. In `js/main.js`, add the store’s WhatsApp number (digits only, including the country code), support email, and UPI ID.
2. Replace `images/upi-qr-placeholder.svg` with the store’s real payment QR image.
3. Replace the illustrated product images in `images/` with approved product photos when available.
4. A payment gateway must be connected separately to accept card payments. This static site does not collect card details.

The order form opens WhatsApp with the customer’s order and delivery details. The order is confirmed after the customer sends the message and the store replies. No order database or payment processor is included.

## Project files

- `index.html`, `shop.html`, `product.html`, `cart.html`, `checkout.html`, `about.html`, `contact.html` — site pages
- `css/style.css` — responsive design and layout
- `js/main.js` — cart, navigation, filters, and checkout behavior
- `js/products.js` — editable product list
- `images/` — product illustrations and payment placeholders
