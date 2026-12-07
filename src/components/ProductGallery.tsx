import React, { useEffect, useRef, useState } from 'react';
import { animate, motion, useInView, useMotionValue, useReducedMotion, useTransform } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import TREN from '../assets/illustrations/tren.svg';
import ISO_CH from '../assets/illustrations/iso-ch-negativo.svg';
import { PhotoGroup, PhotoInfo, photoInfo } from '../photoInfo';

type GalleryProps = {
  eyebrow?: string;
  title: string;
  description: string;
  images: string[];
  group: PhotoGroup;
};

/*
 * Medidas en unidades del dibujo original del tren (tren.svg).
 * La locomotora y un vagón se recortan del mismo archivo, así el trazo es el de la marca.
 */
const ART = { x: -1.14, y: -1.064, width: 721.844, height: 166.526 };
const LOCO = { x: -2, width: 185 };
const WAGON = { x: 183, width: 137 };
const BODY_TOP = 42; // de acá para abajo, todo menos el humo
const GROUND = 167;
const STAGE_TOP = 22; // el humo va achicado para que el tren entre más grande
const STAGE_HEIGHT = GROUND - STAGE_TOP;
const WINDOWS = [
  { x: 204.8, width: 24.8 },
  { x: 239.8, width: 25.5 },
  { x: 273.9, width: 24.6 },
];
const WINDOW_Y = 76.8;
const WINDOW_HEIGHT = 34.6;

function Crop({ x, y, width, height, style }: { x: number; y: number; width: number; height: number; style: React.CSSProperties }) {
  return (
    <svg aria-hidden="true" viewBox={`${x} ${y} ${width} ${height}`} className="pointer-events-none absolute z-10 overflow-hidden" style={style}>
      <image href={TREN} x={ART.x} y={ART.y} width={ART.width} height={ART.height} />
    </svg>
  );
}

function InfoText({ info }: { info: PhotoInfo }) {
  return (
    <>
      <span className="font-display text-sm leading-tight md:text-base">{info.model}</span>
      <span className="leading-snug"><b>Talles:</b> {info.sizes}</span>
      <span className="leading-snug"><b>Colores:</b> {info.colors}</span>
    </>
  );
}

type WagonProps = {
  unit: number;
  title: string;
  photos: { src: string; info: PhotoInfo; alt: string }[];
  load: boolean;
  active: boolean;
};

function Wagon({ unit, title, photos, load, active }: WagonProps) {
  // En pantallas táctiles no hay hover: se abre y se cierra tocando.
  const [open, setOpen] = useState<number | null>(null);
  const [hover, setHover] = useState<number | null>(null);
  const shown = active ? hover ?? open : null;
  // Con ventanas chicas, la información ocupa la fila entera de ventanas para poder leerse.
  const narrow = WINDOWS[0].width * unit < 112;
  const left = (x: number) => (x - WAGON.x) * unit;
  const top = (y: number) => (y - STAGE_TOP) * unit;

  return (
    <div className="relative h-full" style={{ width: WAGON.width * unit }}>
      {WINDOWS.map((win, index) => {
        const photo = photos[index];
        const box = { left: left(win.x), top: top(WINDOW_Y), width: win.width * unit, height: WINDOW_HEIGHT * unit, borderRadius: 3.5 * unit };
        if (!photo) {
          return (
            <div key={index} className="absolute flex items-center justify-center bg-brand-blue" style={box}>
              <img src={ISO_CH} alt="" aria-hidden="true" className="w-[72%]" />
            </div>
          );
        }
        const flipped = shown === index && !narrow;
        return (
          <button
            key={photo.src}
            type="button"
            tabIndex={active ? 0 : -1}
            aria-label={`${photo.alt}. ${photo.info.model}. Talles: ${photo.info.sizes}. Colores: ${photo.info.colors}`}
            aria-expanded={shown === index}
            onClick={() => { setOpen(open === index ? null : index); setHover(null); }}
            onPointerEnter={(e) => e.pointerType === 'mouse' && setHover(index)}
            onPointerLeave={(e) => { if (e.pointerType === 'mouse') { setHover(null); setOpen(null); } }}
            onFocus={(e) => e.currentTarget.matches(':focus-visible') && setHover(index)}
            onBlur={() => { setHover(null); setOpen(null); }}
            className="absolute cursor-pointer overflow-hidden bg-brand-sky focus-visible:outline-2 focus-visible:outline-brand-blue"
            style={box}
          >
            {load && <img src={photo.src} alt="" className="h-full w-full object-cover" />}
            <span className={`absolute inset-0 flex flex-col items-center justify-center gap-1.5 bg-brand-blue px-2 text-center text-[11px] text-white transition-opacity duration-300 ${flipped ? 'opacity-100' : 'opacity-0'}`}>
              <InfoText info={photo.info} />
            </span>
          </button>
        );
      })}

      {narrow && shown !== null && photos[shown] && (
        <div
          className="pointer-events-none absolute z-20 flex flex-col items-center justify-center gap-1 rounded-2xl bg-brand-blue px-3 text-center text-xs text-white"
          style={{ left: left(WINDOWS[0].x), top: top(WINDOW_Y), width: (WINDOWS[2].x + WINDOWS[2].width - WINDOWS[0].x) * unit, height: WINDOW_HEIGHT * unit }}
        >
          <InfoText info={photos[shown].info} />
        </div>
      )}

      <Crop x={WAGON.x} y={BODY_TOP} width={WAGON.width} height={GROUND - BODY_TOP} style={{ left: 0, top: top(BODY_TOP), width: WAGON.width * unit, height: (GROUND - BODY_TOP) * unit }} />

      {/* Nombre de la sección: entre la línea de las ventanas y las ruedas. */}
      <p
        aria-hidden="true"
        className="absolute z-20 flex items-center justify-center whitespace-nowrap text-center font-display text-brand-blue"
        style={{ left: left(197), top: top(119.6), width: 112 * unit, height: 7.8 * unit, fontSize: Math.min(5.8, 190 / title.length) * unit, lineHeight: 1 }}
      >
        {title}
      </p>
    </div>
  );
}

