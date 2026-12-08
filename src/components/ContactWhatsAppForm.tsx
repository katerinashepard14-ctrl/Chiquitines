import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, CheckCircle2, Instagram, MessageCircle, Send } from 'lucide-react';
import { ProductCatalogItem } from '../types';
import { InkCard } from './InkFrame';
import { ProposalSwitch, SectionHeading } from './SectionParts';
import NENA_SENALANDO from '../assets/illustrations/nena-senalando.svg';
import BEBE_CHUPETE from '../assets/illustrations/bebe-con-chupete.svg';
import MARIPOSA from '../assets/illustrations/mariposa.svg';
import TRAMA_CIELO from '../assets/images/trama-cielo.jpg';

interface ContactWhatsAppFormProps {
  initialProductInterest?: ProductCatalogItem | null;
  onClearInterest?: () => void;
}

const BRANDS = ['Reino Mora', "L'elefantino", 'Gepetto', 'Brotecitos', 'Cari', 'Gorditoo', 'Las Floritas', 'Berni', 'Pancita'];
const CATEGORIES = [{ id: 'general', val: 'General' }, { id: 'ropa', val: 'Ropa / Ajuar' }, { id: 'calzado', val: 'Calzado' }, { id: 'blanquería', val: 'Blanquería' }];
const STEP_NAMES = ['Sobre vos', 'Qué buscás', 'Tu mensaje'];

const INPUT = 'w-full rounded-2xl border-2 border-brand-blue-soft/60 bg-white px-4 py-3 text-sm text-brand-text focus:border-brand-blue focus:outline-hidden';
const LABEL = 'mb-1.5 block text-sm font-extrabold text-brand-blue';
const SEND = 'inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-extrabold text-white shadow-md hover:bg-[#20ba5a]';

