# Kovenza — Propuesta 4

Landing page para **Kovenza** (razón social: Castro Capital Group S.A.C.), construida en
**Astro 5** (sitio estático, sin frameworks de UI, CSS propio con design tokens).

Estilo: **tema oscuro** sobre índigo-violeta profundo con **tres secciones claras** que lo cortan,
magenta racionado para la acción y naranja como segundo acento, topbar informativa, tarjetas
flotantes y tipografía geométrica pesada — siguiendo la referencia visual del cliente.

Dos documentos mandan sobre el contenido:

- [`prompt-web-agencia-astro.md`](../prompt-web-agencia-astro.md) — **identidad y catálogo**:
  dominio, razón social, correo, mercados y los cuatro servicios. Si algo cambia allí, cambia aquí.
- [`ANALISIS-CONFIANZA-Y-PROGRESO.md`](../ANALISIS-CONFIANZA-Y-PROGRESO.md) — estructura de
  secciones, SEO y qué genera (o destruye) confianza.

## Identidad de marca

**Logo** — [Logo.astro](src/components/Logo.astro) es la única fuente del lockup: monograma K sobre
placa con el degradado magenta + «KOVENZA» y el descriptor «Desarrollo de software».

- `<Logo variant="dark" />` es la que se usa en toda la web (header y footer): en tema oscuro todos
  los fondos lo son. Placa con el degradado de marca, K y texto en blanco.
- `<Logo />` (variante clara) queda para piezas sobre fondo blanco: una factura, un PDF.
- `compact` oculta el descriptor donde no cabe.

El mismo monograma está en [favicon.svg](public/favicon.svg) y en la tarjeta social, ambos con la
paleta nueva (`npm run og` regenera la tarjeta).

**Paleta** — tema oscuro, definida en [global.css](src/styles/global.css):

| Token | Hex | Uso |
| --- | --- | --- |
| `--paper` | `#1C1640` | Fondo de la página y `theme-color` |
| `--paper-soft` | `#221B4C` | Secciones tintadas (`.section--tint`) |
| `--surface` | `#2D2660` | Tarjetas y paneles |
| `--paper-tint` | `#392F77` | Chips y círculos de icono |
| `--indigo-900` | `#110C26` | Topbar, secciones hundidas y footer |
| `--indigo-800` | `#171232` | Círculos de número y superficies hundidas |
| `--indigo-700` | `#1F1942` | Barra del header |
| `--accent` | `#FF4F92` | Magenta brillante: **texto**, marcas y estados hover |
| `--accent-strong` | `#E0246D` | Magenta de relleno: **fondo de botón** con texto blanco |
| `--accent-deep` | `#BD1A59` | Hover del botón |
| `--accent-soft` | `#FF8AB8` | Rosa suave para apoyos sobre oscuro |
| `--orange` | `#FF8A3D` | Naranja brillante: subrayados, guiones, cifras y viñetas **sobre oscuro** |
| `--orange-ink` | `#B04D09` | El mismo papel **sobre fondo claro**, donde el brillante no llega |
| `--orange-fill` | `#F2701A` | Relleno con texto oscuro encima (la etiqueta «Entregado») |
| `--orange-ghost` | `rgba(255,138,61,.16)` | Chip translúcido (las fechas del proceso) |
| `--chip` | `rgba(255,255,255,.09)` | Fondo neutro de los círculos y cuadros de icono |
| `--chip-ink` | `#FFFFFF` | Icono dentro del chip (magenta solo al pasar el mouse) |
| `--check` | `#D7D0F2` | Palomitas de las listas de verificación |
| `--paper-light` | `#F6F4FC` | Fondo de las secciones claras (`.section--light`) |
| `--ink-light` | `#16112F` | Titulares sobre fondo claro |
| `--ink-light-soft` | `#4C4770` | Cuerpo de texto sobre fondo claro |
| `--ink-light-dim` | `#757094` | Etiquetas pequeñas sobre claro (4.7:1 — no aclarar más) |
| `--line-light` | `rgba(22,17,47,.14)` | Divisorias sobre fondo claro |
| `--card-light` | `#FFFFFF` | Tarjetas dentro de una sección clara |
| `--card-light-line` | `rgba(22,17,47,.10)` | Su borde |
| `--card-light-shadow` | `0 10px 30px rgba(22,17,47,.07)` | Su sombra (y `-hover` para el estado activo) |
| `--chip-light` | `rgba(22,17,47,.06)` | El chip de icono, invertido para tarjeta clara |
| `--chip-light-ink` | `#16112F` | El icono dentro de ese chip |

