import React, { useState } from 'react';
import { Clock, Heart, Instagram, MapPin, MessageCircle } from 'lucide-react';
import LOGO from '../assets/brand/logo-chiquitines-azul.svg';
import { ProposalSwitch } from './SectionParts';
// Versiones con relleno blanco, para que se lean sobre la barra azul.
import NINO_SALTANDO from '../assets/illustrations/nino-saltando-relleno.svg';
import NENA_RULOS from '../assets/illustrations/nena-de-rulos-relleno.svg';
import NENA_SENALANDO from '../assets/illustrations/nena-senalando-relleno.svg';
import BEBE_GATEANDO from '../assets/illustrations/bebe-gateando-relleno.svg';
import BEBE_CHUPETE from '../assets/illustrations/bebe-con-chupete-relleno.svg';
const EXCLUSIVE = ['Reino Mora', "L'elefantino"];
const BRANDS = ['Gepetto', 'Brotecitos', 'Cari', 'Las Floritas', 'Gorditoo', 'Berni', 'Pancita'];
const PHRASE = 'Ropa de diseño, blanquería y calzado para los más chicos, desde 2007.';
const CONTACT = [
  { icon: MapPin, text: 'Mitre 830, Local 10, Galería Paseo Peatonal. Rosario.', href: 'https://maps.google.com/?q=Mitre+830,+Rosario,+Argentina' },
  { icon: Clock, text: 'Lunes a sábados, 10 a 19 hs', href: '' },
  { icon: MessageCircle, text: '341 6044902', href: 'https://wa.me/5493416044902' },
  { icon: Instagram, text: '@chiquitines_baby', href: 'https://instagram.com/chiquitines_baby' },
];

const TITLE = 'mb-2 font-brand text-xl text-white';

/** Logo con la frase como subtítulo. El logo trae su caja azul y se funde con la barra. */
function Identity({ className = 'h-20' }: { className?: string }) {
  return (
    <div className="flex flex-col items-center text-center">
      <img src={LOGO} alt="Chiquitines Baby & Kids" className={`w-auto ${className}`} />
      <p className="mt-1 max-w-xs text-xs leading-snug text-white/85">{PHRASE}</p>
    </div>
  );
}

function Contact({ className = '', boxed = false }: { className?: string; boxed?: boolean }) {
  return (
    <ul className={`text-[13px] ${className}`}>
      {CONTACT.map(({ icon: Icon, text, href }) => {
        const style = `flex items-center gap-2 leading-snug ${boxed ? 'h-full rounded-2xl bg-white px-3 py-1.5 font-bold text-brand-blue' : ''}`;
        const row = (
          <>
            <Icon className="h-4 w-4 flex-none" />
            <span className="text-left">{text}</span>
          </>
        );
        return (
          <li key={text}>
            {href ? <a href={href} target="_blank" rel="noopener noreferrer" className={`${style} hover:underline`}>{row}</a> : <span className={style}>{row}</span>}
          </li>
        );
      })}
    </ul>
  );
}

/** Marcas en dos renglones corridos: primero las exclusivas, destacadas. */
function Brands({ className = '' }: { className?: string }) {
  return (
    <div className={className}>
      <h4 className={TITLE}>Marcas oficiales</h4>
      <p className="font-display text-base">♛ {EXCLUSIVE.join('  ·  ♛ ')}</p>
      <p className="mt-1 text-[13px] leading-relaxed text-white/85">{BRANDS.join(' · ')}</p>
    </div>
  );
}

const Drawing = ({ src, className }: { src: string; className: string }) => <img src={src} alt="" aria-hidden="true" className={`w-auto flex-none ${className}`} />;

/** Propuesta 1: las tres columnas, ahora bajas y con la frase como subtítulo. */
function Columns() {
  return (
    <div className="grid items-center gap-6 md:grid-cols-[1fr_auto_1fr] md:gap-0">
      <Brands className="order-2 text-center md:order-1 md:pr-8 md:text-left" />
      <div className="order-1 border-white/40 md:order-2 md:border-x-2 md:border-dashed md:px-10">
        <Identity />
      </div>
      <div className="order-3 flex flex-col items-center md:items-start md:pl-8">
        <h4 className={TITLE}>Contacto</h4>
        <Contact className="space-y-1.5" />
      </div>
    </div>
  );
}

/** Propuesta 2: dos personajes acompañan el logo en el centro. */
function Hug() {
  return (
    <div className="grid items-center gap-6 lg:grid-cols-[1fr_auto_1fr]">
      <Brands className="order-2 text-center lg:order-1 lg:text-left" />
      <div className="order-1 flex items-end justify-center gap-3 lg:order-2">
        <Drawing src={NINO_SALTANDO} className="h-24 md:h-28" />
        <Identity />
        <Drawing src={NENA_SENALANDO} className="h-24 md:h-28" />
      </div>
      <div className="order-3 flex flex-col items-center lg:items-end">
        <h4 className={TITLE}>Contacto</h4>
        <Contact className="space-y-1.5" />
      </div>
    </div>
  );
}

/** Propuesta 3: la ronda de personajes sobre una línea de piso y los datos debajo. */
function Parade() {
  return (
    <div>
      <div aria-hidden="true" className="mx-auto flex max-w-2xl items-end justify-around border-b-2 border-white/80 px-2">
        {[[NINO_SALTANDO, 'h-16 md:h-20'], [NENA_RULOS, 'h-12 md:h-16'], [NENA_SENALANDO, 'h-16 md:h-20'], [BEBE_GATEANDO, 'h-9 md:h-12'], [BEBE_CHUPETE, 'h-14 md:h-16']].map(([src, size]) => <img key={src} src={src} alt="" className={`w-auto ${size}`} />)}
      </div>
      <div className="mt-5 grid items-center gap-6 lg:grid-cols-[1fr_auto_1fr]">
        <Brands className="order-2 text-center lg:order-1 lg:text-left" />
        <div className="order-1 lg:order-2 lg:px-6"><Identity className="h-16" /></div>
        <Contact boxed className="order-3 grid gap-2 sm:grid-cols-2" />
      </div>
    </div>
  );
}

const VIEWS = [Columns, Hug, Parade];

export default function Footer() {
  const [proposal, setProposal] = useState(0);
  const View = VIEWS[proposal];

  return (
    <footer data-edge="top" className="bg-brand-blue px-4 pb-4 pt-7 text-white">
      <div className="page mx-auto max-w-6xl">
        <div className="[&>div]:mb-5">
          <ProposalSwitch options={['Columnas', 'Abrazo', 'Ronda']} value={proposal} onChange={setProposal} onBlue />
        </div>
        <View />
        <div className="mt-5 flex flex-col items-center justify-between gap-2 border-t border-white/30 pt-3 text-[11px] text-white/75 md:flex-row">
          <p>© 2007 - 2026 Chiquitines Baby & Kids. Todos los derechos reservados.</p>
          <p className="flex items-center gap-1">Diseño con amor <Heart className="h-3.5 w-3.5 fill-current" /></p>
        </div>
      </div>
    </footer>
  );
}
