# Kosa Art.

> Made by hand. Worn with pride.

Static storefront homepage for **Kosa Art.**, a small-batch handmade clothing brand crafted by local artisans. Built with vanilla HTML, CSS, and JavaScript—no build step or framework dependencies required.

## Structure

```text
Kosa-Art/
├── index.html       # Semantic page structure, responsive <picture> elements, and cart dialog
├── styles.css       # Brand palette tokens, editorial grid layout, and reduced-motion rules
├── app.js           # Bag state, WELCOME10 discount, and accessible email validation
├── netlify.toml     # Static asset Cache-Control headers for Netlify
└── assets/          # Garment photography (WebP + JPEG fallbacks) and brand logos
```

## Features

- **Brand Palette**: Warm Cream (`#F0ECE2`), Light Cream (`#FAF7F0`), Charcoal (`#262626`), Olive (`#3B4F22`), Rust (`#A8431A`), Marigold (`#F2B632`), Deep Teal (`#0F5E5A`), Navy (`#22344F`), and Brown (`#6E4523`).
- **3-Click Bag & Checkout**: Native `<dialog>` shopping bag supporting quantity controls, `WELCOME10` (10% first-order discount), and Mobile Money or Pay on delivery options.
- **Performance & Lazy Loading**: Responsive WebP `<picture>` sources (`400w`/`720w` for product cards, `480w`/`900w` for the hero), `fetchpriority="high"` on the hero LCP image, and `loading="lazy"` on below-the-fold images.
- **Accessible Forms**: Post-interaction email validation (`:user-invalid` with `aria-invalid` and polite live-region announcements).

## Local Preview

Serve the directory with any static file server:

```sh
npx serve .
```

## Deployment (Netlify)

1. Import the `Thierry-emmanuel/Kosa-Art` repository in Netlify.
2. Leave **Build command** blank and set **Publish directory** to `.`.
3. Deploy from `main`. Caching headers in `netlify.toml` are applied automatically.
