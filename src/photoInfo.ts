/**
 * Datos que se leen al pasar el mouse (o tocar) cada foto del tren.
 * SON DE EJEMPLO: para cargar los reales, completar PHOTO_OVERRIDES con parte del nombre del archivo.
 */
export type PhotoInfo = { model: string; sizes: string; colors: string };

export type PhotoGroup = 'bebes' | 'ajuar' | 'urbana' | 'calzado';

/** Ejemplo: '15.04.55': { model: 'Ajuar Nube', sizes: '0 y 1', colors: 'Blanco, celeste' } */
export const PHOTO_OVERRIDES: Record<string, PhotoInfo> = {};

const EXAMPLES: Record<PhotoGroup, { models: string[]; sizes: string[]; colors: string[] }> = {
  bebes: {
    models: ['Conjunto Nube', 'Enterito Osito', 'Body Algodón', 'Conjunto Brisa'],
    sizes: ['0 a 3 meses', '3 a 6 meses', '6 a 9 meses'],
    colors: ['Blanco, celeste', 'Crudo, rosa', 'Gris, beige'],
  },
  ajuar: {
    models: ['Ajuar Estrellitas', 'Ajuar Primer Abrazo', 'Ajuar Conejito', 'Ajuar Lunares'],
    sizes: ['Prematuro, 0 y 1', '0 y 1', '0'],
    colors: ['Blanco, celeste', 'Rosa, crudo', 'Verde agua, gris'],
  },
  urbana: {
    models: ['Vestido Margarita', 'Buzo Aventura', 'Jean Explorador', 'Remera Sol'],
    sizes: ['1 a 4 años', '2 a 6 años', '4 a 8 años'],
    colors: ['Denim, blanco', 'Azul, gris', 'Mostaza, crudo'],
  },
  calzado: {
    models: ['Guillermina Clara', 'Zapatilla Pasitos', 'Botita Abrigo', 'Zapato Blandito'],
    sizes: ['14 al 17', '18 al 22', '21 al 26'],
    colors: ['Blanco, rosa', 'Azul, camel', 'Negro, marrón'],
  },
};

export function photoInfo(group: PhotoGroup, src: string, index: number): PhotoInfo {
  const override = Object.entries(PHOTO_OVERRIDES).find(([key]) => src.includes(key));
  if (override) return override[1];
  const { models, sizes, colors } = EXAMPLES[group];
  return { model: models[index % models.length], sizes: sizes[index % sizes.length], colors: colors[index % colors.length] };
}
