/**
 * Soporte y mantenimiento. Los 6 beneficios se emiten además como `Service`
 * dentro del OfferCatalog del JSON-LD.
 *
 * ⚠️ Nota de la guía de contenido: "Soporte 24/7" y "disponibilidad garantizada"
 * son promesas contractuales. Aquí se describe cobertura en horario extendido y
 * guardia fuera de horario solo para incidencias críticas, que es lo que un
 * equipo de este tamaño puede sostener. Si la cobertura real cambia, cambia esto.
 */

export interface Benefit {
  title: string;
  icon: string;
  bullets: string[];
}

export const benefits: Benefit[] = [
  {
    title: 'Soporte con SLA',
    icon: 'M6 18v-4a10 10 0 0 1 20 0v4M6 18a3 3 0 0 0 3 3h1v-7H9a3 3 0 0 0-3 3zm20 0a3 3 0 0 1-3 3h-1v-7h1a3 3 0 0 1 3 3zM22 21v1a3 3 0 0 1-3 3h-3',
    bullets: [
      'Horario extendido de lunes a sábado',
      'Guardia fuera de horario para incidencias críticas',
      'Tiempo de respuesta comprometido por contrato',
    ],
  },
  {
    title: 'Monitoreo continuo',
    icon: 'M4 6h24v15H4zm8 21h8m-4-6v6M8 14l4 4 5-7 4 5 3-3',
    bullets: [
      'Supervisión automática las 24 horas',
      'Alertas ante caídas o degradación',
      'Detección temprana antes del reclamo del usuario',
    ],
  },
  {
    title: 'Rendimiento óptimo',
    icon: 'M16 25a11 11 0 1 1 11-11M16 16l7-5M16 16h.01',
    bullets: [
      'Optimización de consultas y recursos',
      'Revisión trimestral de Core Web Vitals',
      'Experiencia fluida a medida que crece el uso',
    ],
  },
  {
    title: 'Seguridad activa',
    icon: 'M16 4l11 4v9c0 6.5-4.6 10.4-11 12-6.4-1.6-11-5.5-11-12V8zM13 16h6v5h-6zm1-1.6V13a2 2 0 0 1 4 0v1.4',
    bullets: [
      'Parches y actualizaciones de dependencias',
      'Respaldos diarios con restauración probada',
      'Control de accesos y registro de auditoría',
    ],
  },
  {
    title: 'Mejoras continuas',
    icon: 'M5 26h22M9 22V15m6 7V9m6 13v-9M27 6l-7 7-4-4-7 7',
    bullets: [
      'Bolsa mensual de horas para nuevas funciones',
      'Evolución del sistema junto al negocio',
      'Escalamiento de infraestructura cuando toca',
    ],
  },
  {
    title: 'Reportes periódicos',
    icon: 'M8 4h12l6 6v18H8zm12 0v6h6M13 22v-4m5 4v-8m5 8v-5',
    bullets: [
      'Informe con uso, rendimiento y disponibilidad',
      'Incidencias del periodo y cómo se resolvieron',
      'Recomendaciones priorizadas para el siguiente mes',
    ],
  },
];

/**
 * ⚠️ Sin uso: la sección de planes con SLA se retiró de Maintenance.astro por
 * decisión del cliente (nada de precios ni planes en la landing). Se conserva
 * el dato por si se reincorpora; bórralo si no se va a usar.
 */
export interface Plan {
  name: string;
  price: string;
  period: string;
  summary: string;
  sla: string;
  includes: string[];
  featured?: boolean;
}

export const plans: Plan[] = [
  {
    name: 'Básico',
    price: 'S/ 890',
    period: 'al mes',
    summary: 'Para sitios y landings que necesitan seguir en pie sin sobresaltos.',
    sla: 'Respuesta en 24 h hábiles · crítico en 8 h',
    includes: [
      'Monitoreo de disponibilidad 24/7',
      'Respaldos diarios',
      'Parches de seguridad',
      '4 horas de cambios al mes',
      'Reporte mensual',
    ],
  },
  {
    name: 'Profesional',
    price: 'S/ 2,400',
    period: 'al mes',
    summary: 'Para apps y sistemas con usuarios trabajando todos los días.',
    sla: 'Respuesta en 8 h hábiles · crítico en 2 h',
    includes: [
      'Todo lo del plan Básico',
      'Guardia fuera de horario para incidencias críticas',
      'Monitoreo de rendimiento y errores',
      '16 horas de mejoras al mes',
      'Reporte quincenal y reunión mensual',
    ],
    featured: true,
  },
  {
    name: 'Enterprise',
    price: 'Desde S/ 6,000',
    period: 'al mes',
    summary: 'Para operaciones donde una hora caído se traduce en dinero.',
    sla: 'Respuesta en 2 h · crítico en 30 min, 7 días',
    includes: [
      'Todo lo del plan Profesional',
      'Cobertura los 7 días de la semana',
      'Ambiente de contingencia y plan de recuperación',
      'Bolsa de horas a medida',
      'Líder técnico asignado',
    ],
  },
];
