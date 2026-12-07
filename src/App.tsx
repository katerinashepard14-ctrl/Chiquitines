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
import WhyChooseUs from './components/WhyChooseUs';
import NewArrivals from './components/NewArrivals';
import HandDrawnButtons from './components/HandDrawnButtons';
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
        eyebrow={'Desde 2007 vistiendo a los más pequeños en Galería Paseo Peatonal (Mitre 830, Local 10, Rosario)\nRopa desde prematuro hasta 8 años'}
        title="Vistiendo las primeras sonrisas de tu bebé"
        description="Descubrí colecciones de diseño exclusivo desde prematuros hasta los 8 años. Te brindamos telas nobles de puro algodón, calzado anatómico y blanquería artesanal de la mejor calidad."
      />

      <WhyChooseUs />

      <NewArrivals onSelectProduct={handleSelectProductForInquiry} />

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
