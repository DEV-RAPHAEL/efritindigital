import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { POSTS, PROJECTS, SERVICES, SITE } from '../src/content.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const outFile = path.join(rootDir, 'public', 'sitemap.xml');

const baseUrl = (SITE.siteUrl || 'https://efritindigital.co.uk').replace(/\/+$/, '');
const today = new Date().toISOString().slice(0, 10);

const xmlEscape = (value) =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

const staticRoutes = [
  { path: '/', changefreq: 'weekly', priority: '1.0' },
  { path: '/our-services', changefreq: 'monthly', priority: '0.9' },
  { path: '/calculator', changefreq: 'monthly', priority: '0.9' },
  { path: '/case-studies', changefreq: 'monthly', priority: '0.8' },
  { path: '/news', changefreq: 'weekly', priority: '0.8' },
  { path: '/about-us', changefreq: 'monthly', priority: '0.7' },
  { path: '/contact', changefreq: 'monthly', priority: '0.8' }
];

const serviceRoutes = SERVICES.map((svc) => ({
  path: `/our-services/${svc.slug}`,
  changefreq: 'monthly',
  priority: '0.9'
}));

const projectRoutes = PROJECTS.map((proj) => ({
  path: `/case-studies/${proj.slug}`,
  changefreq: 'monthly',
  priority: '0.8'
}));

const postRoutes = POSTS.map((post) => ({
  path: `/news/${post.slug}`,
  changefreq: 'monthly',
  priority: '0.7'
}));

const allRoutes = [...staticRoutes, ...serviceRoutes, ...projectRoutes, ...postRoutes];

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allRoutes
  .map(
    (entry) => `  <url>
    <loc>${xmlEscape(`${baseUrl}${entry.path}`)}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;

fs.writeFileSync(outFile, xml, 'utf8');
console.log(`Generated sitemap.xml with ${allRoutes.length} URLs at ${outFile}`);