**Por qué hay dos magentas.** El brillante sobre fondo oscuro llega a 5.6:1 como texto, pero de
fondo de botón deja el texto blanco en 3.1:1 y rompe el AA que pide la guía. Por eso los rellenos
usan `--accent-strong` (4.6:1 con blanco) y el texto usa `--accent`. Si tocas los hex, vuelve a
medir el contraste antes de subirlo.

**Magenta racionado, blanco de respiro.** Antes el acento pintaba *todo* icono, palomita y viñeta y
la página entera se leía como un bloque magenta. Ahora el magenta se reserva para lo que debe atraer
el clic —botones, enlaces, el hover de las tarjetas, el número de etapa activo— y el estado en
reposo de iconos y listas es blanco o lavanda claro (`--chip`, `--chip-ink`, `--check`). Si añades
un icono nuevo, cópialo así: chip neutro en reposo, `--accent` al `:hover`.

**El naranja: segundo acento, nunca la acción.** Es el contrapunto cálido que evita que la página
se lea como una escala de magentas. Reparte estos papeles:

| Dónde | Qué pinta |
| --- | --- |
| Todas las secciones | El guion del `eyebrow`; y cuando el encabezado va centrado (y el guion se oculta), el propio texto del `eyebrow` |
| Titulares | El subrayado `.hl` sobre las dos o tres últimas palabras: Nosotros, Servicios, Casos, Proceso, Portal, Soporte, FAQ y Contacto |
| Topbar y hero | Los iconos de la barra superior y la palabra resaltada del hero |
| Servicios | El plazo típico de cada tarjeta |
| Casos | La etiqueta «Entregado» |
| Proceso | El chip con la semana de cada etapa |
| Portal | El porcentaje, las viñetas y el final del degradado de las barras |
| Nosotros | Las palomitas de las viñetas y de la franja de compromisos |
| Footer | El guion bajo cada título de columna |

**La regla:** el botón que hay que pulsar es magenta y solo magenta. El naranja marca el dato que
hay que **leer**. Si un elemento nuevo compite por el clic, va en magenta; si solo informa, naranja.
Y ojo con el tono: `--orange` sobre oscuro llega a 7.1:1, pero sobre blanco se queda en 2.2:1 —
dentro de una sección clara hay que usar `--orange-ink` (4.9:1).

**Secciones claras** — `.section--light` (en [global.css](src/styles/global.css)) pinta el fondo casi
blanco e invierte los textos (`--ink-light` en `h2/h3/h4`, `--ink-light-soft` en el cuerpo, guion del
eyebrow en `--orange-ink`). La usan **Proceso** y **Soporte**. **Nosotros** va un punto más allá:
blanco puro (`#fff`, override local), porque es la primera después del hero y el corte con la imagen
a sangre tiene que ser seco.

**Las tarjetas de dentro también son claras.** Antes eran oscuras y el resultado era contradictorio:
la sección más clara de la página ocupada por cinco rectángulos casi negros, que pesaban más que las
secciones oscuras de al lado. Ahora son blancas (`--card-light`) y se despegan del fondo por borde y
sombra, no por color. De paso el círculo del número de etapa pasó de ser invisible (`#171232` sobre
`#2D2660` da 1.6:1) a ser el ancla visual de cada tarjeta.

> ⚠️ Dentro de una sección clara **nada puede depender de los tokens de tema oscuro**. Se vuelven
> invisibles `--ink`, `--ink-soft`, `--line`, `--chip`/`--chip-ink` y `--check`. Los equivalentes son
> `--ink-light`, `--ink-light-soft`, `--line-light`, `--chip-light`/`--chip-light-ink` y
> `--orange-ink`. Los puntos decorativos ya se invierten solos en `.section--light .dots`.
>
> Y ojo con el naranja: `--orange` sobre blanco se queda en 2.2:1. Dentro de estas secciones va
> siempre `--orange-ink` (5.4:1 sobre blanco).

Los textos van de `--ink` (blanco, titulares) a `--ink-soft` (`#C9C3E4`, cuerpo) y `--ink-dim`
(`#9B93C4`, etiquetas). `--brand-gradient` recorre magenta → violeta.

## Cómo levantarlo

