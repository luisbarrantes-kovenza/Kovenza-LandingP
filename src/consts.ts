/**
 * Fuente única de verdad para SEO, datos estructurados, sitemap y robots.
 *
 * ⚠️ ANTES DE PUBLICAR: reemplaza SITE_URL y los datos de BUSINESS por los reales.
 * De SITE_URL dependen la URL canónica, Open Graph, el sitemap y el JSON-LD;
 * si queda mal, Google indexará URLs que no existen.
 */

/** Dominio final, sin barra al final. Debe coincidir con `site` en astro.config.mjs. */
export const SITE_URL = 'https://www.kovenza.com';

export const SITE = {
  /** ≤ 60 caracteres para que Google no lo trunque en resultados. */
  title: 'Desarrollo de Software a Medida y Apps Web | Kovenza',
  /** 150–160 caracteres, con propuesta de valor + llamada a la acción. */
  description:
    'Fábrica de software en Lima: sistemas a medida, apps web y landing pages de trading. Propuesta con precio cerrado en 72 h y soporte incluido. Escríbenos.',
  name: 'Kovenza',
  lang: 'es-PE',
  locale: 'es_PE',
  /**
   * Imagen para compartir: 1200×630 px, JPG o PNG (Meta y X no renderizan SVG).
   * Se genera con `npm run og`. Sustitúyela por la pieza del diseñador.
   */
  ogImage: '/og-image.png',
  ogImageAlt:
    'Kovenza — desarrollo de software a medida, apps web y sistemas para empresas en Perú',
  themeColor: '#0f153a',
} as const;

/**
 * ⚠️ Datos de muestra. Sustituir por los reales antes de publicar: el RUC, la
 * dirección y el teléfono alimentan el JSON-LD de negocio local y deben ser
 * idénticos a los de Google Business Profile (NAP consistente).
 */
export const BUSINESS = {
  legalName: 'Kovenza S.A.C.',
  taxId: '20601234567',
  foundingDate: '2018',
  yearsActive: 8,
  email: 'hola@kovenza.com',
  /** Formato E.164: obligatorio para que Google lo interprete bien. */
  phone: '+51987654321',
  phoneDisplay: '+51 987 654 321',
  whatsapp: 'https://wa.me/51987654321',
  address: {
    street: 'Av. Javier Prado Este 1234, of. 802',
    district: 'San Isidro',
    city: 'Lima',
    region: 'Lima',
    postalCode: '15046',
    countryCode: 'PE',
  },
  geo: { lat: -12.0931, lng: -77.0465 },
  openingHours: 'Mo-Fr 09:00-19:00',
  openingHoursDisplay: 'Lunes a viernes · 9:00 a 19:00 (GMT-5)',
  areaServed: ['Perú', 'Chile', 'Colombia', 'México'],
} as const;

/**
 * Métricas de agencia. Números específicos y verificables: la guía de contenido
 * es explícita en que "347 proyectos" genera más confianza que "+300 proyectos".
 * ⚠️ Mantener sincronizados con la realidad; son revisables por el cliente.
 */
export const METRICS = {
  projects: 347,
  clients: 182,
  retention: 84,
  uptime: '99.94%',
  satisfaction: '4.8',
  reviews: 182,
  /** Disponibilidad real para nuevos proyectos (crea urgencia honesta). */
  availability: 'Setiembre 2026',
  openSlots: 2,
} as const;

/**
 * Perfiles sociales reales. Alimentan `sameAs` del JSON-LD, que es lo que
 * permite a Google enlazar la marca con sus perfiles verificados.
 * ⚠️ Borra los que no existan: un `sameAs` a una URL rota resta confianza.
 */
export const SOCIALS = [
  { name: 'LinkedIn', url: 'https://www.linkedin.com/company/kovenza' },
  { name: 'GitHub', url: 'https://github.com/kovenza' },
  { name: 'Instagram', url: 'https://www.instagram.com/kovenza' },
] as const;

/** Secciones de la landing (one-page). Se usan en nav, footer y enlazado interno. */
export const SECTIONS = {
  inicio: '#inicio',
  nosotros: '#nosotros',
  servicios: '#servicios',
  proyectos: '#proyectos',
  galeria: '#galeria',
  proceso: '#proceso',
  portal: '#portal',
  clientes: '#clientes',
  mantenimiento: '#mantenimiento',
  equipo: '#equipo',
  faq: '#faq',
  contacto: '#contacto',
} as const;

export const LEGAL = {
  privacidad: '/privacidad',
  terminos: '/terminos',
} as const;
