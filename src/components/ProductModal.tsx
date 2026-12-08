import React, { useEffect, useRef, useState } from 'react';
import { Heart, MessageCircle, X } from 'lucide-react';
import { ProductCatalogItem } from '../types';
import { NoPhoto, Photo } from './PhotoCard';
import { InkCard } from './InkFrame';
import { ProposalSwitch } from './SectionParts';
import GLOBO from '../assets/illustrations/globo.svg';
import MARIPOSA from '../assets/illustrations/mariposa.svg';
import NENA_SENALANDO from '../assets/illustrations/nena-senalando.svg';
import BEBE_GATEANDO from '../assets/illustrations/bebe-gateando.svg';
import TRAMA_CIELO from '../assets/images/trama-cielo.jpg';
import TRAMA_RONDA from '../assets/images/trama-ronda.jpg';

const CATEGORY = { clothing: 'Vestimenta', footwear: 'Calzado', linen: 'Blanquería', bags: 'Maternidad' };

// Se recuerda la propuesta elegida al abrir otra ficha.
let lastProposal = 0;

type ViewProps = { photo: Photo; onConsult: (item: ProductCatalogItem) => void };

function Image({ photo, className }: { photo: Photo; className: string }) {
  return photo.src ? <img src={photo.src} alt={photo.item.name} className={`object-cover ${className}`} /> : <div className={className}><NoPhoto /></div>;
}

/** "Talle 14" se muestra como "14" para que entre en la burbuja. */
const shortSize = (size: string) => size.replace(/^talles?\s+/i, '');

/** Propuesta 1: una página de álbum, clara, con la foto pegada y la ficha dibujada. */
function Album({ photo, onConsult }: ViewProps) {
  const { item } = photo;
  return (
    <InkCard seed={7} line={3.2} className="w-full">
      <div className="paper grid bg-white md:grid-cols-[5fr_6fr]">
        <div className="relative p-5 pb-8 md:p-7" style={{ backgroundImage: `url(${TRAMA_CIELO})`, backgroundSize: '300px' }}>
          <figure className="relative h-full -rotate-2 bg-white p-3 shadow-xl">
            <span aria-hidden="true" className="absolute -top-3 left-1/2 z-10 h-7 w-28 -translate-x-1/2 rotate-3 bg-brand-blue-soft/85" />
            <div className="relative h-56 md:h-full md:min-h-[430px]">
              <Image photo={photo} className="absolute inset-0 h-full w-full" />
            </div>
          </figure>
          <img src={BEBE_GATEANDO} alt="" aria-hidden="true" className="absolute -bottom-1 right-1 w-24 rounded-full bg-white p-2 shadow-md md:w-28" />
        </div>
        <div className="relative flex flex-col p-6 md:p-8">
          <img src={GLOBO} alt="" aria-hidden="true" className="absolute right-4 top-14 hidden w-16 rotate-6 md:block" />
          <p className="mb-3 flex flex-wrap items-center gap-2 pr-10">
            <span className="rounded-full bg-brand-blue px-3 py-1 text-[11px] font-extrabold text-white">{item.tag}</span>
            <span className="text-[11px] font-bold uppercase tracking-widest text-brand-blue">{CATEGORY[item.category]} · {item.brand}</span>
          </p>
          <h3 id="ficha-titulo" className="font-brand text-[28px] leading-tight text-brand-blue md:pr-16 md:text-4xl">{item.name}</h3>
          <p className="mt-3 text-sm leading-relaxed text-brand-text">{item.description}</p>
          <h4 className="mt-4 font-brand text-2xl text-brand-blue">Talles</h4>
          <ul className="mt-1.5 flex flex-wrap gap-2">
            {item.sizes.map((size) => <li key={size} className="grid h-12 min-w-12 place-items-center rounded-[46%_54%_50%_50%/52%_48%_52%_48%] border-[2.5px] border-brand-blue bg-white px-2 font-brand text-xl text-brand-blue">{shortSize(size)}</li>)}
          </ul>
          <ul className="my-4 space-y-1.5 border-t-2 border-dashed border-brand-blue-soft pt-4">
            {item.features.map((feature) => <li key={feature} className="flex gap-2.5 text-sm"><Heart className="mt-0.5 h-3.5 w-3.5 flex-none fill-[#FF0000] text-[#FF0000]" />{feature}</li>)}
          </ul>
          <button type="button" data-btn="fill" onClick={() => onConsult(item)} className="mt-auto flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-brand-blue py-3 font-brand text-2xl text-white hover:bg-[#163A7A]">
            <MessageCircle className="h-5 w-5" />Consultar por WhatsApp
          </button>
        </div>
      </div>
    </InkCard>
  );
}

