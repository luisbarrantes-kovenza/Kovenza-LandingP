/**
 * Soporte y mantenimiento. Los 6 beneficios se emiten además como `Service`
 * dentro del OfferCatalog del JSON-LD.
 *
 * ⚠️ Nota de la guía de contenido: "Soporte 24/7" y "disponibilidad garantizada"
 * son promesas contractuales. Aquí se describe cobertura en horario extendido y
 * guardia fuera de horario solo para incidencias críticas, que es lo que un
 * equipo de este tamaño puede sostener. Si la cobertura real cambia, cambia esto.
 */

/**
 * Cada beneficio se resume en una línea. Antes eran tres viñetas por tarjeta:
 * se condensaron por decisión del cliente para que la columna de beneficios y
 * la foto de al lado tengan una altura parecida. El detalle completo va en la
 * propuesta del plan de soporte, no en la web.
 */
export interface Benefit {
  title: string;
  icon: string;
  text: string;
}

export const benefits: Benefit[] = [
  {
    title: 'Tiempos comprometidos',
    icon: 'M6 18v-4a10 10 0 0 1 20 0v4M6 18a3 3 0 0 0 3 3h1v-7H9a3 3 0 0 0-3 3zm20 0a3 3 0 0 1-3 3h-1v-7h1a3 3 0 0 1 3 3zM22 21v1a3 3 0 0 1-3 3h-3',
    text: 'Lunes a viernes en horario de oficina, con guardia para incidencias críticas y un tiempo de respuesta que queda por contrato.',
  },
  {
    title: 'Monitoreo continuo',
    icon: 'M4 6h24v15H4zm8 21h8m-4-6v6M8 14l4 4 5-7 4 5 3-3',
    text: 'Supervisión automática las 24 horas: nos enteramos de una caída antes que tus usuarios.',
  },
  {
    title: 'Rendimiento',
    icon: 'M16 25a11 11 0 1 1 11-11M16 16l7-5M16 16h.01',
    text: 'Revisión trimestral de la velocidad y ajustes para que las pantallas más pesadas sigan respondiendo.',
  },
  {
    title: 'Seguridad activa',
    icon: 'M16 4l11 4v9c0 6.5-4.6 10.4-11 12-6.4-1.6-11-5.5-11-12V8zM13 16h6v5h-6zm1-1.6V13a2 2 0 0 1 4 0v1.4',
    text: 'Actualizaciones al día, respaldos diarios con restauración probada y registro de quién entra a qué.',
  },
  {
    title: 'Mejoras continuas',
    icon: 'M5 26h22M9 22V15m6 7V9m6 13v-9M27 6l-7 7-4-4-7 7',
    text: 'Una bolsa mensual de horas para que el sistema evolucione con el negocio, y más capacidad cuando hace falta.',
  },
  {
    title: 'Reportes periódicos',
    icon: 'M8 4h12l6 6v18H8zm12 0v6h6M13 22v-4m5 4v-8m5 8v-5',
    text: 'Un informe con el uso, las incidencias resueltas y qué conviene atacar el mes siguiente.',
  },
];

/*
 * Los tres planes con precio y SLA que vivían aquí se eliminaron: no estaban en
 * uso y sus precios eran de muestra. Cuando definas los planes reales, decláralos
 * en este archivo y píntalos al final de `Maintenance.astro` — la guía de
 * contenido recomienda cerrar la sección con un rango de precio y un SLA por
 * escrito, siempre que sea uno que se pueda sostener por contrato.
 */
