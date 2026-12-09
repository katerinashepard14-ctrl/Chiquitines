import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { AGE_STAGES, Consult, Disclaimer, drawingFor } from './SizeCalculator';

type Props = { selected: number; onSelect: (index: number) => void };

/** Un personaje grande y una barra para deslizar la edad. */
export default function MobileSizes({ selected, onSelect }: Props) {
  const stage = AGE_STAGES[selected];
  const last = AGE_STAGES.length - 1;
  const arrow = 'grid h-11 w-11 flex-none cursor-pointer place-items-center rounded-full bg-brand-blue text-white disabled:opacity-30';
  return (
    <div className="mx-auto max-w-lg text-center">
      <div className="mx-auto flex h-48 w-48 items-end justify-center rounded-full bg-brand-sky pb-4">
        <img src={drawingFor(selected)} alt="" className="h-[136px] w-[136px] object-contain" />
      </div>
      <div className="mt-3 flex items-center justify-between gap-2" aria-live="polite">
        <button type="button" aria-label="Edad anterior" disabled={selected === 0} onClick={() => onSelect(selected - 1)} className={arrow}><ChevronLeft className="h-5 w-5" /></button>
        <h3 className="font-brand text-2xl leading-tight text-brand-blue">{stage.label}</h3>
        <button type="button" aria-label="Edad siguiente" disabled={selected === last} onClick={() => onSelect(selected + 1)} className={arrow}><ChevronRight className="h-5 w-5" /></button>
      </div>
      <input type="range" min={0} max={last} value={selected} onChange={(e) => onSelect(Number(e.target.value))} aria-label="Deslizá para elegir la edad" aria-valuetext={stage.label} className="mt-3 w-full accent-[#1D4999]" />
      <p className="text-[11px] font-bold text-brand-blue">Deslizá para elegir la edad</p>
      <dl className="mt-4 divide-y-2 divide-dashed divide-brand-blue-soft rounded-3xl bg-white px-4 text-left shadow-md">
        {[['Ropa', stage.clothingSize], ['Calzado', stage.shoeSize], ['Altura', `${stage.minHeight} a ${stage.maxHeight}`]].map(([label, value]) => (
          <div key={label} className="flex items-center justify-between gap-3 py-3">
            <dt className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#7A6C61]">{label}</dt>
            <dd className="text-right font-brand text-xl leading-tight text-brand-blue">{value}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-3 text-[13px] leading-relaxed">{stage.notes}</p>
      <div className="mt-3 space-y-2"><Consult /><Disclaimer /></div>
    </div>
  );
}
