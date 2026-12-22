# Diteck-style React SPA (Sanity + cPanel)

Vite + React clone of the Diteck demo homepage and top-level pages. Build locally, then upload the generated `dist/` folder to cPanel. No Node runs on the server.

## Pages

`/`, `/about-us`, `/our-services`, `/our-services/:slug`, `/case-studies`, `/case-studies/:slug`, `/news`, `/news/:slug`, `/contact`, and self-hosted Sanity Studio at `/admin`. Clean URLs and `/admin/*` routing are handled by `public/_redirects` (Netlify) and `public/.htaccess` (Apache/cPanel), which Vite copies into `dist/`. If you install in a subfolder instead of the domain root, adjust `RewriteBase` in `dist/.htaccess` and the asset paths.

## Run locally

```bash
npm install
npm run dev
```

On Windows, if PowerShell blocks `npm.ps1`, use `& 'C:\Program Files\nodejs\npm.cmd' install` and the same form for other npm commands.

## Build for cPanel

```bash
npm run build
```

Upload the contents of `dist/` to `public_html` (or the target folder) with File Manager or FTP. Keep `.htaccess` — it is a hidden file, so enable “show hidden files” if needed. HTTPS is recommended.

## Connect Sanity

Sanity is configured in `studio/` for project `jttowcg7` (`production` dataset) with `basePath: '/admin'` and wired in [src/config.js](src/config.js).

- **Self-hosted Studio (`/admin`):** `npm run build` builds the React app into `dist/` and builds Sanity Studio into `dist/admin/` via [scripts/build-studio.mjs](scripts/build-studio.mjs) (configured in [netlify.toml](netlify.toml) with `NODE_VERSION = "22"`).
- **Run Studio locally:** `cd studio && npm install && npm run dev` (serves at `http://localhost:3333/admin`)
- **Re-seed initial content:** `cd studio && npm run seed`
- **Schemas:** Defined in [sanity/schemaTypes.js](sanity/schemaTypes.js) and imported into [studio/sanity.config.js](studio/sanity.config.js):
  - `siteSettings`: Logo, brand tagline, navigation, footer links/CTA, address, email, phone, socials, and optional form endpoints.
  - `service`: Create/edit services (drives Home, `/our-services`, header dropdown, and `/our-services/:slug` inner pages automatically).
  - `post`: Create/edit blog posts with rich Portable Text body (drives `/news` and `/news/:slug`).
  - `project`: Create/edit case studies (drives Home, `/case-studies`, and `/case-studies/:slug`).
  - `faqItem`: Manage FAQs shown on Home.
  - `testimonial`: Manage client testimonials.
  - `routePage`: Page-level copy/sections for `home`, `about-us`, `our-services`, `case-studies-01`, `blog`, and `contact`.

In Sanity Manage → API → CORS Origins, add any custom production domain with **Allow credentials** enabled (needed for logging into self-hosted `/admin`). `https://*.netlify.app`, `http://localhost:5173`, `http://localhost:4173`, and `http://localhost:3333` are already configured with credentials enabled. Leave `projectId` empty in `src/config.js` to use only the bundled fallback content in `src/content.js`.

## Notes

`reference/Home/` holds screenshots of the original design used to align the header, hero, service accordion, stats, projects, testimonials, posts and footer. They are documentation only and are not uploaded to cPanel.

Motions are CSS/IntersectionObserver based: scroll-reveal variants (up/left/right/scale), staggered cards, floating hero shapes and animated stat counters. All motion respects `prefers-reduced-motion`.

The contact and quote calculator forms automatically try `/contact.php` (PHP `mail()` for cPanel/Apache hosting), then Netlify Forms (`quote-request` in `index.html`) when deployed on Netlify, or `SANITY` `siteSettings.contactFormEndpoint` if configured, falling back to `mailto:` locally.

Images are copies of the ThemeForest demo assets for local development. They are demo placeholders: replace them with licensed images before launch.
