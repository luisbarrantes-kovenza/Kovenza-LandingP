# Kovenza — Propuesta 4

Landing page para empresa de desarrollo de software, construida en **Astro 5** (sitio estático,
sin frameworks de UI, CSS propio con design tokens).

Estilo: índigo profundo + acento violeta, topbar informativa, tarjetas blancas flotantes y
tipografía geométrica pesada.

El contenido y la estructura siguen la guía
[`ANALISIS-CONFIANZA-Y-PROGRESO.md`](../ANALISIS-CONFIANZA-Y-PROGRESO.md) de la raíz del proyecto.

## Identidad de marca

**Logo** — [Logo.astro](src/components/Logo.astro) es la única fuente del lockup: monograma K sobre
placa índigo + «KOVENZA» y el descriptor «Desarrollo de software». Dos variantes:

- `<Logo />` para fondos claros (header): placa índigo, K en lavanda, texto en índigo.
- `<Logo variant="dark" />` para fondos oscuros (footer): placa con el degradado de marca y K blanca.
- `compact` oculta el descriptor donde no cabe.

El mismo monograma está en [favicon.svg](public/favicon.svg) y en la tarjeta social.

**Paleta** — los siete tonos de la referencia, definidos en
[global.css](src/styles/global.css):

| Token | Hex | Uso |
| --- | --- | --- |
| `--violet-soft` | `#BC92CD` | K del logo sobre índigo, textos de apoyo sobre oscuro |
| `--violet` | `#844CAD` | Acento principal: botones, enlaces, iconos |
| `--violet-deep` | `#5F3F96` | Hover del acento y paso medio del degradado |
| `--indigo-600` | `#3C2C59` | Superficies oscuras intermedias |
| `--indigo-800` | `#0F153A` | Fondo de las secciones oscuras y `theme-color` |
| `--blue-deep` | `#195699` | Cierre del degradado de marca |
| `--blue` | `#307EC0` | Acento secundario |

`--indigo-900` (`#0A0E2A`) es un derivado más oscuro para los fondos más profundos y
`--brand-gradient` recorre violeta → azul. Los acentos por proyecto en
[projects.ts](src/data/projects.ts) también salen de esta paleta.

## Cómo levantarlo

```bash
npm install
npm run dev     # http://localhost:6000
```

| Comando           | Qué hace                                      |
| ----------------- | --------------------------------------------- |
| `npm run dev`     | Servidor de desarrollo en el puerto **6000**  |
| `npm run dev:alt` | Lo mismo en el puerto 6001 (ver nota abajo)   |
| `npm run build`   | Genera el sitio estático en `dist/`           |
| `npm run preview` | Sirve `dist/` en el puerto 6000               |
| `npm run og`      | Regenera `public/og-image.png` (1200×630)     |

> **Nota sobre el puerto 6000:** Chrome, Edge y Firefox bloquean por defecto el puerto 6000
> (reservado para X11) y muestran `ERR_UNSAFE_PORT`. El servidor funciona igual — se puede
> comprobar con `curl http://localhost:6000/`. Para verlo en el navegador:
>
> 1. `npm run dev:alt` y abrir `http://localhost:6001`.
> 2. Abrir Chrome con `chrome.exe --explicitly-allowed-ports=6000`.
> 3. En Firefox: `about:config` → `network.security.ports.banned.override` → `6000`.

## Estructura de la página

Orden tomado de la sección K de la guía: primero se genera confianza, después se demuestra
progreso, y el cierre pide la acción.

| # | Sección | Componente | Qué resuelve |
|---|---------|-----------|--------------|
| 1 | Hero | `Hero.astro` | Propuesta de valor + CTA. Slider de 3 slides con mockups en CSS/SVG |
| 2 | Logos de clientes | `ClientLogos.astro` | Prueba social inmediata bajo el fold |
| 3 | Especialidades | `Highlights.astro` | Tres focos: web, sistemas, trading |
| 4 | Nosotros + línea de tiempo | `About.astro` | Recorrido de la agencia desde 2018 |
| 5 | Servicios | `Services.astro` | 6 servicios **con precio de partida y plazo** |
| 6 | Banda CTA | `CtaBand.astro` | Diagnóstico gratuito |
| 7 | Métricas | `Stats.astro` | 4 números específicos y verificables |
| 8 | Casos de estudio | `Projects.astro` | Problema → Solución → Resultado, filtrable |
| 9 | Galería | `Gallery.astro` | Slider infinito en arco 3D + modal con el caso completo |
| 10 | Proceso | `Process.astro` | 5 etapas con duración, entregable y qué se espera del cliente |
| 11 | Portal del cliente | `Portal.astro` | Sección I de la guía: seguimiento en tiempo real |
| 12 | Testimonios | `Clients.astro` | Nombre, cargo, empresa + oferta de contacto directo |
| 13 | Soporte y mantenimiento | `Maintenance.astro` | Sección J: 6 beneficios + 3 planes con SLA y precio |
| 14 | Equipo, certificaciones y stack | `Team.astro` | Elimina el miedo a la "agencia fantasma" |
| 15 | Garantías | `Guarantees.astro` | Reducción de riesgo: 30 días, código propio, pagos por hitos |
| 16 | FAQ | `Faq.astro` | 8 objeciones reales con precios y plazos |
| 17 | Contacto | `Contact.astro` | CTA final, disponibilidad real y datos legales |
| 18 | Footer | `Footer.astro` | Enlaces a todas las secciones, RUC, legales |

