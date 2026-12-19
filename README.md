# Diteck-style React SPA (Sanity + cPanel)

Vite + React clone of the Diteck demo homepage and top-level pages. Build locally, then upload the generated `dist/` folder to cPanel. No Node runs on the server.

## Pages

`/`, `/about-us`, `/our-services`, `/our-services/web-design-development`, `/our-services/digital-marketing`, `/our-services/data-analysis`, `/case-studies`, `/news`, `/contact`. Clean URLs are handled by `public/.htaccess`, which Vite copies into `dist/`. If you install in a subfolder instead of the domain root, adjust `RewriteBase` in `dist/.htaccess` and the asset paths.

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

1. Copy `sanity/schemaTypes.js` into your Studio's `schemaTypes` folder and register `routePage` and `sectionTypes` in `sanity.config.ts`.
2. Create `routePage` documents with these slugs: `home`, `about-us`, `our-services`, `web-design-development`, `digital-marketing`, `data-analysis`, `case-studies-01`, `blog`, `contact`. Use `src/content.js` as the field/section reference. A section's `type` selects its renderer; titles can use `|` for line breaks.
3. Put your project id and dataset in `src/config.js`, then rebuild. Leave `projectId` empty to keep the bundled demo content.
4. In Sanity Manage → API → CORS Origins, add your live domain (and `http://localhost:5173` for local testing). The browser reads the public query endpoint; no token is needed for public content.

The site starts with bundled content and silently keeps it if the Sanity fetch fails. Navigation, footer and contact details are code-level in `src/content.js`, not Sanity-managed.

## Notes

`reference/Home/` holds screenshots of the original design used to align the header, hero, service accordion, stats, projects, testimonials, posts and footer. They are documentation only and are not uploaded to cPanel.

Motions are CSS/IntersectionObserver based: scroll-reveal variants (up/left/right/scale), staggered cards, floating hero shapes and animated stat counters. All motion respects `prefers-reduced-motion`.

The contact and newsletter forms are visual only — connect them to Formspree, PHP, or your own endpoint to receive submissions.

Images are copies of the ThemeForest demo assets for local development. They are demo placeholders: replace them with licensed images before launch.
