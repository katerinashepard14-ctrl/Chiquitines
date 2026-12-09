import React, { useSyncExternalStore } from 'react';

const QUERY = '(min-width: 1024px)';
const subscribe = (onChange: () => void) => {
  const media = window.matchMedia(QUERY);
  media.addEventListener('change', onChange);
  return () => media.removeEventListener('change', onChange);
};

/** Escritorio desde 1024 px, el mismo corte que usan los estilos. */
export const useDesktop = () => useSyncExternalStore(subscribe, () => window.matchMedia(QUERY).matches) as boolean;

/** Cómo mostrar en celular la información que en escritorio aparece al pasar el mouse. */
export const TAP_OPTIONS = ['A la vista', 'Con botón +'];

/** Selector provisorio para comparar dos propuestas de celular. */
export default function MobileToggle({ active, onChange, onBlue = false }: { active: number; onChange: (index: number) => void; onBlue?: boolean }) {
  return (
    <div role="group" aria-label="Cómo ver la información" className="mb-5 flex justify-center gap-2">
      {TAP_OPTIONS.map((name, i) => {
        const style = onBlue
          ? active === i ? 'border-white bg-white text-brand-blue' : 'border-white/60 text-white'
          : active === i ? 'border-brand-blue bg-brand-blue text-white' : 'border-brand-blue/30 bg-white text-brand-blue';
        return (
          <button key={name} type="button" aria-pressed={active === i} onClick={() => onChange(i)} className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-wide ${style}`}>
            {i + 1} · {name}
          </button>
        );
      })}
    </div>
  );
}