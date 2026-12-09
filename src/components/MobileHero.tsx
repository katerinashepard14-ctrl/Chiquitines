import React from 'react';
import { MapPin } from 'lucide-react';
import type { EditorialHeroProps } from './EditorialHero';
import { SealPill } from './SectionParts';

const ALT = 'Fachada de Chiquitines Baby & Kids en Galería Paseo Peatonal';
const BUTTON = 'flex-1 rounded-full px-3 py-3 text-center text-[11px] font-bold uppercase tracking-wide shadow-md';

/** Portada de celular y tableta: primero la información y la foto en el medio, como una instantánea. */
export default function MobileHero({ mainImage, wideImage, eyebrow, title, description }: EditorialHeroProps) {
  return (
    <section aria-labelledby="hero-title-mobile" className="relative overflow-hidden bg-[#2F2925] text-center lg:hidden">
      <img src={wideImage} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover object-left" />
      <div className="absolute inset-0 bg-[#18233F]/55" />

      <div className="relative z-10 px-5 pb-[38px] pt-6">
        <SealPill icon={<MapPin className="h-3.5 w-3.5" strokeWidth={2.5} />}>{eyebrow}</SealPill>
        <h1 id="hero-title-mobile" className="mx-auto mt-3 max-w-md font-brand text-[28px] leading-[1.12] text-white drop-shadow-md md:text-5xl">{title}</h1>
        <div className="relative mx-auto mt-5 max-w-lg -rotate-2 bg-white p-2 shadow-xl">
          <span aria-hidden="true" className="absolute -top-2.5 left-1/2 h-5 w-20 -translate-x-1/2 rotate-3 bg-brand-blue-soft/80" />
          <img src={mainImage} alt={ALT} className="aspect-[4/3] w-full object-cover" />
        </div>
        <p className="mx-auto mt-5 max-w-md text-[12.5px] leading-relaxed text-white/95 md:text-base">{description}</p>
        <div className="mx-auto mt-4 flex w-full max-w-sm gap-2">
          <a href="#catalogo" data-btn="fill" className={`${BUTTON} bg-brand-blue text-white ring-1 ring-white/40`}>Ver catálogo</a>
          <a href="#guia-talles" data-btn="fill" className={`${BUTTON} bg-white text-brand-blue`}>Ver talles</a>
        </div>
      </div>
    </section>
  );
}
