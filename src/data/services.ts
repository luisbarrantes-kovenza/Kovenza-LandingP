/**
 * Catálogo de servicios. Se usa en la sección Servicios y en el `OfferCatalog`
 * del JSON-LD: una sola fuente evita que lo indexado deje de coincidir con lo
 * que el usuario ve en pantalla (Google retira los rich results cuando eso pasa).
 */

export interface Service {
  n: string;
  title: string;
  text: string;
  tags: string[];
  icon: string;
  featured?: boolean;
  /** Rango de precio real de referencia; la guía pide no esconder los precios. */
  priceFrom: string;
  timeline: string;
}

export const services: Service[] = [
  {
    n: '01',
    title: 'Páginas Web Corporativas',
    text: 'Sitios institucionales veloces y optimizados para SEO, con gestor de contenido para que tu equipo publique sin depender de nosotros.',
    tags: ['Astro / Next.js', 'SEO técnico', 'CMS'],
    icon: 'M4 7h24v18H4zm0 5h24M8 10h.01M11 10h.01M9 17h8M9 21h13',
    priceFrom: 'S/ 4,500',
    timeline: '4 a 6 semanas',
  },
  {
    n: '02',
    title: 'Aplicaciones Web',
    text: 'Plataformas SaaS y PWA con usuarios, roles, suscripciones y tiempo real. Arquitectura pensada para crecer sin reescribir todo.',
    tags: ['SaaS', 'PWA', 'Tiempo real'],
    icon: 'M16 4l10 6v12l-10 6-10-6V10zM6 10l10 6 10-6M16 16v12',
    priceFrom: 'S/ 18,000',
    timeline: '10 a 16 semanas',
  },
  {
    n: '03',
    title: 'Sistemas a Medida',
    text: 'ERP, CRM, control de inventarios, facturación electrónica e intranets. Digitalizamos el proceso tal como funciona en tu empresa.',
    tags: ['ERP / CRM', 'Facturación SUNAT', 'Reportería'],
    icon: 'M5 5h10v10H5zm12 0h10v6H17zM5 17h10v10H5zm12-4h10v14H17z',
    priceFrom: 'S/ 25,000',
    timeline: '14 a 24 semanas',
  },
  {
    n: '04',
    title: 'Landing Pages de Trading',
    text: 'Embudos para brokers, academias y servicios de señales: cotizaciones en vivo, calculadora de riesgo, captura de leads y tests A/B.',
    tags: ['Alta conversión', 'CRM / Webhooks', 'A/B testing'],
    icon: 'M4 26h24M7 20l6-7 5 4 9-12M22 5h6v6',
    featured: true,
    priceFrom: 'S/ 6,500',
    timeline: '3 a 6 semanas',
  },
  {
    n: '05',
    title: 'E-commerce y Pagos',
    text: 'Tiendas online con catálogo, cupones y despacho, integradas a Culqi, Niubiz, Izipay, Mercado Pago y pasarelas internacionales.',
    tags: ['Checkout', 'Pasarelas', 'Logística'],
    icon: 'M4 7h4l3 13h13l3-9H10M12 26a1.6 1.6 0 1 0 0-3.2 1.6 1.6 0 0 0 0 3.2m10 0a1.6 1.6 0 1 0 0-3.2 1.6 1.6 0 0 0 0 3.2',
    priceFrom: 'S/ 12,000',
    timeline: '7 a 12 semanas',
  },
  {
    n: '06',
    title: 'APIs, Cloud y Soporte',
    text: 'Integraciones entre sistemas, APIs documentadas, despliegue en AWS con CI/CD, monitoreo y soporte con SLA por escrito.',
    tags: ['REST / GraphQL', 'AWS · CI/CD', 'SLA por contrato'],
    icon: 'M10 20a6 6 0 0 1 1-11.9A8 8 0 0 1 26 12a5 5 0 0 1-1 9.9M16 15v11m0 0-4-4m4 4 4-4',
    priceFrom: 'S/ 890 / mes',
    timeline: 'Continuo',
  },
];
