import { useContent } from '../content';
import React, { useEffect, useState } from 'react';
import { Clipboard, ClipboardCheck, ExternalLink, MapPin } from 'lucide-react';
import IllustratedMap from './IllustratedMap';
import { InkCard } from './InkFrame';
import { useDesktop } from './MobileSwitch';
import MobileLocation from './MobileLocation';
import { SectionHeading, SwipeHint } from './SectionParts';
import FRENTE from '../../FotosSilvia/LocalNuevo/local-frente.jpg';
import NINO_SALTANDO from '../assets/illustrations/nino-saltando.svg';
import MARIPOSA from '../assets/illustrations/mariposa.svg';

export type Info = { isOpenNow: boolean; statusText: string; copied: boolean; copyAddress: () => void };

/** Cartel de abierto o cerrado, con la hora actual. */
export function Status({ isOpenNow, statusText }: Info) {
  return (
    <p className="flex items-center gap-2.5 text-sm font-bold">
      <span aria-hidden="true" className={`h-3 w-3 flex-none rounded-full ${isOpenNow ? 'bg-emerald-500' : 'bg-[#FF0000]'}`} />
      {statusText}
    </p>
  );
}

export function Hours() {
  const { hours } = useContent();
  return (
    <dl className="divide-y-2 divide-dashed divide-brand-blue-soft">
      {[[hours.days, hours.display], [hours.closedDays, hours.closedDisplay]].map(([day, hours]) => (
        <div key={day} className="flex items-baseline justify-between gap-3 py-2">
          <dt className="text-sm">{day}</dt>
          <dd className="whitespace-nowrap font-brand text-xl">{hours}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Address() {
  const { address } = useContent();
  return (
    <p className="text-sm leading-relaxed">
      <span className="block font-brand text-2xl leading-tight">{address.title}</span>
      {address.subtitle}
    </p>
  );
}

export function Actions({ copied, copyAddress }: Info) {
  const { address } = useContent();
  const Icon = copied ? ClipboardCheck : Clipboard;
  return (
    <div className="flex flex-wrap gap-2">
      <button type="button" data-btn="line" onClick={copyAddress} className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-brand-blue-soft bg-white px-4 py-2.5 text-xs font-bold text-brand-blue"><Icon className="h-4 w-4" />{copied ? '¡Copiado!' : 'Copiar dirección'}</button>
      <a data-btn="fill" href={address.map} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full bg-brand-blue px-4 py-2.5 text-xs font-extrabold uppercase tracking-wider text-white ring-1 ring-white/60 hover:bg-[#163A7A]"><ExternalLink className="h-4 w-4" />Ver mapa</a>
    </div>
  );
}

export function Steps() {
  const { address } = useContent();
  return (
    <ol className="space-y-2">
      {address.steps.map((step, i) => (
        <li key={step} className="flex items-center gap-3 text-sm">
          <span className="grid h-7 w-7 flex-none place-items-center rounded-full bg-brand-blue font-brand text-base text-white">{i + 1}</span>
          {step}
        </li>
      ))}
    </ol>
  );
}

/** Un collage de piezas superpuestas, como recuerdos pegados en un álbum. */
function Collage(info: Info) {
  const { hours } = useContent();
  return (
    <div className="px-3 py-5 md:px-6 lg:py-4">
        <div className="gallery-scroll flex snap-x snap-mandatory items-center gap-6 overflow-x-auto py-3 lg:grid lg:grid-cols-12 lg:items-start lg:gap-0 lg:overflow-visible lg:py-0">
          <div className="w-[88%] flex-none snap-center lg:snap-align-none px-1 md:w-[60%] lg:col-span-4 lg:w-auto lg:px-0">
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
          <div className="relative z-10 w-[88%] flex-none snap-center lg:snap-align-none rotate-1 bg-white p-3 shadow-2xl md:w-[60%] lg:col-span-5 lg:mt-12 lg:w-auto lg:rotate-2">
            <IllustratedMap />
          </div>
          {/* Horarios arriba y el nene abajo, apoyado a la misma altura que la tarjeta de la dirección. */}
          <div className="flex w-[88%] flex-none snap-center lg:snap-align-none flex-col items-center gap-4 px-2 pt-8 md:w-[60%] lg:col-span-3 lg:w-auto lg:self-stretch lg:px-0 lg:pl-3 lg:pt-0">
            <div className="relative z-20 w-full rotate-1 drop-shadow-lg lg:mt-6">
              <img src={MARIPOSA} alt="" aria-hidden="true" className="absolute -right-3 -top-9 z-10 w-20 rotate-12 rounded-full bg-white p-2" />
              <InkCard seed={13} line={3} className="w-full">
                <div className="bg-brand-blue p-5 text-white [&_dl]:divide-white/40">
                  <h3 className="mb-1 font-brand text-3xl">Horarios</h3>
                  <Hours />
                  <div className="mt-3"><Status {...info} /></div>
                  <p className="mt-3 text-xs text-white/85">{hours.comfort}</p>
                </div>
              </InkCard>
            </div>
            <img src={NINO_SALTANDO} alt="" aria-hidden="true" className="w-[161px] lg:mt-auto" />
          </div>
        </div>
        <SwipeHint />
    </div>
  );
}

export default function LocationHours() {
  const { hours, address } = useContent();
  const desktop = useDesktop();
  const [copied, setCopied] = useState(false);
  const [isOpenNow, setIsOpenNow] = useState(false);
  const [statusText, setStatusText] = useState('Consultando estado comercial...');
  useEffect(() => {
    const checkIfOpen = () => {
      const parts = new Intl.DateTimeFormat('en-CA', {
        timeZone: 'America/Argentina/Buenos_Aires', weekday: 'short', hour: '2-digit',
        minute: '2-digit', hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit',
      }).formatToParts(new Date());
      const part = (type: string) => parts.find((value) => value.type === type)?.value;
      const date = new Date(Date.UTC(Number(part('year')), Number(part('month')) - 1, Number(part('day'))));
      const current = part('hour') + ':' + part('minute');
      const works = (candidate: Date) => hours.weekdays.includes(candidate.getUTCDay())
        && !hours.holidays.includes(candidate.toISOString().slice(0, 10));
      if (!hours.weekdays.length) {
        setIsOpenNow(false);
        setStatusText("Cerrado");
        return;
      }
      const workingToday = works(date);
      const open = workingToday && current >= hours.opens && current < hours.closes;
      setIsOpenNow(open);
      if (open) {
        setStatusText('¡Abierto ahora! Te esperamos hasta las ' + hours.closes + ' hs');
      } else if (workingToday && current < hours.opens) {
        setStatusText('Cerrado ahora • Abrimos hoy a las ' + hours.opens + ' hs');
      } else {
        let offset = 0;
        do {
          date.setUTCDate(date.getUTCDate() + 1);
          offset++;
        } while (!works(date));
        const day = new Intl.DateTimeFormat('es-AR', { weekday: 'long', timeZone: 'UTC' }).format(date);
        const next = offset === 1 ? 'mañana' : 'el ' + day;
        setStatusText(workingToday
          ? 'Cerrado ahora • Cerrado por hoy. Abrimos ' + next + ' ' + hours.opens + ' hs'
          : 'Cerrado • Te esperamos el ' + day + ' desde las ' + hours.opens + ' hs');
      }
    };

    checkIfOpen();
    const interval = setInterval(checkIfOpen, 60000); // check every minute
    return () => clearInterval(interval);
  }, [hours]);

  const copyAddress = () => {
    navigator.clipboard.writeText(address.clipboard);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="ubicacion" data-edge="top" data-line data-screen className="overflow-hidden border-b border-brand-blue-soft/20 bg-white px-4 py-[19px] lg:py-8">
      <div data-fit="screen">
      <div className="grid-base">
        <SectionHeading icon={<MapPin className="h-3.5 w-3.5" strokeWidth={2.5} />} eyebrow="En el corazón de Rosario" title="Dónde encontrarnos & horarios">
          Buscá las vidrieras con las colecciones de recién nacidos y niños hasta 8 años.
        </SectionHeading>
        {desktop
          ? <div className="pt-4"><Collage isOpenNow={isOpenNow} statusText={statusText} copied={copied} copyAddress={copyAddress} /></div>
          : <MobileLocation isOpenNow={isOpenNow} statusText={statusText} copied={copied} copyAddress={copyAddress} />}
      </div>
      </div>
    </section>
  );
}
