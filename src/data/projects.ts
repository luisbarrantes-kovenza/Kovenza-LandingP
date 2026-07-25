/**
 * Casos de estudio. Fuente única para la grilla filtrable (Projects), la galería
 * en arco con modal (Gallery) y el `ItemList` del JSON-LD.
 *
 * Cada caso sigue el formato Problema → Solución → Resultado con al menos una
 * métrica dura, que es lo que convierte un portafolio en prueba de capacidad.
 *
 * IMÁGENES: `cover` y `shots[].src` son opcionales. Si faltan, la tarjeta y el
 * modal dibujan un placeholder con la leyenda de la pantalla y siguen siendo
 * clickeables. Para usar capturas reales, colócalas en `public/proyectos/<slug>/`
 * y apunta las rutas aquí (por ejemplo `/proyectos/blacktrack/login.webp`).
 */

export type ProjectFilter = 'web' | 'apps' | 'sistemas' | 'trading';

export interface Shot {
  caption: string;
  src?: string;
  width?: number;
  height?: number;
}

export interface Project {
  slug: string;
  name: string;
  /** Etiqueta visible de categoría. */
  category: string;
  filter: ProjectFilter;
  tagline: string;
  accent: string;
  /** Miniatura del grid: chart | panel | app | site. */
  kind: 'chart' | 'panel' | 'app' | 'site';
  cover?: string;
  year: string;
  duration: string;
  team: string;
  client: string;
  status: string;
  /** Caso de estudio: los tres bloques que pide la guía de contenido. */
  problem: string;
  solution: string;
  outcome: string;
  /** Métrica destacada que se muestra en la tarjeta del grid. */
  headline: string;
  results: { value: string; label: string }[];
  features: string[];
  stack: string[];
  shots: Shot[];
}

