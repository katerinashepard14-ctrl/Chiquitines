import { saveRevision } from './history.ts';
import { createHash } from 'node:crypto';
import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import sharp from 'sharp';
import type { DatabaseSync } from 'node:sqlite';
import { CATALOG_ITEMS, productFor } from '../src/products.ts';
import { CHIPS, EXCLUSIVE, MAIN_TEXT, MAIN_TITLE, OTHERS } from '../src/brandDefaults.ts';
import { contentSchema, type Content } from '../src/contentSchema.ts';

export async function storePhoto(db: DatabaseSync, buffer: Buffer) {
  const input = sharp(buffer, { limitInputPixels: 30_000_000 });
  const { format, pages } = await input.metadata();
  if (!format || !['jpeg', 'png', 'webp', 'heif'].includes(format) || (pages ?? 1) > 1) {
    throw new Error('Elegí una foto JPG, PNG, WebP o HEIC estática.');
  }
  const image = input.rotate().resize({ width: 800, height: 1200, fit: 'inside', withoutEnlargement: true });
  const full = await image.webp({ quality: 82 }).toBuffer();
  const small = await sharp(full).resize({ width: 360, withoutEnlargement: true }).webp({ quality: 80 }).toBuffer();
  const hash = createHash('sha256').update(full).update(small).digest('hex');
  db.prepare('INSERT OR IGNORE INTO photos (hash, full, small) VALUES (?, ?, ?)').run(hash, full, small);
  return '/media/' + hash;
}

const folders = { bebes: 'Bebes', ajuar: 'Ajuar', urbana: 'Ropa_Urbana', calzado: 'Zapatos' } as const;
const arrivals = [
  ['1', 'Ajuar', 'WhatsApp Image 2026-06-19 at 15.04.55.jpeg'],
  ['4', 'Ropa_Urbana', 'WhatsApp Image 2026-06-19 at 15.19.26.jpeg'],
  ['8', 'Zapatos', 'WhatsApp Image 2026-06-19 at 15.23.38.jpeg'],
  ['9', 'Zapatos', 'WhatsApp Image 2026-06-19 at 15.25.38.jpeg'],
];

export async function seed(db: DatabaseSync) {
  const current = db.prepare('SELECT version FROM content WHERE id = 1').get() as { version: number } | undefined;
  const cached = db.prepare("SELECT body FROM seed_content WHERE id = 1").get() as { body: string } | undefined;
  if (cached) {
    if (current) saveRevision(db, cached.body, current.version, 'Inicio del servicio');
    else db.prepare('INSERT INTO content (id, body) VALUES (1, ?)').run(cached.body);
    return;
  }
  const collections: Content['collections'] = {
    bebes: [], ajuar: [], urbana: [], calzado: [],
    accesorios: CATALOG_ITEMS.slice(-3).map((item) => ({ id: item.id, product: item.id })),
  };
  const sources = new Map<string, string>();
  for (const [key, folder] of Object.entries(folders) as [keyof typeof folders, string][]) {
    const files = (await readdir(join('FotosSilvia', folder))).filter((name) => /\.(jpeg|jpg|png|webp)$/i.test(name)).sort();
    for (const [index, name] of files.entries()) {
      const src = await storePhoto(db, await readFile(join('FotosSilvia', folder, name)));
      sources.set(folder + '/' + name, src);
      collections[key].push({ id: key + '-' + index, product: productFor(name).id, src });
    }
  }
  const initial = contentSchema.parse({
    arrivals: arrivals.map(([product, folder, name]) => ({ id: product, product, src: sources.get(folder + '/' + name) })),
    collections,
    brands: {
      title: MAIN_TITLE, badge: 'Exclusivos del local', description: MAIN_TEXT, chips: CHIPS,
      exclusive: EXCLUSIVE.map((brand) => ({ ...brand, drawing: 'mariposa', sizes: '' })),
      secondary: OTHERS,
    },
    official: [...EXCLUSIVE.map((brand) => brand.name), 'Gepetto', 'Brotecitos', 'Cari', 'Las Floritas', 'Gorditoo', 'Berni', 'Pancita']
      .map((name, index) => ({
        id: 'official-' + index, name, featured: index < 2,
        brandId: [...EXCLUSIVE, ...OTHERS].find((brand) => brand.name === name)?.id ?? '',
      })),
    hours: {
      days: 'Lunes a sábados', display: '10 a 19 hs', closedDays: 'Domingos y feriados', closedDisplay: 'Cerrado',
      footer: 'Lunes a sábados, 10 a 19 hs', comfort: 'Edificio histórico techado, ideal para días de lluvia o mucho sol. Climatizado y accesible.',
      opens: '10:00', closes: '19:00', weekdays: [1, 2, 3, 4, 5, 6], holidays: [],
    },
    address: {
      title: 'Mitre 830, Local 10', subtitle: 'Galería Paseo Peatonal. Rosario, Santa Fe.',
      steps: ['Ingresá por calle Mitre 830', 'Buscá el Local 10, en la Galería Paseo Peatonal', 'Reconocé la vidriera con las colecciones de recién nacidos'],
      footer: 'Mitre 830, Local 10, Galería Paseo Peatonal. Rosario.',
      clipboard: 'Mitre 830, Galería Paseo Peatonal, Local 10, Rosario, Santa Fe',
      map: 'https://maps.google.com/?q=Mitre+830,+Rosario,+Argentina',
    },
  });
  const body = JSON.stringify(initial);
  db.prepare('INSERT INTO seed_content (id, body) VALUES (1, ?)').run(body);
  if (current) saveRevision(db, body, current.version, 'Restauración inicial');
  else db.prepare('INSERT INTO content (id, body) VALUES (1, ?)').run(body);
}
