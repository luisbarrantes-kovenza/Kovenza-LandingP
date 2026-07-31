/**
 * Fuente única de verdad para SEO, datos estructurados, sitemap y robots.
 *
 * Los datos del negocio salen del bloque «COMPLETAR» de
 * `prompt-web-agencia-astro.md` (raíz del proyecto). Ese archivo manda: si algo
 * cambia allí, cambia aquí.
 *
 * ⚠️ CONVENCIÓN DE PENDIENTES: todo valor que aún no es real se escribe con
 * XXXX, igual que en el prompt. El helper `pendiente()` los detecta, y con eso:
 *   1. el JSON-LD omite el dato en lugar de publicar un RUC o un teléfono falso;
 *   2. el sitio no pinta enlaces `tel:` ni `wa.me` rotos;
 *   3. `npm run build` avisa por consola de lo que falta.
 * Nunca sustituyas un XXXX por un valor «de relleno» para que se vea completo.
 */

/** Dominio final, sin barra al final. Debe coincidir con `site` en astro.config.mjs. */
export const SITE_URL = 'https://kovenza.pe';

export const SITE = {
  /** ≤ 60 caracteres para que Google no lo trunque en resultados. */
  title: 'Software a medida, IA y ERP para empresas | Kovenza',
  /** 150–160 caracteres, con propuesta de valor + llamada a la acción. */
  description:
    'Desarrollamos software a medida, automatización con IA, infraestructura y ERP para empresas en Perú y LATAM. Diagnóstico sin costo y propuesta con precio cerrado.',
  name: 'Kovenza',
  lang: 'es-PE',
  locale: 'es_PE',
  /**
   * Imagen para compartir: 1200×630 px, JPG o PNG (Meta y X no renderizan SVG).
   * Se genera con `npm run og`. Sustitúyela por la pieza del diseñador.
   */
  ogImage: '/og-image.png',
  ogImageAlt:
    'Kovenza — software a medida, automatización con IA, infraestructura y ERP para empresas en Perú',
  /** Debe coincidir con `--paper` de global.css: es el color de la barra del navegador. */
  themeColor: '#1c1640',
} as const;

/**
 * `true` cuando el dato sigue siendo un placeholder del prompt (contiene XXX) o
 * está vacío. Se usa para no publicar datos falsos ni enlaces rotos.
 */
export const pendiente = (valor?: string | null): boolean =>
  !valor || /X{3,}/i.test(valor);

/**
 * Identidad legal y de contacto. Valores tomados del prompt:
 *   MARCA        → Kovenza
 *   RAZÓN SOCIAL → Castro Capital Group S.A.C.
 *   EMAIL        → hola@kovenza.pe
 *   CIUDAD/PAÍS  → Lima, Perú
 *
 * ⚠️ RUC, WhatsApp y teléfono siguen pendientes en el prompt. Hasta que existan,
 * el sitio los oculta en lugar de inventarlos.
 */
export const BUSINESS = {
  legalName: 'Castro Capital Group S.A.C.',
  taxId: '20XXXXXXXXX',
  email: 'hola@kovenza.pe',
  /** Formato E.164: obligatorio para que Google lo interprete bien. */
  phone: '+51XXXXXXXXX',
  phoneDisplay: '+51 XXX XXX XXX',
  /** E.164 sin «+», sin espacios y sin guiones: es lo que espera wa.me. */
  whatsappE164: '51XXXXXXXXX',
  /**
   * Sin dirección de calle mientras no haya oficina que declarar: una dirección
   * inventada rompe el NAP con Google Business Profile y es peor que no tenerla.
   */
  address: {
    city: 'Lima',
    region: 'Lima',
    countryCode: 'PE',
  },
  openingHours: 'Mo-Fr 09:00-19:00',
  openingHoursDisplay: 'Lunes a viernes · 9:00 a 19:00 (GMT-5)',
  /** MERCADOS OBJETIVO del prompt: Perú y LATAM (EE.UU. se evalúa después). */
  areaServed: [
    { type: 'Country', name: 'Perú' },
    { type: 'Place', name: 'América Latina' },
  ],
} as const;

/**
 * Mensaje precargado del botón de WhatsApp. Se deja la frase abierta a propósito:
 * que el usuario complete sube la tasa de respuesta.
 */
export const WHATSAPP_MENSAJE = 'Hola Kovenza, vi su web. Necesito: ';

/** Enlace de WhatsApp, o `null` si el número aún no está configurado. */
export const whatsappUrl = (mensaje: string = WHATSAPP_MENSAJE): string | null =>
  pendiente(BUSINESS.whatsappE164)
    ? null
    : `https://wa.me/${BUSINESS.whatsappE164}?text=${encodeURIComponent(mensaje)}`;

/**
 * Perfiles sociales reales. Alimentan `sameAs` del JSON-LD, que es lo que
 * permite a Google enlazar la marca con sus perfiles verificados.
 *
 * ⚠️ Vacío a propósito: los perfiles que había aquí no existen y un `sameAs` a
 * una URL rota resta confianza. Añade solo los que estén publicados y activos:
 *   { name: 'LinkedIn', url: 'https://www.linkedin.com/company/...' }
 */
export const SOCIALS: readonly { name: string; url: string }[] = [];

/** Secciones de la landing (one-page). Se usan en nav, footer y enlazado interno. */
export const SECTIONS = {
  inicio: '#inicio',
  nosotros: '#nosotros',
  servicios: '#servicios',
  proyectos: '#proyectos',
  proceso: '#proceso',
  portal: '#portal',
  clientes: '#clientes',
  mantenimiento: '#mantenimiento',
  faq: '#faq',
  contacto: '#contacto',
} as const;

export const LEGAL = {
  privacidad: '/privacidad',
  terminos: '/terminos',
} as const;

/**
 * Aviso en consola durante `npm run dev` y `npm run build`. No rompe la
 * compilación —el sitio debe poder verse— pero deja constancia de lo que falta.
 */
const faltantes = [
  ['RUC', BUSINESS.taxId],
  ['WhatsApp', BUSINESS.whatsappE164],
  ['Teléfono', BUSINESS.phone],
].filter(([, valor]) => pendiente(valor));

if (faltantes.length) {
  console.warn(
    `\n⚠️  Kovenza — datos pendientes en src/consts.ts: ${faltantes
      .map(([campo]) => campo)
      .join(', ')}. Se ocultan del sitio y del JSON-LD hasta que sean reales.\n`
  );
}
