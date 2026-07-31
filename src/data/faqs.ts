/**
 * Preguntas frecuentes. Atacan objeciones reales de compra, no dudas genéricas:
 * cuánto cuesta, en cuánto tiempo, quién es el equipo, qué pasa si no funciona y
 * de quién es el código.
 *
 * ⚠️ Estas mismas preguntas se emiten como `FAQPage` en el JSON-LD. Google retira
 * el rich result si el texto marcado no es visible en la página, así que toda
 * pregunta que se añada aquí debe seguir renderizándose en la sección FAQ.
 *
 * ⚠️ Las respuestas describen cómo trabajamos y qué queda por contrato. No citan
 * cifras de precio: los rangos se definen en `data/services.ts` y, mientras estén
 * pendientes, la respuesta explica el mecanismo en lugar de inventar un número.
 */

export interface Faq {
  q: string;
  a: string;
}

export const faqs: Faq[] = [
  {
    q: '¿Cuánto cuesta desarrollar mi proyecto?',
    a: 'Depende del alcance, pero no te vamos a dejar con un "depende". En la primera llamada, de media hora, te damos un rango de precio hablado según lo que necesitas. Después del diagnóstico recibes una propuesta con el alcance detallado y un precio cerrado, no una tarifa por hora abierta: si nosotros calculamos de menos, la diferencia la asumimos nosotros.',
  },
  {
    q: '¿Cuánto demora?',
    a: 'Una automatización con IA acotada entre 4 y 10 semanas. Un software a medida entre 8 y 16. Un ERP con migración de la data histórica entre 14 y 24. El trabajo de infraestructura arranca en 3 semanas y luego es continuo. El plazo se compromete por escrito con entregas cada dos semanas, y en cada demo puedes ver si vamos en tiempo.',
  },
  {
    q: '¿Qué pasa si necesito cambios después de aprobar el alcance?',
    a: 'Los cambios pequeños entran dentro del ciclo de dos semanas sin costo adicional. Si un cambio altera el alcance de forma significativa, lo cotizamos aparte antes de ejecutarlo, con su impacto en plazo y precio, y tú decides si entra ahora o en una fase posterior. Nunca facturamos un cambio que no hayas aprobado antes.',
  },
  {
    q: '¿Con quién voy a hablar durante el proyecto?',
    a: 'Con el responsable técnico de tu proyecto, no con un ejecutivo comercial que traslada mensajes. Tienes su correo directo, un canal compartido con el equipo y una demo funcional cada dos semanas. También recibes acceso al tablero de tareas y al ambiente de pruebas desde la primera semana.',
  },
  {
    q: '¿Qué necesitan de mí para empezar?',
    a: 'Dos o tres horas de tu equipo en la fase de descubrimiento para mapear el proceso, una persona que pueda aprobar decisiones sin escalar cada punto, y los accesos a los sistemas con los que haya que integrarse. Nada más. Los contenidos y las credenciales de terceros los podemos ir levantando durante el desarrollo.',
  },
  {
    q: 'Si automatizan con IA, ¿qué pasa con mis datos?',
    a: 'Lo definimos antes de empezar y queda en el contrato. Trabajamos con proveedores que no usan tus datos para entrenar sus modelos, ocultamos la información sensible antes de que salga de tus sistemas y, cuando el caso lo exige, todo corre dentro de tu propia infraestructura sin salir a internet. Además queda registro de cada consulta, para que puedas auditar qué se envió y cuándo.',
  },
  {
    q: '¿El código es mío?',
    a: 'Sí, al 100%. El código queda a tu nombre desde el primer día, con todo su historial, y tú tienes acceso desde el inicio, no al final. Entregamos también la documentación, los manuales de usuario y todas las claves de acceso. Si algún día decides trabajar con otro proveedor, no dependes de nosotros para nada.',
  },
  {
    q: '¿Qué incluye el soporte después del lanzamiento?',
    a: 'Todos los proyectos incluyen 30 días de soporte correctivo sin costo desde la puesta en producción: cualquier error atribuible al desarrollo lo corregimos gratis. Después puedes contratar un plan mensual de mantenimiento con monitoreo, respaldos, parches de seguridad, reportes y una bolsa de horas para mejoras.',
  },
  {
    q: '¿Cómo son los pagos?',
    a: 'Por hitos entregables, nunca todo por adelantado. Lo habitual es 30% al firmar, 40% repartido en los hitos intermedios y 30% contra la entrega final aprobada. Emitimos factura electrónica y trabajamos con contrato firmado y NDA disponible desde la primera reunión.',
  },
];
