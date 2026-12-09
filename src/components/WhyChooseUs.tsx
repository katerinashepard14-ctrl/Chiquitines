import React, { useRef, useState } from 'react';
import { Heart, Footprints, ShieldCheck, Gem, ChevronLeft, ChevronRight } from 'lucide-react';
import { useDesktop } from './MobileSwitch';

const REASONS = [
  { title: 'Trayectoria de amor', Icon: Heart, tilt: '-rotate-3', text: 'Desde 2007 te ayudamos a vestir con ternura y confort a los más pequeños de la familia.' },
  { title: 'De prematuros a 8 años', Icon: Gem, tilt: 'rotate-2', text: 'Encontrá todos los talles, mudas completas, ropa de vestir y vestimenta urbana.' },
  { title: 'Calzado', Icon: Footprints, tilt: '-rotate-2', text: 'Antideslizante para no caminantes (14 a 17) y anatómico para caminantes (18 a 26).' },
  { title: 'Blanquería', Icon: ShieldCheck, tilt: 'rotate-3', text: 'Bolsos y mochilas maternales impermeables, cambiadores, sábanas y más accesorios.' },
];

const STICKER = 'relative rounded-full border-4 border-white bg-brand-sky shadow-md ring-1 ring-brand-blue-soft/60';
/** Celular: un motivo por vez, sello a la izquierda y descripción a la derecha, deslizando de costado. */
function Swipe() {
  const track = useRef<HTMLUListElement>(null);
  const [current, setCurrent] = useState(0);
  const last = REASONS.length - 1;
  const step = () => {
    const items = track.current!.children as unknown as HTMLElement[];
    return items[1].offsetLeft - items[0].offsetLeft;
  };
  const go = (index: number) => track.current?.scrollTo({ left: index * step(), behavior: 'smooth' });
  const arrow = 'grid h-9 w-9 flex-none cursor-pointer place-items-center rounded-full bg-white text-brand-blue disabled:opacity-35';
  return (
    <div className="mx-auto max-w-lg">
      {/* La tarjeta siguiente asoma por el borde para que se entienda que hay más. */}
      <ul ref={track} onScroll={() => setCurrent(Math.min(last, Math.round(track.current!.scrollLeft / step())))} className="gallery-scroll relative -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 py-2">
        {REASONS.map(({ title, Icon, tilt, text }) => (
          <li key={title} className="flex w-[86%] flex-none snap-start items-center gap-4 rounded-3xl border-2 border-dashed border-white/40 bg-white/10 p-4 text-left">
            <span className={`${STICKER} ${tilt} grid h-24 w-24 flex-none place-items-center text-brand-blue`}>
              <span aria-hidden="true" className="absolute inset-1.5 rounded-full border-2 border-dashed border-brand-blue/30" />
              <Icon className="h-10 w-10" strokeWidth={1.75} />
            </span>
            <span className="min-w-0 flex-1 text-white">
              <strong className="block font-display text-base font-normal leading-tight">{title}</strong>
              <span className="mt-1 block text-xs leading-snug text-white/90">{text}</span>
            </span>
          </li>
        ))}
      </ul>
      <div className="mt-3 flex items-center justify-center gap-4">
        <button type="button" aria-label="Motivo anterior" disabled={current === 0} onClick={() => go(current - 1)} className={arrow}><ChevronLeft className="h-5 w-5" /></button>
        <div className="flex items-center gap-2" aria-hidden="true">
          {REASONS.map((reason, i) => <span key={reason.title} className={`h-2.5 rounded-full transition-all ${current === i ? 'w-7 bg-white' : 'w-2.5 bg-white/40'}`} />)}
        </div>
        <button type="button" aria-label="Motivo siguiente" disabled={current === last} onClick={() => go(current + 1)} className={arrow}><ChevronRight className="h-5 w-5" /></button>
      </div>
      <p className="mt-2 text-center text-[11px] font-bold text-white">Deslizá para ver más →</p>
    </div>
  );
}
/** Sellos de "por qué nos eligen": ícono y título; al pasar el mouse o tocar, pasan a negativo con la descripción. */
export default function WhyChooseUs() {
  // En pantallas táctiles no hay hover: se abre y se cierra tocando.
  const [openTitle, setOpenTitle] = useState<string | null>(null);
  const desktop = useDesktop();

  return (
    <section id="ventajas" data-edge="top" data-screen className="relative z-20 bg-brand-blue px-4 py-8 max-lg:py-[38px]">
      <div data-fit="screen">
      <h2 className="mb-6 text-center font-display text-2xl tracking-tight text-white md:text-3xl">¿Por qué las familias nos eligen?</h2>

      {!desktop ? <Swipe /> : (
      <ul className="page mx-auto grid max-w-3xl grid-cols-2 justify-items-center gap-3 md:grid-cols-4 md:gap-6">
        {REASONS.map(({ title, Icon, tilt, text }) => {
          const open = openTitle === title;
          return (
            <li key={title} className="w-full max-w-[133px] md:max-w-[154px]">
              <button
                type="button"
                aria-expanded={open}
                onClick={() => setOpenTitle(open ? null : title)}
                onBlur={() => setOpenTitle(null)}
                onMouseLeave={() => setOpenTitle(null)}
                className={`group relative block aspect-square w-full cursor-pointer rounded-full border-4 border-white bg-brand-sky shadow-md ring-1 ring-brand-blue-soft/60 transition duration-300 hover:rotate-0 hover:bg-brand-blue hover:shadow-lg focus-visible:rotate-0 focus-visible:bg-brand-blue focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${open ? 'rotate-0 !bg-brand-blue' : tilt}`}
              >
                <span aria-hidden="true" className="absolute inset-1.5 rounded-full border-2 border-dashed border-brand-blue/30 group-hover:border-white/40 group-focus-visible:border-white/40" />

                <span className={`absolute inset-0 flex flex-col items-center justify-center gap-1.5 px-3 text-brand-blue transition-opacity duration-300 group-hover:opacity-0 group-focus-visible:opacity-0 ${open ? 'opacity-0' : ''}`}>
                  <Icon className="h-8 w-8 md:h-10 md:w-10" strokeWidth={1.75} />
                  <span className="font-display text-xs leading-tight md:text-sm">{title}</span>
                </span>

                <span className={`absolute inset-0 flex items-center justify-center px-3.5 text-[10px] leading-snug text-white transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 md:px-4 md:text-[11px] ${open ? 'opacity-100' : 'opacity-0'}`}>
                  {text}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      )}
      </div>
    </section>
  );
}