/** Encabezado numerado de cada bloque del formulario. */
function BlockTitle({ n, children }: { n: number; children?: React.ReactNode }) {
  return (
    <h4 className="mb-3 flex items-center gap-3 font-brand text-2xl text-brand-blue">
      <span className="grid h-9 w-9 flex-none -rotate-6 place-items-center rounded-full bg-brand-blue text-lg text-white">{n}</span>
      {children}
    </h4>
  );
}
export default function ContactWhatsAppForm({ initialProductInterest = null, onClearInterest }: ContactWhatsAppFormProps) {
  const [name, setName] = useState('');
  const [ageRange, setAgeRange] = useState('');
  const [interestScope, setInterestScope] = useState('general');
  const [customMessage, setCustomMessage] = useState('');
  const [selectedBrand, setSelectedBrand] = useState('todas');
  const [isSuccess, setIsSuccess] = useState(false);

  // Default real WhatsApp number for Silvia: +54 9 341 604-4902
  const PHONE_NUMBER = '5493416044902'; 

  useEffect(() => {
    if (!initialProductInterest) return;

    const categoryByProductType: Record<ProductCatalogItem['category'], string> = {
      clothing: 'ropa',
      footwear: 'calzado',
      linen: 'blanquería',
      bags: 'maternal',
    };

    setInterestScope(categoryByProductType[initialProductInterest.category]);
    setSelectedBrand(initialProductInterest.brand || 'todas');
    setAgeRange(initialProductInterest.sizes[0] || '');
    setCustomMessage(`Me interesa consultar disponibilidad, colores y talles de ${initialProductInterest.name}. Talles publicados: ${initialProductInterest.sizes.join(', ')}.`);
  }, [initialProductInterest]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();

    let interestText = '';
    if (initialProductInterest) {
      interestText = `el artículo específico "${initialProductInterest.name}"`;
    } else {
      switch (interestScope) {
        case 'ropa': interestText = 'indumentaria de diseño'; break;
        case 'calzado': interestText = 'calzado para mi bebé'; break;
        case 'blanquería': interestText = 'artículos de blanquería de cuna'; break;
        case 'maternal': interestText = 'mochilas o bolsos maternales'; break;
        default: interestText = 'las colecciones exclusivas';
      }
    }

    const brandText = selectedBrand !== 'todas' ? ` (interés en la marca ${selectedBrand})` : '';

    const text = `¡Hola Silvia! Mi nombre es *${name || 'un cliente'}*.\n\n` +
      `Estuve visitando la página y quería consultar por *${interestText}*${brandText}.\n` +
      `Mi hijo tiene aproximadamente *${ageRange || 'no especificado'}*.\n` +
      (customMessage ? `\n*Consulta:* ${customMessage}\n` : '') +
      `\n¿Me podrías comentar si tenés stock o disponibilidad de talles? ¡Muchas gracias!`;

    const encodedText = encodeURIComponent(text);
    const whatsappUrl = `https://wa.me/${PHONE_NUMBER}?text=${encodedText}`;

    // Open WhatsApp
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    
    setIsSuccess(true);
    setTimeout(() => {
      setIsSuccess(false);
      // If we had initial product interest, let the parent component know we processed it
      if (onClearInterest) {
        onClearInterest();
      }
    }, 5000);
  };

  const [proposal, setProposal] = useState(0);
  const [step, setStep] = useState(0);

  // En el paso a paso, Enter o "Siguiente" avanzan; recién el último paso envía.
  const handleStep = (e: React.FormEvent) => {
    if (step === 2) return handleSend(e);
    e.preventDefault();
    setStep(step + 1);
  };

  const banner = initialProductInterest && (
    <div className="flex items-center justify-between gap-3 rounded-2xl border-2 border-dashed border-brand-blue bg-brand-sky px-4 py-3 text-sm">
      <span><strong className="text-brand-blue">Artículo:</strong> {initialProductInterest.name}</span>
      <button type="button" onClick={onClearInterest} className="cursor-pointer text-xs font-extrabold uppercase text-brand-blue underline">Cambiar</button>
    </div>
  );

  const about = (
    <div className="grid gap-4 sm:grid-cols-2">
      <label>
        <span className={LABEL}>Tu nombre</span>
        <input type="text" required value={name} onChange={(e) => setName(e.target.value)} placeholder="Ej: María Luz" className={INPUT} />
      </label>
      <label>
        <span className={LABEL}>Edad o talle del peque</span>
        <input type="text" value={ageRange} onChange={(e) => setAgeRange(e.target.value)} placeholder="Ej: Recién nacido / 4 años" className={INPUT} />
      </label>
    </div>
  );

  const search = (
    <div className="space-y-4">
      {!initialProductInterest && (
        <div className="flex flex-wrap gap-2" role="group" aria-label="Categoría de la consulta">
          {CATEGORIES.map((cat) => (
            <button key={cat.id} type="button" aria-pressed={interestScope === cat.id} data-btn={interestScope === cat.id ? 'fill' : 'line'} onClick={() => setInterestScope(cat.id)} className={`cursor-pointer rounded-full border px-4 py-2.5 text-sm font-bold ${interestScope === cat.id ? 'border-brand-blue bg-brand-blue text-white' : 'border-brand-blue-soft bg-white text-brand-blue'}`}>
              {cat.val}
            </button>
          ))}
        </div>
      )}
      <label className="block">
        <span className={LABEL}>Marca de interés</span>
        <select value={selectedBrand} onChange={(e) => setSelectedBrand(e.target.value)} className={INPUT}>
          <option value="todas">Ver todas</option>
          {BRANDS.map((brand) => <option key={brand} value={brand}>{brand}</option>)}
        </select>
      </label>
    </div>
  );

  const message = (
    <label className="block">
      <span className={LABEL}>Pregunta o detalle (opcional)</span>
      <textarea value={customMessage} onChange={(e) => setCustomMessage(e.target.value)} placeholder="Colores, sábanas, bolsos, talles de prematuros..." rows={3} className={`${INPUT} resize-none`} />
    </label>
  );

  const success = isSuccess && (
    <motion.p initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} role="status" className="flex items-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-800">
      <CheckCircle2 className="h-4 w-4 flex-none text-emerald-600" />
      ¡Tu consulta ya se abrió en WhatsApp! En breve Silvia te responde.
    </motion.p>
  );

  const channels = (light: boolean) => (
    <div className="flex flex-col gap-3">
      <a href={`https://wa.me/${PHONE_NUMBER}`} target="_blank" rel="noopener noreferrer" className={`flex items-center gap-3 rounded-full py-2 pl-2 pr-5 ${light ? 'bg-white text-brand-blue' : 'bg-brand-sky text-brand-blue'}`}>
        <span className="grid h-11 w-11 flex-none place-items-center rounded-full bg-[#25D366] text-white"><MessageCircle className="h-5 w-5" /></span>
        <span className="leading-tight"><strong className="block font-brand text-xl font-normal">341 6044902</strong><span className="text-xs">Silvia, lunes a sábados</span></span>
      </a>
      <a href="https://instagram.com/chiquitines_baby" target="_blank" rel="noopener noreferrer" className={`flex items-center gap-3 rounded-full py-2 pl-2 pr-5 ${light ? 'bg-white text-brand-blue' : 'bg-brand-sky text-brand-blue'}`}>
        <span className="grid h-11 w-11 flex-none place-items-center rounded-full bg-brand-blue text-white"><Instagram className="h-5 w-5" /></span>
        <span className="leading-tight"><strong className="block text-sm">@chiquitines_baby</strong><span className="text-xs">Seguinos en Instagram</span></span>
      </a>
    </div>
  );

  const hint = 'Tip: desde el catálogo, el botón de cada producto carga los datos solo.';

  // Propuesta 1: dos tarjetas separadas, una para escribir directo y otra para armar la consulta.
  const twoCards = (
    <div className="grid items-start gap-6 lg:grid-cols-[2fr_3fr]">
      <div className="relative overflow-hidden rounded-[36px] bg-brand-blue p-7 text-white lg:sticky lg:top-28">
        <h3 className="font-brand text-4xl leading-tight">Hablemos</h3>
        <p className="mb-6 mt-2 text-sm leading-relaxed text-white/90">Silvia te asesora con colecciones, colores y talles según el peso real de tu bebé.</p>
        {channels(true)}
        <img src={NENA_SENALANDO} alt="" aria-hidden="true" className="mx-auto mt-6 w-36 rounded-full bg-white p-4" />
        <p className="mt-5 text-center text-xs text-white/80">{hint}</p>
      </div>
      <div className="flex">
        <InkCard seed={6} className="w-full">
          <form onSubmit={handleSend} className="space-y-6 bg-white p-6 md:p-9">
            {banner}
            <div><BlockTitle n={1}>{STEP_NAMES[0]}</BlockTitle>{about}</div>
            <div className="border-t-2 border-dashed border-brand-blue-soft pt-5"><BlockTitle n={2}>{STEP_NAMES[1]}</BlockTitle>{search}</div>
            <div className="border-t-2 border-dashed border-brand-blue-soft pt-5"><BlockTitle n={3}>{STEP_NAMES[2]}</BlockTitle>{message}</div>
            <button type="submit" data-btn="fill" className={SEND}><Send className="h-4 w-4" />Abrir chat de WhatsApp</button>
            {success}
          </form>
        </InkCard>
      </div>
    </div>
  );

  // Propuesta 2: una tarjeta de contacto arriba y la consulta de a un paso por vez.
  const stepByStep = (
    <div className="space-y-6">
      <div className="relative flex flex-col items-center gap-5 rounded-[36px] p-6 md:flex-row md:justify-between md:px-9" style={{ backgroundImage: `url(${TRAMA_CIELO})`, backgroundSize: '340px' }}>
        <img src={MARIPOSA} alt="" aria-hidden="true" className="absolute -top-8 right-6 w-16 rotate-12" />
        <div className="max-w-sm rounded-3xl bg-white p-5 text-center shadow-md md:text-left">
          <h3 className="font-brand text-3xl text-brand-blue">¿Preferís escribir ya?</h3>
          <p className="mt-1 text-sm">Silvia te asesora personalmente.</p>
        </div>
        <div className="rounded-[40px] bg-white p-3 shadow-md">{channels(false)}</div>
      </div>
      <div className="relative mx-auto max-w-2xl pt-[88px]">
        <img src={BEBE_CHUPETE} alt="" aria-hidden="true" className="absolute right-6 top-0 z-10 h-24 w-auto" />
        <InkCard seed={9} className="w-full">
          <form onSubmit={handleStep} className="space-y-5 bg-white p-6 md:p-9">
            <ol className="flex items-start justify-between gap-2" aria-label="Pasos de la consulta">
              {STEP_NAMES.map((label, i) => (
                <li key={label} aria-current={step === i ? 'step' : undefined} className="flex flex-1 flex-col items-center gap-1 text-center">
                  <span className={`grid h-11 w-11 place-items-center rounded-full border-2 border-brand-blue font-brand text-xl ${i <= step ? 'bg-brand-blue text-white' : 'bg-white text-brand-blue'}`}>{i + 1}</span>
                  <span className="text-xs font-bold text-brand-blue">{label}</span>
                </li>
              ))}
            </ol>
            {banner}
            <motion.div key={step} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} className="min-h-[150px]">
              {[about, search, message][step]}
            </motion.div>
            <div className="flex items-center gap-3">
              {step > 0 && <button type="button" data-btn="line" onClick={() => setStep(step - 1)} className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-brand-blue-soft bg-white px-5 py-3.5 text-sm font-bold text-brand-blue"><ArrowLeft className="h-4 w-4" />Atrás</button>}
              {step < 2
                ? <button key="next" type="submit" data-btn="fill" className="ml-auto inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-brand-blue px-7 py-3.5 text-sm font-extrabold text-white">Siguiente<ArrowRight className="h-4 w-4" /></button>
                : <button key="send" type="submit" data-btn="fill" className={SEND}><Send className="h-4 w-4" />Abrir chat de WhatsApp</button>}
            </div>
            {success}
          </form>
        </InkCard>
        <p className="mt-4 text-center text-xs text-[#7A6C61]">{hint}</p>
      </div>
    </div>
  );

  return (
    <section id="contacto" data-edge="top" data-line className="paper relative bg-brand-bg/30 px-4 py-20">
      <div className="page mx-auto max-w-5xl">
        <SectionHeading icon={<MessageCircle className="h-3.5 w-3.5" strokeWidth={2.5} />} eyebrow="Escribinos directo" title="Armá tu consulta">
          ¿Buscás asesoramiento personalizado? Contanos qué necesitás y seguimos por WhatsApp.
        </SectionHeading>
        <ProposalSwitch options={['Dos tarjetas', 'Paso a paso']} value={proposal} onChange={setProposal} />
        {proposal === 0 ? twoCards : stepByStep}
      </div>
    </section>
  );
}