```bash
npm install
npm run dev     # http://localhost:3000
```

| Comando           | Qué hace                                        |
| ----------------- | ----------------------------------------------- |
| `npm run dev`     | Servidor de desarrollo en el puerto **3000**    |
| `npm run dev:alt` | Lo mismo en el 3001, si el 3000 está ocupado    |
| `npm run build`   | Genera el sitio estático en `dist/`             |
| `npm run preview` | Sirve lo construido en `dist/` en el puerto 3000 |
| `npm run og`      | Regenera `public/og-image.png` (1200×630)       |

> Antes el servidor levantaba en el 6000, que Chrome, Edge y Firefox bloquean por reservado
> (`ERR_UNSAFE_PORT`). Se cambió al 3000 para no tener que pelear con el navegador.

## Los cinco servicios

Los cuatro primeros vienen del bloque «COMPLETAR» del prompt; **aplicaciones móviles** lo añadió el
cliente después. Están en [services.ts](src/data/services.ts) y desde ahí alimentan la sección de
Servicios, el `OfferCatalog` del JSON-LD, el `<select>` del formulario y el footer:

1. **Software a medida** — plataformas, portales de clientes, sistemas internos.
2. **Automatización con IA** — asistentes que se hacen cargo del trabajo repetitivo.
3. **Infraestructura y operación** — publicar sin cortes, monitoreo, respaldos.
4. **Aplicaciones móviles** — apps para Android y iPhone conectadas al sistema.
5. **ERP y sistemas de gestión** — inventarios, compras, facturación electrónica, reportería.

Las tarjetas van en tres columnas (dos filas) y son deliberadamente bajas: descripción de dos o tres
líneas y un pie con el plazo y el enlace. Si alargas los textos, la rejilla se descuadra.

**Las dos de abajo van centradas.** El truco: la rejilla se declara de **seis** columnas y cada
tarjeta ocupa dos, de modo que la cuarta puede arrancar en la columna 2 y la quinta en la 4. Con
tres columnas de verdad se pegaban a la izquierda y la fila quedaba coja. El ancho de tarjeta no
cambia —dos columnas más el hueco de en medio miden lo mismo que una columna de las de antes— y en
tablet (dos columnas reales = cuatro de las dobladas) la centrada pasa a ser la quinta.

> ⚠️ Si añades o quitas un servicio hay que rehacer esos `nth-child`, y en una sola columna hay que
> soltar el `span 2` o la rejilla se inventa una segunda columna implícita.

> ⚠️ La descripción SEO de `consts.ts` y el claim de la topbar siguen nombrando cuatro servicios.
> Meter el quinto obliga a sacrificar otro para no pasar de 160 caracteres; queda a tu criterio.

## Estructura de la página

| # | Sección | Componente | Qué resuelve |
|---|---------|-----------|--------------|
| 1 | Hero | `Hero.astro` | Imagen a sangre completa, mensaje centrado y una sola CTA. 3 slides: software a medida, IA y ERP |
| 2 | Nosotros | `About.astro` | Copia a la izquierda, rejilla de seis pantallas a la derecha, franja con compromisos. **Sección blanca** |
| 3 | Servicios | `Services.astro` | Los 5 frentes en dos filas (las dos últimas centradas), con plazo típico (y precio, cuando se defina) |
| 4 | Casos | `Projects.astro` | Los 3 proyectos reales, con su captura. Filtros solo si hay >1 categoría |
| 5 | Proceso | `Process.astro` | 5 etapas con duración, entregable y qué se espera del cliente, en **recorrido en S**. **Sección clara** |
| 6 | Seguimiento del proyecto | `Portal.astro` | Dos columnas: el mockup del tablero compartido y la foto |
| 7 | Testimonios | `Clients.astro` | **No se renderiza** mientras no haya testimonios reales |
| 8 | Soporte y mantenimiento | `Maintenance.astro` | «Un mes de soporte técnico gratuito». Tres columnas: 3 beneficios, foto y otros 3. **Sección clara** |
| 9 | FAQ | `Faq.astro` | 9 objeciones reales, incluida qué pasa con tus datos si se usa IA |
| 10 | Contacto | `Contact.astro` | CTA final, formulario y datos legales |
| 11 | Footer | `Footer.astro` | Enlaces a todas las secciones, razón social, legales |
| — | Detalle del caso | `CaseModal.astro` | Capa sobre la página; se abre desde «Ver caso completo» |

