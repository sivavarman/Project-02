# Citra & Co. — Uki AI Cohort Assignment 2

A three-page responsive website built with HTML5, CSS3, Tailwind CSS Play CDN and vanilla JavaScript.

## Files
- `index.html` — interactive home page
- `shop.html` — 12 products rendered from a JavaScript object array, filters, search, sort, wishlist and quick view
- `studio.html` — opening hours, booking form, saved bookings and FAQ accordion
- `style.css` — shared styles and responsive layouts (includes the original 0.5 cm body margin)
- `app.js` — shared navigation, bag drawer, localStorage, toast and shared controls
- `home.js` — home-page interactions
- `shop.js` — shop data and interactions
- `studio.js` — studio booking and FAQ interactions
- `tailwind.config.js` — shared Tailwind theme

## Run locally
Open `index.html` in a browser. Tailwind Play CDN and Google Fonts require an internet connection. For best results, use VS Code Live Server or another static local server.

## GitHub Pages
1. Create a **public** GitHub repository.
2. Upload all files in this folder to the repository root (not inside another nested folder).
3. In GitHub, open **Settings → Pages**.
4. Select **Deploy from a branch**, choose `main` and `/ (root)`, then Save.
5. Wait for deployment. Test `index.html`, `shop.html`, and `studio.html` on the published domain.

## Notes
- Shopping bag, wishlist, newsletter emails and studio bookings use browser `localStorage`; they persist across pages on the same origin/browser.
- The sample product illustrations are CSS artwork, so the site does not depend on third-party product-image links.
- The studio opening schedule is Thursday–Sunday, 10:00–18:00, as specified in the assignment.
- This is a front-end coursework demo. Checkout creates a local confirmation and does not process real payments; booking records are stored in the visitor's browser and are not sent to the studio.
