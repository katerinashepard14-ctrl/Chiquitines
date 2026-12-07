/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import Navbar from './components/Navbar';
import CatalogSection from './components/CatalogSection';
import BrandHighlights from './components/BrandHighlights';
import SizeCalculator from './components/SizeCalculator';
import LocationHours from './components/LocationHours';
import ContactWhatsAppForm from './components/ContactWhatsAppForm';
import Footer from './components/Footer';
import EditorialHero from './components/EditorialHero';
import { ProductCatalogItem } from './types';
import { Heart, Footprints, ShieldCheck, Gem } from 'lucide-react';
import HERO_MAIN_IMG from '../FotosSilvia/LocalNuevo/local-frente.jpg';
import HERO_WIDE_IMG from '../FotosSilvia/LocalNuevo/local-frente-extendida.jpg';
import HERO_GALLERY_1 from '../FotosSilvia/LocalNuevo/local-interior.jpg';
import HERO_GALLERY_2 from '../FotosSilvia/LocalNuevo/local-bebes.jpg';
import HERO_GALLERY_3 from '../FotosSilvia/LocalNuevo/local-vidriera.jpg';

export default function App() {
  const [productInterest, setProductInterest] = useState<ProductCatalogItem | null>(null);

  const handleSelectProductForInquiry = (product: ProductCatalogItem) => {
    setProductInterest(product);
    
    // Smooth scroll to the contact form so they can finalize and send the click
    const contactSection = document.getElementById('contacto');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleClearInterest = () => {
    setProductInterest(null);
  };

  return (
    <div className="bg-brand-bg text-[#4A4A4A] min-h-screen font-sans selection:bg-brand-mint selection:text-brand-text scroll-smooth">
      {/* Dynamic Header & Ribbon */}
      <Navbar />

      <EditorialHero
        mainImage={HERO_MAIN_IMG}
        wideImage={HERO_WIDE_IMG}
        galleryImages={[HERO_GALLERY_1, HERO_GALLERY_2, HERO_GALLERY_3]}
        eyebrow="Moda infantil con alma • Desde 2007"
        title="Vistiendo las primeras sonrisas de tu bebé"
        description="Descubrí colecciones de diseño exclusivo desde prematuros hasta los 8 años. Te brindamos telas nobles de puro algodón, calzado anatómico y blanquería artesanal de la mejor calidad."
      />

      {/* Trust & Advantages Section (Sello de Calidad) - Dynamic Pastel Cards */}
      <section id="ventajas" className="py-20 px-4 bg-white border-b-2 border-brand-bg relative z-20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-display font-black text-brand-text tracking-tight">¿Por qué las familias nos eligen?</h2>
            <p className="text-xs md:text-sm text-gray-500 max-w-md mx-auto mt-2">Dedicación exclusiva y asesoramiento personalizado en cada etapa del crecimiento.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            
            {/* Advantage 1: Track record */}
            <div className="flex flex-col items-center text-center p-6 bg-brand-blue-soft/20 rounded-[32px] border border-brand-blue-soft/30 hover:shadow-md transition-all">
              <div className="w-14 h-14 rounded-2xl bg-white text-brand-blue flex items-center justify-center mb-4 shadow-xs">
                <Heart className="w-7 h-7 fill-current" />
              </div>
              <h3 className="text-lg font-display font-black text-[#5A5A5A] mb-1.5">Trayectoria de Amor</h3>
              <p className="text-[#6B6B6B] text-xs leading-relaxed font-sans">
                Desde 2007 te ayudamos a vestir con ternura y confort a los más pequeños de la familia.
              </p>
            </div>

            {/* Advantage 2: Complete range */}
            <div className="flex flex-col items-center text-center p-6 bg-brand-lime/30 rounded-[32px] border border-brand-lime/40 hover:shadow-md transition-all">
              <div className="w-14 h-14 rounded-2xl bg-white text-brand-blue flex items-center justify-center mb-4 shadow-xs">
                <Gem className="w-7 h-7 text-emerald-700" />
              </div>
              <h3 className="text-lg font-display font-black text-[#5A5A5A] mb-1.5">Desde prematuros hasta 8 años</h3>
              <p className="text-[#6B6B6B] text-xs leading-relaxed font-sans">
                Encontrá todos los talles, mudas completas, ropa de vestir y vestimenta urbana.
              </p>
            </div>

            {/* Advantage 3: Safe steps */}
            <div className="flex flex-col items-center text-center p-6 bg-brand-sky rounded-[32px] border border-brand-blue-soft/40 hover:shadow-md transition-all">
              <div className="w-14 h-14 rounded-2xl bg-white text-brand-blue flex items-center justify-center mb-4 shadow-xs">
                <Footprints className="w-7 h-7 text-brand-blue" />
              </div>
              <h3 className="text-lg font-display font-black text-[#5A5A5A] mb-1.5">Calzado</h3>
              <p className="text-[#6B6B6B] text-xs leading-relaxed font-sans">
                Zapatitos con grip antideslizante para no caminantes (14-17) y modelos anatómicos para caminantes (18-26).
              </p>
            </div>

            {/* Advantage 4: High End Linen & Bags */}
            <div className="flex flex-col items-center text-center p-6 bg-brand-lilac/25 rounded-[32px] border border-brand-lilac/35 hover:shadow-md transition-all">
              <div className="w-14 h-14 rounded-2xl bg-white text-brand-blue flex items-center justify-center mb-4 shadow-xs">
                <ShieldCheck className="w-7 h-7 text-[#6C78B0]" />
              </div>
              <h3 className="text-lg font-display font-black text-[#5A5A5A] mb-1.5">Blanquería</h3>
              <p className="text-[#6B6B6B] text-xs leading-relaxed font-sans">
                Bolsos y mochilas maternales impermeables, cambiadores, sábanas y demás accesorios.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Main Interactive Sections */}
      <CatalogSection onSelectProduct={handleSelectProductForInquiry} />

      <BrandHighlights />

      <SizeCalculator />

      <LocationHours />

      <ContactWhatsAppForm 
        initialProductInterest={productInterest} 
        onClearInterest={handleClearInterest} 
      />

      <Footer />
    </div>
  );
}
