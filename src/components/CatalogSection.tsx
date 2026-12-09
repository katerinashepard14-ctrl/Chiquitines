import React, { useState } from 'react';
import { ProductCatalogItem } from '../types';
import BalloonCatalog, { BalloonGallery } from './BalloonCatalog';
import Areas, { AreaFilter } from './Areas';
import BrandCharacter from './BrandCharacter';
import MobileToggle, { useDesktop } from './MobileSwitch';
import MARIPOSA from '../assets/illustrations/mariposa.svg';
import BEBE_GATEANDO from '../assets/illustrations/bebe-gateando.svg';
import { productById, productFor } from '../products';

const AJUAR_IMAGES = Object.entries(import.meta.glob('../../FotosSilvia/Ajuar/*.{jpeg,jpg,png,webp}', { eager: true, query: '?url', import: 'default' })) as [string, string][];
const BABY_IMAGES = Object.entries(import.meta.glob('../../FotosSilvia/Bebes/*.{jpeg,jpg,png,webp}', { eager: true, query: '?url', import: 'default' })) as [string, string][];
const URBAN_IMAGES = Object.entries(import.meta.glob('../../FotosSilvia/Ropa_Urbana/*.{jpeg,jpg,png,webp}', { eager: true, query: '?url', import: 'default' })) as [string, string][];
const SHOES_IMAGES = Object.entries(import.meta.glob('../../FotosSilvia/Zapatos/*.{jpeg,jpg,png,webp}', { eager: true, query: '?url', import: 'default' })) as [string, string][];

// Cada entrada es [archivo original, dirección publicada de la foto].
const photos = (images: [string, string][]) => images.map(([path, src]) => ({ src, item: productFor(path) }));

const GALLERIES: BalloonGallery[] = [
  { group: 'bebes', title: 'Ternura que inspira cada detalle', description: 'Bebés disfrutando la suavidad, el abrigo y la comodidad de prendas pensadas especialmente para acompañar sus primeros meses.', photos: photos(BABY_IMAGES) },
  { group: 'ajuar', eyebrow: 'Primeros días', title: 'Ajuares para recibirlos con ternura', description: 'Conjuntos suaves y delicados para acompañar sus primeros días. Explorá colores, estampas y terminaciones reales disponibles en el local.', photos: photos(AJUAR_IMAGES) },
  { group: 'urbana', eyebrow: 'De 1 a 8 años', title: 'Ropa urbana para crecer jugando', description: 'Prendas cómodas, abrigadas y llenas de color para todos los días, seleccionadas para seguir el ritmo de los más chicos.', photos: photos(URBAN_IMAGES) },
  { group: 'calzado', eyebrow: 'Del talle 14 al 26', title: 'Calzado para cada pequeño paso', description: 'Modelos blandos para no caminantes y opciones anatómicas para quienes ya exploran el mundo sobre sus propios pies.', photos: photos(SHOES_IMAGES) },
  // Todavía sin fotos propias: se muestran con su ficha completa hasta que lleguen.
  { group: 'accesorios', eyebrow: 'Para su descanso y sus paseos', title: 'Blanquería, bolsos y mochilas', description: 'Sábanas, toallones, cambiadores, bolsos y mochilas maternales.', photos: ['10', '11', '12'].map((id) => ({ item: productById(id) })) },
];

// Todas las fotos cargadas, para recorrer en la ficha las de un mismo producto.
const ALBUM = GALLERIES.flatMap((gallery) => gallery.photos);

type Filter = 'all' | ProductCatalogItem['category'] | AreaFilter;

// Qué colecciones y qué categorías de producto muestra cada filtro.
const FILTERS: Record<Filter, { groups?: string[]; categories?: ProductCatalogItem['category'][] }> = {
  all: {},
  clothing: { categories: ['clothing'] },
  organica: { groups: ['bebes', 'ajuar'] },
  urbana: { groups: ['urbana'] },
  footwear: { categories: ['footwear'] },
  linen: { categories: ['linen'] },
  bags: { categories: ['bags'] },
  accessories: { categories: ['linen', 'bags'] },
};

