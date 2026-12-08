import React from 'react';
import { ChevronDown, MapPin } from 'lucide-react';

export type EditorialHeroProps = {
  mainImage: string;
  /** Foto del frente con la pared de ladrillos extendida a la izquierda (2572 × 941). */
  wideImage: string;
  eyebrow: string;
  title: string;
  description: string;
};

type HeroCopyProps = Pick<EditorialHeroProps, 'eyebrow' | 'title' | 'description'>;

function HeroCopy({ eyebrow, title, description }: HeroCopyProps) {
  return (
    <div className="relative z-10 w-full max-w-xl text-center text-white lg:max-w-none lg:text-left">
      <p className="inline-flex max-w-lg items-center gap-2.5 rounded-3xl bg-brand-sky py-[3.5px] pl-2.5 pr-5 text-left text-[10px] font-bold uppercase leading-snug tracking-[0.04em] text-brand-blue shadow-sm sm:text-[11px]">
        {/* Sello como el de "New", con el pin de ubicación en rojo */}
        <span aria-hidden="true" className="relative flex h-[26px] w-[26px] flex-none rotate-12 items-center justify-center rounded-full border-2 border-white bg-brand-sky shadow-md ring-1 ring-brand-blue-soft/60 sm:h-[29px] sm:w-[29px]">
          <span className="absolute inset-px rounded-full border border-dashed border-brand-blue/30" />
          <MapPin className="h-3.5 w-3.5 text-[#FF0000]" strokeWidth={2.5} />
        </span>
        <span>{eyebrow}</span>
      </p>
      <h1 id="hero-title" className="mt-4 font-brand text-4xl leading-[1.08] text-white drop-shadow-md sm:text-5xl lg:mt-[19px] lg:text-[64px]">{title}</h1>
      <p className="mt-4 text-sm leading-relaxed text-white/95 drop-shadow-sm sm:text-base lg:mt-[21px] lg:text-[19.8px]">{description}</p>
      <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row lg:mt-[30px] lg:justify-start">
        <a href="#catalogo" data-btn="fill" className="w-full rounded-full bg-brand-blue px-7 py-3.5 text-center text-xs font-bold uppercase tracking-wider text-white shadow-md ring-1 ring-white/40 transition hover:-translate-y-0.5 hover:bg-[#163A7A] hover:shadow-lg sm:w-auto">Explorar catálogo</a>
        <a href="#guia-talles" data-btn="fill" className="w-full rounded-full bg-white px-7 py-3.5 text-center text-xs font-bold uppercase tracking-wider text-brand-blue shadow-sm transition hover:-translate-y-0.5 hover:bg-brand-sky sm:w-auto">Probador de talles</a>
      </div>
      <a href="#ventajas" aria-label="Continuar a las ventajas" className="mt-[23px] hidden rounded-full border border-white/30 bg-white/10 p-2 text-white transition hover:bg-white/20 2lg:inline-flex"><ChevronDown className="h-5 w-5" /></a>
    </div>
  );
}

export default function EditorialHero({ mainImage, wideImage, eyebrow, title, description }: EditorialHeroProps) {
  return (
    <section aria-labelledby="hero-title" data-screen className="relative h-[calc(100svh-var(--nav))] overflow-hidden bg-[#2F2925] !justify-start">
      {/* En pantallas chicas la foto ocupa lo que dejan libre los textos, que van debajo sobre ladrillos. */}
      <img src={mainImage} alt="Fachada de Chiquitines Baby & Kids en Galería Paseo Peatonal" className="block min-h-0 w-full flex-1 object-cover lg:hidden" />

      {/* En escritorio la foto es el fondo de toda la pantalla y la información queda sobre la pared. */}
      <img src={wideImage} alt="Fachada de Chiquitines Baby & Kids en Galería Paseo Peatonal" className="absolute inset-0 hidden h-full w-full object-cover object-[45%_center] lg:block" />

      <div className="relative flex flex-none justify-center overflow-hidden px-5 py-5 lg:absolute lg:inset-y-0 lg:left-0 lg:w-[41%] lg:items-center lg:overflow-visible lg:py-0 lg:pl-[2.5%] lg:pr-[1%]">
        <img src={wideImage} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover object-left lg:hidden" />
        <div className="absolute inset-0 bg-[#18233F]/50 lg:right-[-4%] lg:bg-transparent lg:bg-gradient-to-r lg:from-[#18233F]/60 lg:via-[#18233F]/45 lg:to-transparent" />
        <div data-fit="scale" className="relative z-10 flex w-full justify-center">
          <HeroCopy eyebrow={eyebrow} title={title} description={description} />
        </div>
      </div>
    </section>
  );
}