/**
 * Preguntas frecuentes. Atacan objeciones reales de compra, no dudas genéricas.
 *
 * ⚠️ Estas mismas preguntas se emiten como `FAQPage` en el JSON-LD. Google retira
 * el rich result si el texto marcado no es visible en la página, así que toda
 * pregunta que se añada aquí debe seguir renderizándose en la sección FAQ.
 */

export interface Faq {
  q: string;
  a: string;
}

export const faqs: Faq[] = [
  {
    q: '¿Cuánto cuesta desarrollar mi proyecto?',
    a: 'Damos rangos, no "depende". Una web corporativa parte en S/ 4,500 y una landing de trading en S/ 6,500. Un e-commerce va de S/ 12,000 a S/ 30,000 según catálogo e integraciones. Una app web o SaaS parte en S/ 18,000, y un sistema a medida tipo ERP o CRM en S/ 25,000. El precio final sale del alcance que definimos juntos y queda cerrado en el contrato: si nosotros calculamos de menos, lo asumimos nosotros.',
  },
  {
    q: '¿Cuánto demora?',
    a: 'Una landing entre 3 y 6 semanas. Una web corporativa entre 4 y 6. Un e-commerce entre 7 y 12. Una app web entre 10 y 16 semanas, y un sistema a medida entre 14 y 24. El plazo se compromete por escrito con hitos quincenales, y en cada demo puedes ver si vamos en tiempo.',
  },
  {
    q: '¿Qué pasa si necesito cambios después de aprobar el alcance?',
    a: 'Los cambios pequeños entran dentro del sprint sin costo adicional. Si un cambio altera el alcance de forma significativa, lo cotizamos aparte antes de ejecutarlo, con su impacto en plazo y precio, y tú decides si entra ahora o en una fase posterior. Nunca facturamos un cambio que no hayas aprobado antes.',
  },
  {
    q: '¿Con quién voy a hablar durante el proyecto?',
    a: 'Con un líder técnico asignado a tu proyecto, no con un ejecutivo comercial que traslada mensajes. Tienes su correo directo, un canal compartido de Slack con el equipo y una demo funcional cada dos semanas. También recibes acceso al tablero de tareas y al ambiente de pruebas desde la primera semana.',
  },
  {
    q: '¿Qué necesitan de mí para empezar?',
    a: 'Dos o tres horas de tu equipo en la fase de descubrimiento para mapear el proceso, una persona que pueda aprobar decisiones sin escalar cada punto, y los accesos a los sistemas con los que haya que integrarse. Nada más. Los contenidos y las credenciales de terceros los podemos ir levantando durante el desarrollo.',
  },
  {
    q: '¿El código es mío?',
    a: 'Sí, al 100%. El repositorio queda a tu nombre desde el primer commit y tú tienes acceso desde el día uno, no al final. Entregamos también la documentación técnica, los manuales de usuario y las credenciales de infraestructura. Si algún día decides trabajar con otro proveedor, no dependes de nosotros para nada.',
  },
  {
    q: '¿Qué incluye el soporte después del lanzamiento?',
    a: 'Todos los proyectos incluyen 30 días de soporte correctivo sin costo desde la puesta en producción: cualquier error atribuible al desarrollo lo corregimos gratis. Después puedes contratar un plan mensual de mantenimiento desde S/ 890, que suma monitoreo, respaldos, parches de seguridad, reportes y horas de mejoras.',
  },
  {
    q: '¿Cómo son los pagos?',
    a: 'Por hitos entregables, nunca todo por adelantado. Lo habitual es 30% al firmar, 40% repartido en los hitos intermedios y 30% contra la entrega final aprobada. Emitimos factura electrónica y trabajamos con contrato firmado y NDA disponible desde la primera reunión.',
  },
];
