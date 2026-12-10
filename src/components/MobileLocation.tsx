import { useContent } from '../content';
import React, { useState } from 'react';
import IllustratedMap from './IllustratedMap';
import { InkCard } from './InkFrame';
import { Actions, Address, Hours, Info, Status, Steps } from './LocationHours';
import FRENTE from '../../FotosSilvia/LocalNuevo/local-frente.jpg';
import NINO_SALTANDO from '../assets/illustrations/nino-saltando.svg';

const Schedule = (info: Info) => (
  <div className="bg-brand-blue p-5 text-white [&_dl]:divide-white/40">
    <h3 className="mb-1 font-brand text-3xl">Horarios</h3>
    <Hours />
    <div className="mt-3"><Status {...info} /></div>
    <p className="mt-3 text-xs text-white/85">{useContent().hours.comfort}</p>
  </div>
);

const TABS = ['Cómo llegar', 'Mapa', 'Horarios'];

/** Celular: foto pegada, estado del local y tres pestañas: se ve una cosa por vez. */
export default function MobileLocation(info: Info) {
  const [tab, setTab] = useState(0);
  return (
    <div className="mx-auto max-w-lg">
      <figure className="relative mt-2 -rotate-2 bg-white p-2 pb-3 shadow-xl">
        <span aria-hidden="true" className="absolute -top-3 left-1/2 h-6 w-24 -translate-x-1/2 rotate-2 bg-brand-blue-soft/80" />
        <img src={FRENTE} alt="Frente del local Chiquitines" className="aspect-[3/2] w-full object-cover" />
        <figcaption className="pt-1 text-center font-brand text-xl text-brand-blue">¡Te esperamos!</figcaption>
      </figure>
      <div className="mt-5 flex justify-center text-brand-text [&>p]:text-[11px]"><Status {...info} /></div>
      <div className="mt-4">
        <InkCard seed={11} line={3} className="w-full">
          <div role="group" aria-label="Información del local" className="grid grid-cols-3 gap-1 bg-brand-sky p-2">
            {TABS.map((name, i) => (
              <button key={name} type="button" aria-pressed={tab === i} data-btn={tab === i ? 'fill' : undefined} onClick={() => setTab(i)} className={`cursor-pointer rounded-full py-2.5 text-xs font-extrabold ${tab === i ? 'bg-brand-blue text-white' : 'text-brand-blue'}`}>{name}</button>
            ))}
          </div>
        </InkCard>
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
