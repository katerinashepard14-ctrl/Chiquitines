import { z } from 'zod';

export const collectionNames = {
  bebes: 'Bebés',
  ajuar: 'Ajuar',
  urbana: 'Ropa urbana',
  calzado: 'Calzado',
  accesorios: 'Blanquería, bolsos y mochilas',
} as const;

export const drawingNames = {
  'nino-saltando': 'Nene saltando',
  'bebe-con-chupete': 'Bebé con chupete',
  'nena-de-rulos': 'Nena de rulos',
  'mariposa': 'Mariposa',
  'bebe-gateando': 'Bebé gateando',
  'nena-senalando': 'Nena señalando',
} as const;

const text = z.string().trim().min(1).max(1200);
const id = z.string().regex(/^[a-z0-9-]{1,80}$/);
const time = z.string().regex(/^(?:[01]\d|2[0-3]):[0-5]\d$/);
const photo = z.object({
  id, product: z.string().regex(/^(?:[1-9]|1[0-2])$/),
  brand: z.string().trim().max(160).optional(),
  sizes: z.array(z.string().trim().min(1).max(45)).min(1).max(30).optional(),
  src: z.string().regex(/^\/media\/[a-f0-9]{64}$/).optional(),
});
const brand = z.object({
  id, name: text, badge: text, style: text, description: text,
  drawing: z.enum(Object.keys(drawingNames) as [keyof typeof drawingNames, ...Array<keyof typeof drawingNames>]),
  sizes: z.string().trim().max(200),
});
const photos = z.array(photo).max(150);
const brands = z.array(brand).max(20);

export const contentSchema = z.object({
  arrivals: z.array(photo.required({ src: true })).max(24),
  collections: z.object({ bebes: photos, ajuar: photos, urbana: photos, calzado: photos, accesorios: photos }),
  brands: z.object({ title: text, badge: text, description: text, chips: z.array(text).max(8), exclusive: brands, secondary: brands }),
  official: z.array(z.object({ id, name: text, featured: z.boolean(), brandId: id.or(z.literal('')) })).max(40),
  hours: z.object({
    days: text, display: text, closedDays: text, closedDisplay: text, footer: text, comfort: text,
    opens: time, closes: time, weekdays: z.array(z.number().int().min(0).max(6)).min(1).max(7),
    holidays: z.array(z.iso.date()).max(366),
  }).refine((hours) => hours.opens < hours.closes, { message: 'La apertura debe ser anterior al cierre.' }),
  address: z.object({
    title: text, subtitle: text, steps: z.array(text).max(10), footer: text, clipboard: text,
    map: z.url({ protocol: /^https$/ }).max(600),
  }),
}).superRefine((data, ctx) => {
  const brands = [...data.brands.exclusive, ...data.brands.secondary];
  for (const rows of [data.arrivals, ...Object.values(data.collections), brands, data.official]) {
    if (new Set(rows.map((row) => row.id)).size !== rows.length)
      ctx.addIssue({ code: 'custom', message: 'Hay elementos con identificadores repetidos.' });
  }
  const ids = new Set(brands.map((brand) => brand.id));
  if (data.official.some((brand) => brand.brandId && !ids.has(brand.brandId)))
    ctx.addIssue({ code: 'custom', path: ['official'], message: 'Hay una marca oficial vinculada a una marca eliminada.' });
});
export type Content = z.infer<typeof contentSchema>;
