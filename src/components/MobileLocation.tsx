import React, { useState } from 'react';
import IllustratedMap from './IllustratedMap';
import { InkCard } from './InkFrame';
import MobileProposals from './MobileSwitch';
import { Actions, Address, COMFORT, Hours, Info, Status, Steps } from './LocationHours';
import FRENTE from '../../FotosSilvia/LocalNuevo/local-frente.jpg';
import NINO_SALTANDO from '../assets/illustrations/nino-saltando.svg';

const Schedule = (info: Info) => (
  <div className="bg-brand-blue p-5 text-white [&_dl]:divide-white/40">
    <h3 className="mb-1 font-brand text-3xl">Horarios</h3>
    <Hours />
    <div className="mt-3"><Status {...info} /></div>
    <p className="mt-3 text-xs text-white/85">{COMFORT}</p>
  </div>
);

/** Todo seguido, como una postal: foto, dirección montada encima, mapa y horarios. */
function Postcard(info: Info) {
  return (
    <div>
      <figure className="relative -rotate-2 bg-white p-2 shadow-xl">
        <span aria-hidden="true" className="absolute -top-3 left-1/2 h-6 w-24 -translate-x-1/2 rotate-2 bg-brand-blue-soft/80" />
        <img src={FRENTE} alt="Frente del local Chiquitines" className="aspect-[3/2] w-full object-cover" />
      </figure>
      <div className="relative z-10 mx-3 -mt-8 drop-shadow-lg">
        <InkCard seed={12} line={3} className="w-full">
          <div className="bg-white p-4 text-brand-blue">
            <Address />
            <div className="my-3 text-brand-text"><Steps /></div>
            <Actions {...info} />
          </div>
        </InkCard>
      </div>
      <div className="mt-5 rotate-1 bg-white p-2.5 shadow-xl"><IllustratedMap /></div>
      <div className="mt-6 drop-shadow-lg">
        <InkCard seed={13} line={3} className="w-full"><Schedule {...info} /></InkCard>
      </div>
    </div>
  );
}

const TABS = ['Cómo llegar', 'Mapa', 'Horarios'];

/** Foto con el estado del local y tres pestañas: se ve una cosa por vez. */
function Tabbed(info: Info) {
  const [tab, setTab] = useState(0);
  return (
    <div>
      <div className="relative">
        <img src={FRENTE} alt="Frente del local Chiquitines" className="aspect-[3/2] w-full rounded-3xl object-cover" />
        <div className="absolute inset-x-3 -bottom-4 rounded-full bg-white px-4 py-2 text-brand-text shadow-lg [&>p]:text-[11px]"><Status {...info} /></div>
      </div>
      <div role="group" aria-label="Información del local" className="mt-8 grid grid-cols-3 gap-1 rounded-full bg-brand-sky p-1">
        {TABS.map((name, i) => (
          <button key={name} type="button" aria-pressed={tab === i} onClick={() => setTab(i)} className={`cursor-pointer rounded-full py-2.5 text-xs font-extrabold ${tab === i ? 'bg-brand-blue text-white shadow-md' : 'text-brand-blue'}`}>{name}</button>
        ))}
      </div>
      <div className="mt-4 min-h-[280px]">
        {tab === 0 && (
          <div className="text-brand-blue">
            <Address />
            <div className="my-4 text-brand-text"><Steps /></div>
            <Actions {...info} />
          </div>
        )}
        {tab === 1 && (
          <div>
            <div className="bg-white p-2.5 shadow-xl"><IllustratedMap /></div>
            <div className="mt-4 flex justify-center"><Actions {...info} /></div>
          </div>
        )}
        {tab === 2 && (
          <div>
            <InkCard seed={13} line={3} className="w-full"><Schedule {...info} /></InkCard>
            <img src={NINO_SALTANDO} alt="" aria-hidden="true" className="mx-auto mt-4 w-28" />
          </div>
        )}
      </div>
    </div>
  );
}

export default function MobileLocation(info: Info) {
  return <MobileProposals names={['Postal', 'Pestañas']} views={[() => <div key="a"><Postcard {...info} /></div>, () => <div key="b"><Tabbed {...info} /></div>]} />;
}
