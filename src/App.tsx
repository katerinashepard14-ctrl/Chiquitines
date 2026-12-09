/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { PAPER } from './ink';
import Navbar from './components/Navbar';
import CatalogSection from './components/CatalogSection';
import BrandHighlights from './components/BrandHighlights';
import SizeCalculator from './components/SizeCalculator';
import LocationHours from './components/LocationHours';
import ContactWhatsAppForm from './components/ContactWhatsAppForm';
import Footer from './components/Footer';
import EditorialHero from './components/EditorialHero';
import { ProductCatalogItem } from './types';
import WhyChooseUs from './components/WhyChooseUs';
import NewArrivals from './components/NewArrivals';
import HandDrawnButtons from './components/HandDrawnButtons';
import { useFitScreens } from './useFitScreens';
import HERO_MAIN_IMG from '../FotosSilvia/LocalNuevo/local-frente.jpg';
import HERO_WIDE_IMG from '../FotosSilvia/LocalNuevo/local-frente-extendida.jpg';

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

  // La textura de papel se genera una vez y la usan todas las secciones con la clase "paper".
  useEffect(() => {
    document.documentElement.style.setProperty('--paper', `url(${PAPER})`);
  }, []);

  useFitScreens();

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
        eyebrow="Galería Paseo Peatonal (Mitre 830, Local 10, Rosario)"
        title="Vistiendo las primeras sonrisas de tu bebé"
        description="Descubrí colecciones de diseño exclusivo desde prematuros hasta los 8 años. Te brindamos telas nobles de puro algodón, calzado anatómico y blanquería artesanal de la mejor calidad."
      />

      {/* En escritorio las dos entran juntas en una pantalla. */}
      <div data-screen="pair">
        <WhyChooseUs />

        <NewArrivals onSelectProduct={handleSelectProductForInquiry} />
      </div>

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

      <HandDrawnButtons />
    </div>
  );
}