Páginas adicionales: `/privacidad` y `/terminos`, más `/robots.txt` y `/sitemap.xml` generados
en build.

## Fuente única de verdad

- [`src/consts.ts`](src/consts.ts) — dominio, SEO, identidad legal, contacto, mercados y secciones.
  **Todo lo editable del sitio empieza aquí.**
- [`src/data/services.ts`](src/data/services.ts) — los 4 servicios, plazos y (pendiente) precios.
- [`src/data/projects.ts`](src/data/projects.ts) — casos con capturas propias.
- [`src/data/faqs.ts`](src/data/faqs.ts) — preguntas frecuentes.
- [`src/data/maintenance.ts`](src/data/maintenance.ts) — beneficios de soporte.
- [`src/data/testimonios.ts`](src/data/testimonios.ts) — **vacío**: testimonios y logos de clientes.

Los mismos archivos alimentan el HTML visible y el JSON-LD, así que no pueden desincronizarse.
Google retira los rich results cuando lo marcado no coincide con lo que ve el usuario.

### Cómo funcionan los datos pendientes

RUC, WhatsApp y teléfono todavía no existen: en `consts.ts` están escritos con `XXXX`, igual que en
el prompt. El helper `pendiente()` los detecta y con eso:

1. el JSON-LD **omite** el dato en lugar de publicar un RUC o un teléfono falso;
2. el sitio no pinta enlaces `tel:` ni `wa.me` rotos — la fila entera desaparece;
3. `npm run build` avisa por consola de lo que falta:

```
⚠️  Kovenza — datos pendientes en src/consts.ts: RUC, WhatsApp, Teléfono.
```

Cuando tengas el dato real, reemplaza el valor y todo vuelve a aparecer solo. **Nunca sustituyas un
`XXXX` por un valor de relleno** para que «se vea completo».

## SEO implementado

- `site` en `astro.config.mjs` (`https://kovenza.pe`), `compressHTML`, `inlineStylesheets: 'auto'` y
  `trailingSlash: 'never'` con `build.format: 'file'` — una sola forma de URL en todo el sitio.
- [`src/components/Seo.astro`](src/components/Seo.astro): título, description, canónica absoluta,
  `robots` con `max-snippet`/`max-image-preview`, Open Graph completo (1200×630) y Twitter Card.
- JSON-LD en un solo `@graph`: `Organization`+`ProfessionalService` (con `areaServed` de Perú y
  América Latina y un `OfferCatalog` de 11 servicios), `WebSite`, `WebPage`, `ItemList` con los
  proyectos y `FAQPage` con las 9 preguntas — todas visibles en pantalla. El `<` se escapa.
- **Sin `AggregateRating` ni `Review`**, y sin `sameAs` mientras no existan perfiles publicados: un
  `sameAs` roto resta, y marcar reseñas propias expone el dominio a una acción manual de Google.
- **Sin `streetAddress` ni `geo`** mientras no haya oficina real que declarar. El NAP debe ser
  idéntico al del Google Business Profile; una dirección inventada es peor que ninguna.
- Un solo `<h1>` (el del hero; los slides 2 y 3 usan `<p>` con la misma clase), jerarquía `h2`→`h3`
  →`h4` sin saltos, `aria-label` en cada sección y `<main id="contenido">` con enlace de salto.
- **Fuentes autoalojadas** en `public/fonts` (Poppins + Inter, subconjuntos latinos, licencia OFL),
  con `font-display: swap` y `preload` de las dos que pinta el hero.
- Presupuesto de JS: **~3 KB** en total (el modal del caso). Sin jQuery, sin librerías de
  animación, sin iconos de terceros: todo SVG inline y `IntersectionObserver`.

## Imágenes del hero y de «Nosotros»

| Dónde | Archivos | Nota |
|---|---|---|
| Hero, slide 1 | `img/background-home.webp` | **Fotografía**. Es el LCP: `eager` + `fetchpriority="high"` |
| Hero, slides 2 y 3 | `ui/ui-app-pedidos` · `ui/ui-panel-operacion` | Ilustraciones; bajo el velo la legibilidad da igual |
| Nosotros (rejilla de 6) | `ui/ui-ecommerce` · `ui/ui-app-movil` · `ui/ui-panel-kpis` · `ui/ui-plataforma-web` · `ui/ui-panel-analitico` | Ilustraciones de más contraste: se ven en miniatura |
| Nosotros (rejilla, 6.ª) | `proyectos/blacktrack/dashboard.webp` | **Captura real**, y por eso lleva `alt` descriptivo |
| Soporte (columna izquierda) | `img/soporte-img.webp` | **Con transparencia**, recortada de la cintura para arriba |
| Portal (columna derecha) | `img/portal-img.webp` | **Con transparencia**. 1024×1536, sin recortar |