export const projects: Project[] = [
  {
    slug: 'blacktrack',
    name: 'BlackTrack',
    category: 'App web de trading',
    filter: 'trading',
    tagline: 'Plataforma de trading con señales en vivo, comunidad y planes de suscripción.',
    accent: '#844cad',
    kind: 'chart',
    year: '2026',
    duration: '16 semanas',
    team: '5 personas · 2 front, 2 back, 1 diseño de producto',
    client: 'BlackTrack S.A.C. · Lima',
    status: 'En producción · soporte mensual activo',
    problem:
      'Las señales se publicaban en un grupo de Telegram con 4,000 miembros. Se perdían entre mensajes, nadie podía medir el rendimiento real y el cobro de las membresías era manual: transferencias sueltas que el equipo conciliaba a mano cada mes.',
    solution:
      'Construimos una aplicación web con cuentas de usuario, salas de comunidad moderadas y un motor de señales en tiempo real por WebSockets. El acceso se segmenta por plan: el gratuito ve señales con retraso, el pro las recibe al instante y el de mentoría suma sesiones en vivo y journal de operaciones. El cobro es recurrente, con reintentos automáticos y recuperación de pagos fallidos.',
    outcome:
      'La comunidad migró completa en seis semanas y el cobro dejó de ser manual. Hoy la operación de membresías se administra sola y el equipo dedica ese tiempo a producir contenido.',
    headline: '+218% de usuarios registrados en 6 meses',
    results: [
      { value: '+218%', label: 'usuarios registrados en 6 meses' },
      { value: '9.4%', label: 'conversión a plan de pago' },
      { value: '118 ms', label: 'latencia media de las señales' },
    ],
    features: [
      'Login y registro con verificación en dos pasos',
      'Dashboard de señales en tiempo real',
      'Journal de operaciones con curva de equity',
      'Análisis con IA sobre cada operación registrada',
      'Salas de comunidad con moderación y roles',
      'Planes de suscripción con cobro recurrente',
      'Calculadora de riesgo y tamaño de posición',
      'Panel de administración y métricas',
    ],
    stack: ['Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Redis', 'WebSockets', 'Stripe', 'AWS'],
    cover: '/proyectos/blacktrack/dashboard.webp',
    shots: [
      {
        caption: 'Dashboard con curva de equity y métricas del mes',
        src: '/proyectos/blacktrack/dashboard.webp',
        width: 1440,
        height: 742,
      },
      {
        caption: 'Análisis con IA y puntaje de disciplina',
        src: '/proyectos/blacktrack/analisis-ia.webp',
        width: 1440,
        height: 743,
      },
      {
        caption: 'Sala de comunidad con feed, ranking y chats',
        src: '/proyectos/blacktrack/comunidad.webp',
        width: 1440,
        height: 743,
      },
      { caption: 'Login y registro con 2FA' },
      { caption: 'Planes y checkout recurrente' },
      { caption: 'Panel de administración' },
    ],
  },
  {
    slug: 'vertex-markets',
    name: 'Vertex Markets',
    category: 'Landing de trading',
    filter: 'trading',
    tagline: 'Embudo de captación para bróker con cotizaciones en vivo y tests A/B.',
    accent: '#5f3f96',
    kind: 'chart',
    year: '2025',
    duration: '5 semanas',
    team: '3 personas · 1 front, 1 diseño, 1 growth',
    client: 'Vertex Markets · Panamá',
    status: 'En producción',
    problem:
      'Invertían en campañas pagadas que aterrizaban en una página genérica de seis segundos de carga. El formulario pedía nueve datos de golpe y el equipo comercial recibía los leads al día siguiente por correo, cuando ya estaban fríos.',
    solution:
      'Rehicimos el embudo completo: una landing por tipo de campaña, formulario progresivo de tres pasos y envío del lead al CRM por webhook en el momento. Sumamos cotizaciones de mercado en vivo, calculadora de riesgo y una plataforma de tests A/B que marketing gestiona sin pedirnos nada.',
    outcome:
      'El costo por lead calificado bajó a menos de la mitad y el equipo comercial pasó a contactar dentro de los primeros diez minutos.',
    headline: '+218% de leads calificados',
    results: [
      { value: '+218%', label: 'leads calificados' },
      { value: '0.9 s', label: 'tiempo de carga (LCP)' },
      { value: '3', label: 'idiomas en producción' },
    ],
    features: [
      'Cotizaciones de mercado en tiempo real',
      'Formulario progresivo de tres pasos',
      'Calculadora de riesgo interactiva',
      'Integración con HubSpot vía webhooks',
      'Tests A/B autogestionables',
      'Versiones en español, inglés y portugués',
    ],
    stack: ['Astro', 'TypeScript', 'Tailwind', 'HubSpot API', 'Cloudflare', 'GA4'],
    shots: [
      { caption: 'Hero con cotizaciones en vivo' },
      { caption: 'Formulario de tres pasos' },
      { caption: 'Calculadora de riesgo' },
      { caption: 'Panel de tests A/B' },
    ],
  },
  {
    slug: 'andina-suite',
    name: 'Andina Suite',
    category: 'Sistema ERP',
    filter: 'sistemas',
    tagline: 'ERP de distribución con inventarios multi-almacén y facturación SUNAT.',
    accent: '#3c2c59',
    kind: 'panel',
    year: '2024',
    duration: '22 semanas',
    team: '6 personas · 2 front, 3 back, 1 QA',
    client: 'Andina Distribución · Lima y Arequipa',
    status: 'En producción · soporte mensual activo',
    problem:
      'La operación vivía en cuatro hojas de cálculo que nadie conciliaba. El cierre contable tomaba una semana completa, el stock nunca coincidía con el físico y cada factura se emitía dos veces: una en el Excel y otra en el portal de SUNAT.',
    solution:
      'Levantamos un ERP a medida que cubre compras, inventarios en cinco almacenes, despacho, cobranzas y facturación electrónica homologada. La migración fue lo más delicado: doce años de histórico movidos sin detener la operación, con doble corrida en paralelo durante tres semanas antes del corte definitivo.',
    outcome:
      'El cierre mensual pasó de cinco días a menos de dos, y el inventario dejó de ser una discusión entre almacén y contabilidad.',
    headline: '−63% en tiempo de cierre mensual',
    results: [
      { value: '−63%', label: 'tiempo de cierre mensual' },
      { value: '12 años', label: 'de data migrada sin cortes' },
      { value: '140', label: 'usuarios activos diarios' },
    ],
    features: [
      'Inventarios en cinco almacenes con trazabilidad',
      'Facturación electrónica homologada SUNAT',
      'Órdenes de compra y aprobaciones por monto',
      'Cobranzas y estado de cuenta por cliente',
      'Reportería con exportación a Excel',
      'Roles, permisos y auditoría de cambios',
    ],
    stack: ['Laravel', 'Vue 3', 'MySQL', 'Redis', 'API SUNAT', 'Docker', 'AWS'],
    shots: [
      { caption: 'Tablero de operación' },
      { caption: 'Kardex de inventarios' },
      { caption: 'Emisión de comprobantes' },
      { caption: 'Reportes gerenciales' },
      { caption: 'Gestión de usuarios y roles' },
    ],
  },
  {
    slug: 'mediturno',
    name: 'MediTurno',
    category: 'App web de salud',
    filter: 'apps',
    tagline: 'Citas médicas, historia clínica digital y recordatorios automáticos.',
    accent: '#307ec0',
    kind: 'app',
    year: '2024',
    duration: '12 semanas',
    team: '4 personas · 2 front, 1 back, 1 diseño',
    client: 'Clínica MediTurno · Lima',
    status: 'En producción',
    problem:
      'Toda la agenda se manejaba por teléfono con dos recepcionistas saturadas. Casi un tercio de las citas se perdía por inasistencia y la historia clínica seguía en papel, lo que obligaba a buscar el file físico antes de cada consulta.',
    solution:
      'Construimos una plataforma donde el paciente reserva en línea según la disponibilidad real de cada especialista y recibe recordatorios por WhatsApp y correo. Del lado médico, cada profesional tiene su agenda, la historia clínica del paciente y emisión de recetas digitales firmadas.',
    outcome:
      'La inasistencia bajó un tercio y las recepcionistas pasaron de tomar llamadas a gestionar excepciones.',
    headline: '−31% de inasistencia a consultas',
    results: [
      { value: '42,100', label: 'citas gestionadas al año' },
      { value: '−31%', label: 'inasistencia a consultas' },
      { value: '68', label: 'especialistas conectados' },
    ],
    features: [
      'Reserva en línea con disponibilidad real',
      'Historia clínica digital por paciente',
      'Recordatorios por WhatsApp y correo',
      'Recetas digitales firmadas',
      'Teleconsulta por videollamada',
      'Reportes de ocupación por especialidad',
    ],
    stack: ['React', 'Node.js', 'PostgreSQL', 'Twilio', 'WebRTC', 'AWS'],
    shots: [
      { caption: 'Reserva de cita del paciente' },
      { caption: 'Agenda del especialista' },
      { caption: 'Historia clínica digital' },
      { caption: 'Teleconsulta en vivo' },
    ],
  },
  {
    slug: 'fleetone',
    name: 'FleetOne',
    category: 'Sistema logístico',
    filter: 'sistemas',
    tagline: 'Control de flota, rutas, mantenimiento preventivo y combustible.',
    accent: '#195699',
    kind: 'panel',
    year: '2024',
    duration: '18 semanas',
    team: '5 personas · 2 front, 2 back, 1 QA',
    client: 'Transportes FleetOne · Callao',
    status: 'En producción · soporte mensual activo',
    problem:
      'Con 180 unidades en ruta, la liquidación de combustible se hacía a mano contra vales de papel. Aparecían diferencias mensuales de cinco cifras que nadie lograba explicar, y las unidades fallaban en carretera porque el mantenimiento se programaba por calendario, no por uso real.',
    solution:
      'Integramos los GPS de la flota con un sistema que cruza recorrido real, consumo declarado y consumo esperado por ruta, y marca las desviaciones. Añadimos mantenimiento preventivo por kilometraje, para que el taller intervenga antes de la falla.',
    outcome:
      'Las diferencias de combustible se volvieron trazables hasta la unidad y el día, y las paradas no programadas en carretera cayeron de forma sostenida.',
    headline: '−31% en costos de operación',
    results: [
      { value: '−31%', label: 'costos de operación' },
      { value: '180', label: 'unidades monitoreadas' },
      { value: '−54%', label: 'paradas no programadas' },
    ],
    features: [
      'Seguimiento GPS de la flota en tiempo real',
      'Planificación y asignación de rutas',
      'Liquidación automática de combustible',
      'Mantenimiento preventivo por kilometraje',
      'Alertas de exceso de velocidad y desvíos',
      'App para conductores con checklist',
    ],
    stack: ['Next.js', 'NestJS', 'PostgreSQL', 'PostGIS', 'MQTT', 'Mapbox', 'AWS'],
    shots: [
      { caption: 'Mapa de flota en vivo' },
      { caption: 'Planificador de rutas' },
      { caption: 'Liquidación de combustible' },
      { caption: 'Órdenes de mantenimiento' },
    ],
  },
  {
    slug: 'tradelab',
    name: 'TradeLab Señales',
    category: 'Plataforma de suscripción',
    filter: 'trading',
    tagline: 'Señales por suscripción con área de miembros y panel de métricas.',
    accent: '#9d6bbd',
    kind: 'chart',
    year: '2025',
    duration: '10 semanas',
    team: '4 personas · 2 front, 1 back, 1 diseño',
    client: 'TradeLab Academy · Santiago',
    status: 'En producción',
    problem:
      'Vendían sus señales por transferencia bancaria y llevaban el control de suscriptores en una hoja de cálculo. Cortar el acceso a quien dejaba de pagar era un trabajo manual que casi nunca se hacía a tiempo, y no tenían forma de demostrar el rendimiento histórico de sus estrategias.',
    solution:
      'Montamos el área de miembros con cobro recurrente, cortes automáticos por falta de pago y contenido segmentado por nivel. El panel de métricas publica el rendimiento histórico de cada estrategia con datos verificables.',
    outcome:
      'El panel de rendimiento terminó siendo su principal argumento de venta, y la gestión de cobros dejó de consumir una jornada completa al mes.',
    headline: '9.4% de conversión a plan pago',
    results: [
      { value: '9.4%', label: 'conversión a plan pago' },
      { value: '2,140', label: 'suscriptores activos' },
      { value: '−80%', label: 'tiempo de gestión de cobros' },
    ],
    features: [
      'Área de miembros con contenido por nivel',
      'Suscripciones recurrentes y cortes automáticos',
      'Panel de rendimiento histórico verificable',
      'Clases grabadas y en vivo',
      'Alertas por correo y Telegram',
      'Programa de referidos con comisiones',
    ],
    stack: ['Astro', 'React', 'Supabase', 'PostgreSQL', 'Stripe', 'Vercel'],
    shots: [
      { caption: 'Landing y planes' },
      { caption: 'Área de miembros' },
      { caption: 'Panel de rendimiento' },
      { caption: 'Biblioteca de clases' },
    ],
  },
  {
    slug: 'kasa-store',
    name: 'Kasa Store',
    category: 'E-commerce',
    filter: 'web',
    tagline: 'Tienda online con catálogo, cupones, despacho y pasarelas locales.',
    accent: '#4a6fa8',
    kind: 'site',
    year: '2023',
    duration: '9 semanas',
    team: '3 personas · 1 front, 1 back, 1 diseño',
    client: 'Kasa Store · Lima',
    status: 'En producción · soporte mensual activo',
    problem:
      'Vendían por Instagram y coordinaban cada pedido por mensaje privado: precio, stock, dirección y pago se negociaban a mano. En campaña, el equipo perdía ventas simplemente porque no alcanzaba a responder.',
    solution:
      'Construimos su tienda con catálogo por categorías, variantes y stock en vivo, cupones, y cálculo de envío según distrito. Integramos Culqi, Izipay y Mercado Pago, más la generación automática de guías con el courier.',
    outcome:
      'El pedido pasó a ser autoservicio de punta a punta y el equipo dejó de ser el cuello de botella en campaña.',
    headline: '×3.4 en ventas durante el primer año',
    results: [
      { value: '×3.4', label: 'ventas en el primer año' },
      { value: '−90%', label: 'tiempo de gestión por pedido' },
      { value: '1,840', label: 'SKUs en catálogo' },
    ],
    features: [
      'Catálogo con variantes y stock en vivo',
      'Cupones y campañas por temporada',
      'Cálculo de envío por distrito',
      'Culqi, Izipay y Mercado Pago',
      'Guías automáticas con el courier',
      'Panel de pedidos y devoluciones',
    ],
    stack: ['Next.js', 'Medusa', 'PostgreSQL', 'Culqi', 'Izipay', 'Vercel'],
    shots: [
      { caption: 'Portada y catálogo' },
      { caption: 'Ficha de producto' },
      { caption: 'Carrito y checkout' },
      { caption: 'Panel de pedidos' },
    ],
  },
  {
    slug: 'grupo-solano',
    name: 'Grupo Solano',
    category: 'Web corporativa',
    filter: 'web',
    tagline: 'Sitio institucional multilenguaje con blog, bolsa de trabajo y CMS.',
    accent: '#6b4f8f',
    kind: 'site',
    year: '2023',
    duration: '6 semanas',
    team: '3 personas · 1 front, 1 diseño, 1 contenido',
    client: 'Grupo Solano · Lima',
    status: 'En producción',
    problem:
      'Un holding con cuatro unidades de negocio y un sitio que tardaba seis segundos en cargar. Cada cambio de texto pasaba por un proveedor externo y demoraba días, así que la web terminó desactualizada durante meses.',
    solution:
      'Rehicimos la web completa en Astro con generación estática y CMS headless, de modo que marketing publica sin tocar código. Sumamos blog con buscador, sección de inversionistas y bolsa de trabajo con postulación en línea.',
    outcome:
      'La web dejó de ser un cuello de botella: marketing publica el mismo día y el tráfico orgánico se más que duplicó en un año.',
    headline: 'PageSpeed 98/100 en móvil',
    results: [
      { value: '98/100', label: 'PageSpeed en móvil' },
      { value: '−72%', label: 'tiempo de carga' },
      { value: '+140%', label: 'tráfico orgánico' },
    ],
    features: [
      'Sitio estático multilenguaje (ES / EN)',
      'CMS headless para marketing',
      'Blog con categorías y buscador',
      'Bolsa de trabajo con postulación en línea',
      'Sección de inversionistas con reportes',
      'SEO técnico y datos estructurados',
    ],
    stack: ['Astro', 'Sanity CMS', 'TypeScript', 'Cloudflare Pages'],
    shots: [
      { caption: 'Portada institucional' },
      { caption: 'Unidades de negocio' },
      { caption: 'Blog y noticias' },
      { caption: 'Bolsa de trabajo' },
    ],
  },
];

/** Filtros del portafolio. */
export const projectFilters: { id: 'todos' | ProjectFilter; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'web', label: 'Páginas web' },
  { id: 'apps', label: 'Apps web' },
  { id: 'sistemas', label: 'Sistemas' },
  { id: 'trading', label: 'Trading' },
];
