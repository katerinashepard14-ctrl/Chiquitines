import React, { useRef, useState } from 'react';
import { ChevronDown, MapPin } from 'lucide-react';

export type EditorialHeroProps = {
  mainImage: string;
  /** Foto del frente con la pared de ladrillos extendida a la izquierda (2572 × 941). */
  wideImage: string;
  galleryImages: string[];
  eyebrow: string;
  title: string;
  description: string;
};

type HeroCopyProps = Pick<EditorialHeroProps, 'eyebrow' | 'title' | 'description'>;

function HeroCopy({ eyebrow, title, description }: HeroCopyProps) {
  return (
    <div className="relative z-10 w-full max-w-xl text-center text-white xl:max-w-none xl:text-left">
      <p className="inline-flex max-w-lg items-center gap-2.5 rounded-3xl bg-brand-sky py-[3.5px] pl-2.5 pr-5 text-left text-[10px] font-bold uppercase leading-snug tracking-[0.04em] text-brand-blue shadow-sm sm:text-[11px]">
        {/* Sello como el de "New", con el pin de ubicación en rojo */}
        <span aria-hidden="true" className="relative flex h-[26px] w-[26px] flex-none rotate-12 items-center justify-center rounded-full border-2 border-white bg-brand-sky shadow-md ring-1 ring-brand-blue-soft/60 sm:h-[29px] sm:w-[29px]">
          <span className="absolute inset-px rounded-full border border-dashed border-brand-blue/30" />
          <MapPin className="h-3.5 w-3.5 text-[#FF0000]" strokeWidth={2.5} />
        </span>
        <span>{eyebrow}</span>
      </p>
      <h1 id="hero-title" className="mt-4 font-brand text-4xl leading-[1.08] text-white drop-shadow-md sm:text-5xl xl:mt-[1vw] xl:text-[clamp(2.5rem,3.4vw,4.75rem)]">{title}</h1>
      <p className="mt-4 text-sm leading-relaxed text-white/95 drop-shadow-sm sm:text-base xl:mt-[1.1vw] xl:text-[clamp(0.9rem,1.05vw,1.25rem)]">{description}</p>
      <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row xl:mt-[1.6vw] xl:justify-start">
        <a href="#catalogo" data-btn="fill" className="w-full rounded-full bg-brand-blue px-7 py-3.5 text-center text-xs font-bold uppercase tracking-wider text-white shadow-md ring-1 ring-white/40 transition hover:-translate-y-0.5 hover:bg-[#163A7A] hover:shadow-lg sm:w-auto">Explorar catálogo</a>
        <a href="#guia-talles" data-btn="fill" className="w-full rounded-full bg-white px-7 py-3.5 text-center text-xs font-bold uppercase tracking-wider text-brand-blue shadow-sm transition hover:-translate-y-0.5 hover:bg-brand-sky sm:w-auto">Probador de talles</a>
      </div>
      <a href="#ventajas" aria-label="Continuar a las ventajas" className="mt-[1.2vw] hidden rounded-full border border-white/30 bg-white/10 p-2 text-white transition hover:bg-white/20 2xl:inline-flex"><ChevronDown className="h-5 w-5" /></a>
    </div>
  );
}

export default function EditorialHero({ mainImage, wideImage, galleryImages, eyebrow, title, description }: EditorialHeroProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const mobileTrackRef = useRef<HTMLDivElement>(null);

  const handleMobileScroll = () => {
    const track = mobileTrackRef.current;
    if (track?.clientWidth) setActiveIndex(Math.round(track.scrollLeft / track.clientWidth));
  };

  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden bg-[#2F2925]">
      {/* En pantallas chicas la foto va entera y la información debajo, sobre ladrillos. */}
      <img src={mainImage} alt="Fachada de Chiquitines Baby & Kids en Galería Paseo Peatonal" className="block h-auto w-full xl:hidden" />

      {/* En escritorio la foto completa es el fondo y la información queda sobre la pared. */}
      <img src={wideImage} alt="Fachada de Chiquitines Baby & Kids en Galería Paseo Peatonal" className="hidden aspect-[2572/941] h-auto w-full xl:block" />

      <div className="relative flex justify-center overflow-hidden px-5 py-10 xl:absolute xl:inset-y-0 xl:left-0 xl:w-[41%] xl:items-center xl:overflow-visible xl:py-0 xl:pl-[2.5vw] xl:pr-[1vw]">
        <img src={wideImage} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover object-left xl:hidden" />
        <div className="absolute inset-0 bg-[#18233F]/70 xl:right-[-4%] xl:bg-transparent xl:bg-gradient-to-r xl:from-[#18233F]/85 xl:via-[#18233F]/65 xl:to-transparent" />
        <HeroCopy eyebrow={eyebrow} title={title} description={description} />
      </div>

      <aside data-edge="top" className="bg-brand-bg px-4 py-6 lg:hidden" aria-label="Conocé el interior del local">
        <div className="mb-3 flex items-end justify-between gap-4">
          <div><span className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-brand-blue">Nuestro espacio</span><h2 className="mt-1 font-display text-xl text-brand-text">Conocé el local</h2></div>
          <span className="text-[11px] font-extrabold tabular-nums text-[#7A6C61]">{activeIndex + 1} / {galleryImages.length}</span>
        </div>
        <div ref={mobileTrackRef} onScroll={handleMobileScroll} className="gallery-scroll -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4">
          {galleryImages.map((image, index) => (
            <figure key={image} className="aspect-[4/5] w-[78vw] max-w-[330px] flex-none snap-start overflow-hidden rounded-[26px] bg-brand-sky shadow-sm ring-1 ring-black/5">
              <span className="relative block h-full w-full overflow-hidden">
                <img src={image} alt="" className="absolute inset-0 h-full w-full scale-110 object-cover opacity-40 blur-xl" />
                <img src={image} alt={`Interior de Chiquitines Baby & Kids, vista ${index + 1}`} className="relative h-full w-full object-contain" />
              </span>
            </figure>
          ))}
        </div>
      </aside>
    </section>
  );
}
