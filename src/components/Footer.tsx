import { useContent } from '../content';
import React from 'react';
import { Clock, Instagram, MapPin, MessageCircle } from 'lucide-react';
import LOGO from '../assets/brand/logo-chiquitines-azul.svg';
// Versiones con relleno blanco, para que se lean sobre la barra azul.
import NINO_SALTANDO from '../assets/illustrations/nino-saltando-relleno.svg';
import NENA_SENALANDO from '../assets/illustrations/nena-senalando-relleno.svg';
const PHRASE = ['Ropa de diseño, blanquería y calzado', 'para los más chicos, desde 2007.'];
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
  const { address, hours } = useContent();
  const CONTACT = [
  { icon: MapPin, text: address.footer, href: address.map },
  { icon: Clock, text: hours.footer, href: '' },
  { icon: MessageCircle, text: '341 6044902', href: 'https://wa.me/5493416044902' },
  { icon: Instagram, text: '@chiquitines_baby', href: 'https://instagram.com/chiquitines_baby' },
];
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
  const { brands, official } = useContent();
  const names = (featured: boolean) => official.filter((row) => row.featured === featured).map((row) => [...brands.exclusive, ...brands.secondary].find((brand) => brand.id === row.brandId)?.name ?? row.name);
  const exclusive = names(true);
  const secondary = names(false);
  return (
    <div className={className}>
      <h4 className={TITLE}>Marcas oficiales</h4>
      <ul className="space-y-1.5 font-display text-base lg:hidden">
        {exclusive.map((name, index) => <li key={name + index}>♛ {name}</li>)}
      </ul>
      <p className="hidden font-display text-base lg:block">♛ {exclusive.join('  ·  ♛ ')}</p>
      <p className="mt-1.5 text-[13px] leading-relaxed text-white/85 lg:mt-1">{secondary.join(' · ')}</p>
    </div>
  );
}

const Drawing = ({ src, className }: { src: string; className: string }) => <img src={src} alt="" aria-hidden="true" className={`w-auto flex-none ${className}`} />;

/** Dos personajes acompañan el logo en el centro. */
function Hug() {
  return (
    <div className="grid items-center gap-6 lg:grid-cols-[1fr_auto_1fr]">
      <Brands className="order-2 mx-auto mt-6 w-full max-w-[300px] text-left lg:order-1 lg:mx-0 lg:mt-0 lg:w-auto lg:max-w-none" />
      <div className="order-1 flex items-end justify-center gap-3 lg:order-2">
        <Drawing src={NINO_SALTANDO} className="h-16 sm:h-24 md:h-28" />
        <Identity />
        <Drawing src={NENA_SENALANDO} className="h-16 sm:h-24 md:h-28" />
      </div>
      {/* El bloque va al borde derecho, con título y datos alineados a la izquierda entre sí. */}
      <div className="order-3 mx-auto flex w-full max-w-[300px] flex-col items-start lg:mx-0 lg:w-auto lg:max-w-none lg:justify-self-end">
        <h4 className={TITLE}>Contacto</h4>
        <Contact />
      </div>
    </div>
  );
}

export default function Footer() {
  return (
    <footer data-edge="top" data-screen="footer" className="bg-brand-blue px-3 pb-[19px] pt-[34px] text-white lg:pb-4 lg:pt-7 md:px-5">
      {/* Mismos márgenes que la barra de navegación. */}
      <div data-fit="scale">
        <Hug />
        <div className="mt-10 flex flex-col-reverse items-center justify-between gap-7 border-t border-white/30 pt-6 text-center text-[11px] text-white/75 lg:mt-5 lg:flex-row lg:gap-2 lg:pt-3 lg:text-left">
          <p>© 2007 - 2026 Chiquitines Baby & Kids. Todos los derechos reservados.</p>
          <p className="text-center leading-tight lg:text-right">
            <span className="block text-xs font-extrabold text-white">Neticar x Akiocco</span>
            <span className="block text-[10px]">Programación y Diseño</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
