import { ProductCatalogItem } from './types';
export const CATALOG_ITEMS: ProductCatalogItem[] = [
  {
    id: '1', name: 'Ajuar de Nacimiento Premium', category: 'clothing', brand: 'Brotecitos', tag: 'Primer Ajuar',
    description: 'Ajuar de bienvenida confeccionado en dócil algodón pima. Incluye batita, ranita, gorrito, mitones y manta de algodón doble faz con finas terminaciones en picot. Se puede anexar body, babero y babita en el mismo estampado.',
    sizes: ['Prematuro', 'Talle 0', 'Talle 1'],
    features: ['Algodón hipoalergénico', 'Costuras planas invisibles', 'Terminaciones de picot', 'Estampas para nena, varón y unisex'],
  },
  {
    id: '2', name: 'Ajuares sin Manta', category: 'clothing', brand: 'Brotecitos', tag: 'Algodón orgánico',
    description: 'Conjuntos de algodón orgánico. Opciones: body, ranita y gorro en talles 0 y 1; o batita, ranita y gorro en talle 0.',
    sizes: ['Talle 0', 'Talle 1'],
    features: ['Algodón orgánico certificado', 'Broches reforzados con protección para la piel', 'Súper suaves y cómodos'],
  },
  {
    id: '3', name: 'Conjuntos y Enteritos de Plush', category: 'clothing', brand: "Brotecitos / Reino Mora / L'elefantino", tag: 'Plush',
    description: 'Campera o buzo de plush supersuave con pantalón o ranita al tono. Enteritos con cierre delantero o trasero y pañalero. Excelente abrigo para los primeros meses de frío.',
    sizes: ['0', '1', '3M', '6M', '9M'],
    features: ['Plush tradicional y bifaz', 'Broches de presión reforzados', 'Súper abrigado y tierno'],
  },
  {
    id: '4', name: 'Vestidos y Jumper', category: 'clothing', brand: "Brotecitos / Reino Mora / Cari / L'elefantino", tag: 'Vestidos',
    description: 'Vestidos infantiles en tusor, algodón, jean y plush. Variedad de telas y estampas según la temporada. Ideales para eventos, cumpleaños y paseos.',
    sizes: ['0-3M', '3-6M', '9-12M', '18-24M', '2', '4', '6', '8 años'],
    features: ['Bordados artesanales únicos', 'Botones de nácar, cuellos y excelentes terminaciones', 'Algodón prelavado y fácil de lavar'],
  },
  {
    id: '5', name: 'Remeras', category: 'clothing', brand: 'Gepetto', tag: 'Vestimenta urbana',
    description: 'Confeccionadas con telas prelavadas y estampas románticas o cancheras, con motivos acordes a la edad. Colores vibrantes y de gran durabilidad para conservar su aspecto lavado tras lavado.',
    sizes: ['1', '2', '3', '4', '6', '8 años'],
    features: ['Estampas soñadas y botones en el cuello para los más pequeños', 'Algodones de primera calidad', 'Ideales para jugar al aire libre'],
  },
  {
    id: '6', name: 'Buzos y Pantalones de Frisa', category: 'clothing', brand: 'Gepetto', tag: 'Vestimenta urbana',
    description: 'Confeccionados con telas prelavadas y frisa premium, suave, abrigada y resistente. Su interior afelpado brinda máxima comodidad y excelente conservación del calor.',
    sizes: ['1', '2', '3', '4', '6', '8 años'],
    features: ['Estampas soñadas y botones en el cuello para los más pequeños', 'Frisa de primera calidad', 'Ideales para jugar al aire libre'],
  },
  {
    id: '7', name: 'Shorts, Leggings y Jeans', category: 'clothing', brand: 'Gepetto', tag: 'Vestimenta urbana',
    description: 'Variedad de telas y modelos: denim inteligente ultraelástico y gabardina elastizada en distintos colores.',
    sizes: ['1', '2', '3', '4', '6', '8 años'],
    features: ['Cinturas regulables', 'Bordados y estampas', 'Calce cómodo y moderno para todos los días'],
  },
  {
    id: '8', name: 'Zapatitos No Caminantes con Antideslizante', category: 'footwear', brand: 'Gorditoo', tag: 'Calzado no caminante',
    description: 'Zapatitos blandos y guillerminas confeccionados en cuero sintético ecológico, gamuza, plush o algodón, con suela antideslizante.',
    sizes: ['Talle 14', 'Talle 15', 'Talle 16', 'Talle 17'],
    features: ['Suela blanda antideslizante', 'Velcro regulable o cordones', 'Horma cómoda para los dedos y empeines altos'],
  },
  {
    id: '9', name: 'Zapatos, Guillerminas y Botas', category: 'footwear', brand: 'Berni / Pancita', tag: 'Calzado caminante',
    description: 'Calzado infantil en cuero ecológico o gamuza, reforzado en punta y talón, con plantilla acolchada anatómica para acompañar sus primeros pasos firmes.',
    sizes: ['Talle 18 al 26'],
    features: ['Hebilla o velcro en calzado bajo; cierre o velcro en botas', 'Plantilla extraíble', 'Excelente flexibilidad'],
  },
  {
    id: '10', name: 'Juego de Sábanas', category: 'linen', brand: 'Las Floritas', tag: 'Sueño confortable',
    description: 'Juego completo de tres piezas: sábana superior, ajustable y funda de almohada, en batista de algodón y poliéster. Telas lisas o estampadas con detalles de guarda y puntilla.',
    sizes: ['Catre', 'Colecho', 'Cuna', 'Practicuna'],
    features: ['Algodón y poliéster', 'Apto para lavado intensivo a máquina', 'Hilos hipoalergénicos'],
  },
  {
    id: '11', name: 'Toallones, Cambiadores, Babitas, Almohadones y Muñecos', category: 'linen', brand: 'Las Floritas / Concepto Deco Bebés', tag: 'Blanquería',
    description: 'Confecciones en tusor, gasa, tejido doble felpa y algodón, diseñadas para mimar al bebé y cuidar su piel. Incluye cambiadores plegables acolchados, impermeables y lavables.',
    sizes: ['Único (0 a 3 años)'],
    features: ['Doble felpa ultraabsorbente', 'Algodones supersuaves', 'Todo pegado y cosido, sin piezas que puedan lastimar'],
  },
  {
    id: '12', name: 'Bolsos y Mochilas Maternales', category: 'bags', brand: 'Las Floritas', tag: 'Organización maternal',
    description: 'Fabricados en cuero sintético impermeable de alta resistencia, con costuras reforzadas y múltiples bolsillos térmicos interiores para mamaderas.',
    sizes: ['Tamaño único'],
    features: ['Incluye cambiador acolchado', 'Ganchos universales para cochecito', 'Bolsillo térmico para conservar la temperatura'],
  },
];

