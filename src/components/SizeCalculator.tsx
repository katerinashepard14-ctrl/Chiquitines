import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Ruler } from 'lucide-react';
import { InkCard } from './InkFrame';
import { ProposalSwitch, SectionHeading } from './SectionParts';
import BEBE_CHUPETE from '../assets/illustrations/bebe-con-chupete.svg';
import BEBE_GATEANDO from '../assets/illustrations/bebe-gateando.svg';
import NENA_RULOS from '../assets/illustrations/nena-de-rulos.svg';
import NINO_SALTANDO from '../assets/illustrations/nino-saltando.svg';
import TRAMA_CIELO from '../assets/images/trama-cielo.jpg';
interface StageData {
  label: string;
  clothingSize: string;
  minHeight: string;
  maxHeight: string;
  shoeSize: string;
  shoeType: 'No Caminante (con Antideslizante)' | 'Caminante' | 'No caminante / Caminante' | 'No aplica';
  notes: string;
}

const AGE_STAGES: StageData[] = [
  {
    label: 'Prematuro',
    clothingSize: 'Talle 00 / Prematuro',
    minHeight: '40 cm',
    maxHeight: '48 cm',
    shoeSize: 'No aplica',
    shoeType: 'No aplica',
    notes: 'Prendas ultra suaves con costuras planas diseñadas especialmente para pieles extremadamente delicadas.',
  },
  {
    label: 'Recién Nacido (0-1 M)',
    clothingSize: 'Talle 0 / RN',
    minHeight: '48 cm',
    maxHeight: '54 cm',
    shoeSize: 'Talle 14',
    shoeType: 'No Caminante (con Antideslizante)',
    notes: 'Ropa fácil de mudar con broches hipoalergénicos. Medias y calzado talle 14 para mantener piecitos abrigados.',
  },
  {
    label: '1 a 3 meses',
    clothingSize: 'Talle 3M',
    minHeight: '54 cm',
    maxHeight: '62 cm',
    shoeSize: 'Talle 15 - 16',
    shoeType: 'No Caminante (con Antideslizante)',
    notes: 'Prendas cómodas para mayor libertad de movimiento. Calzado de tela súper suave y antideslizante.',
  },
  {
    label: '3 a 6 meses',
    clothingSize: 'Talle 6M',
    minHeight: '62 cm',
    maxHeight: '68 cm',
    shoeSize: 'Talle 16 - 17',
    shoeType: 'No Caminante (con Antideslizante)',
    notes: 'Ideal para la etapa donde comienzan a girar. Los calzados antideslizantes de talle 17 asisten en su motricidad.',
  },
  {
    label: '6 a 12 meses',
    clothingSize: 'Talle 9M - 12M',
    minHeight: '68 cm',
    maxHeight: '76 cm',
    shoeSize: 'Talle 17 no caminante / Talle 18 caminante',
    shoeType: 'No caminante / Caminante',
    notes: 'Etapa de gateo y primeros intentos de pararse. Cambiadores portátiles y toallones con capucha son indispensables ahora.',
  },
  {
    label: '12 a 18 meses',
    clothingSize: 'Talle 18M',
    minHeight: '76 cm',
    maxHeight: '82 cm',
    shoeSize: 'Talle 18 - 20',
    shoeType: 'Caminante',
    notes: '¡Primeros pasos! Calzado de caminante flexible de talle 18 al 20, con suela segura para explorar el mundo.',
  },
  {
    label: '18 a 24 meses',
    clothingSize: 'Talle 24M / 2 años',
    minHeight: '82 cm',
    maxHeight: '88 cm',
    shoeSize: 'Talle 21 - 22',
    shoeType: 'Caminante',
    notes: 'Exploradores constantes. Telas resistentes de algodón y calzado con mayor soporte y flexibilidad.',
  },
  {
    label: '2 a 3 años',
    clothingSize: 'Talle 24 / 36 meses',
    minHeight: '88 cm',
    maxHeight: '98 cm',
    shoeSize: 'Talle 22 - 23',
    shoeType: 'Caminante',
    notes: 'Mayor independencia al vestirse. Camperitas con cierre delantero y pantalones con cintura elastizada son ideales para el jardín o los paseos.',
  },
  {
    label: '4 a 5 años',
    clothingSize: 'Talle 48 meses / 6 años',
    minHeight: '98 cm',
    maxHeight: '110 cm',
    shoeSize: 'Talle 24 - 25',
    shoeType: 'Caminante',
    notes: 'Prendas con estampas divertidas, costuras súper reforzadas para soportar todas sus aventuras de juego continuo.',
  },
  {
    label: '5 a 6 años',
    clothingSize: 'Talle 6',
    minHeight: '110 cm',
    maxHeight: '116 cm',
    shoeSize: 'Talle 26',
    shoeType: 'Caminante',
    notes: 'Espacio para correr y moverse. Calzado duradero y prendas transpirables de Reino Mora y Gepetto.',
  },
  {
    label: '7 a 8 años',
    clothingSize: 'Talle 8',
    minHeight: '116 cm',
    maxHeight: '128 cm',
    shoeSize: 'No aplica',
    shoeType: 'No aplica',
    notes: 'Nuestra medida límite. Vestimenta moderna que combina el juego con un estilo infantil único y fresco. Ropa de vestir ideal para eventos.',
  }
];