Las fotos llegan como PNG de 1–1.7 MB y se convierten a WebP antes de usarse (el hero pesa 82 KB;
la de soporte, 56 KB; la del portal, 92 KB desde 1.7 MB). **Los originales se guardan fuera de
`public/`**, en `IMAGENES/originales/`, para que no viajen al hosting: un PNG de 1.7 MB en el
despliegue arruina el LCP que persigue todo el proyecto.

> En los recortes con canal alfa la conversión va con `alphaQuality: 100`; por debajo de eso el
> borde del recorte sale sucio sobre el fondo oscuro.
>
> ⚠️ Si capturas la página con un navegador headless, estas dos fotos salen en blanco. Es un
> artefacto de composición del WebP con transparencia, no un fallo: en el navegador se ven. Para
> comprobarlo, mide `getBoundingClientRect()` del `<img>` en vez de fiarte de la captura.

### La foto de la sección de soporte

La sección son **tres columnas**: tres beneficios a la izquierda, la foto en medio y otros tres a la
derecha. Son dos `<ul>` en vez de uno partido —cada mitad sigue siendo una lista de verdad— y la
foto se cuela entre ellos por `grid-column`, no por orden en el HTML.

> ⚠️ El reparto es `slice(0, 3)` y `slice(3)`. Si añades un beneficio, la séptima tarjeta cae en la
> columna derecha y desiguala las dos mitades.

Por debajo de 1080 px no caben tres columnas: las dos mitades se ponen una junto a otra y la foto
sube al principio a ancho completo (con el alto limitado a 320 px, porque va centrada y cada píxel
de más es banda vacía a los lados). Por debajo de 620 px, todo en una columna.

Cada beneficio se resume en **una línea** y la tarjeta lleva el icono al lado, no encima: las dos
cosas son las que mantienen las columnas a la altura de la foto. Medido a 1280 px: **370×460 las dos
listas y 352×460 la figura**. Si alargas los textos, las columnas crecen y el equilibrio se rompe.
El detalle completo del plan va en la propuesta.

Estas tarjetas no llevan borde alrededor —de definirlas se encarga la sombra— sino **una barra de
4 px solo a la izquierda**, en el índigo de fondo de la página (`--paper`). Es la diferencia con las
del Proceso, que sí van con borde completo.

> ⚠️ El titular es «Un mes de soporte técnico gratuito». La etapa 05 del **Proceso** y el **FAQ**
> hablan de 30 días de *soporte correctivo*, que es más estrecho que «soporte técnico». El párrafo
> de entrada acota el alcance a lo que sí está en el contrato («corregimos sin costo cualquier
> defecto del desarrollo») para que no se contradigan. Si el mes gratuito cubre de verdad algo más
> que la corrección de defectos, actualiza también esos dos.

**La foto tiene transparencia real** (PNG con canal alfa convertido a WebP con `alphaQuality: 100`),
así que se apoya directamente sobre el fondo de la sección: sin mezclas, sin máscaras y sin recortes
por CSS. Va encuadrada de la cintura para arriba.

**Las dos columnas miden lo mismo por construcción**, no por un alto fijo: `align-items: stretch` en
la rejilla hace que la columna de la foto ocupe lo que ocupe la de tarjetas, y la imagen usa
`height: 100%` con `width: auto`, de modo que se adapta sola si algún día cambian los textos o el
número de tarjetas. En una sola columna (≤1080 px) eso ya no aplica y la altura se limita a mano.

Si sustituyes la foto, que sea **con fondo transparente**: la versión anterior lo traía pintado en
negro y hubo que disimularlo con mezcla `screen` y una máscara elíptica, que es un apaño y obliga a
que la sección sea siempre oscura.

### La sección del portal

Mismo esquema **en espejo** que Soporte: allí la foto va a la izquierda, aquí a la derecha. A su
lado, el mockup del navegador, que es toda la sustancia de la sección —enseña el seguimiento en vez
de describirlo—. Nada más: encabezado, mockup + foto, y la frase de cierre.