Páginas adicionales: `/privacidad` y `/terminos`, más `/robots.txt` y `/sitemap.xml` generados
en build.

## Fuente única de verdad

- [`src/consts.ts`](src/consts.ts) — dominio, SEO, datos del negocio (RUC, dirección, teléfono
  E.164), métricas de agencia, redes y secciones. **Todo lo editable del sitio empieza aquí.**
- [`src/data/services.ts`](src/data/services.ts) — servicios, precios y plazos.
- [`src/data/projects.ts`](src/data/projects.ts) — casos de estudio completos.
- [`src/data/faqs.ts`](src/data/faqs.ts) — preguntas frecuentes.
- [`src/data/maintenance.ts`](src/data/maintenance.ts) — beneficios y planes de soporte.

Los mismos archivos alimentan el HTML visible y el JSON-LD, así que no pueden desincronizarse.
Google retira los rich results cuando lo marcado no coincide con lo que ve el usuario.

## SEO implementado

- `site` en `astro.config.mjs`, `compressHTML`, `inlineStylesheets: 'auto'` y
  `trailingSlash: 'never'` con `build.format: 'file'` — una sola forma de URL en todo el sitio.
- [`src/components/Seo.astro`](src/components/Seo.astro): título, description, canónica absoluta,
  `robots` con `max-snippet`/`max-image-preview`, Open Graph completo (1200×630) y Twitter Card.
- JSON-LD en un solo `@graph`: `Organization`+`ProfessionalService` (con dirección, geo, RUC,
  `sameAs` y `OfferCatalog` de 13 servicios), `WebSite`, `WebPage`, `ItemList` con los 8 proyectos
  y `FAQPage` con las 8 preguntas — todas visibles en pantalla. El `<` se escapa a `<`.
- **No se emite `AggregateRating` ni `Review`.** La página muestra una satisfacción promedio, pero
  marcarla sin un sistema de reseñas verificable viola las políticas de spam de datos
  estructurados de Google y expone el dominio a una acción manual.
- Un solo `<h1>` (el del hero; los slides 2 y 3 usan `<p>` con la misma clase), jerarquía `h2`→`h3`
  →`h4` sin saltos, `aria-label` en las 18 secciones y `<main id="contenido">` con enlace de salto.
- **Fuentes autoalojadas** en `public/fonts` (Poppins + Inter, subconjuntos latinos, licencia OFL),
  con `font-display: swap` y `preload` de las dos que pinta el hero. Sin request bloqueante al CDN
  de Google ni transferencia de IPs a un tercero.
- Presupuesto de JS: **~5.4 KB** en total (el slider de la galería). Sin jQuery, sin librerías de
  animación, sin iconos de terceros: todo SVG inline y `IntersectionObserver`.

## Galería de proyectos e imágenes

**Las imágenes son opcionales.** Si un proyecto no tiene `cover` o una toma no tiene `src`, se
dibuja un placeholder con la leyenda de esa pantalla: la tarjeta sigue siendo clickeable y el modal
se abre igual.

Para poner imágenes reales:

1. Copia los archivos en `public/proyectos/<slug-del-proyecto>/`.
2. Completa los campos en `src/data/projects.ts`:

```js
{
  slug: 'blacktrack',
  cover: '/proyectos/blacktrack/portada.webp',
  shots: [
    { caption: 'Login y registro con 2FA', src: '/proyectos/blacktrack/login.webp' },
    { caption: 'Dashboard de señales en vivo' },   // sin src → placeholder
  ],
}
```

Si una ruta apunta a un archivo inexistente, el visor cae automáticamente al placeholder en lugar
de mostrar una imagen rota. Al añadir imágenes reales, ponles `width`/`height` explícitos para no
provocar CLS.

