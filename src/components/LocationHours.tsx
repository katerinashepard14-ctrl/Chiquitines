import React, { useEffect, useState } from 'react';
import { Clipboard, ClipboardCheck, ExternalLink, MapPin } from 'lucide-react';
import IllustratedMap from './IllustratedMap';
import { InkCard } from './InkFrame';
import { ProposalSwitch, SectionHeading } from './SectionParts';
import FRENTE from '../../FotosSilvia/LocalNuevo/local-frente.jpg';
import GLOBO from '../assets/illustrations/globo.svg';
import BEBE_GATEANDO from '../assets/illustrations/bebe-gateando.svg';
import BEBE_CHUPETE from '../assets/illustrations/bebe-con-chupete.svg';
import NENA_RULOS from '../assets/illustrations/nena-de-rulos.svg';
import NENA_SENALANDO from '../assets/illustrations/nena-senalando.svg';
import NINO_SALTANDO from '../assets/illustrations/nino-saltando.svg';
import MARIPOSA from '../assets/illustrations/mariposa.svg';
import TRAMA_CIELO from '../assets/images/trama-cielo.jpg';
import TRAMA_RONDA from '../assets/images/trama-ronda.jpg';

const STEPS = [
  { text: 'Ingresá por calle Mitre 830', drawing: NINO_SALTANDO },
  { text: 'Buscá el Local 10, en la Galería Paseo Peatonal', drawing: NENA_SENALANDO },
  { text: 'Reconocé la vidriera con las colecciones de recién nacidos', drawing: BEBE_GATEANDO },
];
const COMFORT = 'Edificio histórico techado, ideal para días de lluvia o mucho sol. Climatizado y accesible.';

type Info = { isOpenNow: boolean; statusText: string; copied: boolean; copyAddress: () => void };

/** Cartel de abierto o cerrado, con la hora actual. */
function Status({ isOpenNow, statusText }: Info) {
  return (
    <p className="flex items-center gap-2.5 text-sm font-bold">
      <span aria-hidden="true" className={`h-3 w-3 flex-none rounded-full ${isOpenNow ? 'bg-emerald-500' : 'bg-[#FF0000]'}`} />
      {statusText}
    </p>
  );
}

function Hours() {
  return (
    <dl className="divide-y-2 divide-dashed divide-brand-blue-soft">
      {[['Lunes a sábados', '10 a 19 hs'], ['Domingos y feriados', 'Cerrado']].map(([day, hours]) => (
        <div key={day} className="flex items-baseline justify-between gap-3 py-2">
          <dt className="text-sm">{day}</dt>
          <dd className="whitespace-nowrap font-brand text-xl">{hours}</dd>
        </div>
      ))}
    </dl>
  );
}

function Address() {
  return (
    <p className="text-sm leading-relaxed">
      <span className="block font-brand text-2xl leading-tight">Mitre 830, Local 10</span>
      Galería Paseo Peatonal. Rosario, Santa Fe.
    </p>
  );
}