// El personaje acompaña la etapa elegida y crece con ella.
const drawingFor = (i: number) => (i < 4 ? BEBE_CHUPETE : i === 4 ? BEBE_GATEANDO : i < 8 ? NENA_RULOS : NINO_SALTANDO);

type Props = { selected: number; onSelect: (index: number) => void };

const Consult = () => (
  <a href="#contacto" data-btn="fill" className="inline-block rounded-full bg-brand-blue px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-white hover:bg-[#163A7A]">Consultar disponibilidad</a>
);

const Disclaimer = () => <p className="text-[11px] text-[#7A6C61]">* Los talles son de referencia comercial. Cada bebé crece a su ritmo.</p>;

/** Un dato destacado: ropa o calzado. */
function Measure({ label, value, detail }: { label: string; value: string; detail: string }) {
  return (
    <div className="rounded-3xl border-2 border-dashed border-brand-blue-soft bg-white p-4 text-center">
      <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-[#7A6C61]">{label}</span>
      <strong className="mt-1 block font-brand text-2xl font-normal leading-tight text-brand-blue">{value}</strong>
      <span className="mt-1 block text-xs">{detail}</span>
    </div>
  );
}

/** Propuesta 1: un centímetro para elegir la etapa y un personaje que crece. */
function Growth({ selected, onSelect }: Props) {
  const stage = AGE_STAGES[selected];
  return (
    <InkCard seed={4} className="w-full">
      <div className="bg-white">
        <div className="gallery-scroll flex overflow-x-auto border-b-2 border-brand-blue bg-brand-sky" style={{ backgroundImage: 'repeating-linear-gradient(90deg, #1D4999 0 2px, transparent 2px 12px)', backgroundSize: '100% 10px', backgroundRepeat: 'no-repeat' }}>
          {AGE_STAGES.map((option, i) => (
            <button key={option.label} type="button" aria-pressed={selected === i} onClick={() => onSelect(i)} className={`min-w-[88px] flex-1 cursor-pointer border-r border-dashed border-brand-blue/30 px-1 pb-3 pt-5 text-center transition-colors ${selected === i ? 'bg-brand-blue text-white' : 'text-brand-blue hover:bg-white'}`}>
              <span className="block font-brand text-lg leading-none">{option.maxHeight}</span>
              <span className="mt-1.5 block text-[10px] font-bold uppercase leading-tight">{option.label}</span>
            </button>
          ))}
        </div>
        <div className="grid items-end gap-6 p-5 md:grid-cols-[220px_minmax(0,36rem)] md:justify-center md:gap-10 md:px-8">
          <div className="flex h-60 items-end justify-center border-b-2 border-brand-blue">
            <motion.img key={selected} src={drawingFor(selected)} alt="" initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} className="max-w-full origin-bottom object-contain" style={{ height: 100 + selected * 13 }} />
          </div>
          <div aria-live="polite">
            <h3 className="font-brand text-3xl text-brand-blue md:text-4xl">{stage.label}</h3>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <Measure label="Ropa" value={stage.clothingSize} detail={`Altura: ${stage.minHeight} a ${stage.maxHeight}`} />
              <Measure label="Calzado" value={stage.shoeSize} detail={stage.shoeType} />
            </div>
            <p className="mt-4 text-sm leading-relaxed">{stage.notes}</p>
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3"><Consult /><Disclaimer /></div>
          </div>
        </div>
      </div>
    </InkCard>
  );
}