### Comportamiento del slider

- Avanza solo, en bucle infinito, con las tarjetas dispuestas en arco 3D.
- Se pausa al pasar el mouse por encima o al enfocar una tarjeta con el teclado.
- Se puede arrastrar con mouse o dedo; un arrastre no dispara el clic.
- El modal cierra con la X, con `Esc` o clic fuera, y atrapa el foco mientras está abierto.
- «Ver caso completo» desde la grilla de casos abre el mismo modal.
- Sin JavaScript, las tarjetas caen a una cinta con scroll horizontal y siguen siendo clickeables.

## ⚠️ Pendiente antes de publicar

Datos de muestra que **deben** reemplazarse por los reales:

- [ ] `SITE_URL` en `astro.config.mjs` y `src/consts.ts` con el dominio real
- [ ] `BUSINESS` — razón social, **RUC**, dirección, teléfono y correo verdaderos
- [ ] `METRICS` — los números deben ser ciertos y sustentables ante el cliente
- [ ] `SOCIALS` — borrar los perfiles que no existan (un `sameAs` roto resta confianza)
- [ ] `public/og-image.png` — hay una versión generada por
      [`scripts/generate-og-image.mjs`](scripts/generate-og-image.mjs) (1200×630, 90 KB, sin
      dependencias). Sustitúyela por la pieza del diseñador cuando exista
- [ ] Clientes de `ClientLogos.astro` y testimonios de `Clients.astro`: solo empresas reales y con
      permiso de uso de marca
- [ ] Capturas reales de los proyectos en `public/proyectos/`
- [ ] Fotos del equipo en `Team.astro` (hoy son avatares con iniciales; la guía prohíbe rellenar
      con stock photos) y certificaciones que se puedan acreditar
- [ ] Revisión legal de `/privacidad` y `/terminos`
- [ ] Conectar los formularios de contacto y newsletter a un endpoint real — hoy validan y
      confirman **solo en el cliente** (`Contact.astro`, `Footer.astro`)
- [ ] Verificar que **el portal del cliente existe** antes de anunciarlo. La guía es explícita:
      prometer una plataforma inexistente destruye justo la confianza que esa sección construye.
      Alternativa honesta mientras tanto: tablero compartido en Jira/Linear + staging
- [ ] Confirmar que la cobertura de soporte y los SLA de `data/maintenance.ts` son contractualmente
      sostenibles antes de publicarlos
- [ ] Rich Results Test y Schema Markup Validator en verde
- [ ] Lighthouse móvil ≥ 90 en las cuatro categorías
- [ ] Enviar el sitemap en Google Search Console tras el primer deploy

## Decisiones que se apartan de la guía

- **Menú superior:** la guía no lo trata, pero con 18 secciones no caben todas. El nav lleva 7
  entradas (Nosotros, Servicios, Casos, Galería, Proceso, Soporte, FAQ) y el resto se alcanza desde
  el footer, que sí enlaza todas las secciones para no dejar ninguna huérfana.
- **Fotos en testimonios y equipo:** la guía las pide, pero también prohíbe las stock photos. Sin
  fotografías reales se usaron avatares con iniciales, que es la opción honesta hasta tenerlas.
- **Resplandor de la galería:** la referencia visual es verde; se usó el violeta de marca para no
  romper la paleta del resto de la página.
- **Sin sección de costos ni de planes:** por decisión del cliente se retiraron el bloque de
  métricas «Resultados que respaldan cada entrega» y la tabla «Planes con SLA por escrito». El
  tipo `Plan` sigue en [maintenance.ts](src/data/maintenance.ts) marcado como sin uso, por si se
  reincorpora.

## Imágenes de proyectos

`npm run images` convierte las capturas de la carpeta `/IMAGENES` de la raíz a WebP (ancho máximo
1440 px, calidad 82) dentro de `public/proyectos/blacktrack/`. Los tres JPG originales pesaban
575 KB y quedan en 160 KB.

**BlackTrack** ya usa capturas reales — `dashboard.webp`, `analisis-ia.webp` y `comunidad.webp` —
declaradas en [projects.ts](src/data/projects.ts) con `width`/`height` para evitar CLS. Las otras
tres pantallas del caso (login con 2FA, checkout recurrente y panel de administración) siguen como
huecos reservados: el visor dibuja un placeholder con la leyenda hasta que existan los archivos.

⚠️ Los datos del caso BlackTrack (duración, equipo y métricas) son de muestra; verifícalos con el
cliente antes de publicar.
