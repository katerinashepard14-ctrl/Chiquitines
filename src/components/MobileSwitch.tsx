import React, { useState, useSyncExternalStore } from 'react';

const QUERY = '(min-width: 1024px)';
const subscribe = (onChange: () => void) => {
  const media = window.matchMedia(QUERY);
  media.addEventListener('change', onChange);
  return () => media.removeEventListener('change', onChange);
};

/** Escritorio desde 1024 px, el mismo corte que usan los estilos. */
export const useDesktop = () => useSyncExternalStore(subscribe, () => window.matchMedia(QUERY).matches) as boolean;

/** Selector provisorio para comparar las dos propuestas de celular de una sección. */
export default function MobileProposals({ names, views }: { names: string[]; views: (() => React.ReactNode)[] }) {
  const [active, setActive] = useState(0);
  return (
    <>
      <div role="group" aria-label="Propuestas para celular" className="mb-5 flex justify-center gap-2">
        {names.map((name, i) => (
          <button key={name} type="button" aria-pressed={active === i} onClick={() => setActive(i)} className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-wide ${active === i ? 'border-brand-blue bg-brand-blue text-white' : 'border-brand-blue/30 bg-white text-brand-blue'}`}>
            {i + 1} · {name}
          </button>
        ))}
      </div>
      <div className="mx-auto max-w-lg">{views[active]()}</div>
    </>
  );
}