const GROUPS = [{ name: 'Bebés', from: 0, to: 5 }, { name: 'Primeros pasos', from: 5, to: 8 }, { name: 'Más grandes', from: 8, to: 11 }];

/** Propuesta 2: las edades agrupadas a la vista y el resultado como una etiqueta colgante. */
function Tag({ selected, onSelect }: Props) {
  const stage = AGE_STAGES[selected];
  return (
    <div className="grid gap-5 lg:grid-cols-[2fr_3fr]">
      <div className="grid content-start gap-3">
        {GROUPS.map((group, g) => (
          <div key={group.name} className="flex">
            <InkCard seed={g + 2} className="w-full">
              <div className="bg-white px-5 py-3">
                <h3 className="mb-2 font-brand text-2xl text-brand-blue">{group.name}</h3>
                <div className="flex flex-wrap gap-2">
                  {AGE_STAGES.slice(group.from, group.to).map((option, i) => {
                    const index = group.from + i;
                    return <button key={option.label} type="button" data-btn={selected === index ? 'fill' : 'line'} aria-pressed={selected === index} onClick={() => onSelect(index)} className={`cursor-pointer rounded-full px-3.5 py-2 text-xs font-bold ${selected === index ? 'bg-brand-blue text-white' : 'border border-brand-blue-soft bg-white text-brand-blue'}`}>{option.label}</button>;
                  })}
                </div>
              </div>
            </InkCard>
          </div>
        ))}
      </div>
      <div className="flex">
        <InkCard seed={8} className="w-full">
          <div className="flex h-full items-center justify-center p-4" style={{ backgroundImage: `url(${TRAMA_CIELO})`, backgroundSize: '340px' }}>
            <motion.div key={selected} initial={{ rotate: -6, y: -8, opacity: 0 }} animate={{ rotate: -1.5, y: 0, opacity: 1 }} transition={{ type: 'spring', stiffness: 140, damping: 12 }} className="relative w-full max-w-xl origin-top rounded-b-[32px] rounded-t-[70px] border-[3px] border-brand-blue bg-white px-6 pb-4 pt-12 text-center shadow-xl" aria-live="polite">
              <span aria-hidden="true" className="absolute left-1/2 top-4 h-6 w-6 -translate-x-1/2 rounded-full border-[3px] border-brand-blue bg-brand-sky" />
              <div className="grid items-center gap-4 sm:grid-cols-[2fr_3fr]">
                <div>
                  <img src={drawingFor(selected)} alt="" className="mx-auto h-28 w-28 object-contain" />
                  <h3 className="mt-2 font-brand text-2xl leading-tight text-brand-blue">{stage.label}</h3>
                </div>
                <dl className="divide-y-2 divide-dashed divide-brand-blue-soft border-y-2 border-dashed border-brand-blue-soft text-left">
                  {[['Ropa', stage.clothingSize], ['Altura', `${stage.minHeight} a ${stage.maxHeight}`], ['Calzado', stage.shoeSize], ['Tipo', stage.shoeType]].map(([label, value]) => (
                    <div key={label} className="flex justify-between gap-3 py-2">
                      <dt className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#7A6C61]">{label}</dt>
                      <dd className="text-right text-sm font-bold text-brand-blue">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <p className="my-3 text-xs leading-relaxed">{stage.notes}</p>
              <Consult />
              <div className="mt-2"><Disclaimer /></div>
            </motion.div>
          </div>
        </InkCard>
      </div>
    </div>
  );
}

export default function SizeCalculator() {
  const [selected, setSelected] = useState(1); // Recién Nacido
  const [proposal, setProposal] = useState(0);
  const View = proposal === 0 ? Growth : Tag;

  return (
    <section id="guia-talles" data-edge="top" data-line className="paper relative overflow-hidden border-b border-brand-blue-soft/20 bg-brand-bg/40 px-4 py-8">
      <div className="grid-base">
        <SectionHeading icon={<Ruler className="h-3.5 w-3.5" strokeWidth={2.5} />} eyebrow="Herramienta interactiva" title="Probador de talles">
          ¿Tenés dudas sobre cuál es el talle indicado para regalar o para tu peque? Elegí la edad y estimá sus medidas al instante.
        </SectionHeading>
        <ProposalSwitch options={['Centímetro', 'Etiqueta']} value={proposal} onChange={setProposal} />
        <div className="fit-screen"><View selected={selected} onSelect={setSelected} /></div>
      </div>
    </section>
  );
}