Se retiró por decisión del cliente todo lo que había debajo: la lista de seis grupos con sus
sublistas de checks y el modal que los mostraba completos. Lo que decían ya está cubierto por el
propio mockup, por el Proceso y por las FAQ.

**El ajuste de la foto tiene dos trampas**, las dos ya resueltas:

1. `object-fit` es **`cover`**, no `contain`. La foto de soporte usa `contain` porque su proporción
   (880×1117) casualmente encaja con su columna; la del portal es más apaisada (1024×1536) y con
   `contain` se quedaba más baja que el mockup. Va anclada con `object-position: center top`, así
   que lo que se recorta son los pies y la cabeza nunca se pierde.
2. La imagen va en **posición absoluta** dentro de la figura. En flujo normal aportaba su altura
   natural (el ancho de la columna × 1.5) a la fila, la fila crecía hasta ahí y al lado del mockup
   quedaba un pozo vacío. Fuera del flujo, la figura no aporta altura, la fila la marca el mockup y
   la foto se recorta a esa medida. Medido: **398 × 558 contra 558 px de columna de mockup**.

En una sola columna (≤1080 px) nada de eso aplica: la imagen vuelve al flujo, manda su proporción y
el alto se limita a mano.

Las imágenes de `public/ui/` son ilustraciones de interfaz: maquetas abstractas de paneles, apps
móviles y sistemas de gestión. **No son capturas de proyectos entregados** —no tienen marca, ni
datos, ni cliente— y por eso van con `alt=""`: son ambiente, no información.

La regla que sigue el código: lo real se describe, lo ilustrado no. Si mezclas más capturas reales
en la rejilla, dales su `alt`; si añades ilustraciones, déjalas con `alt=""`.

Cuando existan capturas propias de más proyectos, sustituye las ilustraciones por ellas: el efecto
sobre la confianza no se parece.

## Casos e imágenes de proyecto

Los tres casos son **reales** y su descripción sale de [`proyectos.md`](../proyectos.md) (raíz del
repo). Las capturas son propias y viven en `public/proyectos/<slug>/`:

| Caso | Carpeta | Qué es |
|---|---|---|
| Pirkha | `public/proyectos/pirkha/` | Plataforma de hosting que se activa sola tras el pago |
| BlackTrack | `public/proyectos/blacktrack/` | Diario de operaciones con análisis por IA |
| Pool Bautista Academy | `public/proyectos/landing-pool/` | Página de venta que convierte por WhatsApp |

**Ninguno lleva métricas.** Las cifras que estos productos exhiben en sus propias webs son
declaraciones de sus dueños, no resultados que Kovenza pueda acreditar; el campo `results` está
vacío a propósito y la tarjeta y el modal se adaptan.

Para añadir un caso nuevo:

1. Copia las capturas en `public/proyectos/<slug>/` y conviértelas a WebP (ancho máximo 1440 px).
2. Añade la entrada en `src/data/projects.ts` con `cover`, `shots` y sus `width`/`height` reales
   —los explícitos evitan el salto de layout— y la categoría en `filter`.

**Las imágenes son opcionales**: si una toma no tiene `src`, el modal dibuja un placeholder con su
leyenda en lugar de romperse. Si el caso no tiene `cover`, la tarjeta cae a una miniatura dibujada.

> ⚠️ El build **no verifica tipos**. Un campo obligatorio que falte en `projects.ts` no rompe la
> compilación: revienta en el navegador al abrir el modal, y en silencio. Si tocas la forma de los
> datos, abre un caso y compruébalo.

### Detalle del caso (`CaseModal.astro`)

- Se abre desde «Ver caso completo» en la tarjeta del caso. Sin JavaScript, ese enlace ancla a la
  propia tarjeta en lugar de no hacer nada.
- Cierra con la X, con `Esc` o clic fuera, y atrapa el foco mientras está abierto.
- Omite los bloques sin dato (métricas, cliente, duración) en vez de mostrarlos vacíos.
- Si una imagen real falla al cargar, cae al placeholder con la leyenda de la pantalla.
- Los datos viajan en un `<script type="application/json">`, no como HTML: no se duplica el
  contenido en el documento.

