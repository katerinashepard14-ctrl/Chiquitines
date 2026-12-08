import React from 'react';
import { Heart, Navigation2, Clock, Phone, Instagram } from 'lucide-react';
import LOGO from '../assets/brand/logo-chiquitines-azul.svg';

export default function Footer() {
  return (
    <footer data-edge="top" className="bg-brand-text text-white py-16 px-4 border-t border-brand-blue-soft/20">
      <div className="page max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10">
        
        {/* Logo and Tagline Column */}
        <div className="md:col-span-4 space-y-4">
          <img src={LOGO} alt="Chiquitines Baby & Kids" className="h-16 w-auto rounded-lg" />
          <p className="text-brand-sky text-xs md:text-sm leading-relaxed font-sans max-w-xs">
            Desde 2007 nos dedicamos con ternura a la venta de ropa de diseño, blanquería artesanal y calzados para los más chicos en Rosario.
          </p>
        </div>

        {/* Brand partners & tags column */}
        <div className="md:col-span-4 space-y-3">
          <h4 className="text-xs uppercase font-extrabold tracking-widest text-brand-blue-soft font-sans">Marcas Oficiales</h4>
          <div className="grid grid-cols-2 gap-2 text-xs font-sans text-brand-sky">
            <span className="font-medium">♛ Reino Mora</span>
            <span className="font-medium">♛ L'elefantino</span>
            <span className="font-medium">✓ Gepetto</span>
            <span className="font-medium">✓ Brotecitos</span>
            <span className="font-medium">✓ Cari</span>
            <span className="font-medium">✓ Las Floritas</span>
            <span className="font-medium">✓ Gorditoo</span>
            <span className="font-medium">✓ Berni</span>
            <span className="font-medium">✓ Pancita</span>
          </div>
        </div>

        {/* Address and quick info column */}
        <div className="md:col-span-4 space-y-3 font-sans text-xs text-brand-sky">
          <h4 className="text-xs uppercase font-extrabold tracking-widest text-brand-blue-soft">Datos de Contacto</h4>
          <div className="space-y-2.5">
            <p className="flex items-start gap-2.5">
              <Navigation2 className="w-4 h-4 text-brand-blue-soft flex-shrink-0 mt-0.5" />
              <span>Mitre 830, Galería Paseo Peatonal, Local 10, Rosario, Santa Fe.</span>
            </p>
            <p className="flex items-start gap-2.5">
              <Clock className="w-4 h-4 text-brand-blue-soft flex-shrink-0 mt-0.5" />
              <span>
                Lunes a Sábados: 10 a 19 hs
              </span>
            </p>
            <p className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-brand-blue-soft flex-shrink-0" />
              <a href="https://wa.me/5493416044902" target="_blank" rel="noopener noreferrer" className="hover:text-brand-blue-soft transition-colors">
                341 6044902 (Silvia)
              </a>
            </p>
            <p className="flex items-center gap-2.5">
              <Instagram className="w-4 h-4 text-brand-blue-soft flex-shrink-0" />
              <a href="https://instagram.com/chiquitines_baby" target="_blank" rel="noopener noreferrer" className="hover:text-brand-blue-soft transition-colors font-semibold">
                @chiquitines_baby
              </a>
            </p>
          </div>
        </div>
      </div>

      <div className="page max-w-6xl mx-auto border-t border-brand-blue-soft/20 mt-12 pt-6 flex flex-col md:flex-row items-center justify-between text-[11px] text-white/60 font-sans gap-4">
        <p>© 2007 - 2026 Chiquitines Baby & Kids. Todos los derechos reservados.</p>
        <p className="flex items-center gap-1">
          <span>Diseño con amor para Silvia</span>
          <Heart className="w-3.5 h-3.5 text-brand-blue-soft fill-current" />
        </p>
      </div>
    </footer>
  );
}
