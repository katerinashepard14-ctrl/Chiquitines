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

/** Ficha del producto: nombre primero y, debajo, talles y colores con su rótulo. */
function ProductInfo({ info, size }: { info: PhotoInfo; size: number }) {
  return (
    <>
      <span className="font-display leading-tight" style={{ fontWeight: 600, fontSize: size * 1.35 }}>{info.model}</span>
      {[['Talles', info.sizes], ['Colores', info.colors]].map(([label, value]) => (
        <span key={label} className="leading-tight" style={{ fontSize: size }}>
          <b className="mr-1.5 uppercase tracking-wider opacity-70" style={{ fontSize: size * 0.78 }}>{label}</b>
          {value}
        </span>
      ))}
    </>
  );
}

type Photo = { src: string; info: PhotoInfo; alt: string };

type WagonProps = {
  width: number;
  height: number;
  link: number;
  photo?: Photo;
  load: boolean;
  active: boolean;
  narrow: boolean;
  expanded: boolean;
  onToggle: () => void;
};

function Wagon({ width, height, link, photo, load, active, narrow, expanded, onToggle }: WagonProps) {
  const { gap, window: win, line, band, stroke } = wagonLayout(width, height);
  // La foto asoma por el hueco de la ventana: va debajo del dibujo, que le pone el marco.
  const box = { left: win.left - stroke / 2, top: win.top - stroke / 2, width: win.width + stroke, height: win.height + stroke, borderRadius: win.radius };

  return (
    <div className="relative flex-none" style={{ width, height }}>
      {photo ? (
        <div className="absolute overflow-hidden bg-brand-sky" style={box}>
          {load && <img src={photo.src} alt={photo.alt} className="h-full w-full object-cover" />}
          {/* En celular la ficha no entra entera en el vagón: se abre tocando la foto. */}
          {narrow && (
            <button type="button" tabIndex={active ? 0 : -1} aria-expanded={expanded} aria-label={`Ver talles y colores de ${photo.info.model}`} onClick={onToggle} className="absolute inset-0 cursor-pointer" />
          )}
        </div>
      ) : (
        <div className="absolute flex items-center justify-center bg-brand-blue" style={box}>
          <img src={ISO_CH} alt="" aria-hidden="true" className="w-3/5" />
        </div>
      )}

      <WagonArt width={width} height={height} link={link} />

      {photo && (
        <div
          className="pointer-events-none absolute z-20 flex flex-col items-center justify-center gap-1 overflow-hidden text-center text-brand-blue"
          style={{ left: gap + stroke, width: width - (gap + stroke) * 2, top: line + stroke / 2, height: band - stroke }}
        >
          {narrow
            ? <span className="px-0.5 font-display leading-tight" style={{ fontWeight: 600, fontSize: 11 }}>{photo.info.model}</span>
            : <ProductInfo info={photo.info} size={Math.max(11, Math.min(15, width * 0.048))} />}
        </div>
      )}
    </div>
  );
}
/** Galería en tren: la locomotora cruza la pantalla y deja tres vagones, uno por producto. */
export default function ProductGallery({ eyebrow, title, description, images, group }: GalleryProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const inView = useInView(stageRef, { once: true, amount: 0.6 });
  const still = useReducedMotion();
  const [size, setSize] = useState({ width: 0, height: 0, wagonWidth: 0, link: 0 });
  const [page, setPage] = useState(0);
  const [arrived, setArrived] = useState(false);
  // En celular, ficha abierta al tocar una foto.
  const [open, setOpen] = useState<number | null>(null);
  const touchStart = useRef<number | null>(null);

  const pages = Math.ceil(images.length / PER_SCREEN);
  const { height: wagonHeight, wagonWidth, link } = size;
  const layout = wagonLayout(wagonWidth || 1, wagonHeight || 1);
  const loco = locoSize(wagonHeight || 1, layout.stroke);
  const stageHeight = wagonHeight * HEADROOM;
  const pageWidth = PER_SCREEN * (wagonWidth + link); // lo que avanza el tren con cada flecha

  // Vagones altos y angostos, que entran enteros en la pantalla. Los tramos de enganche de los
  // bordes miden lo mismo que los del medio, así el vagón vecino queda justo fuera de la vista.
  useEffect(() => {
    const measure = () => {
      const width = stageRef.current?.clientWidth ?? 0;
      const phone = width < 640;
      const minLink = phone ? 34 : 76;
      const tallest = Math.min((window.innerHeight - 90) / HEADROOM, 700);
      const widest = (width - minLink * (PER_SCREEN + 1)) / PER_SCREEN;
      const height = Math.round(Math.max(200, Math.min(tallest, widest * 2.6)));
      // Ancho del vagón respecto de la proporción base (+20%, +30% y -15%); los enganches ceden ese espacio.
      const base = Math.max(60, Math.min(widest, height * 0.5));
      const wagonWidth = Math.min(base * 1.2 * 1.3 * 0.85, (width - (phone ? 20 : 36) * (PER_SCREEN + 1)) / PER_SCREEN);
      setSize({ width, height, wagonWidth, link: (width - wagonWidth * PER_SCREEN) / (PER_SCREEN + 1) });
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);
  // Posición de la fila de vagones; la locomotora va enganchada adelante.
  const trackX = useMotionValue(100000);
  // El título se borra por donde ya pasó el frente de la locomotora.
  const titleClip = useTransform(trackX, (x) => `inset(0 ${Math.max(0, size.width - (x + link / 2 - loco.width))}px 0 0)`);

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
    const move = animate(trackX, -page * pageWidth, still ? { duration: 0 } : { duration: 1.8, ease: [0.45, 0, 0.2, 1] });
    return () => move.stop();
  }, [arrived, page, pageWidth, still, trackX]);

  const goTo = (next: number) => {
    setArrived(true);
    setOpen(null);
    setPage(Math.max(0, Math.min(next, pages - 1)));
  };

  const photoAt = (index: number): Photo | undefined => images[index]
    ? { src: images[index], info: photoInfo(group, images[index], index), alt: `${title}, foto ${index + 1} de ${images.length}` }
    : undefined;

  const narrow = wagonWidth < 150;
  const shownPhoto = open === null ? undefined : photoAt(open);
  const arrow = Math.max(24, Math.min(48, link - 4));
  // Las flechas van sobre los enganches con los vagones que quedan fuera de pantalla.
  const arrowStyle = { width: arrow, height: arrow, bottom: wagonHeight - layout.coupler - arrow / 2 };  const id = `gallery-${title.replace(/\s/g, '-')}`;

  return (
    <section className="relative left-1/2 mb-14 w-screen -translate-x-1/2 md:mb-20" aria-labelledby={id}>
      <h3 id={id} className="sr-only">{title}</h3>
      <p className="sr-only">{description}</p>

      <div className="relative">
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

            <motion.div className="absolute bottom-0 flex items-end" style={{ x: trackX, left: link, gap: link }}>
              {/* La locomotora cuelga a la izquierda del primer vagón. */}
              <div className="absolute bottom-0" style={{ right: `calc(100% + ${link / 2}px)`, width: loco.width, height: loco.height }}>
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
                      link={link}
                      photo={photoAt(index)}
                      load={inView && Math.abs(screen - page) <= 1}
                      active={active}
                      narrow={narrow}
                      expanded={open === index}
                      onToggle={() => setOpen(open === index ? null : index)}
                    />
                  </div>
                );
              })}
            </motion.div>

            <Floor width={size.width} stroke={layout.stroke} />

            {narrow && arrived && shownPhoto && (
              <button
                type="button"
                onClick={() => setOpen(null)}
                aria-label="Cerrar la ficha"
                className="absolute inset-x-3 z-50 flex flex-col items-center justify-center gap-1.5 rounded-2xl bg-brand-blue px-3 text-center text-white shadow-lg"
                style={{ bottom: wagonHeight - layout.window.top - layout.window.height, height: Math.max(layout.window.height, 100) }}
              >
                <ProductInfo info={shownPhoto.info} size={13} />
              </button>
            )}

            {([-1, 1] as const).map((direction) => {
              const Icon = direction < 0 ? ChevronLeft : ChevronRight;
              const disabled = direction < 0 ? page === 0 : page === pages - 1;
              return (
                <button
                  key={direction}
                  type="button"
                  data-btn="fill"
                  onClick={() => goTo(page + direction)}
                  disabled={disabled}
                  aria-label={`Productos ${direction < 0 ? 'anteriores' : 'siguientes'} de ${title}`}
                  className={`absolute z-40 grid cursor-pointer place-items-center rounded-full bg-brand-blue text-white shadow-md transition hover:bg-[#163A7A] disabled:cursor-not-allowed disabled:bg-brand-blue-soft ${arrived ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
                  style={{ ...arrowStyle, [direction < 0 ? 'left' : 'right']: (link - arrow) / 2 }}
                >
                  <Icon className="h-5 w-5" />
                </button>
              );
            })}
          </>
        )}
      </div>
      </div>
    </section>
  );
}
