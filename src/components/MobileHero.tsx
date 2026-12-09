import React, { useState } from 'react';
import { MapPin } from 'lucide-react';
import type { EditorialHeroProps } from './EditorialHero';
import { SealPill } from './SectionParts';
import NINO_SALTANDO from '../assets/illustrations/nino-saltando-relleno.svg';
import NENA_SENALANDO from '../assets/illustrations/nena-senalando-relleno.svg';

const PROPOSALS = ['Vidriera', 'Papel', 'Arco'];
const ALT = 'Fachada de Chiquitines Baby & Kids en Galería Paseo Peatonal';
const TITLE = 'font-brand text-[28px] leading-[1.12] md:text-5xl';
const TEXT = 'mx-auto max-w-md text-[12.5px] leading-relaxed md:text-base';

function Buttons({ light = false }: { light?: boolean }) {
  const base = 'flex-1 rounded-full px-3 py-3 text-center text-[11px] font-bold uppercase tracking-wide shadow-md';
  return (
    <div className="mx-auto flex w-full max-w-sm gap-2">
      <a href="#catalogo" data-btn="fill" className={`${base} bg-brand-blue text-white ${light ? '' : 'ring-1 ring-white/40'}`}>Ver catálogo</a>
      <a href="#guia-talles" data-btn="fill" className={`${base} bg-white text-brand-blue`}>Ver talles</a>
    </div>
  );
}

/** Portada de celular y tableta: primero la información y la foto en el medio. */
export default function MobileHero({ mainImage, wideImage, eyebrow, title, description }: EditorialHeroProps) {
  const [proposal, setProposal] = useState(0);
  const pin = <MapPin className="h-3.5 w-3.5" strokeWidth={2.5} />;
  const dark = proposal === 0;

  return (
    <section aria-labelledby="hero-title-mobile" className={`relative overflow-hidden text-center lg:hidden ${dark ? 'bg-[#2F2925]' : proposal === 1 ? 'paper bg-white' : 'bg-brand-sky'}`}>
      {dark && (
        <>
          <img src={wideImage} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover object-left" />
          <div className="absolute inset-0 bg-[#18233F]/55" />
        </>
      )}

      <div className="relative z-10 px-5 pb-8 pt-4">
        {/* Selector provisorio para comparar las propuestas. */}
        <div role="group" aria-label="Propuestas de portada" className="mb-4 flex justify-center gap-1.5">
          {PROPOSALS.map((name, i) => (
            <button key={name} type="button" aria-pressed={proposal === i} onClick={() => setProposal(i)} className={`cursor-pointer rounded-full border px-3 py-1 text-[10px] font-extrabold uppercase tracking-wide ${proposal === i ? 'border-brand-blue bg-brand-blue text-white' : 'border-brand-blue/30 bg-white text-brand-blue'}`}>
              {i + 1} · {name}
            </button>
          ))}
        </div>

        <SealPill icon={pin} white={proposal === 2}>{eyebrow}</SealPill>
        <h1 id="hero-title-mobile" className={`mx-auto mt-3 max-w-md ${TITLE} ${dark ? 'text-white drop-shadow-md' : 'text-brand-blue'}`}>{title}</h1>

        {proposal === 0 && (
          <>
            {/* Foto pegada como una instantánea, entre el título y el texto. */}
            <div className="relative mx-auto mt-5 max-w-lg -rotate-2 bg-white p-2 shadow-xl">
              <span aria-hidden="true" className="absolute -top-2.5 left-1/2 h-5 w-20 -translate-x-1/2 rotate-3 bg-brand-blue-soft/80" />
              <img src={mainImage} alt={ALT} className="aspect-[4/3] w-full object-cover" />
            </div>
            <p className={`mt-5 text-white/95 ${TEXT}`}>{description}</p>
            <div className="mt-4"><Buttons /></div>
          </>
        )}

        {proposal === 1 && (
          <>
            <p className={`mt-3 text-brand-text ${TEXT}`}>{description}</p>
            {/* Foto de lado a lado, con los botones apoyados en su borde. */}
            <div className="-mx-5 mt-4">
              <img src={mainImage} alt={ALT} className="aspect-[5/4] w-full border-y-4 border-brand-blue object-cover md:aspect-[16/9]" />
            </div>
            <div className="relative -mt-6"><Buttons light /></div>
          </>
        )}

        {proposal === 2 && (
          <>
            {/* Foto en un arco, con un chico asomando de cada lado. */}
            <div className="relative mx-auto mt-4 w-[80%] max-w-sm">
              <img src={mainImage} alt={ALT} className="aspect-[4/5] w-full rounded-b-3xl rounded-t-full border-4 border-white object-cover shadow-xl" />
              <img src={NINO_SALTANDO} alt="" aria-hidden="true" className="absolute -bottom-3 -left-8 w-[27%]" />
              <img src={NENA_SENALANDO} alt="" aria-hidden="true" className="absolute -bottom-3 -right-8 w-[27%]" />
            </div>
            <p className={`mt-5 text-brand-text ${TEXT}`}>{description}</p>
            <div className="mt-4"><Buttons light /></div>
          </>
        )}
      </div>
    </section>
  );
}
