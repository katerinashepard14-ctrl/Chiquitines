import React, { useState } from 'react';
import { Heart } from 'lucide-react';
import { Brand } from '../types';
import { InkCard } from './InkFrame';
import { useDesktop } from './MobileSwitch';
import MobileBrands from './MobileBrands';
import { SectionHeading, SwipeHint } from './SectionParts';
import NINO_SALTANDO from '../assets/illustrations/nino-saltando.svg';
import BEBE_CHUPETE from '../assets/illustrations/bebe-con-chupete.svg';
import NENA_RULOS from '../assets/illustrations/nena-de-rulos.svg';
import TRAMA_CIELO from '../assets/images/trama-cielo.jpg';

export const EXCLUSIVE: Brand[] = [
  { id: 'reino-mora', name: 'Reino Mora', badge: 'Diseño Exclusivo', style: 'Romántico & Artesanal', description: 'Estilo de autor con detalles bordados únicos, géneros delicados y terminaciones soñadas. Una propuesta prémium pensada para brillar en ocasiones especiales.' },
  { id: 'lelefantino', name: "L'elefantino", badge: 'Diseño Exclusivo', style: 'Estilo & Tendencia', description: 'La delicadeza máxima hecha para no pasar desapercibidos. Prendas que pueden combinarse entre sí y ofrecen diferentes outfits dentro de la misma línea.' },
];

export const OTHERS: (Brand & { sizes: string; drawing: string })[] = [
  { id: 'gepetto', name: 'Gepetto', badge: 'Moda Activa', style: 'Colorido & Divertido', sizes: 'Talles desde 12 meses a 8 años', drawing: NINO_SALTANDO, description: 'Prendas súper cómodas y duraderas pensadas para niños exploradores de 12 meses a 8 años. Jeans flex, camperitas cancheras y remeras confeccionadas para jugar sin límites.' },
  { id: 'brotecitos', name: 'Brotecitos', badge: 'Básicos Esenciales', style: 'Algodón 100% Noble', sizes: 'Talles desde prematuro a 12 meses', drawing: BEBE_CHUPETE, description: 'El mejor algodón orgánico certificado para vestir en el día a día. Ranitas, bodies, batitas y enteritos en algodón súper peinado que resiste cientos de lavados sin perder su suavidad.' },
  { id: 'cari', name: 'Cari', badge: 'Casual Chic', style: 'Práctico & Versátil', sizes: 'Talles desde recién nacido a 8 años', drawing: NENA_RULOS, description: 'Conjuntos que siguen las tendencias de los más grandes, adaptados a la inocencia y practicidad infantil. Excelente equilibrio entre diseño y confort.' },
];

export const MAIN_TITLE = "Reino Mora & L'elefantino";
export const MAIN_TEXT = 'Representamos con orgullo las firmas más selectas del sector de moda infantil. Estas marcas traen un concepto de diseño y confección que transforma el vestuario de los recién nacidos y niños en piezas de colección.';
const CHIPS = ['Algodón Pima Prémium', 'Ajuares y Sastrería de Cuna', 'Diseños Únicos en Galería Paseo Peatonal'];

const PROPOSALS = [{ id: 'ronda', label: 'Propuesta 1 · Ronda' }, { id: 'cielo', label: 'Propuesta 2 · Cielo' }, { id: 'lista', label: 'Propuesta 3 · Lista' }] as const;

const Label = ({ children }: { children?: React.ReactNode }) => (
  <span className="inline-block rounded-full bg-brand-blue px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white">{children}</span>
);