**Solo se desplaza la columna de texto.** El diálogo es una caja flex de altura acotada con
`overflow: hidden`; la columna de imágenes va con `overflow: hidden` y el scroll vive dentro de
`.modal__info`. Así la captura, las miniaturas, las etiquetas y el CTA siguen a la vista mientras se
lee. Para que un hijo de rejilla pueda encogerse y aparezca su scroll interno hace falta
`min-height: 0` en las dos columnas: sin eso no funciona. Por debajo de 880 px eso no aplica y
vuelve a desplazarse el diálogo entero.

**Categoría y estado van bajo las miniaturas**, junto al botón, no en la columna de texto, para que
no se pierdan al desplazarla. Por eso tampoco se repiten en la tabla de datos.

> ⚠️ **La trampa de este componente: los estilos con ámbito no llegan al HTML que inyecta el JS.**
> Astro marca con `data-astro-cid-*` solo los elementos de la plantilla y reescribe los selectores
> para exigir ese atributo. Todo lo que se crea con `innerHTML` —la captura, las miniaturas, las
> etiquetas, las métricas, los bloques del caso, la tabla de datos y la lista de «Qué incluye»— se
> quedaba **sin ningún estilo**: la captura salía a 498×630, aplastada, porque lo único que actuaba
> era el atributo `height` del `<img>`.
>
> Por eso esos selectores van como `.contenedor :global(hijo)`: el contenedor sigue con ámbito (no
> se escapa nada al resto del sitio) y el descendiente no. **Si añades una regla nueva para algo que
> pinte el JS, tiene que ir igual.**

Las capturas van en `object-fit: contain`, no `cover`: son pantallas completas de 1440 px de ancho
con proporciones de 1.78 a 2.29, y recortadas a la caja del visor se perdía casi un tercio del
ancho. El visor tiene proporción fija 16/9 —cerca de la de las capturas— para que no dé saltos al
cambiar de miniatura, y puede encogerse (`flex: 0 1 auto`) para que en una ventana baja ceda altura
antes que dejar el CTA fuera.

## Qué se eliminó de la maqueta anterior, y por qué

Esta propuesta se generó con datos de muestra que parecían reales. Todos se retiraron:

| Se eliminó | Por qué | Cómo se recupera |
|---|---|---|
| 7 casos de estudio ficticios (Andina, Vertex, MediTurno, FleetOne, TradeLab, Kasa, Solano) | Clientes y métricas inventados | Añadir proyectos reales a `data/projects.ts` |
| Métricas de BlackTrack (+218% usuarios, 9.4% conversión, 118 ms) | No verificadas; el README anterior ya las marcaba como de muestra | Completar `results` con cifras reales |
| Cinta de 8 logos de clientes (`ClientLogos.astro`) | Ninguno era cliente | `clientLogos` en `data/testimonios.ts` |
| 3 testimonios con nombre, cargo y empresa | Personas inventadas | `testimonials` en `data/testimonios.ts` |
| Barra «4.8/5 · 182 evaluaciones» y «182 clientes» | Reseñas sin sistema verificable = spam de datos estructurados | Enlazar Google Business o Clutch cuando existan |
| `METRICS` completo (347 proyectos, 84% retención, 99.94% uptime) | Números inverificables | Volver a declararlos solo si son ciertos y sustentables |
| 6 personas de equipo con LinkedIn falso y 4 certificaciones | Perfiles inexistentes; se comprueba en un clic | La sección de equipo se retiró entera; habría que rehacerla con personas reales |
| Línea de tiempo 2018–2026 y «8 años construyendo software» | Historia inventada | Reescribir con las fechas reales de la empresa |
| «Quedan 2 cupos para setiembre 2026» | Urgencia fabricada | Solo si la disponibilidad real es esa |
| Precios de los 6 servicios (S/ 4,500 … S/ 25,000) y 3 planes de soporte con SLA | Rangos inventados que comprometen comercialmente | `priceFrom` en `data/services.ts` |
| Dirección de oficina en San Isidro, RUC y teléfono | Datos falsos que rompen el NAP con Google | `BUSINESS` en `consts.ts` |
| 4 iconos sociales con `href="#"` y newsletter sin backend | Enlaces y promesas que no llevan a ninguna parte | `SOCIALS` en `consts.ts` |

## ⚠️ Pendiente antes de publicar

Datos que **deben** existir antes de que el sitio salga a producción:

