/**
 * Testimonios de clientes.
 *
 * ⚠️ VACÍO A PROPÓSITO. Los tres testimonios que había aquí —con nombre, cargo y
 * empresa— eran inventados, igual que los ocho logos de clientes que los
 * acompañaban. Mientras este arreglo esté vacío, la sección entera no se
 * renderiza: es preferible una página más corta que una prueba social falsa.
 *
 * Para activarla, añade solo testimonios que cumplan las tres condiciones:
 *   1. persona real, con nombre, cargo y empresa verificables;
 *   2. permiso explícito para publicar su nombre y el de su empresa;
 *   3. la cita es suya, no una reescritura nuestra de lo que dijo.
 *
 * Nada de fotos de stock: si no hay foto real, el componente dibuja un avatar con
 * las iniciales.
 *
 * ⚠️ No emitas `AggregateRating` ni `Review` en el JSON-LD a partir de estos
 * datos mientras no vengan de un sistema de reseñas verificable (Google Business,
 * Clutch). Marcar reseñas propias viola las políticas de spam de datos
 * estructurados y expone el dominio a una acción manual.
 */

export interface Testimonial {
  quote: string;
  name: string;
  /** Cargo · Empresa */
  role: string;
  initials: string;
  /** Ruta a la foto en `public/`. Sin foto, se usa el avatar de iniciales. */
  photo?: string;
}

export const testimonials: Testimonial[] = [];

/**
 * Logos de clientes para la cinta inferior de la sección. Solo empresas que son
 * clientes de verdad y que dieron permiso de uso de marca.
 */
export const clientLogos: string[] = [];
