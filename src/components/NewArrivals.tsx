import React from 'react';
import NENA_RULOS from '../assets/illustrations/nena-de-rulos.svg';
import NENA_SENALANDO from '../assets/illustrations/nena-senalando.svg';
import { ProductCatalogItem } from '../types';
import { NEW_ARRIVALS } from '../newArrivals';
import { CATALOG_ITEMS } from '../products';
import NewSticker from './NewSticker';
import BrandCharacter from './BrandCharacter';

export default function NewArrivals({ onSelectProduct }: { onSelectProduct: (product: ProductCatalogItem) => void }) {
  const items = CATALOG_ITEMS.filter((item) => item.id in NEW_ARRIVALS);
  if (!items.length) return null;

  return (
    <section id="nuevos-ingresos" data-edge="top" data-screen className="overflow-hidden bg-white px-4 py-6 lg:py-12">
      <div data-fit="screen">
      <div className="mx-auto max-w-[1560px]">
        <h2 className="mb-4 text-center font-display text-2xl lg:mb-8 uppercase tracking-wide text-brand-blue md:text-4xl">Nuevos ingresos</h2>

        {/* En escritorio, un personaje a cada lado mirando las tarjetas; en pantallas chicas, debajo. */}
        <div className="flex flex-wrap items-end justify-between gap-y-4 lg:flex-nowrap lg:gap-x-5">
        <BrandCharacter src={NENA_RULOS} from={-60} className="order-2 w-[30%] max-w-[110px] flex-none md:max-w-[170px] lg:order-1 lg:w-[230px] lg:max-w-[230px]" />
        <ul className="order-1 grid w-full grid-cols-2 gap-x-3 gap-y-4 md:grid-cols-4 md:gap-6 lg:order-2 lg:w-auto lg:max-w-5xl lg:flex-1">
          {items.map((item) => (
            <li key={item.id} className="relative flex flex-col rounded-[28px] border border-brand-blue-soft/30 bg-brand-bg p-3 shadow-xs">
              <NewSticker className="-right-2 -top-3" />
              <img src={NEW_ARRIVALS[item.id]} alt={item.name} loading="lazy" className="aspect-[4/3] w-full rounded-[20px] object-cover md:aspect-square" />
              <span className="mt-2 text-[10px] font-bold uppercase tracking-widest lg:mt-3 text-[#7A6C61]">{item.brand}</span>
              <h3 className="mb-2 mt-1 grow font-display lg:mb-3 text-sm leading-tight text-brand-text md:text-base">{item.name}</h3>
              <button type="button" data-btn="fill" onClick={() => onSelectProduct(item)} className="w-full cursor-pointer rounded-xl bg-brand-blue py-2.5 text-xs font-extrabold uppercase tracking-wider text-white transition-colors hover:bg-[#163A7A]">
                Consultar
              </button>
            </li>
          ))}
        </ul>
        <BrandCharacter src={NENA_SENALANDO} from={60} className="order-3 w-[30%] max-w-[110px] flex-none md:max-w-[170px] lg:w-[230px] lg:max-w-[230px]" />
        </div>
      </div>
      </div>
    </section>
  );
}