- [ ] `BUSINESS.taxId` — RUC real de Castro Capital Group S.A.C.
- [ ] `BUSINESS.whatsappE164` y `BUSINESS.phone` — número real (E.164, sin `+` para WhatsApp)
- [ ] Confirmar que `hola@kovenza.pe` está operativo y que el dominio `kovenza.pe` apunta al sitio
- [ ] Redirección 301 de `www.kovenza.pe` → `kovenza.pe` y HTTPS forzado
- [ ] `priceFrom` de los 4 servicios: la guía pide mostrar rangos, no esconderlos
- [ ] `SOCIALS` — añadir solo perfiles publicados y activos
- [ ] Completar los casos con lo que falte por verificar: cliente, duración y equipo asignado
- [ ] Sustituir las ilustraciones de `public/ui/` por capturas reales de producto cuando existan
- [ ] `public/og-image.png` — hay una versión generada por
      [`scripts/generate-og-image.mjs`](scripts/generate-og-image.mjs) (1200×630, sin dependencias).
      Sustitúyela por la pieza del diseñador cuando exista
- [ ] Decidir sobre la sección «Seguimiento del proyecto» (`Portal.astro`): describe tablero
      compartido + staging + reportes, que es lo que ya prometen el Proceso y las FAQ. Si eso no se
      va a cumplir, borra la sección; si se construye un portal de verdad, pon capturas reales
- [ ] Confirmar que la cobertura de soporte de `data/maintenance.ts` es contractualmente sostenible
- [ ] Revisión legal de `/privacidad` y `/terminos`
- [ ] Conectar el formulario de contacto a un endpoint real — hoy valida y confirma **solo en el
      cliente** (`Contact.astro`)
- [ ] Rich Results Test y Schema Markup Validator en verde
- [ ] Lighthouse móvil ≥ 90 en las cuatro categorías
- [ ] Enviar el sitemap en Google Search Console tras el primer deploy

## Decisiones que se apartan de la guía

- **Menú superior:** la guía no lo trata. El nav lleva 6 entradas (Nosotros, Servicios, Casos,
  Proceso, Soporte, FAQ) y el resto se alcanza desde el footer, que enlaza todas las secciones
  para no dejar ninguna huérfana.
- **Prueba social:** la guía pide logos, testimonios y métricas de agencia. No hay ninguno que sea
  real todavía, y la misma guía prohíbe inventarlos, así que esas secciones se ocultan solas hasta
  que existan. Lo que sí sostiene la página son los tres casos con capturas propias y las respuestas
  del FAQ.
- **Sin franja bajo el hero:** las tres tarjetas que se montaban sobre la imagen (código propio,
  precio cerrado, 30 días de soporte) se retiraron por decisión del cliente.
- **Precios:** la guía marca «no mostrar precios» como error. Se muestran los plazos y se deja el
  precio fuera hasta tener rangos reales, porque publicar un rango inventado compromete la venta.
- **Sin galería:** la cinta 3D con carrusel infinito se retiró por decisión del cliente. Con un
  solo caso repetía las mismas tres capturas y duplicaba a la sección de casos. El detalle del
  proyecto sobrevive en `CaseModal.astro`.
- **Sin banda CTA:** el bloque «Un buen software sostiene el crecimiento» (`CtaBand.astro`, entre
  Servicios y Casos) se retiró por decisión del cliente. El diagnóstico gratuito que ofrecía sigue
  disponible en la tarjeta lateral del FAQ y en el formulario de contacto.
- **Sin sección de garantías:** «Lo que pasa si algo sale mal, por escrito» (`Guarantees.astro`,
  entre Soporte y FAQ) se retiró por decisión del cliente. Eran las seis condiciones de reducción de
  riesgo. El FAQ cubre cuatro —código propio, soporte tras el lanzamiento, pagos por hitos y precio
  cerrado—, pero **la cancelación con 15 días de aviso y el NDA sin costo ya no aparecen en ninguna
  parte de la web**. Si quieres recuperarlas sin la sección, el sitio natural son dos preguntas
  nuevas en `data/faqs.ts`.
- **Sin sección de equipo:** «Hablas con quien escribe el código» (`Team.astro` + `data/equipo.ts`)
  se retiró por decisión del cliente. Con el archivo de personas vacío era una sección de una sola
  frase, y esa frase ya la responde el FAQ en «¿Con quién voy a hablar durante el proyecto?». Se
  quitaron también su enlace del footer y la entrada `equipo` de `SECTIONS`.
