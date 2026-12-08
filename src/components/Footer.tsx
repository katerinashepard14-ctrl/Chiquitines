import React, { useState } from 'react';
import { Clock, Heart, Instagram, MapPin, MessageCircle } from 'lucide-react';
import LOGO from '../assets/brand/logo-chiquitines-azul.svg';
import { InkCard } from './InkFrame';
import { ProposalSwitch } from './SectionParts';
import NINO_SALTANDO from '../assets/illustrations/nino-saltando.svg';
import NENA_RULOS from '../assets/illustrations/nena-de-rulos.svg';
import BEBE_GATEANDO from '../assets/illustrations/bebe-gateando.svg';
import TRAMA_RONDA from '../assets/images/trama-ronda.jpg';

const EXCLUSIVE = ['Reino Mora', "L'elefantino"];
const BRANDS = ['Gepetto', 'Brotecitos', 'Cari', 'Las Floritas', 'Gorditoo', 'Berni', 'Pancita'];
const PHRASE = 'Ropa de diseño, blanquería y calzado para los más chicos, desde 2007.';
const CONTACT = [
  { icon: MapPin, text: 'Mitre 830, Local 10, Galería Paseo Peatonal. Rosario.', href: 'https://maps.google.com/?q=Mitre+830,+Rosario,+Argentina' },
  { icon: Clock, text: 'Lunes a sábados, 10 a 19 hs', href: '' },
  { icon: MessageCircle, text: '341 6044902 (Silvia)', href: 'https://wa.me/5493416044902' },
  { icon: Instagram, text: '@chiquitines_baby', href: 'https://instagram.com/chiquitines_baby' },
];

const TITLE = 'mb-4 font-brand text-2xl text-white';

// El logo ya trae su caja azul, así que sobre la barra azul se funde con el fondo.
const Logo = ({ className }: { className: string }) => <img src={LOGO} alt="Chiquitines Baby & Kids" className={`mx-auto w-auto ${className}`} />;

/** Los datos de contacto como lista; `boxed` los convierte en botones. */
function Contact({ boxed = false, className = '' }: { boxed?: boolean; className?: string }) {
  return (
    <ul className={`space-y-3 text-sm ${className}`}>
      {CONTACT.map(({ icon: Icon, text, href }) => {
        const row = (
          <>
            <span className={`grid h-9 w-9 flex-none place-items-center rounded-full ${boxed ? 'bg-brand-blue text-white' : 'bg-white text-brand-blue'}`}><Icon className="h-4 w-4" /></span>
            <span className="text-left">{text}</span>
          </>
        );
        const style = `flex items-center gap-3 ${boxed ? 'rounded-full bg-white py-1.5 pl-1.5 pr-4 font-bold text-brand-blue' : ''}`;
        return (
          <li key={text}>
            {href ? <a href={href} target="_blank" rel="noopener noreferrer" className={`${style} transition-transform hover:translate-x-1`}>{row}</a> : <span className={style}>{row}</span>}
          </li>
        );
      })}
    </ul>
  );
}

/** Propuesta 1: tres columnas limpias separadas por líneas punteadas. */
function Columns() {
  return (
    <div className="grid gap-10 md:grid-cols-[1fr_1.1fr_1fr] md:gap-0">
      <div className="order-2 text-center md:order-1 md:pr-10 md:text-left">
        <h4 className={TITLE}>Marcas oficiales</h4>
        <ul className="mb-3 space-y-1">
          {EXCLUSIVE.map((brand) => <li key={brand} className="font-display text-lg">♛ {brand} <span className="text-[10px] font-sans font-bold uppercase tracking-widest text-white/70">exclusiva</span></li>)}
        </ul>
        <ul className="grid grid-cols-2 gap-1.5 border-t border-dashed border-white/40 pt-3 text-sm">
          {BRANDS.map((brand) => <li key={brand}>{brand}</li>)}
        </ul>
      </div>
      <div className="order-1 flex flex-col items-center justify-center border-white/40 text-center md:order-2 md:border-x-2 md:border-dashed md:px-8">
        <Logo className="h-28" />
        <p className="mt-4 max-w-xs font-brand text-2xl leading-snug">{PHRASE}</p>
      </div>
      <div className="order-3 flex flex-col items-center md:items-start md:pl-10">
        <h4 className={TITLE}>Contacto</h4>
        <Contact />
      </div>
    </div>
  );
}

