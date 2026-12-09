import React from 'react';
import { ArrowLeft, ArrowRight, Instagram, MessageCircle, Send } from 'lucide-react';
import { InkCard } from './InkFrame';
import MobileProposals from './MobileSwitch';
import MARIPOSA from '../assets/illustrations/mariposa.svg';

type Props = {
  phone: string;
  step: number;
  setStep: (step: number) => void;
  stepNames: string[];
  onStep: (e: React.FormEvent) => void;
  onSend: (e: React.FormEvent) => void;
  banner: React.ReactNode;
  about: React.ReactNode;
  search: React.ReactNode;
  message: React.ReactNode;
  success: React.ReactNode;
  hint: string;
  sendClass: string;
};

const WHATSAPP = (phone: string) => `https://wa.me/${phone}`;
const INSTAGRAM = 'https://instagram.com/chiquitines_baby';

const Bubble = ({ children }: { children?: React.ReactNode }) => (
  <p className="w-fit max-w-[85%] rounded-2xl rounded-tl-sm bg-white px-4 py-2.5 text-[13px] shadow-sm">{children}</p>
);

/** La consulta como una charla: una sola pantalla, sin pasos. */
function Chat(p: Props) {
  return (
    <div>
      <InkCard seed={9} className="w-full">
        <form onSubmit={p.onSend}>
          <div className="flex items-center gap-3 bg-brand-blue px-4 py-3 text-white">
            <span className="grid h-11 w-11 flex-none place-items-center rounded-full bg-white p-1.5"><img src={MARIPOSA} alt="" className="h-full w-full object-contain" /></span>
            <span className="leading-tight"><strong className="block font-brand text-xl font-normal">Chiquitines</strong><span className="text-[11px]">Lunes a sábados, 10 a 19 hs</span></span>
          </div>
          <div className="space-y-3 bg-brand-sky p-4">
            <Bubble>¡Hola! ¿Cómo te llamás y qué edad tiene tu peque?</Bubble>
            <div className="rounded-2xl bg-white p-3">{p.about}</div>
            <Bubble>¿Qué estás buscando?</Bubble>
            <div className="rounded-2xl bg-white p-3">{p.banner}{p.search}</div>
            <Bubble>¿Algo más que quieras contarnos?</Bubble>
            <div className="rounded-2xl bg-white p-3">{p.message}</div>
          </div>
          <div className="space-y-3 bg-white p-4">
            <button type="submit" data-btn="fill" className={p.sendClass}><Send className="h-4 w-4" />Abrir chat de WhatsApp</button>
            {p.success}
          </div>
        </form>
      </InkCard>
      <p className="mt-4 text-center text-xs font-bold text-brand-blue">
        ¿Preferís escribir ya? <a href={WHATSAPP(p.phone)} target="_blank" rel="noopener noreferrer" className="underline">341 6044902</a> · <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" className="underline">@chiquitines_baby</a>
      </p>
    </div>
  );
}

/** Primero los accesos directos y debajo el paso a paso, más liviano. */
function Shortcuts(p: Props) {
  const tile = 'flex flex-col items-center gap-1.5 rounded-3xl px-2 py-4 text-center text-white shadow-md';
  return (
    <div>
      <div className="grid grid-cols-2 gap-3">
        <a href={WHATSAPP(p.phone)} target="_blank" rel="noopener noreferrer" className={`${tile} bg-[#25D366]`}>
          <MessageCircle className="h-7 w-7" />
          <strong className="font-brand text-xl font-normal leading-none">WhatsApp</strong>
          <span className="text-[11px] font-bold">341 6044902</span>
        </a>
        <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" className={`${tile} bg-brand-blue`}>
          <Instagram className="h-7 w-7" />
          <strong className="font-brand text-xl font-normal leading-none">Instagram</strong>
          <span className="text-[11px] font-bold">@chiquitines_baby</span>
        </a>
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

export default function MobileContact(props: Props) {
  return <MobileProposals names={['Charla', 'Accesos']} views={[() => <div key="a"><Chat {...props} /></div>, () => <div key="b"><Shortcuts {...props} /></div>]} />;
}
