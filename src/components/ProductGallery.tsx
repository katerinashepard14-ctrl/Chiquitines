import React, { useEffect, useRef, useState } from 'react';
import { animate, motion, useInView, useMotionValue, useReducedMotion, useTransform } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import ISO_CH from '../assets/illustrations/iso-ch-negativo.svg';
import { PhotoGroup, PhotoInfo, photoInfo } from '../photoInfo';
import { Floor, LocoArt, WagonArt, locoSize, wagonLayout } from './TrainArt';

type GalleryProps = {
  eyebrow?: string;
  title: string;
  description: string;
  images: string[];
  group: PhotoGroup;
};

const PER_SCREEN = 3;
const HEADROOM = 1.18; // aire sobre los vagones para el humo y las flechas

function InfoText({ info }: { info: PhotoInfo }) {
  return (
    <>
      <span className="font-display text-sm leading-tight md:text-lg">{info.model}</span>
      <span className="leading-snug"><b>Talles:</b> {info.sizes}</span>
      <span className="leading-snug"><b>Colores:</b> {info.colors}</span>
    </>
  );
}

type Photo = { src: string; info: PhotoInfo; alt: string };

type WagonProps = {
  width: number;
  height: number;
  photo?: Photo;
  /** Nombre de la sección: lo lleva el vagón del medio de cada pantalla. */
  title?: string;
  load: boolean;
  active: boolean;
  shown: boolean;
  narrow: boolean;
  onHover: (hovering: boolean) => void;
  onToggle: () => void;
};

function Wagon({ width, height, photo, title, load, active, shown, narrow, onHover, onToggle }: WagonProps) {
  const { gap, window: win, line, band, stroke } = wagonLayout(width, height);
  // La foto asoma por el hueco de la ventana: va debajo del dibujo, que le pone el marco.
  const box = { left: win.left - stroke / 2, top: win.top - stroke / 2, width: win.width + stroke, height: win.height + stroke, borderRadius: win.radius };

  return (
    <div className="relative flex-none" style={{ width, height }}>
      {photo ? (
        <button
          type="button"
          tabIndex={active ? 0 : -1}
          aria-label={`${photo.alt}. ${photo.info.model}. Talles: ${photo.info.sizes}. Colores: ${photo.info.colors}`}
          aria-expanded={shown}
          onClick={onToggle}
          onPointerEnter={(e) => e.pointerType === 'mouse' && onHover(true)}
          onPointerLeave={(e) => e.pointerType === 'mouse' && onHover(false)}
          onFocus={(e) => e.currentTarget.matches(':focus-visible') && onHover(true)}
          onBlur={() => onHover(false)}
          className="absolute cursor-pointer overflow-hidden bg-brand-sky focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-blue"
          style={box}
        >
          {load && <img src={photo.src} alt="" className="h-full w-full object-cover" />}
          <span className={`absolute inset-0 flex flex-col items-center justify-center gap-2 bg-brand-blue px-3 text-center text-xs text-white transition-opacity duration-300 md:text-sm ${shown && !narrow ? 'opacity-100' : 'opacity-0'}`}>
            <InfoText info={photo.info} />
          </span>
        </button>
      ) : (
        <div className="absolute flex items-center justify-center bg-brand-blue" style={box}>
          <img src={ISO_CH} alt="" aria-hidden="true" className="w-3/5" />
        </div>
      )}

      <WagonArt width={width} height={height} />

      {title && (
        <p
          aria-hidden="true"
          className="absolute z-30 flex items-center justify-center text-center font-display text-brand-blue"
          style={{ left: gap + 3, width: width - gap * 2 - 6, top: line + 2, height: band - 2, fontWeight: 300, fontSize: Math.max(11, Math.min(28, width * 0.056)), lineHeight: 1.05 }}
        >
          {title}
        </p>
      )}
    </div>
  );
}

