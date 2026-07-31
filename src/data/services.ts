/**
 * Catálogo de servicios. Se usa en la sección Servicios y en el `OfferCatalog`
 * del JSON-LD: una sola fuente evita que lo indexado deje de coincidir con lo
 * que el usuario ve en pantalla (Google retira los rich results cuando eso pasa).
 *
 * Los cuatro primeros salen del bloque «COMPLETAR» de
 * `prompt-web-agencia-astro.md`: software a medida, automatización con IA,
 * infraestructura y ERP. El quinto —aplicaciones móviles— lo añadió el cliente
 * después. Cada uno ataca una intención de búsqueda distinta y no canibaliza a
 * los demás.
 *
 * ⚠️ SIN JERGA. Por decisión del cliente, en la web no se nombran lenguajes,
 * frameworks ni herramientas: solo lo que el servicio resuelve. Los términos que
 * sí se usan son los que el comprador conoce (ERP, IA, SEO, facturación SUNAT).
 *
 * ⚠️ PRECIOS PENDIENTES. `priceFrom` está sin definir a propósito: los rangos
 * anteriores eran inventados. La guía de contenido pide mostrar rangos —esconder
 * el precio resta confianza—, así que en cuanto tengas los tuyos, complétalos y
 * la tarjeta los pinta sola.
 */

export interface Service {
  n: string;
  title: string;
  text: string;
  tags: string[];
  icon: string;
  featured?: boolean;
  /** Rango de precio real de referencia. Si falta, la tarjeta no lo muestra. */
  priceFrom?: string;
  timeline: string;
}

export const services: Service[] = [
  {
    n: '01',
    title: 'Software a Medida',
    text: 'Plataformas, portales y sistemas internos construidos alrededor de tu proceso y pensados para crecer.',
    tags: ['Plataformas web', 'Portales de clientes', 'Integraciones'],
    icon: 'M16 4l10 6v12l-10 6-10-6V10zM6 10l10 6 10-6M16 16v12',
    featured: true,
    timeline: '8 a 16 semanas',
  },
  {
    n: '02',
    title: 'Automatización con IA',
    text: 'Asistentes que se hacen cargo del trabajo repetitivo: clasificar documentos, extraer datos y conectar sistemas.',
    tags: ['Lectura de documentos', 'Respuestas automáticas', 'Conexión entre sistemas'],
    icon: 'M12 12h8v8h-8zM7 7h18v18H7zM13 3v4M19 3v4M13 25v4M19 25v4M3 13h4M3 19h4M25 13h4M25 19h4',
    timeline: '4 a 10 semanas',
  },
  {
    n: '03',
    title: 'Infraestructura y Operación',
    text: 'Publicar sin cortar el servicio, monitoreo que avisa antes que tus usuarios y respaldos que se prueban de verdad.',
    tags: ['Publicación sin cortes', 'Monitoreo con alertas', 'Respaldos probados'],
    icon: 'M5 6h22v7H5zm0 13h22v7H5zM9 9.5h.01M9 22.5h.01M14 9.5h6M14 22.5h6',
    timeline: 'Desde 3 semanas · continuo',
  },
  {
    n: '04',
    title: 'Aplicaciones Móviles',
    text: 'Apps para Android y iPhone conectadas a tu sistema: pedidos, reparto, inventario o atención en la calle, incluso sin señal.',
    tags: ['Android y iPhone', 'Trabajo sin señal', 'Notificaciones'],
    icon: 'M11 3h10a2 2 0 0 1 2 2v22a2 2 0 0 1-2 2H11a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM14 6.5h4M16 24.5h.01',
    timeline: '8 a 14 semanas',
  },
  {
    n: '05',
    title: 'ERP y Sistemas de Gestión',
    text: 'Inventarios, compras, facturación electrónica y reportería en un solo sistema, con tu data histórica migrada.',
    tags: ['Inventarios', 'Facturación SUNAT', 'Reportería'],
    icon: 'M5 5h10v10H5zm12 0h10v6H17zM5 17h10v10H5zm12-4h10v14H17z',
    timeline: '14 a 24 semanas',
  },
];
