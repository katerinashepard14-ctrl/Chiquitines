import React, { useState } from 'react';
import { Clock, Instagram, MapPin, MessageCircle } from 'lucide-react';
import LOGO from '../assets/brand/logo-chiquitines-azul.svg';
import { ProposalSwitch } from './SectionParts';
// Versiones con relleno blanco, para que se lean sobre la barra azul.
import NINO_SALTANDO from '../assets/illustrations/nino-saltando-relleno.svg';
import NENA_SENALANDO from '../assets/illustrations/nena-senalando-relleno.svg';
const EXCLUSIVE = ['Reino Mora', "L'elefantino"];
const BRANDS = ['Gepetto', 'Brotecitos', 'Cari', 'Las Floritas', 'Gorditoo', 'Berni', 'Pancita'];
const PHRASE = ['Ropa de diseño, blanquería y calzado', 'para los más chicos, desde 2007.'];
const CONTACT = [
  { icon: MapPin, text: 'Mitre 830, Local 10, Galería Paseo Peatonal. Rosario.', href: 'https://maps.google.com/?q=Mitre+830,+Rosario,+Argentina' },
  { icon: Clock, text: 'Lunes a sábados, 10 a 19 hs', href: '' },
  { icon: MessageCircle, text: '341 6044902', href: 'https://wa.me/5493416044902' },
  { icon: Instagram, text: '@chiquitines_baby', href: 'https://instagram.com/chiquitines_baby' },
];

const TITLE = 'mb-2 font-brand text-xl text-white';

/** Logo con la frase como subtítulo. El logo trae su caja azul y se funde con la barra. */
function Identity() {
  return (
    <div className="flex flex-col items-center text-center">
      <img src={LOGO} alt="Chiquitines Baby & Kids" className="h-20 w-auto" />
      <p className="mt-1 whitespace-nowrap text-[11px] leading-snug text-white/85 sm:text-xs">{PHRASE[0]}<br />{PHRASE[1]}</p>
    </div>
  );
}

function Contact() {
  return (
    <ul className="space-y-1.5 text-[13px]">
      {CONTACT.map(({ icon: Icon, text, href }) => {
        const style = 'flex items-center gap-2 leading-snug';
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
      {/* El bloque va al borde derecho; las líneas del centro no se mueven. */}
      <div className="order-3 flex flex-col items-center md:items-end md:pl-8">
        <div className="flex flex-col items-start">
          <h4 className={TITLE}>Contacto</h4>
          <Contact />
        </div>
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
        <Drawing src={NINO_SALTANDO} className="h-16 sm:h-24 md:h-28" />
        <Identity />
        <Drawing src={NENA_SENALANDO} className="h-16 sm:h-24 md:h-28" />
      </div>
      {/* El bloque va al borde derecho, con título y datos alineados a la izquierda entre sí. */}
      <div className="order-3 flex flex-col items-start justify-self-center lg:justify-self-end">
        <h4 className={TITLE}>Contacto</h4>
        <Contact />
      </div>
    </div>
  );
}

const VIEWS = [Columns, Hug];

export default function Footer() {
  const [proposal, setProposal] = useState(1); // Abrazo, la elegida
  const View = VIEWS[proposal];

  return (
    <footer data-edge="top" className="bg-brand-blue px-3 pb-4 pt-7 text-white md:px-5">
      {/* Mismos márgenes que la barra de navegación. */}
      <div>
        <div className="[&>div]:mb-5">
          <ProposalSwitch options={['Columnas', 'Abrazo']} value={proposal} onChange={setProposal} onBlue />
        </div>
        <View />
        <div className="mt-5 flex flex-col items-center justify-between gap-2 border-t border-white/30 pt-3 text-[11px] text-white/75 md:flex-row">
          <p>© 2007 - 2026 Chiquitines Baby & Kids. Todos los derechos reservados.</p>
          <p className="text-center leading-tight md:text-right">
            <span className="block text-xs font-extrabold text-white">Neticar x Akiocco</span>
            <span className="block text-[10px]">Programación y Diseño</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
