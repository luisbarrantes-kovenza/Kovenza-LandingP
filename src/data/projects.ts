/**
 * Casos de estudio. Fuente única para la grilla de casos (Projects), el modal de
 * detalle (CaseModal) y el `ItemList` del JSON-LD.
 *
 * Los tres proyectos son reales y salen de `proyectos.md` (raíz del repo); las
 * capturas son propias y viven en `public/proyectos/<slug>/`.
 *
 * ⚠️ SIN MÉTRICAS PRESTADAS. Las cifras que estos productos exhiben en sus
 * propias webs —«+5,000 usuarios activos» de BlackTrack, los rendimientos que
 * publica la landing de Pool Bautista— son declaraciones de esos clientes, no
 * resultados que Kovenza pueda acreditar. Por eso `results` va vacío: aquí se
 * cuenta qué se construyó, no lo que el cliente afirma haber conseguido.
 *
 * ⚠️ Tampoco se nombran lenguajes ni herramientas: la web no habla de con qué
 * está hecho el software (ver `data/services.ts`). El campo `stack` sigue en el
 * tipo por si hace falta para una propuesta, pero no se pinta.
 */

/** Alineados con los servicios de `data/services.ts`. */
export type ProjectFilter = 'software' | 'ia' | 'devops' | 'erp';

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
  year?: string;
  duration?: string;
  team?: string;
  client?: string;
  status?: string;
  /** Caso de estudio en formato Problema → Solución → Resultado. */
  problem?: string;
  solution?: string;
  outcome?: string;
  /** Métrica destacada que se muestra en la tarjeta del grid. */
  headline?: string;
  /**
   * Resultados medibles. Opcional: hoy ningún caso los tiene, porque las cifras
   * que exhiben estos productos son declaraciones de sus dueños, no métricas que
   * podamos acreditar. Ver la nota de arriba.
   */
  results?: { value: string; label: string }[];
  features: string[];
  /** No se muestra en la web: ver la nota de arriba. */
  stack: string[];
  shots: Shot[];
}