/**
 * Qué producto muestra cada foto: la clave es la hora que figura en el nombre del archivo.
 * Para corregir una foto, cambiar su número por el id de otro producto.
 */
const PHOTO_PRODUCTS: Record<string, string> = {
  // Ajuar
  '15.04.55 (1)': '2', '15.04.55 (2)': '2', '15.04.55': '1', '15.04.56': '2', '15.29.35': '2',
  '15.29.36 (1)': '1', '15.29.36': '1', '15.29.37 (1)': '1', '15.29.37': '2', '15.29.39 (1)': '2', '15.29.39': '1',
  // Bebés
  '11.17.33': '1', '11.17.34': '2', '11.17.35': '2', '11.17.37': '2', '11.17.40': '2',
  // Ropa urbana
  '15.19.22 (1)': '6', '15.19.22 (2)': '3', '15.19.22 (3)': '7', '15.19.22': '4',
  '15.19.23 (1)': '7', '15.19.23 (2)': '5', '15.19.23 (3)': '5', '15.19.23': '6',
  '15.19.24 (1)': '6', '15.19.24 (2)': '6', '15.19.24': '5',
  '15.19.25 (1)': '4', '15.19.25 (2)': '4', '15.19.25': '7', '15.19.26': '4',
};

export const productById = (id: string) => CATALOG_ITEMS.find((item) => item.id === id)!;

/** `path` es la ruta del archivo original, por ejemplo ".../WhatsApp Image 2026-06-19 at 15.04.55 (1).jpeg". */
export function productFor(path: string): ProductCatalogItem {
  const time = path.match(/ at (.+)\.\w+$/)?.[1] ?? '';
  // Calzado: la tanda de las 15.23 son no caminantes y la de las 15.25, caminantes.
  if (time.startsWith('15.23.')) return productById('8');
  if (time.startsWith('15.25.')) return productById('9');
  return productById(PHOTO_PRODUCTS[time] ?? '2');
}

/** Una ficha puede personalizar sus datos sin cambiar otras fotos del mismo producto. */
export function productForCard(card: { product: string; brand?: string; sizes?: string[] }): ProductCatalogItem {
  const item = productById(card.product);
  return { ...item, brand: card.brand ?? item.brand, sizes: card.sizes ?? item.sizes };
}
