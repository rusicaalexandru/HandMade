# HandMade — bilingual showcase

A one-page showcase for handmade jewelry and textiles, built with
[Astro](https://astro.build). There is no cart, checkout or payment flow:
every button points to Instagram or email, and orders are arranged by message.

- English at `/`, Portuguese at `/pt/`
- Category filters, EUR price ranges and product detail popups
- A separate "Latest work" masonry gallery for pieces that may already be sold
- Themes stored as small, editable CSS files
- Static output, deployed to GitHub Pages by GitHub Actions

The current photos and copy are placeholders. Replace them with your own when
you are ready — the sections below explain exactly where everything lives.

---

## Quick start

You need **Node.js 22.23.4 or newer** and npm.

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # production build in dist/
npm run preview   # preview the production build
npm run check     # type-check Astro and TypeScript files
```

The site is generated as plain HTML, CSS and optimized images. There is no
database or server to maintain.

---

## Where everything lives

| Path | What it is |
| --- | --- |
| `src/config.ts` | Brand name, active theme, Instagram/email/WhatsApp, location |
| `src/data/products.json` | Products, prices, descriptions, availability |
| `src/data/categories.json` | Categories used by the filter buttons |
| `src/data/latest.json` | Optional titles/descriptions for latest-work photos |
| `src/assets/products/` | Product photos |
| `src/assets/latest/` | Latest-work photos (filename starts with a date) |
| `src/assets/about.jpg` | Photo used in the About section |
| `src/i18n/ui.ts` | Every English and Portuguese string on the page |
| `src/styles/themes/` | Theme files (`_base.css` + one file per theme) |
| `src/components/` | Page sections, kept separate so pages can be split later |
| `src/pages/index.astro` | English homepage |
| `src/pages/pt/index.astro` | Portuguese homepage |
| `public/` | Favicon, social preview image, `robots.txt` source |
| `scripts/generate-placeholders.mjs` | Regenerates the sample photos |

---

## Add a photo to “Latest work”

This gallery is image-first. A photo does not need a title, description or
price to appear.

1. On GitHub, open `src/assets/latest/`.
2. Use **Add file → Upload files** and drag in your photo.
3. Name it with the date first, then a short name:

   ```text
   2026-12-18-new-moon-necklace.jpg
   ```

   The date controls the order (newest first). Accepted formats: `.jpg`,
   `.jpeg`, `.png`, `.webp`, `.avif`.
4. Commit the change. The photo appears automatically on the next deploy.

If you want a nicer title, a description, or a “Sold” badge, add an entry to
`src/data/latest.json`:

```json
{
  "file": "2026-12-18-new-moon-necklace.jpg",
  "title": {
    "en": "New Moon Necklace",
    "pt": "Colar Lua Nova"
  },
  "description": {
    "en": "A small hammered pendant on a fine chain.",
    "pt": "Um pequeno pendente martelado numa corrente fina."
  },
  "sold": true
}
```

Without an entry, the filename becomes the title (`New Moon Necklace`) and the
piece is treated as not sold. The site shows the first **6** photos and a
“Show more” button; change `latestVisible` in `src/config.ts` to adjust that.

To use a different main photo in the hero, simply make sure it is one of the
two newest latest-work photos.

---

## Add a product

1. Add at least one photo to `src/assets/products/`.
   Use a simple filename with lowercase letters and dashes:

   ```text
   moonstone-ring.jpg
   ```

2. Open `src/data/products.json` and add an object to the array:

   ```json
   {
     "id": "moonstone-ring",
     "category": "jewelry",
     "name": {
       "en": "Moonstone Ring",
       "pt": "Anel Pedra da Lua"
     },
     "priceMin": 32,
     "priceMax": 40,
     "images": ["moonstone-ring.jpg"],
     "description": {
       "en": "A pale moonstone set in a hand-forged silver band.",
       "pt": "Uma pedra da lua pálida numa banda de prata forjada à mão."
     },
     "materials": {
       "en": "Sterling silver, moonstone",
       "pt": "Prata de lei, pedra da lua"
     },
     "availability": "available",
     "featured": false,
     "dateAdded": "2026-12-18"
   }
   ```

3. Commit both the photo and the JSON change.

Notes:

- `id` must be unique and use lowercase letters, numbers and dashes.
- Every product needs both `en` and `pt` text.
- `priceMin` / `priceMax` are numbers in EUR. If they are equal, the site shows
  a single price instead of a range.
- `availability` is one of `available`, `made-to-order` or `sold`. Sold products
  stay visible with a “Sold” badge.
- `images` can list several filenames; the first is the card/cover image and the
  rest appear as thumbnails in the popup.
- `dateAdded` (`YYYY-MM-DD`) controls the order: newest first.
- `featured` is available if you later want a highlighted selection.
- If a filename or category is wrong, the build stops and tells you exactly
  what to fix.

### Categories

Categories are defined in `src/data/categories.json`:

```json
{
  "id": "jewelry",
  "name": { "en": "Jewelry", "pt": "Joalharia" },
  "description": {
    "en": "Small-batch pieces in silver, brass and natural stone.",
    "pt": "Peças em pequenas séries em prata, latão e pedra natural."
  }
}
```

Add a new object there, then use its `id` on products. Filter buttons are
generated automatically. To hide the filters entirely, remove the toolbar from
`src/components/Collection.astro`.

---

## Change prices and currency

Prices live on each product in `src/data/products.json`. The currency code is
set in `src/config.ts`:

```ts
currency: 'EUR',
```

Amounts are formatted with the visitor’s language locale (`en-IE` or `pt-PT`).
If you switch to another currency, update the code here and the price numbers
in the product data.

---

## Change the brand, Instagram and contact links

Open `src/config.ts`:

```ts
brandName: 'HandMade',
theme: 'warm-rustic',
latestVisible: 6,
showSoldProducts: true,
showSoldBadge: true,
currency: 'EUR',
themeColor: '#f7f0e4',
contact: {
  instagramHandle: 'your_instagram',
  instagramUrl: 'https://www.instagram.com/your_instagram/',
  email: '',
  whatsapp: '',
},
location: '',
```

- `instagramHandle` is shown in the footer.
- `instagramUrl` is used by every “Message me” button and the header icon.
- `email` and `whatsapp` are optional. Leave them empty (`''`) to hide those
  buttons. WhatsApp uses the international number, digits only:
  `'351912345678'`.
- `location` is optional and appears in the footer when set.
- `brandName` is also used in the page titles, footer and structured data.
- `themeColor` sets the mobile browser toolbar colour. Change it to match the
  top of the theme you pick (`#13221b` for festive, `#fbfbf9` for minimal, and
  so on).