function Actions({ copied, copyAddress }: Info) {
  const Icon = copied ? ClipboardCheck : Clipboard;
  return (
    <div className="flex flex-wrap gap-2">
      <button type="button" data-btn="line" onClick={copyAddress} className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-brand-blue-soft bg-white px-4 py-2.5 text-xs font-bold text-brand-blue"><Icon className="h-4 w-4" />{copied ? '¡Copiado!' : 'Copiar dirección'}</button>
      <a data-btn="fill" href="https://maps.google.com/?q=Mitre+830,+Rosario,+Argentina" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full bg-brand-blue px-4 py-2.5 text-xs font-extrabold uppercase tracking-wider text-white ring-1 ring-white/60 hover:bg-[#163A7A]"><ExternalLink className="h-4 w-4" />Ver mapa</a>
    </div>
  );
}

function Steps({ light = false }: { light?: boolean }) {
  return (
    <ol className="space-y-2">
      {STEPS.map((step, i) => (
        <li key={step.text} className="flex items-center gap-3 text-sm">
          <span className={`grid h-7 w-7 flex-none place-items-center rounded-full font-brand text-base ${light ? 'bg-white text-brand-blue' : 'bg-brand-blue text-white'}`}>{i + 1}</span>
          {step.text}
        </li>
      ))}
    </ol>
  );
}

/** Propuesta 1: el mapa en grande y las tarjetas montadas sobre sus bordes. */
function BigMap(info: Info) {
  return (
    <div className="relative">
      <img src={GLOBO} alt="" aria-hidden="true" className="absolute -top-16 left-0 z-20 w-14 -rotate-6 md:w-24 lg:hidden" />
      <InkCard seed={3} className="fit-map w-full lg:mx-auto lg:w-[56%]">
        <IllustratedMap character={false} />
      </InkCard>
      <div className="relative z-10 -mt-2 mx-3 -rotate-1 rounded-[28px] border-[3px] border-brand-blue bg-white p-5 text-brand-blue shadow-xl lg:absolute lg:bottom-[-48px] lg:left-0 lg:mx-0 lg:mt-0 lg:w-[360px]">
        <img src={NENA_RULOS} alt="" aria-hidden="true" className="absolute bottom-full left-[20%] -mb-1 hidden w-28 lg:block" />
        <Address />
        <div className="my-4 text-brand-text"><Steps /></div>
        <Actions {...info} />
      </div>
      <div className="relative z-10 mx-3 mt-5 rotate-1 rounded-[28px] border-[3px] border-brand-blue bg-brand-sky p-5 text-brand-blue shadow-xl lg:absolute lg:right-0 lg:top-8 lg:mx-0 lg:mt-0 lg:w-[290px]">
        <img src={BEBE_GATEANDO} alt="" aria-hidden="true" className="absolute -top-[76px] right-4 hidden w-28 lg:block" />
        <h3 className="mb-1 font-brand text-2xl">Horarios</h3>
        <Hours />
        <div className="mt-3"><Status {...info} /></div>
      </div>
      <img src={NINO_SALTANDO} alt="" aria-hidden="true" className="absolute bottom-[-48px] right-[2%] z-20 hidden w-32 lg:block" />
      <p className="mt-6 text-center text-xs text-[#7A6C61] lg:mt-14">{COMFORT}</p>
    </div>
  );
}

/** Propuesta 2: un collage de piezas superpuestas, como recuerdos pegados en un álbum. */
function Collage(info: Info) {
  return (
    <InkCard seed={11} className="w-full">
      <div className="paper bg-brand-bg/60 px-3 py-5 md:px-6 lg:py-4">
        <div className="grid items-start gap-6 lg:grid-cols-12 lg:gap-0">
          <div className="lg:col-span-4">
            <figure className="relative -rotate-3 bg-white p-2.5 pb-3 shadow-xl">
              <span aria-hidden="true" className="absolute -top-3 left-1/2 h-7 w-28 -translate-x-1/2 rotate-2 bg-brand-blue-soft/80" />
              <img src={FRENTE} alt="Frente del local Chiquitines" className="aspect-[2/1] w-full object-cover" />
              <figcaption className="pt-1 text-center font-brand text-xl text-brand-blue">¡Te esperamos!</figcaption>
            </figure>
            <div className="relative z-20 mt-5 -rotate-1 drop-shadow-lg lg:-mr-6 lg:mt-7">
              <InkCard seed={12} line={3} className="w-full">
                <div className="bg-white p-4 text-brand-blue">
                  <Address />
                  <div className="my-2 text-brand-text"><Steps /></div>
                  <Actions {...info} />
                </div>
              </InkCard>
            </div>
          </div>
          <div className="relative z-10 rotate-2 bg-white p-3 shadow-2xl lg:col-span-5 lg:mt-12">
            <IllustratedMap character={false} />
          </div>
          {/* Horarios arriba y el nene abajo, apoyado a la misma altura que la tarjeta de la dirección. */}
          <div className="flex flex-col items-center gap-4 lg:col-span-3 lg:self-stretch lg:pl-3">
            <div className="relative z-20 w-full rotate-1 drop-shadow-lg lg:mt-10">
              <img src={MARIPOSA} alt="" aria-hidden="true" className="absolute -right-3 -top-9 z-10 w-20 rotate-12 rounded-full bg-white p-2" />
              <InkCard seed={13} line={3} className="w-full">
                <div className="bg-brand-blue p-5 text-white [&_dl]:divide-white/40">
                  <h3 className="mb-1 font-brand text-3xl">Horarios</h3>
                  <Hours />
                  <div className="mt-3"><Status {...info} /></div>
                  <p className="mt-3 text-xs text-white/85">{COMFORT}</p>
                </div>
              </InkCard>
            </div>
            <img src={NINO_SALTANDO} alt="" aria-hidden="true" className="w-[115px] lg:mt-auto" />
          </div>
        </div>
      </div>
    </InkCard>
  );
}

/** Propuesta 3: el camino hasta el local, contado por los personajes sobre azul. */
function Journey(info: Info) {
  return (
    <div>
      <div className="relative overflow-hidden rounded-[40px] bg-brand-blue px-4 pb-14 pt-4 text-white md:px-8" style={{ backgroundImage: `linear-gradient(rgba(29,73,153,.9), rgba(29,73,153,.9)), url(${TRAMA_RONDA})`, backgroundSize: '340px' }}>
        <h3 className="text-center font-brand text-2xl">Cómo llegar</h3>
        <ol className="relative mt-3 grid gap-4 md:grid-cols-3">
          <span aria-hidden="true" className="absolute left-[16%] right-[16%] top-[56px] hidden border-t-4 border-dashed border-[#FF0000] md:block" />
          {STEPS.map((step, i) => (
            <li key={step.text} className="relative flex flex-col items-center text-center">
              <span className="relative grid h-28 w-28 place-items-center rounded-full border-[3px] border-white bg-white shadow-lg">
                <img src={step.drawing} alt="" className="h-20 w-20 object-contain" />
                <span className="absolute -left-2 -top-1 grid h-9 w-9 -rotate-12 place-items-center rounded-full border-2 border-white bg-brand-sky font-brand text-xl text-brand-blue">{i + 1}</span>
              </span>
              <p className="mt-2 max-w-[260px] text-sm font-bold">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
      <div className="relative z-10 -mt-9 grid items-center gap-5 px-2 md:px-6 lg:grid-cols-[2fr_3fr]">
        <div className="fit-map-short relative w-full">
          <InkCard seed={5} className="w-full bg-transparent shadow-xl">
            <IllustratedMap character={false} />
          </InkCard>
          <img src={BEBE_CHUPETE} alt="" aria-hidden="true" className="absolute -bottom-3 -left-3 w-16 md:w-20" />
        </div>
        <div className="relative grid gap-x-6 gap-y-2 rounded-[28px] border-[3px] border-brand-blue bg-white p-5 text-brand-blue shadow-xl sm:grid-cols-2 lg:self-end">
          <span aria-hidden="true" className="absolute -top-5 left-1/2 -translate-x-1/2 -rotate-3 whitespace-nowrap rounded-full border-2 border-white bg-brand-blue px-5 py-1.5 font-brand text-xl text-white shadow-md">{info.isOpenNow ? 'Abierto' : 'Cerrado'}</span>
          <div className="mt-2">
            <Address />
            <div className="mt-3"><Actions {...info} /></div>
            <p className="mt-3 text-xs text-[#7A6C61]">{COMFORT}</p>
          </div>
          <div className="mt-2">
            <Hours />
            <div className="mt-2"><Status {...info} /></div>
          </div>
        </div>
      </div>
    </div>
  );
}

const VIEWS = [BigMap, Collage, Journey];

export default function LocationHours() {
  const [proposal, setProposal] = useState(0);
  const [copied, setCopied] = useState(false);
  const [isOpenNow, setIsOpenNow] = useState(false);
  const [statusText, setStatusText] = useState('Consultando estado comercial...');
  useEffect(() => {
    const checkIfOpen = () => {
      // Use local client time. Let's assume GMT-3 (Argentina / Rosario) or just user's local timezone.
      const now = new Date();
      const day = now.getDay(); // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
      const hours = now.getHours();
      const minutes = now.getMinutes();
      const currentDecimalTime = hours + minutes / 60;

      // Store opens 10:00 to 19:00, Monday to Saturday. Sunday closed.
      const openDec = 10;
      const closeDec = 19;

      if (day >= 1 && day <= 6) {
        // Monday to Saturday
        if (currentDecimalTime >= openDec && currentDecimalTime < closeDec) {
          setIsOpenNow(true);
          setStatusText('¡Abierto ahora! Te esperamos hasta las 19:00 hs');
        } else {
          setIsOpenNow(false);
          const nextOpen = day === 6 ? 'Abrimos el lunes 10:00 hs' : 'Abrimos mañana 10:00 hs';
          const preamble = currentDecimalTime < openDec ? 'Abrimos hoy a las 10:00 hs' : `Cerrado por hoy. ${nextOpen}`;
          setStatusText(`Cerrado ahora • ${preamble}`);
        }
      } else {
        // Sunday
        setIsOpenNow(false);
        setStatusText('Cerrado • Te esperamos el lunes desde las 10:00 hs');
      }
    };

    checkIfOpen();
    const interval = setInterval(checkIfOpen, 60000); // check every minute
    return () => clearInterval(interval);
  }, []);

  const copyAddress = () => {
    navigator.clipboard.writeText('Mitre 830, Galería Paseo Peatonal, Local 10, Rosario, Santa Fe');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const View = VIEWS[proposal];

  return (
    <section id="ubicacion" data-edge="top" data-line className="overflow-hidden border-b border-brand-blue-soft/20 bg-white px-4 py-8">
      <div className="grid-base">
        <SectionHeading icon={<MapPin className="h-3.5 w-3.5" strokeWidth={2.5} />} eyebrow="En el corazón de Rosario" title="Dónde encontrarnos & horarios">
          Buscá las vidrieras con las colecciones de recién nacidos y niños hasta 8 años.
        </SectionHeading>
        <ProposalSwitch options={['Mapa', 'Collage', 'Camino']} value={proposal} onChange={setProposal} />
        <div className="fit-screen pt-4"><View isOpenNow={isOpenNow} statusText={statusText} copied={copied} copyAddress={copyAddress} /></div>
      </div>
    </section>
  );
}
