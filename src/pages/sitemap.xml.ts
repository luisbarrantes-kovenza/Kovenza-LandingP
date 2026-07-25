import type { APIRoute } from 'astro';
import { SITE_URL } from '../consts';

/**
 * Sitemap generado en build como /sitemap.xml.
 *
 * Solo se listan URLs que devuelven 200 y son indexables: nunca una con noindex,
 * porque es una señal contradictoria para Google. Si más adelante se añaden rutas
 * (blog, casos de éxito por URL propia), instala @astrojs/sitemap en lugar de
 * mantener esta lista a mano.
 *
 * `lastmod` sale de la fecha de despliegue. Cuando existan páginas con contenido
 * que cambie a distinto ritmo, dale a cada una su propia fecha real.
 */
const pages = [
  { path: '/', changefreq: 'monthly', priority: '1.0' },
  { path: '/privacidad', changefreq: 'yearly', priority: '0.3' },
  { path: '/terminos', changefreq: 'yearly', priority: '0.3' },
];

export const GET: APIRoute = () => {
  const lastmod = new Date().toISOString().split('T')[0];

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages
  .map(
    (page) => `  <url>
    <loc>${new URL(page.path, SITE_URL).href}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;

  return new Response(body, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
