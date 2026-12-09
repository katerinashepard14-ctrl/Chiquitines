import React, { useState } from 'react';
import { Backpack, ChevronRight, Footprints, Leaf, Plus, Shirt, Store, X } from 'lucide-react';
import MobileToggle, { useDesktop } from './MobileSwitch';
import { InkCard } from './InkFrame';
import { SealPill, SectionHeading } from './SectionParts';
import CLOTHES_IMG from '../assets/images/baby_garments_1781707386010.jpg';
import FOOTWEAR_AND_BAG_IMG from '../assets/images/shoes_and_bag_1781707399010.jpg';

export type AreaFilter = 'organica' | 'urbana' | 'footwear' | 'accessories';

const AREAS: { name: string; title: string; description: string; filter: AreaFilter; image: string }[] = [
  { name: 'Telas Orgánicas', title: 'Cuidado natural en cada hilado', description: 'Prendas de algodón orgánico certificado, especiales para prematuros desde los 700 g y bebés.', filter: 'organica', image: CLOTHES_IMG },
  { name: 'Vestimenta urbana', title: 'Comodidad para todos los días', description: 'Telas prelavadas, resistentes y duraderas, con calce cómodo y moderno para niños de 12 meses a 8 años.', filter: 'urbana', image: CLOTHES_IMG },
  { name: 'Calzados', title: 'Del talle 14 al 26', description: 'Modelos antideslizantes para no caminantes del 14 al 17 y anatómicos para caminantes del 18 al 26.', filter: 'footwear', image: FOOTWEAR_AND_BAG_IMG },
  { name: 'Bolsos, mochilas y blanquería', title: 'Todo para acompañar al bebé', description: 'Bolsos y mochilas funcionales, sábanas, cambiadores, toallones y accesorios para tener todo a mano.', filter: 'accessories', image: FOOTWEAR_AND_BAG_IMG },
];

const ICONS = { organica: Leaf, urbana: Shirt, footwear: Footprints, accessories: Backpack };

type Explore = (filter: AreaFilter) => void;

const ExploreButton = ({ area, onExplore }: { area: (typeof AREAS)[number]; onExplore: Explore }) => (
  <button type="button" data-btn="fill" onClick={() => onExplore(area.filter)} aria-label={`Explorar ${area.name}`} className="mt-3 inline-flex cursor-pointer items-center gap-1 rounded-full bg-brand-blue px-5 py-2 text-xs font-extrabold uppercase tracking-wider text-white">Explorar <ChevronRight className="h-3.5 w-3.5" /></button>
);

/**
 * Celular. Con `plus` en falso toda la información está a la vista; en verdadero cada foto
 * tiene un botón "+" que despliega la descripción debajo.
 */
