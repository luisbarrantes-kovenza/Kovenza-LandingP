/**
 * Convierte las capturas de /IMAGENES a WebP dentro de public/proyectos/blacktrack.
 *
 *   node scripts/optimize-images.mjs
 *
 * WebP con calidad 82 y ancho máximo de 1440 px: es el punto donde las capturas
 * de interfaz siguen viéndose nítidas y el archivo baja de ~200 KB a ~60 KB.
 * Usa sharp, que ya viene con Astro, así que no añade dependencias.
 */
import { mkdir, readdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import sharp from 'sharp';

const root = fileURLToPath(new URL('..', import.meta.url));
const source = path.join(root, '..', 'IMAGENES');
const target = path.join(root, 'public', 'proyectos', 'blacktrack');

/** Normaliza el nombre del archivo de origen al slug que usan los datos. */
const rename = (file) =>
  path
    .basename(file, path.extname(file))
    .toLowerCase()
    .replace('blactrack', 'blacktrack');

await mkdir(target, { recursive: true });

const files = (await readdir(source)).filter((f) => /\.(jpe?g|png|webp)$/i.test(f));

for (const file of files) {
  const image = sharp(path.join(source, file));
  const { width, height } = await image.metadata();

  const output = await image
    .resize({ width: Math.min(width ?? 1440, 1440), withoutEnlargement: true })
    .webp({ quality: 82 })
    .toBuffer();

  const name = `${rename(file)}.webp`;
  await writeFile(path.join(target, name), output);

  const meta = await sharp(output).metadata();
  console.log(`${file} → ${name}  ${meta.width}x${meta.height}  ${(output.length / 1024).toFixed(0)} KB`);
}
