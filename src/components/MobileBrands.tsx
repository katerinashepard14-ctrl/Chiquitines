import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { InkCard } from './InkFrame';
import MobileProposals from './MobileSwitch';
import { EXCLUSIVE, MAIN_TEXT, MAIN_TITLE, OTHERS } from './BrandHighlights';
import TRAMA_CIELO from '../assets/images/trama-cielo.jpg';
import MARIPOSA from '../assets/illustrations/mariposa.svg';

const BADGE = 'inline-block rounded-full bg-brand-blue px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white';

/** Exclusivas arriba sobre la trama y las otras como lista: cada una se abre al tocarla. */
function List() {
  const [open, setOpen] = useState('' as string);
  const rows = [
    ...EXCLUSIVE.map((brand) => ({ ...brand, drawing: MARIPOSA, sizes: '' })),
    ...OTHERS,
  ];
  return (
    <div className="space-y-3">
      <InkCard seed={6} className="w-full">
        <div className="p-3 text-center" style={{ backgroundImage: `url(${TRAMA_CIELO})`, backgroundSize: '300px' }}>
          <div className="rounded-3xl bg-white px-4 py-4">
            <span className={BADGE}>Exclusivos del local</span>
            <h3 className="mt-2 font-brand text-2xl leading-tight text-brand-blue">{MAIN_TITLE}</h3>
            <p className="mt-2 text-xs leading-relaxed">{MAIN_TEXT}</p>
          </div>
        </div>
      </InkCard>
      <ul className="divide-y-2 divide-dashed divide-brand-blue-soft">
        {rows.map((brand) => {
          const expanded = open === brand.id;
          return (
            <li key={brand.id}>
              <button type="button" aria-expanded={expanded} onClick={() => setOpen(expanded ? '' : brand.id)} className="flex w-full cursor-pointer items-center gap-3 py-3 text-left">
                <img src={brand.drawing} alt="" className="h-14 w-14 flex-none object-contain" />
                <span className="min-w-0 flex-1">
                  <span className="block font-brand text-2xl leading-tight text-brand-blue">{brand.name}</span>
                  <span className="block text-[11px] font-extrabold uppercase tracking-wide text-[#6B5E53]">{brand.badge}</span>
                </span>
                <ChevronDown className={`h-5 w-5 flex-none text-brand-blue transition-transform ${expanded ? 'rotate-180' : ''}`} />
              </button>
              {expanded && (
                <div className="mb-3 rounded-2xl bg-brand-sky px-4 py-3 text-xs leading-relaxed">
                  <p className="font-extrabold text-brand-blue">{brand.style}</p>
                  <p className="mt-1">{brand.description}</p>
                  {brand.sizes && <p className="mt-1 font-bold text-brand-blue">{brand.sizes}</p>}
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/** Los cinco nombres como botones y una sola ficha grande con la marca elegida. */
function Tabs() {
  const [selected, setSelected] = useState(0);
  const brands = [
    ...EXCLUSIVE.map((brand) => ({ ...brand, drawing: MARIPOSA, sizes: '' })),
    ...OTHERS,
  ];
  const brand = brands[selected];
  return (
    <div>
      <div className="flex flex-wrap justify-center gap-2" role="group" aria-label="Marcas">
        {brands.map((option, i) => (
          <button key={option.id} type="button" aria-pressed={selected === i} data-btn={selected === i ? 'fill' : 'line'} onClick={() => setSelected(i)} className={`cursor-pointer rounded-full border px-4 py-2 font-brand text-base ${selected === i ? 'border-brand-blue bg-brand-blue text-white' : 'border-brand-blue-soft bg-white text-brand-blue'}`}>
            {option.name}
          </button>
        ))}
      </div>
      <div className="mt-4">
        <InkCard seed={8} className="w-full">
          <div className="bg-brand-bg text-center" aria-live="polite">
            <div className="flex h-36 items-center justify-center" style={{ backgroundImage: `url(${TRAMA_CIELO})`, backgroundSize: '300px' }}>
              <span className="grid h-28 w-28 place-items-center rounded-full bg-white shadow-md">
                <img src={brand.drawing} alt="" className="h-20 w-20 object-contain" />
              </span>
            </div>
            {/* Altura pareja para que la página no salte al cambiar de marca. */}
            <div className="min-h-[200px] px-5 py-4">
              <span className={BADGE}>{brand.badge}</span>
              <h3 className="mt-2 font-brand text-3xl leading-tight text-brand-blue">{brand.name}</h3>
              <p className="text-xs font-extrabold text-brand-blue">{brand.style}</p>
              <p className="mt-2 text-[13px] leading-relaxed">{brand.description}</p>
              {brand.sizes && <p className="mt-2 text-xs font-bold text-brand-blue">{brand.sizes}</p>}
            </div>
          </div>
        </InkCard>
      </div>
    </div>
  );
}

export default function MobileBrands() {
  return <MobileProposals names={['Lista', 'Ficha']} views={[() => <div key="a"><List /></div>, () => <div key="b"><Tabs /></div>]} />;
}
