import React, { useEffect, useRef } from 'react';
import { Check, X } from 'lucide-react';
import { ProductCatalogItem } from '../types';
import { NoPhoto, Photo } from './PhotoCard';

const CATEGORY = { clothing: 'Vestimenta', footwear: 'Calzado', linen: 'Blanquería', bags: 'Maternidad' };

/** Ficha completa del producto: la foto a la izquierda y la información a la derecha. */
export default function ProductModal({ photo, onClose, onConsult }: { photo: Photo; onClose: () => void; onConsult: (item: ProductCatalogItem) => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const { item, src } = photo;

  useEffect(() => {
    const dialog = ref.current as HTMLDialogElement | null;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby="ficha-titulo"
      onClose={onClose}
      onClick={(event) => event.target === event.currentTarget && onClose()}
      className="m-auto max-h-[90dvh] w-[min(92vw,880px)] overflow-y-auto rounded-[32px] bg-white p-0 text-left shadow-2xl backdrop:bg-[#18233F]/70"
    >
      <div className="grid md:grid-cols-[5fr_6fr]">
        <div className="h-64 bg-brand-sky md:h-auto md:min-h-[480px] md:relative">
          {src
            ? <img src={src} alt={item.name} className="h-full w-full object-cover md:absolute md:inset-0" />
            : <NoPhoto />}
        </div>
        <div className="flex flex-col p-6 md:p-8">
          <span className="mb-4 self-start rounded-full bg-brand-blue px-3 py-1 text-[10px] font-extrabold text-white">{item.tag}</span>
          <div className="mb-3 flex items-start justify-between gap-3">
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#7A6C61]">{CATEGORY[item.category]}</span>
            <span className="text-right font-display text-xs font-bold text-brand-blue">{item.brand}</span>
          </div>
          <h3 id="ficha-titulo" className="mb-2 font-display text-2xl text-brand-text">{item.name}</h3>
          <p className="mb-4 text-sm leading-relaxed text-[#6B5E53]">{item.description}</p>
          <div className="mb-4">
            <strong className="mb-1 block text-xs">Talles disponibles:</strong>
            <div className="flex flex-wrap gap-1">{item.sizes.map((size) => <span key={size} className="rounded-md border border-brand-blue-soft/20 bg-brand-bg px-2.5 py-0.5 text-[11px] font-bold">{size}</span>)}</div>
          </div>
          <div className="mb-6 space-y-1.5">{item.features.map((feature) => <div key={feature} className="flex gap-2 text-sm text-[#6B5E53]"><Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-emerald-600" /><span>{feature}</span></div>)}</div>
          <button type="button" data-btn="fill" onClick={() => onConsult(item)} className="mt-auto w-full cursor-pointer rounded-xl bg-brand-text py-3 text-xs font-extrabold uppercase tracking-wider text-white transition-colors hover:bg-brand-blue">Consultar por WhatsApp</button>
        </div>
      </div>
      <button type="button" aria-label="Cerrar" onClick={onClose} className="absolute right-3 top-3 grid h-9 w-9 cursor-pointer place-items-center rounded-full bg-white text-brand-blue shadow-md hover:bg-brand-sky"><X className="h-5 w-5" /></button>
    </dialog>
  );
}