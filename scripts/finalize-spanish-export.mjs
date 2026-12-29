/** Repair document languages in the static export without duplicating the Next layout.
 *  Preview /es pages are always noindex. Production links are reciprocal only
 *  when both rendered pages exist. Run after next build, before packing the export.
 */
import fs from 'node:fs/promises';
import path from 'node:path';

const launching = process.env.NEXT_PUBLIC_SPANISH_LAUNCH === '1';
const reviewing = process.env.NEXT_PUBLIC_SPANISH_REVIEW === '1';
const includeBlog = process.env.NEXT_PUBLIC_SPANISH_BLOG === '1';
if (launching && reviewing) throw new Error('Review and launch modes are mutually exclusive.');
if (!launching && !reviewing) process.exit(0);
const out = path.resolve('out');
const base = process.env.NEXT_PUBLIC_SITE_URL || 'https://greddys.com';
const url = (route) => new URL(route, base).href;
const esRoot = path.join(out, 'es');
async function walk(dir) {
  const entries = await fs.readdir(dir, {withFileTypes: true});
  return (await Promise.all(entries.map(e => e.isDirectory() ? walk(path.join(dir, e.name)) : path.join(dir, e.name)))).flat();
}
const pages = (await walk(esRoot)).filter(file => path.basename(file) === 'index.html');
const indexedRoutes = new Set((await fs.readFile(path.join(out, 'sitemap.xml'), 'utf8'))
  .match(/<loc>[^<]+<\/loc>/g)?.map(loc => new URL(loc.slice(5, -6)).pathname.replace(/\/$/, '') || '/') ?? []);
// Book storefront is Spanish-first and has its own /libros/en counterpart.
// Verify that alternate structure separately, leaving portfolio /es checks intact.
const bookRoutes = [...indexedRoutes].filter(route => /^\/libros(?:\/|$)/.test(route));
const allowedEnglish = new Set([...indexedRoutes].filter(route => !/^\/libros(?:\/|$)/.test(route)));
for (const route of bookRoutes) {
  const english = /^\/libros\/en(?:\/|$)/.test(route);
  const corresponding = english ? route.replace(/^\/libros\/en/, '/libros') : route.replace(/^\/libros/, '/libros/en');
  if (!bookRoutes.includes(corresponding)) throw new Error(`Missing book locale for ${route}`);
  const file = path.join(out, route.slice(1), 'index.html');
  let html = await fs.readFile(file, 'utf8');
  const expected = english ? 'en' : 'es';
  html = html.replace(/(<html\b[^>]*\blang=")[^"]+(")/, `$1${expected}$2`);
  if (!html.includes(`<html lang="${expected}"`) && !new RegExp(`<html\\b[^>]*\\blang="${expected}"`).test(html)) throw new Error(`Missing book document language for ${route}`);
  await fs.writeFile(file, html);
}
const localizedArticles = JSON.parse(await fs.readFile(path.resolve('content/additional-software-articles.json'), 'utf8'));
const translatedBlogPaths = new Set(['custom-software-development-fuengirola', 'this-year-i-want-to-be-human', ...localizedArticles.map(article => article.slug)].map(slug => '/blog/' + slug));
const englishArticleRoutes = new Map(localizedArticles.filter(article => article.spanishSlug).map(article => ['blog/'+article.spanishSlug,'blog/'+article.slug]));
englishArticleRoutes.set('blog/este-ano-quiero-ser-humana','blog/this-year-i-want-to-be-human');
const publicSpanish = [];
for (const file of pages) {
  const rel = path.relative(esRoot, path.dirname(file)).split(path.sep).filter(Boolean).join('/');
  const englishRel = englishArticleRoutes.get(rel) ?? rel;
  const enRoute = englishRel ? `/${englishRel}/` : '/';
  const esRoute = rel ? `/es/${rel}/` : '/es/';
  const key = enRoute.replace(/\/$/, '') || '/';
  if (!includeBlog && !translatedBlogPaths.has(key) && (key === '/blog' || key.startsWith('/blog/'))) throw new Error(`The Spanish blog is out of this release: ${esRoute}`);
  if (!allowedEnglish.has(key)) throw new Error(`Refusing Spanish export for a non-indexable route: ${esRoute}`);
  const english = path.join(out, englishRel, 'index.html');
  await fs.access(english);
  let html = await fs.readFile(file, 'utf8');
  html = html.replace(/(<html\b[^>]*\blang=")en(")/, '$1es$2');
  if (!/<html\b[^>]*\blang="es"/.test(html)) throw new Error(`Could not set document language for ${esRoute}`);
  if (reviewing && !html.includes('noindex')) throw new Error(`Missing noindex on preview ${esRoute}`);
  await fs.writeFile(file, html);
  publicSpanish.push({ english, enRoute, esRoute });
}
if (launching) {
  const covered = new Set(publicSpanish.map(x => x.enRoute.replace(/\/$/, '') || '/'));
  const missing = [...allowedEnglish].filter(route =>
    !covered.has(route) && (includeBlog || (route !== '/blog' && !route.startsWith('/blog/'))));
  if (missing.length) throw new Error(`Full Spanish launch stopped: ${missing.length} URLs are missing: ${missing.join(', ')}`);
  for (const { english, enRoute, esRoute } of publicSpanish) {
    const html = await fs.readFile(english, 'utf8');
    const links = `<link rel="alternate" hreflang="en" href="${url(enRoute)}"/><link rel="alternate" hreflang="es" href="${url(esRoute)}"/><link rel="alternate" hreflang="x-default" href="${url(enRoute)}"/>`;
    // The new article generates both hreflangs through its own metadata; do not duplicate them.
    if (!translatedBlogPaths.has(enRoute.replace(/\/$/, ''))) await fs.writeFile(english, html.replace('</head>', links + '</head>'));
  }
  const sitemap = path.join(out, 'sitemap.xml');
  const xml = await fs.readFile(sitemap, 'utf8');
  const spanishEntries = publicSpanish.map(({esRoute}) => `  <url><loc>${url(esRoute)}</loc></url>`).join('\n');
  await fs.writeFile(sitemap, xml.replace('</urlset>', `${spanishEntries}\n</urlset>`));
}
console.log(`Validated ${pages.length} Spanish documents against the public English sitemap.`);
