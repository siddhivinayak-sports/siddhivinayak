import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const serverEntryPath = path.join(distDir, 'server', 'entry-server.js');

const SITE_URL = 'https://siddhivinayaksports.in';

const ROUTES = [
  { path: '/', priority: '1.0', changefreq: 'weekly', inSitemap: true },
  { path: '/products/', priority: '0.9', changefreq: 'weekly', inSitemap: true },
  { path: '/checkout/', priority: '0.5', changefreq: 'monthly', inSitemap: false },
  { path: '/about-us/', priority: '0.7', changefreq: 'monthly', inSitemap: true },
  { path: '/contact-us/', priority: '0.8', changefreq: 'monthly', inSitemap: true },
];

async function prerender() {
  const template = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8');
  const { render } = await import(pathToFileURL(serverEntryPath).href);

  // Prerender all indexable routes
  for (const route of ROUTES) {
    const { html, head } = render(route.path);
    const pageHtml = template
      .replace('<!--app-head-->', head)
      .replace('<!--app-html-->', html);

    const outPath =
      route.path === '/'
        ? path.join(distDir, 'index.html')
        : path.join(distDir, route.path.replace(/^\/|\/$/g, ''), 'index.html');

    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, pageHtml, 'utf-8');
    console.log(`Prerendered: ${route.path} -> ${path.relative(rootDir, outPath)}`);
  }

  // Prerender 404.html
  const notFound = render('/404');
  const notFoundHtml = template
    .replace('<!--app-head-->', notFound.head)
    .replace('<!--app-html-->', notFound.html);
  fs.writeFileSync(path.join(distDir, '404.html'), notFoundHtml, 'utf-8');
  console.log('Prerendered: /404 -> dist/404.html');

  // Generate sitemap.xml
  const today = new Date().toISOString().split('T')[0];
  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${ROUTES.filter((r) => r.inSitemap)
  .map(
    (r) => `  <url>
    <loc>${SITE_URL}${r.path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf-8');
  console.log('Generated: dist/sitemap.xml');

  // Generate robots.txt
  const robotsTxt = `User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`;
  fs.writeFileSync(path.join(distDir, 'robots.txt'), robotsTxt, 'utf-8');
  console.log('Generated: dist/robots.txt');

  // Clean up temporary SSR build folder
  fs.rmSync(path.join(distDir, 'server'), { recursive: true, force: true });
}

prerender().catch((err) => {
  console.error(err);
  process.exit(1);
});
