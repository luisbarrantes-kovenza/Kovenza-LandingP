import type { APIRoute } from 'astro';
import { SITE_URL } from '../consts';

/**
 * Se genera en build como /robots.txt. Al leer SITE_URL desde consts.ts, el
 * enlace al sitemap nunca se desincroniza del dominio real.
 *
 * No se bloquea /_astro/: si Google no puede descargar el CSS y el JS, no puede
 * renderizar la página y la penaliza.
 */
export const GET: APIRoute = () =>
  new Response(
    `# https://www.robotstxt.org/robotstxt.html
User-agent: *
Allow: /

# Rastreadores de IA (quita las líneas que no quieras permitir)
User-agent: GPTBot
Allow: /

User-agent: ClaudeBot
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`,
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } }
  );
