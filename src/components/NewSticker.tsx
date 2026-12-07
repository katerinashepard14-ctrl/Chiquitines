import React from 'react';

/** Sello "New", con el mismo estilo que los de "por qué nos eligen". */
export default function NewSticker({ className = '' }: { className?: string }) {
  return (
    <span className={`pointer-events-none absolute z-10 flex h-14 w-14 rotate-12 items-center justify-center rounded-full border-4 border-white bg-brand-sky shadow-md ring-1 ring-brand-blue-soft/60 ${className}`}>
      <span aria-hidden="true" className="absolute inset-0.5 rounded-full border-2 border-dashed border-brand-blue/30" />
      <span className="flex flex-col items-center">
        <span className="font-display text-sm leading-none text-brand-blue">New</span>
        {/* Acento rojo de marca: subrayado, como en el logotipo */}
        <svg aria-hidden="true" viewBox="0 0 32 6" className="mt-0.5 h-1.5 w-8 text-[#FF0000]">
          <path d="M2 4C9 2.4 20 2 30 2.8" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      </span>
    </span>
  );
}
