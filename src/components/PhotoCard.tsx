import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import MARIPOSA from '../assets/illustrations/mariposa.svg';
import { ProductCatalogItem } from '../types';
import { inkFrame, useSize } from './InkFrame';
import NewSticker from './NewSticker';

/** Una foto del catálogo y el producto que muestra. Sin `src`, la foto todavía no está. */
export type Photo = { src?: string; item: ProductCatalogItem };

export const shortSizes = (sizes: string[]) => (sizes.length > 4 ? `${sizes[0]} a ${sizes[sizes.length - 1]}` : sizes.join(' · '));

export function NoPhoto() {
  return (
    <span className="flex h-full w-full flex-col items-center justify-center gap-2 bg-brand-sky p-4">
      <img src={MARIPOSA} alt="" className="w-3/5 max-w-[150px]" />
      <span className="text-center text-[10px] font-bold uppercase tracking-[0.14em] text-brand-blue">Foto próximamente</span>
    </span>
  );
}

/**
 * Foto con marco irregular. Al pasar el mouse (o tocar) se tiñe de azul, muestra lo principal
 * del producto y el botón "Ver más", que abre la ficha completa.
 */
export default function PhotoCard({ photo, alt, line, seed, isNew, tap, onMore }: { photo: Photo; alt: string; line: number; seed: number; isNew: boolean; tap?: number; onMore: () => void }) {
  // `tap` solo llega en celular: 0 deja los datos a la vista y 1 marca la foto con un botón +.
  const [ref, { width, height }] = useSize<HTMLDivElement>();
  const [open, setOpen] = useState(false);
  const { item, src } = photo;
  const small = width < 235;
  const tiny = width < 170;
  const frame = inkFrame(width, height, line, seed);
  // Punto del marco en la esquina superior derecha: ahí va el centro del sello.
  const corner = line + frame.radius * 0.29;

  const card = (
    <div ref={ref} onMouseLeave={() => setOpen(false)} className="group relative block aspect-[4/5] w-full">
      <div className="absolute inset-0 overflow-hidden bg-white" style={{ clipPath: frame.clip }}>
        {src
          ? <img src={src} alt={alt} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.025]" />
          : <NoPhoto />}
        <button type="button" aria-expanded={tap === undefined ? open : undefined} aria-label={`Datos de ${item.name}`} onClick={tap === undefined ? () => setOpen(!open) : onMore} className="absolute inset-0 cursor-pointer" />
        {tap === undefined && <div className={`pointer-events-none absolute inset-0 flex flex-col items-center justify-center bg-brand-blue/65 text-center text-white transition-all duration-300 [text-shadow:0_1px_6px_rgba(10,25,60,0.75)] group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100 ${small ? 'gap-1.5 px-2' : 'gap-2.5 px-4'} ${open ? 'visible opacity-100' : 'invisible opacity-0'}`}>
          <span className={`line-clamp-3 font-display leading-tight ${tiny ? 'text-xs' : small ? 'text-sm' : 'text-lg'}`} style={{ fontWeight: 500 }}>{item.name}</span>
          {!tiny && (
            <>
              <span className={`font-bold leading-snug ${small ? 'text-[10px]' : 'text-xs'}`}>{item.brand}</span>
              <span className={`leading-snug ${small ? 'text-[10px]' : 'text-xs'}`}>
                <span className="block text-[8px] font-semibold uppercase tracking-[0.16em]">Talles</span>
                {shortSizes(item.sizes)}
              </span>
            </>
          )}
          <button type="button" data-btn="fill" onClick={onMore} className={`pointer-events-auto mt-1 cursor-pointer rounded-full bg-white font-extrabold uppercase tracking-wider text-brand-blue [text-shadow:none] hover:bg-brand-sky ${small ? 'px-3 py-1.5 text-[9px]' : 'px-4 py-2 text-[11px]'}`}>Ver más</button>
        </div>}
      </div>
      {width > 0 && (
        <svg aria-hidden="true" width={width} height={height} className="pointer-events-none absolute left-0 top-0 overflow-visible">
          <path d={frame.path} fill="#1D4999" fillRule="evenodd" />
        </svg>
      )}
      {isNew && width > 0 && (
        <span className="pointer-events-none absolute h-0 w-0" style={{ right: corner, top: corner }}>
          <NewSticker className={tap === undefined ? '-left-7 -top-7' : '-left-[52px] -top-1'} />
        </span>
      )}
      {tap === 1 && (
        <span aria-hidden="true" className="pointer-events-none absolute bottom-2 right-2 grid h-9 w-9 place-items-center rounded-full border-[3px] border-white bg-brand-blue text-white shadow-md">
          <Plus className="h-5 w-5" strokeWidth={3} />
        </span>
      )}
    </div>
  );

  if (tap !== 0) return card;
  return (
    <div className="flex h-full flex-col text-center">
      {card}
      <p className="mt-2 line-clamp-2 grow font-display text-[13px] leading-tight text-brand-blue">{item.name}</p>
      <p className="mt-0.5 text-[10px] font-bold leading-snug text-[#6B5E53]">{shortSizes(item.sizes)}</p>
      <button type="button" data-btn="fill" onClick={onMore} className="mt-1.5 cursor-pointer self-center rounded-full bg-brand-blue px-4 py-1.5 text-[10px] font-extrabold uppercase tracking-wider text-white">Ver más</button>
    </div>
  );
}