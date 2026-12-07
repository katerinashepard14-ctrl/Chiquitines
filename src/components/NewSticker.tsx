import React from 'react';

/** Sello "New", con el mismo estilo que los de "por qué nos eligen". */
export default function NewSticker({ className = '' }: { className?: string }) {
  return (
    <span className={`pointer-events-none absolute z-10 flex h-14 w-14 rotate-12 items-center justify-center rounded-full border-4 border-white bg-brand-sky shadow-md ring-1 ring-brand-blue-soft/60 ${className}`}>
      <span aria-hidden="true" className="absolute inset-0.5 rounded-full border-2 border-dashed border-brand-blue/30" />
      <span className="font-display text-sm text-brand-blue">New</span>
    </span>
  );
}