/** Galería en tren: la locomotora cruza la pantalla y deja tres vagones, uno por producto. */
export default function ProductGallery({ eyebrow, title, description, images, group }: GalleryProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const inView = useInView(stageRef, { once: true, amount: 0.6 });
  const still = useReducedMotion();
  const [size, setSize] = useState({ width: 0, height: 0 });
  const [page, setPage] = useState(0);
  const [arrived, setArrived] = useState(false);
  // En pantallas táctiles no hay hover: la información se abre y se cierra tocando.
  const [open, setOpen] = useState<number | null>(null);
  const [hover, setHover] = useState<number | null>(null);
  const touchStart = useRef<number | null>(null);

  const pages = Math.ceil(images.length / PER_SCREEN);
  const wagonWidth = size.width / PER_SCREEN; // siempre tres vagones unidos en pantalla
  const wagonHeight = size.height;
  const layout = wagonLayout(wagonWidth || 1, wagonHeight || 1);
  const loco = locoSize(wagonHeight || 1, layout.stroke);
  const stageHeight = wagonHeight * HEADROOM;

  // Los vagones son grandes, pero siempre entran enteros en el alto de la pantalla.
  useEffect(() => {
    const measure = () => {
      const width = stageRef.current?.clientWidth ?? 0;
      const height = Math.round(Math.max(200, Math.min((window.innerHeight - 90) / HEADROOM, (width / PER_SCREEN) * 1.8, 700)));
      setSize({ width, height });
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  // Posición de la fila de vagones; la locomotora va enganchada adelante.
  const trackX = useMotionValue(100000);
  // El título se borra por donde ya pasó el frente de la locomotora.
  const titleClip = useTransform(trackX, (x) => `inset(0 ${Math.max(0, size.width - (x - loco.width))}px 0 0)`);

  // Las ruedas giran según cuánto avanzó el tren.
  useEffect(() => {
    const turn = (x: number) => {
      const stage = stageRef.current;
      if (!stage || !layout.r) return;
      const angle = x / layout.r;
      stage.style.setProperty('--spin', `${angle}rad`);
      stage.style.setProperty('--rod-x', `${Math.cos(angle) * 28}px`);
      stage.style.setProperty('--rod-y', `${Math.sin(angle) * 28}px`);
    };
    turn(trackX.get());
    return trackX.on('change', turn);
  }, [trackX, layout.r]);

  useEffect(() => {
    if (!size.width || arrived) return;
    trackX.set(size.width + loco.width);
    if (!inView) return;
    if (still) {
      trackX.set(0);
      setArrived(true);
      return;
    }
    const run = animate(trackX, 0, { duration: 5, delay: 0.9, ease: [0.25, 0.4, 0.3, 1], onComplete: () => setArrived(true) });
    return () => run.stop();
  }, [inView, size, arrived, still, loco.width, trackX]);

  // Al pasar de pantalla (o cambiar de tamaño) se mueve el tren completo.
  useEffect(() => {
    if (!arrived) return;
    const move = animate(trackX, -page * size.width, still ? { duration: 0 } : { duration: 1.8, ease: [0.45, 0, 0.2, 1] });
    return () => move.stop();
  }, [arrived, page, size, still, trackX]);

  const goTo = (next: number) => {
    setArrived(true);
    setOpen(null);
    setHover(null);
    setPage(Math.max(0, Math.min(next, pages - 1)));
  };

  const photoAt = (index: number): Photo | undefined => images[index]
    ? { src: images[index], info: photoInfo(group, images[index], index), alt: `${title}, foto ${index + 1} de ${images.length}` }
    : undefined;

  // Con ventanas chicas, la información se muestra a lo ancho de la pantalla para poder leerse.
  const narrow = layout.window.width < 150;
  const shown = hover ?? open;
  const shownPhoto = shown === null ? undefined : photoAt(shown);
  const id = `gallery-${title.replace(/\s/g, '-')}`;

  return (
    <section className="relative left-1/2 mb-14 w-screen -translate-x-1/2 md:mb-20" aria-labelledby={id}>
      <h3 id={id} className="sr-only">{title}</h3>
      <p className="sr-only">{description}</p>

      <div className="relative">
      <div className={`absolute inset-x-0 top-0 z-40 flex justify-center gap-3 transition-opacity duration-500 ${arrived ? 'opacity-100' : 'pointer-events-none opacity-0'}`}>
        <button type="button" data-btn="line" onClick={() => goTo(page - 1)} disabled={page === 0} aria-label={`Productos anteriores de ${title}`} className="grid h-11 w-11 cursor-pointer place-items-center rounded-full border border-brand-blue-soft/50 bg-white text-brand-text shadow-sm transition hover:border-brand-blue hover:text-brand-blue disabled:cursor-not-allowed disabled:opacity-30">
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button type="button" data-btn="fill" onClick={() => goTo(page + 1)} disabled={page === pages - 1} aria-label={`Productos siguientes de ${title}`} className="grid h-11 w-11 cursor-pointer place-items-center rounded-full bg-brand-blue text-white shadow-sm transition hover:bg-[#163A7A] disabled:cursor-not-allowed disabled:opacity-30">
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
      <div
        ref={stageRef}
        className="relative w-full overflow-hidden"
        style={{ height: stageHeight }}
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
              <span className="max-w-4xl font-display text-3xl leading-tight text-brand-blue md:text-6xl" style={{ fontWeight: 300 }}>{title}</span>
              <span className="max-w-xl text-sm leading-relaxed text-[#6B5E53] md:text-base">{description}</span>
            </motion.div>

            <motion.div className="absolute bottom-0 left-0 flex items-end" style={{ x: trackX }}>
              {/* La locomotora cuelga a la izquierda del primer vagón. */}
              <div className="absolute bottom-0" style={{ right: '100%', width: loco.width, height: loco.height }}>
                <LocoArt wagonWidth={wagonWidth} wagonHeight={wagonHeight} smoking={inView && !arrived} />
              </div>
              {Array.from({ length: pages * PER_SCREEN }, (_, index) => {
                const screen = Math.floor(index / PER_SCREEN);
                const active = arrived && screen === page;
                return (
                  <div key={index} aria-hidden={screen !== page} inert={screen !== page}>
                    <Wagon
                      width={wagonWidth}
                      height={wagonHeight}
                      photo={photoAt(index)}
                      title={index % PER_SCREEN === 1 ? title : undefined}
                      load={inView && Math.abs(screen - page) <= 1}
                      active={active}
                      shown={active && shown === index}
                      narrow={narrow}
                      onHover={(hovering) => { setHover(hovering ? index : null); if (!hovering) setOpen(null); }}
                      onToggle={() => { setOpen(open === index ? null : index); setHover(null); }}
                    />
                  </div>
                );
              })}
            </motion.div>

            <Floor width={size.width} stroke={layout.stroke} />

            {narrow && arrived && shownPhoto && (
              <div
                className="pointer-events-none absolute inset-x-3 z-40 flex flex-col items-center justify-center gap-1 rounded-2xl bg-brand-blue px-3 text-center text-xs text-white shadow-lg"
                style={{ bottom: wagonHeight - layout.window.top - layout.window.height, height: Math.max(layout.window.height, 100) }}
              >
                <InfoText info={shownPhoto.info} />
              </div>
            )}
          </>
        )}
      </div>
      </div>
    </section>
  );
}