function MobileAreas({ plus, onExplore }: { plus: boolean; onExplore: Explore }) {
  const [open, setOpen] = useState('');
  return (
    <div className="mx-auto grid max-w-lg gap-4 md:max-w-none md:grid-cols-2">
      {AREAS.map((area, i) => {
        const shown = !plus || open === area.name;
        const Icon = ICONS[area.filter];
        return (
          <div key={area.name} className="flex items-start">
            <InkCard seed={i * 3 + 2} line={3} className="w-full">
              <article className="bg-brand-bg text-center">
                <div className="relative flex h-32 items-end justify-center pb-3">
                  <img src={area.image} alt="" className="absolute inset-0 h-full w-full object-cover" />
                  <div className="relative"><SealPill white icon={<Icon className="h-3.5 w-3.5" strokeWidth={2.5} />}>{area.name}</SealPill></div>
                  {plus && (
                    <button type="button" aria-expanded={shown} aria-label={`Información de ${area.name}`} onClick={() => setOpen(shown ? '' : area.name)} className="absolute inset-0 cursor-pointer">
                      <span className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full border-[3px] border-white bg-[#FF0000] text-white shadow-md">
                        {shown ? <X className="h-5 w-5" strokeWidth={3} /> : <Plus className="h-5 w-5" strokeWidth={3} />}
                      </span>
                    </button>
                  )}
                </div>
                {shown && (
                  <div className="px-4 pb-4 pt-3">
                    <h3 className="font-display text-base leading-tight text-brand-blue">{area.title}</h3>
                    <p className="mx-auto mt-1 max-w-xs text-xs leading-snug text-brand-text">{area.description}</p>
                    <ExploreButton area={area} onExplore={onExplore} />
                  </div>
                )}
              </article>
            </InkCard>
          </div>
        );
      })}
    </div>
  );
}

/** Las áreas del local: presentan lo que después se ve en Colecciones. */
export default function Areas({ onExplore }: { onExplore: (filter: AreaFilter) => void }) {
  const [open, setOpen] = useState('');
  const [tap, setTap] = useState(0);
  const desktop = useDesktop();
  return (
    <section id="areas" aria-label="Áreas del local" data-screen className="bg-white px-4 py-6 lg:pb-10 lg:pt-8">
      <div data-fit="screen">
      <SectionHeading icon={<Store className="h-3.5 w-3.5" strokeWidth={2.5} />} eyebrow="Qué vas a encontrar" title="Nuestras áreas" />
      {!desktop ? (
        <>
          <MobileToggle active={tap} onChange={setTap} />
          <div key={tap}><MobileAreas plus={tap === 1} onExplore={onExplore} /></div>
        </>
      ) : (
      // Mismo ancho que el bloque de fotos y nubes de Colecciones.
      <div className="page mx-auto max-w-6xl">
      <div className="mx-auto max-w-[1520px]">
      <div className="mx-auto grid grid-cols-1 gap-3 md:gap-6 md:w-[calc(80%+1.4rem)] md:grid-cols-2 lg:gap-5">
        {AREAS.map((area, i) => {
          const shown = open === area.name;
          const Icon = ICONS[area.filter];
          return (
            <div key={area.name} className="flex">
            <InkCard seed={i * 3 + 2} line={3} className="w-full">
            <article onClick={() => setOpen(shown ? '' : area.name)} onMouseLeave={() => setOpen('')} className="group relative flex h-[132px] items-center md:h-72 lg:h-[232px] justify-center overflow-hidden text-center text-white">
              <img src={area.image} alt="" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className={`absolute inset-0 transition-colors duration-500 group-focus-within:bg-[#18233F]/75 group-hover:bg-[#18233F]/75 ${shown ? 'bg-[#18233F]/75' : 'bg-[#18233F]/30'}`} />
              <div className="relative flex flex-col items-center px-6">
                {/* En celular la barrita deja su lugar a la descripción al tocar la tarjeta. */}
                <div className={shown ? 'max-md:hidden' : ''}><SealPill white icon={<Icon className="h-3.5 w-3.5" strokeWidth={2.5} />}>{area.name}</SealPill></div>
                <div className={`grid transition-all duration-500 group-focus-within:grid-rows-[1fr] group-focus-within:opacity-100 group-hover:grid-rows-[1fr] group-hover:opacity-100 ${shown ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                  <div className="overflow-hidden">
                    <h3 className="font-display text-base md:pt-3 md:text-2xl">{area.title}</h3>
                    <p className="mx-auto mt-1 max-w-xs text-balance text-[11px] leading-snug text-white/95 md:text-sm">{area.description}</p>
                  </div>
                </div>
                <button type="button" data-btn="fill" onClick={() => onExplore(area.filter)} aria-label={`Explorar ${area.name}`} className="mt-2 py-2 md:mt-4 md:py-2.5 inline-flex cursor-pointer items-center gap-1 rounded-full bg-brand-blue px-5 text-xs font-extrabold uppercase tracking-wider text-white hover:bg-[#163A7A]">Explorar <ChevronRight className="h-3.5 w-3.5" /></button>
              </div>
            </article>
            </InkCard>
            </div>
          );
        })}
      </div>
      </div>
      </div>
      )}
      </div>
    </section>
  );
}