/** Propuesta 2: marcas en etiquetas, contacto en botones y personajes parados sobre la barra. */
function Characters() {
  return (
    <div className="relative">
      <div aria-hidden="true" className="mb-8 flex items-end justify-center gap-5 md:gap-16">
        {[NINO_SALTANDO, BEBE_GATEANDO, NENA_RULOS].map((drawing) => <span key={drawing} className="grid h-24 w-24 place-items-center rounded-full bg-white p-3 md:h-32 md:w-32"><img src={drawing} alt="" className="h-full w-full object-contain" /></span>)}
      </div>
      <div className="grid items-start gap-10 md:grid-cols-[1fr_1.1fr_1fr]">
        <div className="order-2 text-center md:order-1 md:text-left">
          <h4 className={TITLE}>Marcas oficiales</h4>
          <ul className="flex flex-wrap justify-center gap-2 md:justify-start">
            {EXCLUSIVE.map((brand) => <li key={brand} className="rounded-full bg-white px-4 py-1.5 text-sm font-extrabold text-brand-blue">♛ {brand}</li>)}
            {BRANDS.map((brand) => <li key={brand} className="rounded-full border-2 border-white/60 px-3 py-1 text-sm">{brand}</li>)}
          </ul>
        </div>
        <div className="order-1 text-center md:order-2">
          <Logo className="h-36" />
          <p className="mx-auto mt-3 max-w-sm font-brand text-3xl leading-snug">Con ternura para los más chicos</p>
          <p className="mx-auto mt-2 max-w-xs text-sm text-white/80">{PHRASE}</p>
        </div>
        <div className="order-3">
          <h4 className={`${TITLE} text-center md:text-left`}>Contacto</h4>
          <Contact boxed />
        </div>
      </div>
    </div>
  );
}

/** Propuesta 3: una guarda de la trama Ronda y tres paneles con marco dibujado. */
function Panels() {
  const panel = (seed: number, order: string, children: React.ReactNode) => (
    <div className={`flex ${order}`}>
      <InkCard seed={seed} color="#FFFFFF" className="w-full bg-transparent">
        <div className="flex h-full flex-col justify-center p-6 text-center">{children}</div>
      </InkCard>
    </div>
  );
  return (
    <div>
      <div aria-hidden="true" className="mb-8 h-44 rounded-3xl" style={{ backgroundImage: `url(${TRAMA_RONDA})`, backgroundSize: 'auto 100%', backgroundRepeat: 'repeat-x', backgroundPosition: 'center' }} />
      <div className="grid gap-5 md:grid-cols-3">
        {panel(2, 'order-2 md:order-1', (
          <>
            <h4 className={TITLE}>Marcas oficiales</h4>
            <p className="font-display text-xl">{EXCLUSIVE.join(' · ')}</p>
            <p className="mt-2 text-sm leading-relaxed text-white/85">{BRANDS.join(' · ')}</p>
          </>
        ))}
        {panel(5, 'order-1 md:order-2', (
          <>
            <Logo className="h-28" />
            <p className="mt-3 font-brand text-2xl leading-snug">{PHRASE}</p>
          </>
        ))}
        {panel(8, 'order-3', (
          <>
            <h4 className={TITLE}>Contacto</h4>
            <Contact className="mx-auto" />
          </>
        ))}
      </div>
    </div>
  );
}

const VIEWS = [Columns, Characters, Panels];

export default function Footer() {
  const [proposal, setProposal] = useState(0);
  const View = VIEWS[proposal];

  return (
    <footer data-edge="top" className="bg-brand-blue px-4 pb-8 pt-12 text-white">
      <div className="page mx-auto max-w-6xl">
        <ProposalSwitch options={['Columnas', 'Personajes', 'Paneles']} value={proposal} onChange={setProposal} onBlue />
        <View />
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/30 pt-5 text-[11px] text-white/75 md:flex-row">
          <p>© 2007 - 2026 Chiquitines Baby & Kids. Todos los derechos reservados.</p>
          <p className="flex items-center gap-1">Diseño con amor para Silvia <Heart className="h-3.5 w-3.5 fill-current" /></p>
        </div>
      </div>
    </footer>
  );
}