- `showSoldProducts: false` removes sold pieces from the collection. They stay
  visible by default so people can still see past work.
- `showSoldBadge: false` hides the “Sold” badges while keeping the items
  visible.

The Instagram links are deliberately placeholders so nothing points to a real
account until you replace them.

---

## Create a theme

Themes are separate CSS files that override design tokens. The base file
(`_base.css`) defines all defaults; a theme file only changes what it needs.

1. Copy `src/styles/themes/_template.css` to a new file without the leading
   underscore, for example `src/styles/themes/sea-glass.css`.
2. Rename the selector inside it:

   ```css
   :root[data-theme='sea-glass'] {
     --bg: #eef4f3;
     --accent: #3f7f78;
     /* only the tokens you want to change */
   }
   ```

3. Open `src/config.ts` and set:

   ```ts
   theme: 'sea-glass',
   ```

4. Run `npm run dev` and preview the theme without editing config:

   ```text
   http://localhost:4321/?theme=sea-glass
   ```

   (`?theme=` is a development-only convenience; production always uses the
   theme set in `src/config.ts`.)

Files whose names start with `_` are not loaded automatically, which is why the
template stays out of the way. Every other `.css` file in the theme folder is
imported at build time, and the active theme name is validated — a typo stops
the build with a list of available themes.

The themes that ship with the site are:

| File | Look |
| --- | --- |
| `warm-rustic.css` | Cream paper, terracotta and olive (default) |
| `minimal-modern.css` | White space, crisp edges, deep green |
| `festive.css` | Dark evergreen, burnt orange and antique gold |
| `summer.css` | Sun-washed cream, coral and sea teal |

Themes are chosen by the developer, not by visitors: there is no theme
switcher in the public UI.

Useful tokens to start with:

```css
--bg, --bg-soft, --surface, --surface-2
--ink, --ink-soft, --ink-faint
--accent, --accent-strong, --accent-soft, --accent-ink
--secondary, --line, --line-strong
--radius-sm, --radius-md, --radius-lg
--font-display, --font-body
--grain, --hero-glow
```

`_base.css` is commented and groups all of them.