const TABS: { id: Filter; label: string; also: Filter[] }[] = [
  { id: 'all', label: 'Todo el Catálogo', also: [] },
  { id: 'clothing', label: 'Vestimenta', also: ['organica', 'urbana'] },
  { id: 'footwear', label: 'Calzado (14 al 26)', also: [] },
  { id: 'linen', label: 'Blanquería', also: ['accessories'] },
  { id: 'bags', label: 'Bolsos & Mochilas', also: ['accessories'] },
];

export default function CatalogSection({ onSelectProduct }: { onSelectProduct: (product: ProductCatalogItem) => void }) {
  const [filter, setFilter] = useState('all' as Filter);
  const [tap, setTap] = useState(0);
  const desktop = useDesktop();
  const { groups, categories } = FILTERS[filter];
  const galleries = GALLERIES
    .filter((gallery) => !groups || groups.includes(gallery.group))
    .map((gallery) => ({ ...gallery, photos: gallery.photos.filter((photo) => !categories || categories.includes(photo.item.category)) }))
    .filter((gallery) => gallery.photos.length > 0);

  const explore = (area: AreaFilter) => {
    setFilter(area);
    requestAnimationFrame(() => document.getElementById('catalogo')?.scrollIntoView());
  };

  return (
    <>
      <Areas onExplore={explore} />
      <section id="catalogo" data-edge="top" data-line className="paper overflow-x-clip bg-brand-bg/60 border-y border-brand-blue-soft/20">
        {/* El encabezado y los filtros comparten la primera pantalla con el primer grupo de fotos. */}
        <div data-fit="scale">
        <div data-head className="px-4 pt-[19px] md:pt-[38px] lg:pt-14">
        <div className="page max-w-6xl mx-auto">
          {/* Los personajes van a los lados del título, apoyados sobre los botones de filtro. */}
          <div className="grid grid-cols-[1fr_auto_1fr] items-end gap-x-2 md:gap-x-6">
            {/* Misma escala de dibujo que el bebé gateando (90% de su ancho) para igualar trazo y espacio. */}
            <BrandCharacter src={MARIPOSA} from={-60} className="relative z-10 w-[90%] max-w-[135px] justify-self-end md:max-w-[180px]" />
            <div className="text-center pb-3 md:pb-8">
              <h2 className="text-3xl md:text-5xl font-display uppercase tracking-wide text-brand-blue">Colecciones</h2>
              <p className="mt-1 font-display font-medium text-base md:text-[19.2px] text-brand-text">Nuestros chiquitines</p>
            </div>
            <BrandCharacter src={BEBE_GATEANDO} from={60} hover={{ x: -14 }} className="relative z-10 w-full max-w-[150px] justify-self-start md:max-w-[200px]" />
          </div>
          <div className="relative z-10 flex flex-wrap justify-center gap-2 mt-1">
            {TABS.map((tab) => {
              const active = filter === tab.id || tab.also.includes(filter);
              return <button key={tab.id} type="button" data-btn={active ? 'fill' : 'line'} aria-pressed={active} onClick={() => setFilter(tab.id)} className={`px-3 py-2 md:px-5 md:py-2.5 rounded-full text-xs md:text-sm font-extrabold transition-all uppercase tracking-wide cursor-pointer ${active ? 'bg-brand-blue text-white shadow-md scale-102' : 'bg-white hover:bg-brand-blue-soft/20 text-[#6B5E53] border border-brand-blue-soft/30'}`}>{tab.label}</button>;
            })}
          </div>
          {!desktop && <div className="relative z-20 mt-4 pb-5 [&>div]:mb-1"><MobileToggle active={tap} onChange={setTap} /></div>}
        </div>
        </div>
        <div key={filter}><BalloonCatalog galleries={galleries} album={ALBUM} tap={desktop ? undefined : tap} onConsult={onSelectProduct} /></div>
        </div>
      </section>
    </>
  );
}
