import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import NENA_RULOS from '../assets/illustrations/nena-de-rulos.svg';
import NENA_SENALANDO from '../assets/illustrations/nena-senalando.svg';
import { ProductCatalogItem } from '../types';
import { NEW_ARRIVALS } from '../newArrivals';
import { CATALOG_ITEMS } from './CatalogSection';
import NewSticker from './NewSticker';

/** Personaje de la marca: entra desde su lado al llegar a la sección y da un saltito al pasar el mouse. */
function Character({ src, from, className }: { src: string; from: number; className: string }) {
  const still = useReducedMotion();
  return (
    <motion.img
      src={src}
      alt=""
      aria-hidden="true"
      initial={still ? false : { opacity: 0, x: from }}
      whileInView={{ opacity: 1, x: 0 }}
      whileHover={still ? undefined : { y: -10 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ type: 'spring', stiffness: 120, damping: 14 }}
      className={`h-auto w-[42%] max-w-[170px] flex-none xl:w-[15vw] xl:max-w-[230px] ${className}`}
    />
  );
}

export default function NewArrivals({ onSelectProduct }: { onSelectProduct: (product: ProductCatalogItem) => void }) {
  const items = CATALOG_ITEMS.filter((item) => item.id in NEW_ARRIVALS);
  if (!items.length) return null;

  return (
    <section id="nuevos-ingresos" className="overflow-hidden bg-white px-4 py-12">
      <div className="mx-auto max-w-[1560px]">
        <h2 className="mb-8 text-center font-display text-2xl uppercase tracking-wide text-brand-blue md:text-4xl">Nuevos ingresos</h2>

        {/* En escritorio, un personaje a cada lado mirando las tarjetas; en pantallas chicas, debajo. */}
        <div className="flex flex-wrap items-end justify-between gap-y-8 xl:flex-nowrap xl:gap-x-5">
        <Character src={NENA_RULOS} from={-60} className="order-2 xl:order-1" />
        <ul className="order-1 grid w-full grid-cols-2 gap-x-4 gap-y-6 md:grid-cols-4 md:gap-6 xl:order-2 xl:w-auto xl:max-w-5xl xl:flex-1">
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
        <Character src={NENA_SENALANDO} from={60} className="order-3" />
        </div>
      </div>
    </section>
  );
}
