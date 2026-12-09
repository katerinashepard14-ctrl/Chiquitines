import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Ruler } from 'lucide-react';
import { InkCard } from './InkFrame';
import { useDesktop } from './MobileSwitch';
import MobileSizes from './MobileSizes';
import { SectionHeading } from './SectionParts';
import BEBE_CHUPETE from '../assets/illustrations/bebe-con-chupete.svg';
import BEBE_GATEANDO from '../assets/illustrations/bebe-gateando.svg';
import NENA_RULOS from '../assets/illustrations/nena-de-rulos.svg';
import NINO_SALTANDO from '../assets/illustrations/nino-saltando.svg';
interface StageData {
  label: string;
  clothingSize: string;
  minHeight: string;
  maxHeight: string;
  shoeSize: string;
  shoeType: 'No Caminante (con Antideslizante)' | 'Caminante' | 'No caminante / Caminante' | 'No aplica';
  notes: string;
}

export const AGE_STAGES: StageData[] = [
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
export const drawingFor = (i: number) => (i < 4 ? BEBE_CHUPETE : i === 4 ? BEBE_GATEANDO : i < 8 ? NENA_RULOS : NINO_SALTANDO);

type Props = { selected: number; onSelect: (index: number) => void };

export const Consult = () => (
  <a href="#contacto" data-btn="fill" className="inline-block rounded-full bg-brand-blue px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-white hover:bg-[#163A7A]">Consultar disponibilidad</a>
);

export const Disclaimer = () => <p className="text-[11px] text-[#7A6C61]">* Los talles son de referencia comercial. Cada bebé crece a su ritmo.</p>;

/** Un dato destacado: ropa o calzado. */
export function Measure({ label, value, detail }: { label: string; value: string; detail: string }) {
  return (
    // Todas miden lo que mide una con el título en dos renglones; la info queda centrada.
    <div className="flex min-h-[8rem] flex-col items-center justify-center rounded-3xl border-2 border-dashed border-brand-blue-soft bg-white px-2 py-3 text-center">
      <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-[#7A6C61]">{label}</span>
      {/* Un valor muy largo va en dos renglones, uno por opción, con letra algo menor. */}
      <strong className={`mt-1 block font-brand font-normal leading-tight text-brand-blue ${value.length > 30 ? 'text-[18px]' : 'text-2xl'}`}>
        {value.length > 30 ? value.split(' / ').map((line) => <span key={line} className="block">{line}</span>) : value}
      </strong>
      <span className="mt-1 block text-xs">{detail}</span>
    </div>
  );
}

/** Un centímetro para elegir la etapa y un personaje que crece. */
function Growth({ selected, onSelect }: Props) {
  const stage = AGE_STAGES[selected];
  return (
    <InkCard seed={4} className="w-full">
      <div className="bg-white">
        <div className="gallery-scroll flex overflow-x-auto border-b-2 border-brand-blue bg-brand-sky" style={{ backgroundImage: 'repeating-linear-gradient(90deg, #1D4999 0 2px, transparent 2px 12px)', backgroundSize: '100% 10px', backgroundRepeat: 'no-repeat' }}>
          {AGE_STAGES.map((option, i) => (
            <button key={option.label} type="button" aria-pressed={selected === i} onClick={() => onSelect(i)} className={`min-w-[76px] flex-1 cursor-pointer border-r border-dashed border-brand-blue/30 px-1 pb-3 pt-5 text-center transition-colors ${selected === i ? 'bg-brand-blue text-white' : 'text-brand-blue hover:bg-white'}`}>
              <span className="block font-brand text-lg leading-none">{option.maxHeight}</span>
              <span className="mt-1.5 block text-[10px] font-bold uppercase leading-tight">{option.label}</span>
            </button>
          ))}
        </div>
        <div className="grid items-end gap-3 p-4 lg:gap-6 lg:p-5 md:grid-cols-[220px_minmax(0,1fr)] md:gap-10 md:px-[10%]">
          <div className="flex h-28 items-end justify-center border-b-2 border-brand-blue [&>img]:max-h-full md:h-60 md:[&>img]:max-h-none">
            <motion.img key={selected} src={drawingFor(selected)} alt="" initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} className="max-w-full origin-bottom object-contain" style={{ height: 100 + selected * 13 }} />
          </div>
          <div aria-live="polite">
            <h3 className="font-brand text-3xl text-brand-blue md:text-4xl">{stage.label}</h3>
            <div className="mt-3 grid grid-cols-2 gap-3 lg:mt-4 lg:gap-4">
              <Measure label="Ropa" value={stage.clothingSize} detail={`Altura: ${stage.minHeight} a ${stage.maxHeight}`} />
              <Measure label="Calzado" value={stage.shoeSize} detail={stage.shoeType} />
            </div>
            <p className="mt-3 text-sm leading-relaxed lg:mt-4">{stage.notes}</p>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3 lg:mt-5"><Consult /><Disclaimer /></div>
          </div>
        </div>
      </div>
    </InkCard>
  );
}

export default function SizeCalculator() {
  const [selected, setSelected] = useState(1); // Recién Nacido
  const desktop = useDesktop();

  return (
    <section id="guia-talles" data-edge="top" data-line data-screen className="paper relative overflow-hidden border-b border-brand-blue-soft/20 bg-brand-bg/40 px-4 py-[19px] lg:py-8">
      <div data-fit="screen">
      <div className="grid-base">
        <SectionHeading icon={<Ruler className="h-3.5 w-3.5" strokeWidth={2.5} />} eyebrow="Herramienta interactiva" title="Probador de talles">
          ¿Tenés dudas sobre cuál es el talle indicado para regalar o para tu peque? Elegí la edad y estimá sus medidas al instante.
        </SectionHeading>
        {desktop
          ? <div className="size-scale"><Growth selected={selected} onSelect={setSelected} /></div>
          : <MobileSizes selected={selected} onSelect={setSelected} />}
      </div>
      </div>
    </section>
  );
}
