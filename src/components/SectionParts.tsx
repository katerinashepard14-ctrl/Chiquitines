import React from 'react';

/** Barrita con sello, como la de la ubicación en la portada. */
export function SealPill({ icon, children, white = false }: { icon: React.ReactNode; children?: React.ReactNode; white?: boolean }) {
  return (
    <p className={`inline-flex items-center gap-2.5 rounded-3xl py-[3.5px] pl-2.5 pr-5 text-left text-[10px] font-bold uppercase tracking-[0.04em] text-brand-blue shadow-sm sm:text-[11px] ${white ? 'bg-white' : 'bg-brand-sky'}`}>
      <span aria-hidden="true" className="relative flex h-[26px] w-[26px] flex-none rotate-12 items-center justify-center rounded-full border-2 border-white bg-brand-sky text-[#FF0000] shadow-md ring-1 ring-brand-blue-soft/60 sm:h-[29px] sm:w-[29px]">
        <span className="absolute inset-px rounded-full border border-dashed border-brand-blue/30" />
        {icon}
      </span>
      <span>{children}</span>
    </p>
  );
}

/** En celular y tableta algunos diseños pasan de columnas a deslizarse en el mismo orden. */
export function SwipeHint() {
  return <p aria-hidden="true" className="mt-3 text-center text-[11px] font-bold text-brand-blue lg:hidden">Deslizá para ver más →</p>;
}

/** Encabezado de sección: antetítulo en barrita, título y bajada. */
export function SectionHeading({ icon, eyebrow, title, children }: { icon: React.ReactNode; eyebrow: string; title: string; children?: React.ReactNode }) {
  return (
    <div className="mb-4 text-center">
      <SealPill icon={icon}>{eyebrow}</SealPill>
      <h2 className="mb-1 mt-2 font-display text-3xl uppercase tracking-wide text-brand-blue md:text-4xl">{title}</h2>
      {children && <p className="mx-auto max-w-3xl text-[11.2px] leading-relaxed text-[#6B5E53] md:text-[12.8px]">{children}</p>}
    </div>
  );
}
