import React from 'react';
import { ArrowLeft, ArrowRight, Instagram, MessageCircle, Send } from 'lucide-react';

type Props = {
  phone: string;
  step: number;
  setStep: (step: number) => void;
  stepNames: string[];
  onStep: (e: React.FormEvent) => void;
  banner: React.ReactNode;
  about: React.ReactNode;
  search: React.ReactNode;
  message: React.ReactNode;
  success: React.ReactNode;
  hint: string;
  sendClass: string;
};

const INSTAGRAM = 'https://instagram.com/chiquitines_baby';

/** Sello como los de "por qué nos eligen", con toda la información a la vista. */
function Sticker({ href, icon, name, detail, tilt }: { href: string; icon: React.ReactNode; name: string; detail: string; tilt: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`relative flex aspect-square w-full max-w-[158px] flex-col items-center justify-center gap-1 justify-self-center rounded-full border-4 border-white bg-brand-sky px-2 text-center text-brand-blue shadow-md ring-1 ring-brand-blue-soft/60 ${tilt}`}>
      <span aria-hidden="true" className="absolute inset-1.5 rounded-full border-2 border-dashed border-brand-blue/30" />
      {icon}
      <strong className="font-display text-base leading-none">{name}</strong>
      <span className="text-[10.5px] font-bold leading-tight">{detail}</span>
    </a>
  );
}

/** Celular: primero los accesos directos y debajo el paso a paso, más liviano. */
export default function MobileContact(p: Props) {
  return (
    <div className="mx-auto max-w-lg">
      <div className="grid grid-cols-2 gap-3">
        <Sticker href={`https://wa.me/${p.phone}`} tilt="-rotate-3" name="WhatsApp" detail="341 6044902" icon={<MessageCircle className="h-8 w-8" strokeWidth={1.75} />} />
        <Sticker href={INSTAGRAM} tilt="rotate-3" name="Instagram" detail="@chiquitines_baby" icon={<Instagram className="h-8 w-8" strokeWidth={1.75} />} />
      </div>
      <p className="my-4 flex items-center gap-3 text-xs font-extrabold uppercase tracking-wide text-brand-blue before:h-px before:flex-1 before:bg-brand-blue-soft after:h-px after:flex-1 after:bg-brand-blue-soft">o armá tu consulta</p>
      <form onSubmit={p.onStep} className="space-y-4 rounded-3xl bg-white p-4 shadow-md">
        <div>
          <p className="mb-2 text-xs font-extrabold text-brand-blue">Paso {p.step + 1} de {p.stepNames.length} · {p.stepNames[p.step]}</p>
          <div className="flex gap-1.5" aria-hidden="true">
            {p.stepNames.map((name, i) => <span key={name} className={`h-1.5 flex-1 rounded-full ${i <= p.step ? 'bg-brand-blue' : 'bg-brand-sky'}`} />)}
          </div>
        </div>
        {p.banner}
        <div>{[p.about, p.search, p.message][p.step]}</div>
        <div className="flex items-center gap-3">
          {p.step > 0 && <button type="button" aria-label="Atrás" onClick={() => p.setStep(p.step - 1)} className="grid h-12 w-12 flex-none cursor-pointer place-items-center rounded-full border-2 border-brand-blue-soft text-brand-blue"><ArrowLeft className="h-5 w-5" /></button>}
          {p.step < 2
            ? <button key="next" type="submit" data-btn="fill" className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full bg-brand-blue px-6 py-3.5 text-sm font-extrabold text-white">Siguiente<ArrowRight className="h-4 w-4" /></button>
            : <button key="send" type="submit" data-btn="fill" className={p.sendClass}><Send className="h-4 w-4" />Abrir WhatsApp</button>}
        </div>
        {p.success}
      </form>
      <p className="mt-3 text-center text-xs text-[#7A6C61]">{p.hint}</p>
    </div>
  );
}