---

## Edit the text and translations

Every piece of visible copy lives in `src/i18n/ui.ts`, in two objects: `en` and
`pt`. The Portuguese object is typed against the English one, so if a key is
missing, `npm run check` reports it.

Section data (products, categories, latest metadata) carries its own `en` / `pt`
values. If you want to change the headlines, button labels, FAQ answers or
footer text, edit `ui.ts`.

The two pages are intentionally thin:

```astro
<!-- src/pages/index.astro -->
<Base lang="en">
  <HomeContent lang="en" />
</Base>
```

```astro
<!-- src/pages/pt/index.astro -->
<Base lang="pt">
  <HomeContent lang="pt" />
</Base>
```

The language choice is remembered in `localStorage`. If a visitor has chosen
Portuguese before, opening the English homepage redirects them to `/pt/`.

---

## Split the one-page site later

The homepage is assembled from independent section components:

```astro
<Hero />
<LatestWork />
<Collection />
<About />
<HowToOrder />
<Contact />
```

When you are ready to grow, create `src/pages/shop.astro`,
`src/pages/about.astro`, etc. and render only the relevant components inside
`<Base>`. Shared links, header/footer and dialogs already live in the layout, so
the sections do not need to be rewritten.

---

## Deploy to GitHub Pages

The workflow is in `.github/workflows/deploy.yml` and runs on pushes to the
**`dev`** branch (the branch this project is currently developed on). Change
that branch name in the workflow if you deploy from `main` instead.

1. Push the project to GitHub.
2. In the repository: **Settings → Pages → Build and deployment**.
3. Set **Source** to **GitHub Actions**.
4. Push to `dev` (or run the workflow manually from the **Actions** tab).

The site URL is `https://<owner>.github.io/<repo>/` for a project site. The
Astro config derives the base path from `GITHUB_REPOSITORY`, so `/HandMade/` is
used on GitHub Pages and `/` locally — internal links keep working in both.

If you rename the repository to `<username>.github.io`, the base path becomes
`/` automatically.

### Custom domain or different URL

Set `SITE_URL` (for example `https://handmade.example`) in the workflow
environment, or edit the default in `astro.config.mjs`. To force a base path,
set `BASE_PATH`. Both are read at build time.

For a custom domain, add it under **Settings → Pages → Custom domain** and create
the usual DNS records. No extra Astro configuration is required.

---

## Replace the sample photos

The sample JPGs are drawn as SVG illustrations and rendered with `sharp`, so the
project has no external image dependencies. Replace the files in
`src/assets/products/`, `src/assets/latest/` and `src/assets/about.jpg` with real
photos (same filenames or update the JSON references), then update
`public/og-cover.jpg` for link previews.

To regenerate the placeholders (this overwrites those files):

```bash
npm run placeholder-images
```

Photos are optimized at build time. Keep originals reasonably large (around
1200–2000 px on the long edge) and the build will produce responsive WebP
variants automatically.

---

## Accessibility and SEO built in

- Skip link, visible focus rings and semantic landmarks
- Modal dialogs use the native `<dialog>` element, Escape and backdrop closing
- Filter buttons use `aria-pressed`; the mobile menu updates `aria-expanded`
- Images have localized alt text and lazy loading below the fold
- Reduced-motion support
- `hreflang` alternates, canonical URLs, Open Graph/Twitter tags and JSON-LD
- `sitemap-index.xml` and `robots.txt` generated at build time

A few things worth checking after adding real content: alt text on photos,
contrast if you heavily edit a theme, and the social preview image.

---

## Troubleshooting

**The build says a product image is missing.**
The filename in `products.json` must match a file in `src/assets/products/`
exactly, including the extension.

**The build says a category does not exist.**
Add the category `id` to `src/data/categories.json` before using it.

**The build says a theme does not exist.**
The `theme` value in `src/config.ts` must match a CSS filename in
`src/styles/themes/` without `.css`.

**A latest-work photo does not appear.**
Check the file is in `src/assets/latest/`, uses a supported extension, and — if
it has a `latest.json` entry — that `file` matches the filename exactly.

**Whitespace looks tight in the page title or copy.**
The project uses `compressHTML: true`. Add explicit spaces in the string or
between elements where needed.

---

## Commands at a glance

```bash
npm run dev                # local development
npm run build              # production build
npm run preview            # preview dist/
npm run check              # type-check
npm run placeholder-images # regenerate sample photos
```
