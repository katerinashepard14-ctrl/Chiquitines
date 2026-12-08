import React, { useState } from 'react';
import { Heart } from 'lucide-react';
import { Brand } from '../types';
import { InkCard } from './InkFrame';
import NINO_SALTANDO from '../assets/illustrations/nino-saltando.svg';
import BEBE_CHUPETE from '../assets/illustrations/bebe-con-chupete.svg';
import NENA_RULOS from '../assets/illustrations/nena-de-rulos.svg';
import TRAMA_CIELO from '../assets/images/trama-cielo.jpg';
import TRAMA_RONDA from '../assets/images/trama-ronda.jpg';

const EXCLUSIVE: Brand[] = [
  { id: 'reino-mora', name: 'Reino Mora', badge: 'Diseño Exclusivo', style: 'Romántico & Artesanal', description: 'Estilo de autor con detalles bordados únicos, géneros delicados y terminaciones soñadas. Una propuesta prémium pensada para brillar en ocasiones especiales.' },
  { id: 'lelefantino', name: "L'elefantino", badge: 'Diseño Exclusivo', style: 'Estilo & Tendencia', description: 'La delicadeza máxima hecha para no pasar desapercibidos. Prendas que pueden combinarse entre sí y ofrecen diferentes outfits dentro de la misma línea.' },
];

const OTHERS: (Brand & { sizes: string; drawing: string })[] = [
  { id: 'gepetto', name: 'Gepetto', badge: 'Moda Activa', style: 'Colorido & Divertido', sizes: 'Talles desde 12 meses a 8 años', drawing: NINO_SALTANDO, description: 'Prendas súper cómodas y duraderas pensadas para niños exploradores de 12 meses a 8 años. Jeans flex, camperitas cancheras y remeras confeccionadas para jugar sin límites.' },
  { id: 'brotecitos', name: 'Brotecitos', badge: 'Básicos Esenciales', style: 'Algodón 100% Noble', sizes: 'Talles desde prematuro a 12 meses', drawing: BEBE_CHUPETE, description: 'El mejor algodón orgánico certificado para vestir en el día a día. Ranitas, bodies, batitas y enteritos en algodón súper peinado que resiste cientos de lavados sin perder su suavidad.' },
  { id: 'cari', name: 'Cari', badge: 'Casual Chic', style: 'Práctico & Versátil', sizes: 'Talles desde recién nacido a 8 años', drawing: NENA_RULOS, description: 'Conjuntos que siguen las tendencias de los más grandes, adaptados a la inocencia y practicidad infantil. Excelente equilibrio entre diseño y confort.' },
];

const MAIN_TITLE = "Reino Mora & L'elefantino";
const MAIN_TEXT = 'Representamos con orgullo las firmas más selectas del sector de moda infantil. Estas marcas traen un concepto de diseño y confección que transforma el vestuario de los recién nacidos y niños en piezas de colección.';
const CHIPS = ['Algodón Pima Prémium', 'Ajuares y Sastrería de Cuna', 'Diseños Únicos en Galería Paseo Peatonal'];

const PROPOSALS = [{ id: 'ronda', label: 'Propuesta 1 · Ronda' }, { id: 'cielo', label: 'Propuesta 2 · Cielo' }] as const;

const Label = ({ children }: { children?: React.ReactNode }) => (
  <span className="inline-block rounded-full bg-brand-blue px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white">{children}</span>
);

/** Las dos marcas exclusivas, cada una con su estilo y descripción. */
function ExclusiveBrands({ light = false }: { light?: boolean }) {
  return (
    <div className="grid gap-4 text-left sm:grid-cols-2">
      {EXCLUSIVE.map((brand) => (
        <div key={brand.id} className={`border-t-2 border-dashed pt-3 ${light ? 'border-white/40' : 'border-brand-blue-soft'}`}>
          <h4 className={`font-brand text-2xl ${light ? 'text-white' : 'text-brand-blue'}`}>{brand.name}</h4>
          <p className="text-xs font-extrabold">{brand.style}</p>
          <p className="mt-1 text-xs leading-relaxed">{brand.description}</p>
        </div>
      ))}
    </div>
  );
}

