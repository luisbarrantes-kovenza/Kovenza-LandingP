/**
 * Genera public/og-image.png (1200×630) sin dependencias externas.
 *
 * Es la imagen que se ve al compartir el enlace en WhatsApp, LinkedIn o X.
 * Meta y X no renderizan SVG, así que tiene que ser PNG o JPG de verdad.
 *
 * Las letras se dibujan como trazos monolineales (campo de distancia con
 * antialias) para no depender de ninguna fuente instalada en el sistema.
 *
 *   node scripts/generate-og-image.mjs
 *
 * ⚠️ Es un marcador de posición de trabajo. Sustitúyelo por la pieza del
 * diseñador cuando exista.
 */
import { deflateSync } from 'node:zlib';
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const W = 1200;
const H = 630;

// Paleta de marca: 1C1640 (índigo de fondo), FF4F92 (magenta) y FF8AB8 (rosa).
const NAVY = [0x1c, 0x16, 0x40];
const NAVY_DEEP = [0x11, 0x0c, 0x26];
const CRIMSON = [0xff, 0x4f, 0x92];
const LAVENDER = [0xff, 0x8a, 0xb8];
const WHITE = [0xff, 0xff, 0xff];

/* --------------------------------------------------------------------------
   Tipografía monolineal: cada glifo son segmentos en una caja 0..1 × 0..1
   -------------------------------------------------------------------------- */

const circle = (cx, cy, r, steps = 20) => {
  const pts = [];
  for (let i = 0; i <= steps; i++) {
    const a = (i / steps) * Math.PI * 2;
    pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]);
  }
  return pts.slice(0, -1).map((p, i) => [...p, ...pts[i + 1]]);
};

/** Encadena una polilínea en segmentos. */
const poly = (pts) => pts.slice(0, -1).map((p, i) => [...p, ...pts[i + 1]]);

const GLYPHS = {
  K: { w: 0.78, seg: [[0, 0, 0, 1], [0, 0.52, 0.74, 0], [0, 0.52, 0.74, 1]] },
  O: { w: 1.02, seg: circle(0.5, 0.5, 0.5, 28) },
  V: { w: 0.84, seg: [[0, 0, 0.42, 1], [0.42, 1, 0.84, 0]] },
  E: { w: 0.72, seg: [[0, 0, 0, 1], [0, 0, 0.7, 0], [0, 0.5, 0.58, 0.5], [0, 1, 0.7, 1]] },
  N: { w: 0.82, seg: [[0, 1, 0, 0], [0, 0, 0.8, 1], [0.8, 1, 0.8, 0]] },
  Z: { w: 0.76, seg: [[0, 0, 0.76, 0], [0.76, 0, 0, 1], [0, 1, 0.76, 1]] },
  A: { w: 0.84, seg: [[0, 1, 0.42, 0], [0.42, 0, 0.84, 1], [0.14, 0.67, 0.7, 0.67]] },
  S: {
    w: 0.78,
    seg: poly([
      [0.74, 0.18], [0.56, 0.02], [0.24, 0.02], [0.05, 0.17], [0.05, 0.36],
      [0.24, 0.47], [0.55, 0.53], [0.74, 0.65], [0.74, 0.83], [0.55, 0.98],
      [0.23, 0.98], [0.04, 0.82],
    ]),
  },
  F: { w: 0.7, seg: [[0, 0, 0, 1], [0, 0, 0.68, 0], [0, 0.48, 0.56, 0.48]] },
  T: { w: 0.82, seg: [[0, 0, 0.8, 0], [0.4, 0, 0.4, 1]] },
  W: { w: 1.06, seg: [[0, 0, 0.26, 1], [0.26, 1, 0.52, 0.32], [0.52, 0.32, 0.78, 1], [0.78, 1, 1.04, 0]] },
  R: {
    w: 0.8,
    seg: [
      ...poly([[0, 1], [0, 0], [0.58, 0], [0.72, 0.15], [0.72, 0.36], [0.58, 0.51], [0, 0.51]]),
      [0.3, 0.51, 0.76, 1],
    ],
  },
  M: { w: 0.94, seg: [[0, 1, 0, 0], [0, 0, 0.46, 0.64], [0.46, 0.64, 0.92, 0], [0.92, 0, 0.92, 1]] },
  D: { w: 0.86, seg: poly([[0, 1], [0, 0], [0.48, 0], [0.78, 0.3], [0.78, 0.7], [0.48, 1], [0, 1]]) },
  I: { w: 0.14, seg: [[0.06, 0, 0.06, 1]] },
  L: { w: 0.66, seg: [[0, 0, 0, 1], [0, 1, 0.66, 1]] },
};

/** Convierte un texto a segmentos en coordenadas de imagen. */
function layout(text, x, y, size, tracking) {
  const segments = [];
  let cursor = x;

  for (const char of text) {
    const glyph = GLYPHS[char];
    if (!glyph) {
      cursor += size * 0.5 + tracking;
      continue;
    }
    for (const [x1, y1, x2, y2] of glyph.seg) {
      segments.push([
        cursor + x1 * size,
        y + y1 * size,
        cursor + x2 * size,
        y + y2 * size,
      ]);
    }
    cursor += glyph.w * size + tracking;
  }

  return { segments, width: cursor - tracking - x };
}

/* --------------------------------------------------------------------------
   Rasterizado
   -------------------------------------------------------------------------- */

const px = new Float64Array(W * H * 3);

const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
const mix = (a, b, t) => a + (b - a) * t;

function setPixel(x, y, color, alpha) {
  if (alpha <= 0 || x < 0 || y < 0 || x >= W || y >= H) return;
  const i = (y * W + x) * 3;
  for (let c = 0; c < 3; c++) px[i + c] = mix(px[i + c], color[c], alpha);
}

