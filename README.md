# PULSE® — storefront

Static e-commerce front for PULSE® effervescent performance tablets (Energy, Hydrate, Focus).
Design direction: "Nordic Night, Neon Cold". No build step. Everything that gets deployed lives in `public/`.

## Deploy to Cloudflare

**Option A: Workers (recommended, uses `wrangler.jsonc`)**

```bash
npx wrangler deploy
```

**Option B: Pages, connected to this Git repo**
- Framework preset: None
- Build command: *(leave empty)*
- Build output directory: `public`

**Option C: Pages, direct upload**: drag the `public` folder into the Cloudflare dashboard, or run:

```bash
npx wrangler pages deploy public --project-name pulse
```

## Local preview

```bash
npx wrangler dev
```

This applies `_headers` and the 404 page exactly as Cloudflare will.

## Files
- `public/index.html`: the page
- `public/css/styles.css`, `public/js/main.js`: styles, product data, cart, dissolve animation
- `public/404.html`: not-found page
- `public/_headers`: security headers (CSP, HSTS …) and caching
- `public/og.jpg`, `public/favicon.svg`, `public/robots.txt`

When you change CSS or JS, bump `?v=1` in the `<link>`/`<script>` tags in `index.html` (and the CSS link in `404.html`).
Those files are cached for a year.

Checkout is a stub. Connect it to Shopify or another backend.
