import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { InkCard } from './InkFrame';
import { EXCLUSIVE, MAIN_TEXT, MAIN_TITLE, OTHERS } from './BrandHighlights';
import TRAMA_CIELO from '../assets/images/trama-cielo.jpg';
import MARIPOSA from '../assets/illustrations/mariposa.svg';

const BADGE = 'inline-block rounded-full bg-brand-blue px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white';

/**
 * Exclusivas sobre la trama y todas las marcas como lista: cada una se abre al tocarla.
 * En celular van una debajo de otra; con `wide` (escritorio), en dos columnas.
 */
export default function MobileBrands({ wide = false }: { wide?: boolean }) {
  const [open, setOpen] = useState('' as string);
  const rows = [
    ...EXCLUSIVE.map((brand) => ({ ...brand, drawing: MARIPOSA, sizes: '' })),
    ...OTHERS,
  ];
  return (
    <div className={wide ? 'grid grid-cols-2 items-start gap-8' : 'mx-auto max-w-lg space-y-3'}>
      <InkCard seed={6} className="w-full">
        <div className={`text-center ${wide ? 'flex min-h-[500px] items-center justify-center p-8' : 'p-3'}`} style={{ backgroundImage: `url(${TRAMA_CIELO})`, backgroundSize: '300px' }}>
          <div className={`rounded-3xl bg-white ${wide ? 'px-8 py-8' : 'px-4 py-4'}`}>
            <span className={BADGE}>Exclusivos del local</span>
            <h3 className={`mt-2 font-brand leading-tight text-brand-blue ${wide ? 'text-4xl' : 'text-2xl'}`}>{MAIN_TITLE}</h3>
            <p className={`mt-2 leading-relaxed ${wide ? 'text-sm' : 'text-xs'}`}>{MAIN_TEXT}</p>
          </div>
        </div>
      </InkCard>
      <ul className={`divide-y-2 divide-dashed divide-brand-blue-soft ${wide ? 'min-h-[500px]' : ''}`}>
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