export const projects: Project[] = [
  {
    slug: 'pirkha',
    name: 'Pirkha',
    category: 'Plataforma de hosting',
    filter: 'devops',
    tagline:
      'Hosting peruano que se activa solo: el cliente elige plan, paga en línea y recibe su servicio funcionando.',
    accent: '#22d3ee',
    kind: 'panel',
    year: '2026',
    status: 'Entregado',
    solution:
      'Plataforma donde contratar hosting deja de ser un trámite manual: el cliente elige un plan, paga en línea y su hosting, dominio y correos quedan funcionando sin que nadie intervenga. Se construyó completa: la web pública con los planes, el panel donde cada cliente administra su servicio y el panel interno desde el que el equipo ve empresas, pagos, ingresos del mes y el registro de auditoría. Por debajo, la infraestructura aprovisiona cada cuenta con IP propia para que los correos no caigan en spam, respaldos y monitoreo con alertas.',
    features: [
      'Contratación y pago en línea, con activación automática del servicio',
      'Panel del cliente para hosting, dominios y correos',
      'Panel interno con empresas, pagos, ingresos y auditoría',
      'IP propia por cuenta para que los correos no caigan en spam',
      'Respaldos automáticos y monitoreo con alertas',
      'Correos transaccionales y avisos al equipo por WhatsApp',
    ],
    stack: [],
    cover: '/proyectos/pirkha/img-1.webp',
    shots: [
      { caption: 'Web pública: propuesta, planes y contratación', src: '/proyectos/pirkha/img-1.webp', width: 1440, height: 630 },
      { caption: 'Planes con precios en soles y facturación mensual o anual', src: '/proyectos/pirkha/img-3.webp', width: 1440, height: 630 },
      { caption: 'Panel interno: empresas, ingresos del mes y distribución de planes', src: '/proyectos/pirkha/img-4.webp', width: 1440, height: 630 },
      { caption: 'Acceso al panel de gestión', src: '/proyectos/pirkha/img-2.webp', width: 1440, height: 630 },
    ],
  },
  {
    slug: 'blacktrack',
    name: 'BlackTrack',
    category: 'Diario de trading con IA',
    filter: 'ia',
    tagline:
      'Diario de operaciones que analiza con IA cómo opera cada usuario y le devuelve recomendaciones concretas.',
    accent: '#22c55e',
    kind: 'chart',
    status: 'Entregado',
    solution:
      'Herramienta educativa donde el usuario registra cada operación y el sistema la convierte en métricas: curva de resultados, aciertos, racha, mejores horarios y rendimiento por activo. Sobre ese registro corre un módulo de IA que revisa las notas y los errores marcados, detecta patrones de comportamiento, asigna un puntaje de rendimiento y entrega recomendaciones accionables. Alrededor hay un simulador para repasar escenarios pasados, un acompañamiento sobre el estado emocional y una capa de comunidad con rankings y ligas. Es por suscripción, con cobro recurrente y planes con prueba gratuita. Las capturas que se muestran aquí son del entorno de pruebas.',
    features: [
      'Diario que calcula solo el riesgo y el resultado de cada operación',
      'Análisis con IA: patrones, puntaje de rendimiento y recomendaciones',
      'Simulador para repasar el mercado paso a paso con capital virtual',
      'Seguimiento del estado emocional y de la disciplina',
      'Comunidad con rankings, ligas y competencias por temporada',
      'Suscripción con cobro recurrente y prueba gratuita',
    ],
    stack: [],
    cover: '/proyectos/blacktrack/dashboard.webp',
    shots: [
      { caption: 'Panel con la curva de resultados y las métricas del periodo', src: '/proyectos/blacktrack/dashboard.webp', width: 1440, height: 742 },
      { caption: 'Análisis con IA: consejos y puntaje de disciplina', src: '/proyectos/blacktrack/analisis-ia.webp', width: 1440, height: 743 },
      { caption: 'Comunidad: publicaciones, ideas del momento y salas de chat', src: '/proyectos/blacktrack/comunidad.webp', width: 1440, height: 743 },
    ],
  },
  {
    slug: 'pool-bautista',
    name: 'Pool Bautista Academy',
    category: 'Landing de captación',
    filter: 'software',
    tagline:
      'Página de venta para una academia de inversión: toda la conversión ocurre por WhatsApp, sin carrito ni checkout.',
    accent: '#34d399',
    kind: 'site',
    year: '2026',
    status: 'Entregado',
    solution:
      'Página de una sola pantalla pensada para una sola cosa: que el interesado escriba por WhatsApp. El recorrido está ordenado de forma persuasiva —la promesa, el programa en tres fases, la historia del fundador, los resultados de alumnos y el filtro de «esto no es para todos»— y cada bloque termina en el mismo botón, con el mensaje ya escrito. No hay carrito, ni pasarela, ni precios publicados: el costo se conversa en el chat. Se sumó un formulario de reserva de cupo para quien prefiere dejar sus datos, y las reseñas de Trustpilot van integradas para que la prueba social no dependa de la propia web.',
    features: [
      'Un solo objetivo: escribir por WhatsApp, con el mensaje precargado',
      'El programa explicado en tres fases',
      'Formulario de reserva de cupo con nombre, WhatsApp y correo',
      'Reseñas de Trustpilot integradas desde la fuente',
      'Bloque de filtro: a quién sí y a quién no le sirve',
      'Sitio estático y ligero, con las imágenes optimizadas',
    ],
    stack: [],
    cover: '/proyectos/landing-pool/img-1.webp',
    shots: [
      { caption: 'Portada con la promesa y la llamada a escribir por WhatsApp', src: '/proyectos/landing-pool/img-1.webp', width: 1440, height: 649 },
      { caption: 'El programa explicado en tres fases', src: '/proyectos/landing-pool/img-2.webp', width: 1440, height: 687 },
      { caption: 'Reseñas de Trustpilot integradas', src: '/proyectos/landing-pool/img-3.webp', width: 1440, height: 809 },
      { caption: 'Formulario de reserva de cupo', src: '/proyectos/landing-pool/img-4.webp', width: 1440, height: 744 },
    ],
  },
];

/**
 * Filtros del portafolio. Se muestran solo cuando hay proyectos de más de una
 * categoría, y solo aparecen las categorías que existen.
 */
export const projectFilters: { id: 'todos' | ProjectFilter; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'software', label: 'Software a medida' },
  { id: 'ia', label: 'Automatización con IA' },
  { id: 'devops', label: 'Infraestructura' },
  { id: 'erp', label: 'ERP' },
];
