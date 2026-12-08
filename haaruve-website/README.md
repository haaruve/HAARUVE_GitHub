# HAARUVE website

The HAARUVE studio website: one page, built with Vite, React and Tailwind. It publishes to GitHub Pages by itself every time `main` changes.

## Run it on your computer

Needs [Node.js](https://nodejs.org) 24.

```bash
npm install
```

```bash
npm run dev
```

## Change the content

| To change | Edit |
|---|---|
| Films, services, brands, associates, contact details | `src/content.js` |
| Pictures and videos | `public/assets/` (keep the same file name to swap one) |
| Page layout | `src/` |
| Page title and description shown by search engines and shared links | `index.html` |

Pictures are `.webp`, most in more than one width (for example `name.webp` and `name-360.webp`); replace every width.

## Rights

© HAARUVE. All rights reserved. The code, text, photographs, posters, videos and logos may not be reused without permission. Third-party names and logos belong to their owners.
