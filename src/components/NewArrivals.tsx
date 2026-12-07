import React from 'react';
import { ProductCatalogItem } from '../types';
import { NEW_ARRIVALS } from '../newArrivals';
import { CATALOG_ITEMS } from './CatalogSection';
import NewSticker from './NewSticker';

export default function NewArrivals({ onSelectProduct }: { onSelectProduct: (product: ProductCatalogItem) => void }) {
  const items = CATALOG_ITEMS.filter((item) => item.id in NEW_ARRIVALS);
  if (!items.length) return null;

  return (
    <section id="nuevos-ingresos" className="bg-white px-4 py-12">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-8 text-center font-display text-2xl uppercase tracking-wide text-brand-blue md:text-4xl">Nuevos ingresos</h2>

        <ul className="grid grid-cols-2 gap-x-4 gap-y-6 md:grid-cols-4 md:gap-6">
          {items.map((item) => (
            <li key={item.id} className="relative flex flex-col rounded-[28px] border border-brand-blue-soft/30 bg-brand-bg p-3 shadow-xs">
              <NewSticker className="-right-2 -top-3" />
              <img src={NEW_ARRIVALS[item.id]} alt={item.name} loading="lazy" className="aspect-square w-full rounded-[20px] object-cover" />
              <span className="mt-3 text-[10px] font-bold uppercase tracking-widest text-[#7A6C61]">{item.brand}</span>
              <h3 className="mb-3 mt-1 grow font-display text-sm leading-tight text-brand-text md:text-base">{item.name}</h3>
              <button type="button" data-btn="fill" onClick={() => onSelectProduct(item)} className="w-full cursor-pointer rounded-xl bg-brand-blue py-2.5 text-xs font-extrabold uppercase tracking-wider text-white transition-colors hover:bg-[#163A7A]">
                Consultar
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