const Chips = () => (
  <ul className="flex flex-wrap justify-center gap-2">
    {CHIPS.map((chip) => <li key={chip} className="rounded-full bg-brand-sky px-3 py-1.5 text-[11px] font-bold text-brand-blue">{chip}</li>)}
  </ul>
);

/** Propuesta 1: la principal sobre la trama "Ronda" y las otras tres apiladas al costado, todo a la vista. */
function Ronda() {
  return (
    <div className="grid gap-6 lg:grid-cols-[11fr_9fr]">
      <InkCard seed={2}>
        <div className="flex h-full items-center justify-center p-5 md:p-10" style={{ backgroundImage: `url(${TRAMA_RONDA})`, backgroundSize: '320px' }}>
          <div className="paper w-full overflow-hidden rounded-[28px] bg-white p-6 text-center text-brand-text shadow-xl md:p-8">
            <Label>Exclusivos del local</Label>
            <h3 className="mt-3 font-brand text-3xl leading-tight text-brand-blue md:text-4xl">{MAIN_TITLE}</h3>
            <p className="mb-5 mt-3 text-sm leading-relaxed">{MAIN_TEXT}</p>
            <ExclusiveBrands />
            <div className="mt-5"><Chips /></div>
          </div>
        </div>
      </InkCard>
      <div className="grid gap-6">
        {OTHERS.map((brand, i) => (
          <div key={brand.id} className="flex">
            <InkCard seed={i + 3} className="w-full">
              <div className="flex h-full items-center gap-4 bg-brand-bg p-5">
                <img src={brand.drawing} alt="" className="h-28 w-20 flex-none object-contain md:w-24" />
                <div>
                  <h4 className="font-brand text-2xl leading-tight text-brand-blue">{brand.name}</h4>
                  <p className="text-xs font-extrabold text-brand-blue">{brand.badge} · {brand.style}</p>
                  <p className="mt-1.5 text-xs leading-relaxed">{brand.description}</p>
                  <p className="mt-2 text-[11px] font-bold text-brand-blue">{brand.sizes}</p>
                </div>
              </div>
            </InkCard>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Al pasar el mouse (o tocar), el frente deja lugar a la descripción sobre azul. */
function Swap({ front, back, label, seed }: { front: React.ReactNode; back: React.ReactNode; label: string; seed: number }) {
  const [open, setOpen] = useState(false);
  return (
    <button type="button" aria-expanded={open} aria-label={label} onClick={() => setOpen(!open)} onMouseLeave={() => setOpen(false)} onBlur={() => setOpen(false)} className="group flex w-full cursor-pointer text-center">
      <InkCard seed={seed} className="w-full">
        <span className="grid h-full [&>span]:[grid-area:1/1]">
          <span className="flex flex-col">{front}</span>
          <span className={`flex flex-col items-center justify-center bg-brand-blue p-6 text-white transition-opacity duration-300 group-focus-visible:opacity-100 group-hover:opacity-100 ${open ? 'opacity-100' : 'opacity-0'}`}>{back}</span>
        </span>
      </InkCard>
    </button>
  );
}

/** Propuesta 2: la principal a lo ancho sobre la trama "Cielo" y debajo las otras tres; la información aparece al pasar. */
function Cielo() {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      <div className="flex md:col-span-3">
        <Swap
          seed={6}
          label={`Ver la descripción de ${MAIN_TITLE}`}
          front={
            <span className="flex min-h-[380px] flex-1 items-center justify-center p-6" style={{ backgroundImage: `url(${TRAMA_CIELO})`, backgroundSize: '360px' }}>
              <span className="block max-w-xl rounded-[32px] bg-white px-8 py-8 shadow-lg md:px-14">
                <Label>Exclusivos del local</Label>
                <span className="mt-4 block font-brand text-4xl leading-tight text-brand-blue md:text-6xl">{MAIN_TITLE}</span>
              </span>
            </span>
          }
          back={
            <div className="max-w-3xl">
              <p className="mb-5 text-sm leading-relaxed md:text-base">{MAIN_TEXT}</p>
              <ExclusiveBrands light />
              <div className="mt-5"><Chips /></div>
            </div>
          }
        />
      </div>
      {OTHERS.map((brand, i) => (
        <div key={brand.id} className="flex">
          <Swap
            seed={i + 7}
            label={`Ver la descripción de ${brand.name}`}
            front={
              <span className="flex min-h-[340px] flex-1 flex-col items-center justify-center gap-3 bg-brand-bg p-6">
                <img src={brand.drawing} alt="" className="h-40 w-40 object-contain" />
                <span className="block font-brand text-3xl text-brand-blue">{brand.name}</span>
                <Label>{brand.badge}</Label>
              </span>
            }
            back={
              <>
                <span className="font-brand text-2xl">{brand.name}</span>
                <span className="mt-1 text-xs font-extrabold uppercase tracking-wider">{brand.style}</span>
                <span className="mt-3 text-sm leading-relaxed">{brand.description}</span>
                <span className="mt-4 text-xs font-bold">{brand.sizes}</span>
              </>
            }
          />
        </div>
      ))}
    </div>
  );
}

export default function BrandHighlights() {
  const [proposal, setProposal] = useState('ronda' as (typeof PROPOSALS)[number]['id']);
  return (
    <section id="marcas" data-edge="top" data-line className="py-23 px-4 bg-white relative">
      <div className="page max-w-6xl mx-auto">
        <div className="text-center mb-10">
          {/* Barrita con sello, como la de la ubicación en la portada */}
          <p className="inline-flex items-center gap-2.5 rounded-3xl bg-brand-sky py-[3.5px] pl-2.5 pr-5 text-[10px] font-bold uppercase tracking-[0.04em] text-brand-blue shadow-sm sm:text-[11px]">
            <span aria-hidden="true" className="relative flex h-[26px] w-[26px] flex-none rotate-12 items-center justify-center rounded-full border-2 border-white bg-brand-sky shadow-md ring-1 ring-brand-blue-soft/60 sm:h-[29px] sm:w-[29px]">
              <span className="absolute inset-px rounded-full border border-dashed border-brand-blue/30" />
              <Heart className="h-3.5 w-3.5 fill-current text-[#FF0000]" />
            </span>
            <span>Sellos de Calidad</span>
          </p>
          <h2 className="mt-4 mb-4 text-3xl md:text-5xl font-display uppercase tracking-wide text-brand-blue">Nuestra Selección de Marcas</h2>
          <p className="text-[#6B5E53] text-base max-w-2xl mx-auto font-sans leading-relaxed">
            Te ofrecemos colecciones completas y exclusivas que solo encontrarás en nuestro local. Seleccionamos cuidadosamente hilados nobles y diseños distinguidos para abrazar a tus peques.
          </p>
        </div>

        <div role="group" aria-label="Cómo ver las marcas" className="mb-8 flex flex-wrap justify-center gap-2">
          {PROPOSALS.map((option) => <button key={option.id} type="button" data-btn={proposal === option.id ? 'fill' : 'line'} aria-pressed={proposal === option.id} onClick={() => setProposal(option.id)} className={`cursor-pointer rounded-full px-4 py-2 text-xs font-extrabold uppercase tracking-wide transition ${proposal === option.id ? 'bg-brand-blue text-white shadow-md' : 'border border-brand-blue-soft/50 bg-white text-brand-blue hover:bg-brand-sky'}`}>{option.label}</button>)}
        </div>

        {proposal === 'ronda' ? <Ronda /> : <Cielo />}
      </div>
    </section>
  );
}