/** Distancia de un punto al segmento AB. */
function distToSegment(px0, py0, ax, ay, bx, by) {
  const dx = bx - ax;
  const dy = by - ay;
  const len2 = dx * dx + dy * dy;
  const t = len2 === 0 ? 0 : clamp01(((px0 - ax) * dx + (py0 - ay) * dy) / len2);
  const cx = ax + t * dx;
  const cy = ay + t * dy;
  return Math.hypot(px0 - cx, py0 - cy);
}

/** Pinta trazos con antialias a partir del campo de distancia. */
function stroke(segments, weight, color, alpha = 1) {
  const r = weight / 2;
  // Caja envolvente para no recorrer toda la imagen por cada trazo.
  let minX = W, minY = H, maxX = 0, maxY = 0;
  for (const [x1, y1, x2, y2] of segments) {
    minX = Math.min(minX, x1, x2);
    maxX = Math.max(maxX, x1, x2);
    minY = Math.min(minY, y1, y2);
    maxY = Math.max(maxY, y1, y2);
  }
  const pad = Math.ceil(r + 2);
  const x0 = Math.max(0, Math.floor(minX) - pad);
  const x1 = Math.min(W - 1, Math.ceil(maxX) + pad);
  const y0 = Math.max(0, Math.floor(minY) - pad);
  const y1 = Math.min(H - 1, Math.ceil(maxY) + pad);

  for (let y = y0; y <= y1; y++) {
    for (let x = x0; x <= x1; x++) {
      let d = Infinity;
      for (const [ax, ay, bx, by] of segments) {
        const dist = distToSegment(x + 0.5, y + 0.5, ax, ay, bx, by);
        if (dist < d) d = dist;
      }
      const a = clamp01(r + 0.5 - d);
      if (a > 0) setPixel(x, y, color, a * alpha);
    }
  }
}

function rect(x0, y0, w, h, color, alpha = 1) {
  for (let y = Math.max(0, y0); y < Math.min(H, y0 + h); y++) {
    for (let x = Math.max(0, x0); x < Math.min(W, x0 + w); x++) {
      setPixel(x, y, color, alpha);
    }
  }
}

/* --------------------------------------------------------------------------
   Composición
   -------------------------------------------------------------------------- */

// Fondo: degradado diagonal navy + resplandor carmesí arriba a la derecha.
for (let y = 0; y < H; y++) {
  for (let x = 0; x < W; x++) {
    const t = clamp01((x / W) * 0.55 + (y / H) * 0.65);
    const glow = Math.exp(-(((x - W * 0.86) ** 2) / 260000 + ((y - H * 0.1) ** 2) / 150000));
    const i = (y * W + x) * 3;
    for (let c = 0; c < 3; c++) {
      px[i + c] = mix(mix(NAVY[c], NAVY_DEEP[c], t), CRIMSON[c], glow * 0.42);
    }
  }
}

// Trama de puntos, guiño a la referencia visual.
for (let y = 40; y < H; y += 18) {
  for (let x = 40; x < W; x += 18) {
    const fade = clamp01(1 - (x / W) * 1.15) * 0.5;
    if (fade > 0.02) setPixel(x, y, WHITE, fade * 0.5);
  }
}

// Banda diagonal carmesí en el borde derecho.
for (let y = 0; y < H; y++) {
  const edge = W - 200 + y * 0.55;
  for (let x = Math.floor(edge); x < Math.min(W, edge + 14); x++) {
    setPixel(x, y, CRIMSON, 0.85);
  }
}

// Isotipo: monograma K de la identidad, en lavanda sobre el índigo.
const MX = 108;
const MY = 92;
const MS = 96;
stroke(
  [
    [MX, MY, MX, MY + MS],
    [MX + 6, MY + MS * 0.52, MX + 66, MY],
    [MX + 6, MY + MS * 0.52, MX + 66, MY + MS],
  ],
  16,
  LAVENDER
);

// Wordmark.
const word = layout('KOVENZA', 108, 268, 108, 26);
stroke(word.segments, 15, WHITE);

// Subrayado violeta bajo el wordmark.
rect(108, 268 + 108 + 44, Math.round(word.width), 9, CRIMSON);

// Bajada de marca, igual que el lockup del logo.
const tagline = layout('DESARROLLO DE SOFTWARE', 110, 268 + 108 + 92, 34, 13);
stroke(tagline.segments, 6, LAVENDER, 0.95);

/* --------------------------------------------------------------------------
   Codificación PNG
   -------------------------------------------------------------------------- */

const CRC_TABLE = (() => {
  const table = new Int32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    table[n] = c;
  }
  return table;
})();

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  const body = Buffer.concat([Buffer.from(type, 'ascii'), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(body));
  return Buffer.concat([len, body, crc]);
}

const raw = Buffer.alloc(H * (W * 3 + 1));
for (let y = 0; y < H; y++) {
  raw[y * (W * 3 + 1)] = 0; // filtro None
  for (let x = 0; x < W * 3; x++) {
    const v = px[y * W * 3 + x];
    raw[y * (W * 3 + 1) + 1 + x] = v < 0 ? 0 : v > 255 ? 255 : Math.round(v);
  }
}

const ihdr = Buffer.alloc(13);
ihdr.writeUInt32BE(W, 0);
ihdr.writeUInt32BE(H, 4);
ihdr[8] = 8; // profundidad
ihdr[9] = 2; // color RGB
const png = Buffer.concat([
  Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
  chunk('IHDR', ihdr),
  chunk('IDAT', deflateSync(raw, { level: 9 })),
  chunk('IEND', Buffer.alloc(0)),
]);

const out = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'og-image.png');
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, png);

console.log(`og-image.png · ${W}×${H} · ${(png.length / 1024).toFixed(1)} KB`);
