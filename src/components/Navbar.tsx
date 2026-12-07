import React from 'react';
import { Sparkles, MessageCircle, Menu, X, Instagram } from 'lucide-react';
import LOGO from '../assets/brand/logo-chiquitines-azul.svg';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const navLinks = [
    { label: 'Colecciones', href: '#catalogo' },
    { label: 'Exclusivos', href: '#marcas' },
    { label: 'Probador de Talles', href: '#guia-talles' },
    { label: 'Ubicación & Horarios', href: '#ubicacion' },
  ];

  const handleNavigation = (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!href.startsWith('#')) return;
    event.preventDefault();
    setMobileMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.history.replaceState(null, '', href);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-brand-bg shadow-sm">
      {/* Top Banner announcing 2007 experience & Rosario location */}
      <div className="bg-brand-sky text-brand-blue py-2 px-4 text-center text-[10px] md:text-xs font-bold tracking-wider uppercase flex items-center justify-center gap-1.5 font-sans">
        <Sparkles className="w-3.5 h-3.5 text-brand-blue fill-current" />
        <span>Desde 2007 vistiendo a los más pequeños en Galería Paseo Peatonal (Mitre 830, Local 10, Rosario)</span>
        <span className="hidden sm:inline">• Ropa desde prematuro hasta 8 años</span>
      </div>

      <div className="w-full px-3 md:px-5 h-16 md:h-20 flex items-center justify-between">
        {/* LOGO */}
        <a href="#" className="shrink-0 transition-transform hover:scale-[1.03]">
          <img src={LOGO} alt="Chiquitines Baby & Kids" className="h-12 md:h-16 w-auto rounded-lg" />
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-7">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(event) => handleNavigation(event, link.href)}
              className="text-xs font-extrabold text-[#7A6C61] hover:text-brand-blue uppercase tracking-wider transition-colors font-sans"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Action Button */}
        <div className="hidden lg:flex items-center gap-3">
          <a
            href="https://instagram.com/chiquitines_baby"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-full bg-brand-bg text-brand-blue hover:bg-brand-blue-soft/20 hover:scale-105 transition-all"
            title="Síguenos en Instagram"
          >
            <Instagram className="w-5 h-5" />
          </a>
          <a
            href="#contacto"
            onClick={(event) => handleNavigation(event, '#contacto')}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-brand-blue text-white hover:bg-[#163A7A] text-xs font-extrabold uppercase tracking-wide shadow-xs transition-colors"
          >
            <MessageCircle className="w-4 h-4 fill-current text-white" />
            Consultar Silvia
          </a>
        </div>

        {/* Mobile menu trigger */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 text-[#4A3D36] hover:text-brand-blue transition-colors"
          id="mobile-menu-toggle"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile nav panel */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-brand-bg px-4 py-6 space-y-4 shadow-md absolute top-full left-0 right-0 z-40 animate-fade-in">
          <div className="flex flex-col gap-4 font-sans text-sm font-semibold">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(event) => handleNavigation(event, link.href)}
                className="text-[#7A6C61] hover:text-brand-blue py-1 border-b border-[#FAF6F0] transition-colors block"
              >
                {link.label}
              </a>
            ))}
            <div className="flex gap-3 pt-2">
              <a
                href="https://instagram.com/chiquitines_baby"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl border border-brand-blue-soft/30 text-brand-blue font-extrabold text-xs uppercase tracking-wider"
              >
                <Instagram className="w-4.5 h-4.5" />
                @chiquitines_baby
              </a>
            </div>
            <a
              href="#contacto"
              onClick={(event) => handleNavigation(event, '#contacto')}
              className="w-full text-center block py-2.5 rounded-xl bg-brand-blue text-white font-extrabold uppercase tracking-wider shadow-sm"
            >
              Consultar Silvia en WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
