import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { InkCard } from './InkFrame';
import MobileProposals from './MobileSwitch';
import { AGE_STAGES, Consult, Disclaimer, Measure, drawingFor } from './SizeCalculator';

type Props = { selected: number; onSelect: (index: number) => void };

const Drawing = ({ selected, className }: { selected: number; className: string }) => (
  <img src={drawingFor(selected)} alt="" className={`object-contain ${className}`} />
);

/** Todas las edades a la vista en una grilla y debajo la ficha de la elegida. */
function Grid({ selected, onSelect }: Props) {
  const stage = AGE_STAGES[selected];
  return (
    <div>
      <div className="grid grid-cols-3 gap-2" role="group" aria-label="Edad">
        {AGE_STAGES.map((option, i) => (
          <button key={option.label} type="button" aria-pressed={selected === i} onClick={() => onSelect(i)} className={`min-h-[44px] cursor-pointer rounded-xl border-2 px-1 py-1.5 text-[10px] font-extrabold uppercase leading-tight ${selected === i ? 'border-brand-blue bg-brand-blue text-white' : 'border-brand-blue-soft bg-white text-brand-blue'}`}>
            {option.label}
          </button>
        ))}
      </div>
      <div className="mt-4">
        <InkCard seed={4} className="w-full">
          <div className="bg-white p-4" aria-live="polite">
            <div className="flex items-end gap-3 border-b-2 border-brand-blue">
              <Drawing selected={selected} className="h-24 w-24 flex-none object-bottom" />
              <div className="pb-2">
                <h3 className="font-brand text-2xl leading-tight text-brand-blue">{stage.label}</h3>
                <p className="text-xs">Altura: {stage.minHeight} a {stage.maxHeight}</p>
              </div>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-3">
              <Measure label="Ropa" value={stage.clothingSize} detail={`Hasta ${stage.maxHeight}`} />
              <Measure label="Calzado" value={stage.shoeSize} detail={stage.shoeType} />
            </div>
            <p className="mt-3 text-[13px] leading-relaxed">{stage.notes}</p>
            <div className="mt-3 space-y-2 text-center"><Consult /><Disclaimer /></div>
          </div>
        </InkCard>
      </div>
    </div>
  );
}

/** Un personaje grande y una barra para deslizar la edad. */
function Slider({ selected, onSelect }: Props) {
  const stage = AGE_STAGES[selected];
  const last = AGE_STAGES.length - 1;
  const arrow = 'grid h-11 w-11 flex-none cursor-pointer place-items-center rounded-full bg-brand-blue text-white disabled:opacity-30';
  return (
    <div className="text-center">
      <div className="mx-auto flex h-48 w-48 items-end justify-center rounded-full bg-brand-sky pb-4">
        <Drawing selected={selected} className="h-40 w-40" />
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

export default function MobileSizes(props: Props) {
  return <MobileProposals names={['Grilla', 'Deslizador']} views={[() => <div key="a"><Grid {...props} /></div>, () => <div key="b"><Slider {...props} /></div>]} />;
}
