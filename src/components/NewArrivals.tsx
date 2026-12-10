import CatalogImage, { mediaUrl, mediaSrcSet } from './CatalogImage';
import { useContent } from '../content';
import React from 'react';
import NENA_RULOS from '../assets/illustrations/nena-de-rulos.svg';
import NENA_SENALANDO from '../assets/illustrations/nena-senalando.svg';
import { ProductCatalogItem } from '../types';
import { productById } from '../products';
import NewSticker from './NewSticker';
import BrandCharacter from './BrandCharacter';

export default function NewArrivals({ onSelectProduct }: { onSelectProduct: (product: ProductCatalogItem) => void }) {
  const { arrivals } = useContent();
  const items = arrivals.map((photo) => ({ photo, item: productById(photo.product) }));
  if (!items.length) return null;

  return (
    <section id="nuevos-ingresos" data-edge="top" className="overflow-hidden bg-white px-4 py-[29px] lg:py-6">
      <div data-fit="screen">
      <div className="mx-auto max-w-[1560px]">
        {/* En pantallas chicas los personajes van a los lados del título, todo apoyado abajo. */}
        <div className="mb-5 flex items-end justify-center gap-3 lg:mb-4 lg:block">
          <BrandCharacter src={NENA_RULOS} from={-30} className="w-16 flex-none md:w-24 lg:hidden" />
          <h2 className="text-center font-display text-2xl uppercase leading-tight tracking-wide text-brand-blue md:text-4xl lg:leading-[2.5rem]">Nuevos ingresos</h2>
          <BrandCharacter src={NENA_SENALANDO} from={30} className="w-16 flex-none md:w-24 lg:hidden" />
        </div>

        {/* En escritorio, un personaje a cada lado mirando las tarjetas. */}
        <div className="flex flex-wrap items-end justify-between gap-y-4 lg:flex-nowrap lg:gap-x-5">
        <BrandCharacter src={NENA_RULOS} from={-60} className="hidden flex-none lg:order-1 lg:block lg:w-[230px]" />
        <ul className="order-1 grid w-full grid-cols-2 gap-x-3 gap-y-4 md:grid-cols-4 md:gap-6 lg:order-2 lg:w-auto lg:max-w-5xl lg:flex-1">
          {items.map(({ item, photo }) => (
            <li key={photo.id} className="relative flex flex-col rounded-[28px] border border-brand-blue-soft/30 bg-brand-bg p-3 shadow-xs">
              <NewSticker className="-right-2 -top-3" />
              <CatalogImage key={photo.src} src={photo.src && mediaUrl(photo.src)} srcSet={mediaSrcSet(photo.src)} sizes="(max-width: 767px) 45vw, 25vw" alt={item.name} loading="lazy" frameClassName="aspect-[4/3] w-full rounded-[20px] md:aspect-square" className="h-full w-full object-cover" />
              <span className="mt-2 text-[10px] font-bold uppercase tracking-widest lg:mt-3 text-[#7A6C61]">{item.brand}</span>
              <h3 className="mb-2 mt-1 grow font-display lg:mb-3 text-sm leading-tight text-brand-text md:text-base">{item.name}</h3>
              <button type="button" data-btn="fill" onClick={() => onSelectProduct(item)} className="w-full cursor-pointer rounded-xl bg-brand-blue py-2.5 text-xs font-extrabold uppercase tracking-wider text-white transition-colors hover:bg-[#163A7A]">
                Consultar
              </button>
            </li>
          ))}
        </ul>
        <BrandCharacter src={NENA_SENALANDO} from={60} className="order-3 hidden flex-none lg:block lg:w-[230px]" />
        </div>
      </div>
      </div>
    </section>
  );
}
