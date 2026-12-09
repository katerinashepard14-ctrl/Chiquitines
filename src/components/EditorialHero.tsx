import React from 'react';
import { ChevronDown, MapPin } from 'lucide-react';
import MobileHero from './MobileHero';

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

export default function EditorialHero(props: EditorialHeroProps) {
  const { wideImage, eyebrow, title, description } = props;
  return (
    <>
      <MobileHero {...props} />
      {/* En escritorio la foto es el fondo de toda la pantalla y la información queda sobre la pared. */}
      <section aria-labelledby="hero-title" data-screen className="relative hidden h-[calc(100svh-var(--nav))] overflow-hidden bg-[#2F2925] !justify-start lg:flex">
        <img src={wideImage} alt="Fachada de Chiquitines Baby & Kids en Galería Paseo Peatonal" className="absolute inset-0 h-full w-full object-cover object-[45%_center]" />
        <div className="absolute inset-y-0 left-0 flex w-[41%] items-center justify-center pl-[2.5%] pr-[1%]">
          <div className="absolute inset-0 right-[-4%] bg-gradient-to-r from-[#18233F]/60 via-[#18233F]/45 to-transparent" />
          <div data-fit="scale" className="relative z-10 flex w-full justify-center">
            <HeroCopy eyebrow={eyebrow} title={title} description={description} />
          </div>
        </div>
      </section>
    </>
  );
}