/** Las dos marcas exclusivas, cada una con su estilo y descripción. */
function ExclusiveBrands({ light = false }: { light?: boolean }) {
  return (
    <div className="grid grid-cols-2 gap-3 text-left md:gap-4">
      {EXCLUSIVE.map((brand) => (
        <div key={brand.id} className={`border-t-2 border-dashed pt-2 md:pt-3 ${light ? 'border-white/40' : 'border-brand-blue-soft'}`}>
          <h4 className={`font-brand text-xl md:text-2xl ${light ? 'text-white' : 'text-brand-blue'}`}>{brand.name}</h4>
          <p className="text-[11px] font-extrabold md:text-xs">{brand.style}</p>
          <p className="mt-1 text-[11px] leading-snug md:text-xs md:leading-relaxed">{brand.description}</p>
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

/** Propuesta 1: la principal sobre papel y las otras tres apiladas al costado, todo a la vista. */
function Ronda() {
  return (
    <div className="gallery-scroll flex snap-x snap-mandatory gap-4 overflow-x-auto lg:grid lg:grid-cols-[11fr_9fr] lg:overflow-visible">
      <InkCard seed={2} className="w-[86%] flex-none snap-center lg:snap-align-none md:w-[62%] lg:w-auto">
        <div className="paper flex h-full flex-col justify-center bg-white text-center text-brand-text max-md:p-4 md:p-8">
          <div><Label>Exclusivos del local</Label></div>
          <h3 className="mt-2 font-brand text-2xl leading-tight text-brand-blue md:mt-3 md:text-4xl">{MAIN_TITLE}</h3>
          <p className="mb-2 mt-2 text-xs leading-snug md:mb-4 md:mt-3 md:text-sm md:leading-relaxed">{MAIN_TEXT}</p>
          <ExclusiveBrands />
          <div className="mt-3 md:mt-4"><Chips /></div>
        </div>
      </InkCard>
      <div className="contents lg:grid lg:gap-4">
        {OTHERS.map((brand, i) => (
          <div key={brand.id} className="flex w-[86%] flex-none snap-center lg:snap-align-none md:w-[62%] lg:w-auto">
            <InkCard seed={i + 3} className="w-full">
              <div className="flex h-full flex-col items-center justify-center gap-4 bg-brand-bg px-5 py-3 text-center lg:flex-row lg:justify-start lg:text-left">
                <img src={brand.drawing} alt="" className="h-24 w-20 flex-none object-contain" />
                <div>
                  <h4 className="font-brand text-2xl leading-tight text-brand-blue">{brand.name}</h4>
                  <p className="text-xs font-extrabold text-brand-blue">{brand.badge} · {brand.style}</p>
                  <p className="mt-1 text-xs leading-snug">{brand.description}</p>
                  <p className="mt-1 text-[11px] font-bold text-brand-blue">{brand.sizes}</p>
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
          <span className={`flex flex-col items-center justify-center bg-brand-blue p-4 text-white md:p-6 transition-opacity duration-300 group-focus-visible:opacity-100 group-hover:opacity-100 ${open ? 'opacity-100' : 'opacity-0'}`}>{back}</span>
        </span>
      </InkCard>
    </button>
  );
}

/** Propuesta 2: la principal a lo ancho sobre la trama "Cielo" y debajo las otras tres; la información aparece al pasar. */
function Cielo() {
  return (
    <div className="gallery-scroll flex snap-x snap-mandatory gap-4 overflow-x-auto lg:grid lg:grid-cols-3 lg:overflow-visible">
      <div className="flex w-[86%] flex-none snap-center lg:snap-align-none md:w-[62%] lg:col-span-3 lg:w-auto">
        <Swap
          seed={6}
          label={`Ver la descripción de ${MAIN_TITLE}`}
          front={
            <span className="flex min-h-[250px] flex-1 items-center justify-center p-4" style={{ backgroundImage: `url(${TRAMA_CIELO})`, backgroundSize: '360px' }}>
              <span className="block max-w-xl rounded-[32px] bg-white px-5 py-5 shadow-lg md:px-14">
                <Label>Exclusivos del local</Label>
                <span className="mt-2 block font-brand text-3xl leading-tight text-brand-blue md:text-5xl">{MAIN_TITLE}</span>
              </span>
            </span>
          }
          back={
            <div className="max-w-3xl">
              <p className="mb-3 text-sm leading-relaxed">{MAIN_TEXT}</p>
              <ExclusiveBrands light />
              <div className="mt-3"><Chips /></div>
            </div>
          }
        />
      </div>
      {OTHERS.map((brand, i) => (
        <div key={brand.id} className="flex w-[86%] flex-none snap-center lg:snap-align-none md:w-[62%] lg:w-auto">
          <Swap
            seed={i + 7}
            label={`Ver la descripción de ${brand.name}`}
            front={
              <span className="flex min-h-[240px] flex-1 flex-col items-center justify-center gap-2 bg-brand-bg p-3 md:min-h-[240px] lg:p-4">
                <img src={brand.drawing} alt="" className="h-28 w-28 object-contain" />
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
  const desktop = useDesktop();
  return (
    <section id="marcas" data-edge="top" data-line data-screen className="py-[19px] px-4 bg-white relative lg:py-8">
      <div data-fit="screen">
      <div className="grid-base">
        <SectionHeading icon={<Heart className="h-3.5 w-3.5 fill-current" />} eyebrow="Sellos de Calidad" title="Nuestra Selección de Marcas">
          Colecciones completas y exclusivas que solo encontrarás en nuestro local, con hilados nobles y diseños distinguidos.
        </SectionHeading>

        {!desktop ? <MobileBrands /> : <>
        <div role="group" aria-label="Cómo ver las marcas" className="mb-5 flex flex-wrap justify-center gap-2">
          {PROPOSALS.map((option) => <button key={option.id} type="button" data-btn={proposal === option.id ? 'fill' : 'line'} aria-pressed={proposal === option.id} onClick={() => setProposal(option.id)} className={`cursor-pointer rounded-full px-4 py-2 text-xs font-extrabold uppercase tracking-wide transition ${proposal === option.id ? 'bg-brand-blue text-white shadow-md' : 'border border-brand-blue-soft/50 bg-white text-brand-blue hover:bg-brand-sky'}`}>{option.label}</button>)}
        </div>

        <div>{proposal === 'ronda' ? <Ronda /> : proposal === 'cielo' ? <Cielo /> : <MobileBrands wide />}<SwipeHint /></div>
        </>}
      </div>
      </div>
    </section>
  );
}