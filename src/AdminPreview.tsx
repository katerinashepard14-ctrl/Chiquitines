import { useState } from 'react';
import { ContentContext } from './content';
import { collectionNames, type Content } from './contentSchema';
import { productForCard } from './products';
import { PAPER } from './ink';
import { useSize } from './components/InkFrame';
import { useDesktop } from './components/MobileSwitch';
import CatalogSection from './components/CatalogSection';
import NewArrivals from './components/NewArrivals';
import BrandHighlights from './components/BrandHighlights';
import Footer from './components/Footer';
import LocationHours from './components/LocationHours';
import PhotoCard, { type Photo } from './components/PhotoCard';
import ProductModal from './components/ProductModal';

export const tabs = ['Nuevos ingresos', 'Colecciones', 'Selección de marcas', 'Marcas oficiales', 'Horarios', 'Dirección'] as const;
export type Tab = typeof tabs[number];
type Group = keyof typeof collectionNames;

export default function AdminPreview({ draft, tab, group, photoId }: {
  draft: Content; tab: Tab; group: Group; photoId: string;
}) {
  const [opened, setOpened] = useState('');
  const [canvas, { width }] = useSize<HTMLDivElement>();
  const desktop = useDesktop();
  const scale = desktop && width > 0 ? Math.min(1, width / 1280) : 1;
  const canvasStyle = desktop ? { width: 1280, zoom: scale } : undefined;
  const rows = draft.collections[group];
  const row = rows.find((item) => item.id === photoId) ?? rows[0];
  const photo: Photo | undefined = row && {
    ...row, item: productForCard({ ...row, sizes: row.sizes?.map((size) => size.trim()).filter(Boolean) }),
  };
  const noop = () => {};
  const footer = tab === 'Marcas oficiales' || tab === 'Dirección' || tab === 'Horarios';
  return (
    <aside aria-label="Vista previa en vivo" className="min-w-0 overflow-hidden rounded-3xl border border-brand-blue-soft bg-white shadow-sm lg:sticky lg:top-28">
      <header className="flex items-center justify-between gap-2 border-b border-brand-blue-soft bg-brand-sky p-4">
        <h2 className="font-brand text-2xl">Vista previa</h2>
        <span className="rounded-full bg-white px-3 py-1 text-xs font-extrabold">En vivo</span>
      </header>
      <div ref={canvas} className="max-h-[68vh] overflow-auto text-brand-text" style={{ '--paper': 'url(' + PAPER + ')' } as React.CSSProperties}
        onClickCapture={(event) => {
          if (event.target instanceof Element && event.target.closest('a')) event.preventDefault();
        }}>
        <ContentContext.Provider value={draft}>
          <div style={canvasStyle}>
          {tab === 'Nuevos ingresos' && (draft.arrivals.length > 0
            ? <NewArrivals onSelectProduct={noop} />
            : <p className="p-5">Todavía no hay nuevos ingresos.</p>)}
          </div>
          {tab === 'Colecciones' && <div className="paper bg-brand-bg p-5">
            <h3 className="mb-4 text-center font-brand text-2xl text-brand-blue">{collectionNames[group]}</h3>
            {photo
              ? <div className="mx-auto w-full max-w-[270px]">
                <PhotoCard photo={photo} alt={photo.item.name} line={3} seed={1} showDetails
                  isNew={Boolean(photo.src && draft.arrivals.some((arrival) => arrival.src === photo.src))}
                  onMore={() => setOpened(photo.id ?? '')} />
                {opened && opened === photo.id && <ProductModal photo={photo} photos={[photo]} onClose={() => setOpened('')} onConsult={noop} />}
              </div>
              : <p className="text-center">Todavía no hay fichas en esta colección.</p>}
          </div>}
          <div style={canvasStyle}>
          {tab === 'Colecciones' && rows.length > 0 && <CatalogSection onSelectProduct={noop} previewGroup={group} />}
          {tab === 'Selección de marcas' && <BrandHighlights />}
          {(tab === 'Dirección' || tab === 'Horarios') && <LocationHours />}
          {footer && <Footer />}
          </div>
        </ContentContext.Provider>
      </div>
    </aside>
  );
}
