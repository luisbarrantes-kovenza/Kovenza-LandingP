import { defineConfig } from 'astro/config';

// `site` es obligatorio para SEO: de él salen la URL canónica, Open Graph,
// el sitemap y el JSON-LD. Debe coincidir con SITE_URL en src/consts.ts.
export default defineConfig({
  site: 'https://www.kovenza.com',
  compressHTML: true,
  // Una sola forma de URL en todo el sitio: sin barra final. Así la canónica, el
  // sitemap y el archivo generado apuntan exactamente a la misma URL y el
  // hosting no tiene que redirigir (/privacidad.html se sirve como /privacidad).
  trailingSlash: 'never',
  build: {
    format: 'file',
    // CSS en un solo archivo cuando conviene: menos requests de bloqueo de render.
    inlineStylesheets: 'auto',
  },
  server: {
    port: 6000,
    host: true,
  },
});