/** Propuesta 2: la vidriera, toda en azul, con la foto en un arco como la entrada de un local. */
function Window({ photo, onConsult }: ViewProps) {
  const { item } = photo;
  return (
    <div className="overflow-hidden rounded-[44px] border-4 border-white bg-brand-blue text-white">
      <div aria-hidden="true" className="h-3" style={{ backgroundImage: 'radial-gradient(circle at 12px 0, #FFFFFF 11px, transparent 12px)', backgroundSize: '24px 12px' }} />
      <div className="grid md:grid-cols-[5fr_6fr]">
        <div className="relative flex items-end p-5 pt-6 md:p-7" style={{ backgroundImage: `linear-gradient(rgba(29,73,153,.82), rgba(29,73,153,.82)), url(${TRAMA_RONDA})`, backgroundSize: '260px' }}>
          <div className="relative h-72 w-full overflow-hidden rounded-t-[999px] rounded-b-3xl border-[6px] border-white bg-brand-sky shadow-2xl md:h-full md:min-h-[470px]">
            <Image photo={photo} className="absolute inset-0 h-full w-full" />
          </div>
          <img src={MARIPOSA} alt="" aria-hidden="true" className="absolute left-3 top-4 w-20 -rotate-12 rounded-full bg-white p-2" />
          <p className="absolute bottom-9 left-1/2 -translate-x-1/2 -rotate-3 whitespace-nowrap rounded-full border-[3px] border-brand-blue bg-white px-5 py-1 font-brand text-2xl text-brand-blue shadow-lg">{item.brand}</p>
        </div>
        <div className="flex flex-col items-center p-6 text-center md:p-8">
          <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-brand-sky">{CATEGORY[item.category]} · {item.tag}</p>
          <h3 id="ficha-titulo" className="mt-2 font-brand text-[30px] leading-tight md:text-[40px]">{item.name}</h3>
          <span aria-hidden="true" className="mt-2 h-1 w-24 -rotate-1 rounded-full bg-[#FF0000]" />
          <p className="mt-3 text-sm leading-relaxed text-white/90">{item.description}</p>
          <ul className="mt-4 flex flex-wrap justify-center gap-2" aria-label="Talles disponibles">
            {item.sizes.map((size) => <li key={size} className="rounded-2xl bg-white px-3.5 pb-1 pt-0.5 text-center text-brand-blue shadow-md"><span className="block text-[9px] font-extrabold uppercase tracking-widest">Talle</span><span className="font-brand text-2xl leading-none">{shortSize(size)}</span></li>)}
          </ul>
          <ul className="my-4 flex flex-wrap justify-center gap-2">
            {item.features.map((feature) => <li key={feature} className="rounded-full border-2 border-dashed border-white/70 px-3 py-1 text-xs font-bold">{feature}</li>)}
          </ul>
          <div className="mt-auto flex w-full items-end gap-3">
            <img src={NENA_SENALANDO} alt="" aria-hidden="true" className="w-20 flex-none rounded-t-full rounded-b-2xl bg-white p-2" />
            <button type="button" data-btn="fill" onClick={() => onConsult(item)} className="mb-1 flex flex-1 cursor-pointer items-center justify-center gap-2.5 rounded-full bg-white px-3 py-3 font-brand text-2xl leading-tight text-brand-blue hover:bg-brand-sky">
              <MessageCircle className="h-5 w-5 flex-none" />¡Lo quiero consultar!
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Ficha completa del producto, en dos propuestas de diseño. */
export default function ProductModal({ photo, onClose, onConsult }: { photo: Photo; onClose: () => void; onConsult: (item: ProductCatalogItem) => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [proposal, setProposal] = useState(lastProposal);
  const View = proposal === 0 ? Album : Window;

  useEffect(() => {
    const dialog = ref.current as HTMLDialogElement | null;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  const choose = (index: number) => {
    lastProposal = index;
    setProposal(index);
  };

  return (
    <dialog
      ref={ref}
      aria-labelledby="ficha-titulo"
      onClose={onClose}
      onClick={(event) => event.target === event.currentTarget && onClose()}
      className="m-auto max-h-[96dvh] w-[min(95vw,940px)] max-w-none overflow-y-auto bg-transparent p-0 text-left backdrop:bg-[#18233F]/75"
    >
      {/* El cierre va primero en el código para que reciba el foco al abrir. */}
      <div className="mb-2 flex items-center gap-2">
        <button type="button" aria-label="Cerrar" onClick={onClose} className="order-last grid h-10 w-10 flex-none cursor-pointer place-items-center rounded-full border-2 border-brand-blue bg-white text-brand-blue shadow-md hover:bg-brand-sky"><X className="h-5 w-5" /></button>
        <div className="flex-1 md:pl-12 [&>div]:mb-0">
          <ProposalSwitch options={['Álbum', 'Vidriera']} value={proposal} onChange={choose} onBlue />
        </div>
      </div>
      <View photo={photo} onConsult={onConsult} />
    </dialog>
  );
}
