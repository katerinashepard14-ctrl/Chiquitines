import CatalogImage, { mediaUrl } from './CatalogImage';
import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, Heart, MessageCircle, X } from 'lucide-react';
import { ProductCatalogItem } from '../types';
import { NoPhoto, Photo } from './PhotoCard';
import { InkCard } from './InkFrame';
import { useDesktop } from './MobileSwitch';
import Cloud from './Cloud';

const CATEGORY = { clothing: 'Vestimenta', footwear: 'Calzado', linen: 'Blanquería', bags: 'Maternidad' };

// La ficha mide siempre lo mismo y entra entera; si la pantalla es más chica, se achica completa.
// En escritorio va apaisada y un 30% más chica; en celular, la misma ficha en vertical.
const SIZES = { desktop: { width: 940, height: 590, scale: 0.7 }, mobile: { width: 360, height: 680, scale: 1 } };

/** "Talle 14" se muestra como "14" para que entre en la burbuja. */
const shortSize = (size: string) => size.replace(/^talles?\s+/i, '');

function useFit(width: number, height: number) {
  const [screen, setScreen] = useState(() => [window.innerWidth, window.innerHeight]);
  useEffect(() => {
    const update = () => setScreen([window.innerWidth, window.innerHeight]);
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);
  return Math.min(1, (screen[0] - 20) / width, (screen[1] - 20) / height);
}

function Arrow({ direction, onClick }: { direction: -1 | 1; onClick: () => void }) {
  const Icon = direction < 0 ? ChevronLeft : ChevronRight;
  return (
    <button type="button" aria-label={direction < 0 ? 'Foto anterior' : 'Foto siguiente'} onClick={onClick} className="relative grid h-10 w-[52px] cursor-pointer place-items-center text-white transition hover:scale-110">
      <Cloud line={2.2} fill="#1D4999" seed={direction + 3} />
      <Icon className="relative h-5 w-5" strokeWidth={3} />
    </button>
  );
}

/** La foto como una polaroid, con las flechas en nubes para recorrer las demás fotos del producto. */
function Polaroid({ photos, index, onMove, desktop }: { photos: Photo[]; index: number; onMove: (step: number) => void; desktop: boolean }) {
  // En celular la polaroid conserva su proporción vertical y ocupa el alto que deja el texto.
  const photo = photos[index];
  const many = photos.length > 1;
  return (
    <figure className={`flex h-full -rotate-1 flex-col bg-white shadow-xl ${desktop ? 'p-3 pb-2' : 'mx-auto w-[72%] p-2 pb-1'}`}>
      <div className="relative min-h-0 flex-1">
        <div className="absolute inset-0 overflow-hidden bg-brand-sky">
          {photo.src ? <CatalogImage key={photo.src} src={mediaUrl(photo.src)} alt={photo.item.name} frameClassName="h-full w-full" className="h-full w-full object-cover" /> : <NoPhoto />}
        </div>
        {many && (
          <div className="absolute -bottom-4 left-1/2 flex -translate-x-1/2 gap-4">
            <Arrow direction={-1} onClick={() => onMove(-1)} />
            <Arrow direction={1} onClick={() => onMove(1)} />
          </div>
        )}
      </div>
      <figcaption aria-live="polite" className={`flex items-end justify-center font-brand text-brand-blue ${desktop ? 'h-12 text-lg' : 'h-9 text-sm'}`}>
        {many ? `Foto ${index + 1} de ${photos.length}` : ''}
      </figcaption>
    </figure>
  );
}

function Details({ item, onConsult, desktop }: { item: ProductCatalogItem; onConsult: (item: ProductCatalogItem) => void; desktop: boolean }) {
  const text = desktop ? 'text-sm' : 'text-[12px]';
  return (
    <>
      <p className={`flex flex-wrap items-center gap-x-2 gap-y-1 ${desktop ? 'mb-2.5 pr-12' : 'mb-1'}`}>
        <span className="rounded-full bg-brand-blue px-3 py-1 text-[11px] font-extrabold text-white">{item.tag}</span>
        <span className="text-[11px] font-bold uppercase tracking-widest text-brand-blue">{CATEGORY[item.category]} · {item.brand}</span>
      </p>
      <h3 id="ficha-titulo" className={`font-brand leading-tight text-brand-blue ${desktop ? 'pr-8 text-[32px]' : 'text-[21px]'}`}>{item.name}</h3>
      <p className={`font-semibold text-[#18233F] ${text} ${desktop ? 'mt-2.5 leading-relaxed' : 'mt-1.5 leading-snug'}`}>{item.description}</p>
      <h4 className={desktop ? 'mt-3 font-brand text-xl text-brand-blue' : 'sr-only'}>Talles</h4>
      <ul className={`flex flex-wrap gap-1.5 ${desktop ? 'mt-1' : 'mt-2'}`}>
        {item.sizes.map((size) => <li key={size} className={`grid place-items-center rounded-[46%_54%_50%_50%/52%_48%_52%_48%] border-brand-blue bg-white font-brand text-brand-blue ${desktop ? 'h-11 min-w-11 border-[2.5px] px-2 text-lg' : 'h-7 min-w-7 border-2 px-1.5 text-[13px]'}`}>{shortSize(size)}</li>)}
      </ul>
      <ul className={`border-t-2 border-dashed border-brand-blue-soft ${desktop ? 'my-3 space-y-1 pt-3' : 'my-2 space-y-0.5 pt-2'}`}>
        {item.features.map((feature) => <li key={feature} className={`flex gap-2 font-semibold leading-snug text-[#18233F] ${text}`}><Heart className="mt-0.5 h-3.5 w-3.5 flex-none fill-[#FF0000] text-[#FF0000]" />{feature}</li>)}
      </ul>
      <button type="button" data-btn="fill" onClick={() => onConsult(item)} className={`mt-auto flex w-4/5 flex-none cursor-pointer items-center justify-center gap-2 self-center rounded-full bg-brand-blue whitespace-nowrap font-brand text-white hover:bg-[#163A7A] ${desktop ? 'py-2.5 text-[19px]' : 'py-2 text-[15px]'}`}>
        <MessageCircle className="h-4 w-4 flex-none" />Consultar por WhatsApp
      </button>
    </>
  );
}

/**
 * Ficha completa del producto, como una página de álbum sobre papel. `photos` son todas las fotos
 * cargadas de ese producto y `photo`, la que se tocó en el catálogo.
 */
export default function ProductModal({ photo, photos, onClose, onConsult }: { photo: Photo; photos: Photo[]; onClose: () => void; onConsult: (item: ProductCatalogItem) => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const desktop = useDesktop();
  const { width, height, scale } = SIZES[desktop ? 'desktop' : 'mobile'];
  const fit = useFit(width, height);
  const all = photos.length ? photos : [photo];
  const [index, setIndex] = useState(() => Math.max(0, all.findIndex((other) => other.src === photo.src)));
  const move = (step: number) => setIndex((current) => (current + step + all.length) % all.length);

  useEffect(() => {
    const dialog = ref.current as HTMLDialogElement | null;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  // Va colgada del <body> para no heredar la escala de la sección del catálogo.
  return createPortal(
    <dialog
      ref={ref}
      aria-labelledby="ficha-titulo"
      onClose={onClose}
      onClick={(event) => event.target === event.currentTarget && onClose()}
      onKeyDown={(event) => {
        if (all.length < 2) return;
        if (event.key === 'ArrowLeft') move(-1);
        if (event.key === 'ArrowRight') move(1);
      }}
      // El color va fijado: sin él, un visor en tema oscuro pinta de blanco el texto de la ventana.
      style={{ colorScheme: 'light' }}
      className="m-auto max-h-none max-w-none overflow-visible bg-transparent p-0 text-left text-[#18233F] backdrop:bg-[#18233F]/75"
    >
      <div className="relative" style={{ width, zoom: fit * scale }}>
        {/* El cierre va primero en el código para que reciba el foco al abrir. */}
        <div className="absolute inset-x-0 top-2 z-30 h-0">
          <button type="button" aria-label="Cerrar" onClick={onClose} className="absolute right-3 top-1 grid h-10 w-10 cursor-pointer place-items-center rounded-full border-2 border-brand-blue bg-white text-brand-blue shadow-md hover:bg-brand-sky"><X className="h-5 w-5" /></button>
        </div>
        <InkCard seed={7} line={3.2} className="w-full">
          <div className={`paper bg-white ${desktop ? 'grid grid-cols-[5fr_6fr]' : 'flex flex-col'}`} style={{ height }}>
            <div className={desktop ? 'min-h-0 py-7 pl-8 pr-3' : 'min-h-0 flex-1 pt-5'}>
              <Polaroid photos={all} index={index} onMove={move} desktop={desktop} />
            </div>
            <div className={`flex min-h-0 flex-col ${desktop ? 'px-8 py-7' : 'flex-none px-5 pb-5 pt-3'}`}>
              <Details item={photo.item} onConsult={onConsult} desktop={desktop} />
            </div>
          </div>
        </InkCard>
      </div>
    </dialog>,
    document.body,
  );
}
