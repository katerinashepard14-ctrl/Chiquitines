import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, Heart, MessageCircle, X } from 'lucide-react';
import { ProductCatalogItem } from '../types';
import { NoPhoto, Photo } from './PhotoCard';
import { InkCard } from './InkFrame';
import { useDesktop } from './MobileSwitch';
import Cloud from './Cloud';

const CATEGORY = { clothing: 'Vestimenta', footwear: 'Calzado', linen: 'Blanquería', bags: 'Maternidad' };

// En escritorio la ficha mide siempre lo mismo; si la ventana es más chica, se achica entera.
const WIDTH = 940;
const HEIGHT = 590;
/** La ficha de escritorio se muestra un 30% más chica, con todo en proporción. */
const SCALE = 0.7;

/** "Talle 14" se muestra como "14" para que entre en la burbuja. */
const shortSize = (size: string) => size.replace(/^talles?\s+/i, '');

function useFit() {
  const measure = () => Math.min(1, (window.innerWidth - 32) / WIDTH, (window.innerHeight - 24) / HEIGHT);
  const [fit, setFit] = useState(measure);
  useEffect(() => {
    const update = () => setFit(measure());
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);
  return fit;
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
  const photo = photos[index];
  const many = photos.length > 1;
  return (
    <figure className={`flex -rotate-1 flex-col bg-white p-3 pb-2 shadow-xl ${desktop ? 'h-full' : 'mx-auto w-full max-w-sm'}`}>
      <div className={`relative ${desktop ? 'min-h-0 flex-1' : 'aspect-[4/5]'}`}>
        <div className="absolute inset-0 overflow-hidden bg-brand-sky">
          {photo.src ? <img src={photo.src} alt={photo.item.name} className="h-full w-full object-cover" /> : <NoPhoto />}
        </div>
        {many && (
          <div className="absolute -bottom-4 left-1/2 flex -translate-x-1/2 gap-4">
            <Arrow direction={-1} onClick={() => onMove(-1)} />
            <Arrow direction={1} onClick={() => onMove(1)} />
          </div>
        )}
      </div>
      <figcaption aria-live="polite" className="flex h-12 items-end justify-center font-brand text-lg text-brand-blue">
        {many ? `Foto ${index + 1} de ${photos.length}` : ''}
      </figcaption>
    </figure>
  );
}

function Details({ item, onConsult }: { item: ProductCatalogItem; onConsult: (item: ProductCatalogItem) => void }) {
  return (
    <>
      <p className="mb-2.5 flex flex-wrap items-center gap-x-2 gap-y-1 pr-12">
        <span className="rounded-full bg-brand-blue px-3 py-1 text-[11px] font-extrabold text-white">{item.tag}</span>
        <span className="text-[11px] font-bold uppercase tracking-widest text-brand-blue">{CATEGORY[item.category]} · {item.brand}</span>
      </p>
      <h3 id="ficha-titulo" className="pr-8 font-brand text-[28px] leading-tight text-brand-blue lg:text-[32px]">{item.name}</h3>
      <p className="mt-2.5 text-sm font-semibold leading-relaxed text-[#18233F]">{item.description}</p>
      <h4 className="mt-3 font-brand text-xl text-brand-blue">Talles</h4>
      <ul className="mt-1 flex flex-wrap gap-1.5">
        {item.sizes.map((size) => <li key={size} className="grid h-11 min-w-11 place-items-center rounded-[46%_54%_50%_50%/52%_48%_52%_48%] border-[2.5px] border-brand-blue bg-white px-2 font-brand text-lg text-brand-blue">{shortSize(size)}</li>)}
      </ul>
      <ul className="my-3 space-y-1 border-t-2 border-dashed border-brand-blue-soft pt-3">
        {item.features.map((feature) => <li key={feature} className="flex gap-2.5 text-sm font-semibold leading-snug text-[#18233F]"><Heart className="mt-0.5 h-3.5 w-3.5 flex-none fill-[#FF0000] text-[#FF0000]" />{feature}</li>)}
      </ul>
      <button type="button" data-btn="fill" onClick={() => onConsult(item)} className="mt-auto flex w-4/5 flex-none cursor-pointer items-center justify-center gap-2 self-center rounded-full bg-brand-blue whitespace-nowrap py-2.5 font-brand text-[15px] text-white lg:text-[19px] hover:bg-[#163A7A]">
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
  const fit = useFit();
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
      className={`m-auto max-w-none bg-transparent p-0 text-left text-[#18233F] backdrop:bg-[#18233F]/75 ${desktop ? 'max-h-none overflow-visible' : 'max-h-[94dvh] w-[min(94vw,460px)] overflow-y-auto'}`}
    >
      <div className="relative" style={desktop ? { width: WIDTH, zoom: fit * SCALE } : undefined}>
        {/* El cierre va primero en el código para que reciba el foco al abrir. */}
        <div className="sticky top-2 z-30 h-0">
          <button type="button" aria-label="Cerrar" onClick={onClose} className="absolute right-3 top-1 grid h-10 w-10 cursor-pointer place-items-center rounded-full border-2 border-brand-blue bg-white text-brand-blue shadow-md hover:bg-brand-sky"><X className="h-5 w-5" /></button>
        </div>
        <InkCard seed={7} line={3.2} className="w-full">
          <div className={`paper bg-white ${desktop ? 'grid grid-cols-[5fr_6fr]' : 'flex flex-col'}`} style={desktop ? { height: HEIGHT } : undefined}>
            <div className={desktop ? 'min-h-0 py-7 pl-8 pr-3' : 'px-5 pt-14'}>
              <Polaroid photos={all} index={index} onMove={move} desktop={desktop} />
            </div>
            <div className={`flex min-h-0 flex-col ${desktop ? 'px-8 py-7' : 'p-5 pb-6'}`}>
              <Details item={photo.item} onConsult={onConsult} />
            </div>
          </div>
        </InkCard>
      </div>
    </dialog>,
    document.body,
  );
}