/** Galería en tren: la locomotora cruza la pantalla y deja el vagón con las fotos de a tres. */
export default function ProductGallery({ eyebrow, title, description, images, group }: GalleryProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const inView = useInView(stageRef, { once: true, amount: 0.6 });
  const still = useReducedMotion();
  const [size, setSize] = useState({ width: 0, unit: 1 });
  const [page, setPage] = useState(0);
  const [arrived, setArrived] = useState(false);
  const touchStart = useRef<number | null>(null);

  const pages = Math.ceil(images.length / 3);
  const wagonWidth = WAGON.width * size.unit;
  const center = (size.width - wagonWidth) / 2;
  const step = (size.width + wagonWidth) / 2; // el vagón vecino queda justo fuera de pantalla

  // El tren se dimensiona para entrar entero en el alto y el ancho de la pantalla.
  useEffect(() => {
    const measure = () => {
      const width = stageRef.current?.clientWidth ?? 0;
      const unit = Math.max(1.5, Math.min((window.innerHeight - 190) / STAGE_HEIGHT, width / WAGON.width));
      setSize({ width, unit });
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  // Posición de la locomotora: también va borrando el título a medida que le pasa por encima.
  const locoX = useMotionValue(100000);
  const trackX = useMotionValue(100000); // posición de la fila de vagones
  const titleClip = useTransform(locoX, (x) => `inset(0 ${Math.max(0, size.width - x)}px 0 0)`);

  useEffect(() => {
    if (!size.width || arrived) return;
    const locoEnd = -LOCO.width * size.unit - 40;
    locoX.set(size.width);
    trackX.set(size.width + LOCO.width * size.unit);
    if (!inView) return;
    if (still) {
      locoX.set(locoEnd);
      trackX.set(center);
      setArrived(true);
      return;
    }
    // La locomotora y el primer vagón llegan juntos; el vagón se detiene y ella sigue de largo.
    const options = { duration: 4.2, delay: 0.9, ease: [0.3, 0.2, 0.3, 1] as const };
    const loco = animate(locoX, locoEnd, options);
    const wagon = animate(trackX, center, { ...options, onComplete: () => setArrived(true) });
    return () => { loco.stop(); wagon.stop(); };
  }, [inView, size, arrived, still, center, locoX, trackX]);

  // Al pasar de vagón (o cambiar el tamaño de la pantalla) se mueve toda la fila.
  useEffect(() => {
    if (!arrived) return;
    locoX.set(-LOCO.width * size.unit - 40);
    const move = animate(trackX, center - page * step, still ? { duration: 0 } : { duration: 1.3, ease: [0.45, 0, 0.2, 1] });
    return () => move.stop();
  }, [arrived, page, size, center, step, still, locoX, trackX]);

  const goTo = (next: number) => {
    setArrived(true);
    setPage(Math.max(0, Math.min(next, pages - 1)));
  };

  const u = size.unit;
  const id = `gallery-${title.replace(/\s/g, '-')}`;

  return (
    <section className="relative left-1/2 mb-14 w-screen -translate-x-1/2 md:mb-20" aria-labelledby={id}>
      <h3 id={id} className="sr-only">{title}</h3>
      <p className="sr-only">{description}</p>

      <div
        ref={stageRef}
        className="relative w-full overflow-hidden"
        style={{ height: STAGE_HEIGHT * u }}
        onTouchStart={(e) => { touchStart.current = e.touches[0].clientX; }}
        onTouchEnd={(e) => {
          if (touchStart.current === null) return;
          const moved = e.changedTouches[0].clientX - touchStart.current;
          if (Math.abs(moved) > 50) goTo(page + (moved < 0 ? 1 : -1));
          touchStart.current = null;
        }}
      >
        {size.width > 0 && (
          <>
            <motion.div aria-hidden="true" className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-6 text-center" style={{ clipPath: titleClip }}>
              {eyebrow && <span className="rounded-full bg-brand-sky px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.16em] text-brand-blue">{eyebrow}</span>}
              <span className="max-w-4xl font-display text-3xl leading-tight text-brand-blue md:text-6xl">{title}</span>
              <span className="max-w-xl text-sm leading-relaxed text-[#6B5E53] md:text-base">{description}</span>
            </motion.div>

            <motion.div className="absolute inset-y-0 left-0" style={{ x: trackX }}>
              {Array.from({ length: pages }, (_, p) => (
                <div key={p} className="absolute inset-y-0" style={{ left: p * step }} aria-hidden={p !== page} inert={p !== page}>
                  <Wagon
                    unit={u}
                    title={title}
                    load={inView && Math.abs(p - page) <= 1}
                    active={arrived && p === page}
                    photos={images.slice(p * 3, p * 3 + 3).map((src, i) => ({ src, info: photoInfo(group, src, p * 3 + i), alt: `${title}, foto ${p * 3 + i + 1} de ${images.length}` }))}
                  />
                </div>
              ))}
            </motion.div>

            {!arrived && (
              <motion.div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 z-30" style={{ x: locoX, width: LOCO.width * u }}>
                <Crop x={LOCO.x} y={BODY_TOP} width={LOCO.width} height={GROUND - BODY_TOP} style={{ left: 0, top: (BODY_TOP - STAGE_TOP) * u, width: LOCO.width * u, height: (GROUND - BODY_TOP) * u }} />
                <motion.div className="absolute inset-0" animate={{ y: [0, -2 * u, 0], opacity: [1, 0.75, 1] }} transition={{ duration: 0.9, repeat: Infinity }}>
                  <Crop x={55} y={-1} width={85} height={42} style={{ left: (56 - LOCO.x) * u, top: 0, width: 42.5 * u, height: 21 * u }} />
                </motion.div>
              </motion.div>
            )}
          </>
        )}
      </div>

      <div className="mt-4 flex justify-center gap-3">
        <button type="button" data-btn="line" onClick={() => goTo(page - 1)} disabled={page === 0} aria-label={`Vagón anterior de ${title}`} className="grid h-11 w-11 cursor-pointer place-items-center rounded-full border border-brand-blue-soft/50 bg-white text-brand-text shadow-sm transition hover:border-brand-blue hover:text-brand-blue disabled:cursor-not-allowed disabled:opacity-30">
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button type="button" data-btn="fill" onClick={() => goTo(page + 1)} disabled={page === pages - 1} aria-label={`Vagón siguiente de ${title}`} className="grid h-11 w-11 cursor-pointer place-items-center rounded-full bg-brand-blue text-white shadow-sm transition hover:bg-[#163A7A] disabled:cursor-not-allowed disabled:opacity-30">
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </section>
  );
}
