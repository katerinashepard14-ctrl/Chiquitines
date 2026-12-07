import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import GLOBO from '../assets/illustrations/globo.svg';
import NINO_SALTANDO from '../assets/illustrations/nino-saltando.svg';
import NENA_RULOS from '../assets/illustrations/nena-de-rulos.svg';
import NENA_SENALANDO from '../assets/illustrations/nena-senalando.svg';
import BEBE_GATEANDO from '../assets/illustrations/bebe-gateando.svg';
import BEBE_CHUPETE from '../assets/illustrations/bebe-con-chupete.svg';

export type BalloonGallery = { eyebrow?: string; title: string; description: string; images: string[] };

const BLUE = '#1D4999';
const RED = '#FF0000';
const CLOUD_FILL = '#E8EEF9'; // blanco apenas más oscuro que el fondo
const CLOUD =
  'M38 92C15 95 2 77 14 62C0 47 11 27 36 32C39 11 69 2 88 18C105 1 141 4 150 26C176 18 199 35 188 56C203 72 189 96 162 90C151 106 119 109 104 96C87 110 52 108 38 92Z';

/**
 * Todos los dibujos comparten las unidades del vector original: con una sola escala
 * (px por unidad) personajes, globo y nubes quedan con el mismo grosor de línea.
 */
const scaleFor = (width: number) => Math.max(0.46, Math.min(1, width / 1300));
const lineFor = (scale: number) => Math.max(1.7, scale * 2.4);

function Cloud({ line, fill = CLOUD_FILL, stroke = BLUE }: { line: number; fill?: string; stroke?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 200 110" preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible">
      <path d={CLOUD} fill={fill} stroke={stroke} strokeWidth={line} strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

function CloudArrow({ direction, disabled, line, label, onClick }: { direction: -1 | 1; disabled: boolean; line: number; label: string; onClick: () => void }) {
  const Icon = direction < 0 ? ChevronLeft : ChevronRight;
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      className={`absolute top-1/2 z-20 grid h-9 w-12 -translate-y-1/2 cursor-pointer place-items-center text-white transition hover:scale-110 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:scale-100 md:h-12 md:w-16 ${direction < 0 ? 'left-0' : 'right-0'}`}
    >
      <Cloud line={line} fill={BLUE} />
      <Icon className="relative h-5 w-5 md:h-6 md:w-6" strokeWidth={3} />
    </button>
  );
}

/** Fotos en recuadros, como en la galería original: tres por pantalla y deslizables. */
function Photos({ gallery, line }: { gallery: BalloonGallery; line: number }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  const update = () => {
    const track = trackRef.current;
    if (!track) return;
    setEdges({ start: track.scrollLeft < 4, end: track.scrollLeft + track.clientWidth > track.scrollWidth - 4 });
  };

  useEffect(() => {
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  const move = (direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    track.scrollBy({ left: direction * (track.clientWidth + gap), behavior: 'smooth' });
  };

  return (
    <div className="relative mx-auto max-w-6xl px-12 md:px-24">
      <CloudArrow direction={-1} disabled={edges.start} line={line} label={`Fotos anteriores de ${gallery.title}`} onClick={() => move(-1)} />
      <div ref={trackRef} onScroll={update} className="gallery-scroll flex snap-x snap-mandatory gap-3 overflow-x-auto py-2 md:gap-10" aria-label={`Galería de ${gallery.title}`}>
        {gallery.images.map((src, index) => (
          <figure key={src} className="group relative aspect-[4/5] w-full flex-none snap-start overflow-hidden rounded-[24px] bg-white shadow-sm ring-1 ring-black/5 md:w-[calc((100%-5rem)/3)]">
            <img src={src} alt={`${gallery.title}, foto ${index + 1} de ${gallery.images.length}`} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.025]" />
            <figcaption className="absolute bottom-3 right-3 rounded-full bg-white/90 px-3 py-1 text-[10px] font-extrabold text-brand-blue shadow-sm">
              {String(index + 1).padStart(2, '0')} / {String(gallery.images.length).padStart(2, '0')}
            </figcaption>
          </figure>
        ))}
      </div>
      <CloudArrow direction={1} disabled={edges.end} line={line} label={`Fotos siguientes de ${gallery.title}`} onClick={() => move(1)} />
    </div>
  );
}

/** Título de la sección dentro de una nube, alternando a izquierda y derecha. */
function TitleCloud({ gallery, right, line }: { gallery: BalloonGallery; right: boolean; line: number }) {
  return (
    <div className={`mx-auto mb-6 flex max-w-6xl items-end px-2 md:px-20 ${right ? 'flex-row-reverse' : ''}`}>
      <div className={`relative w-[min(78%,34rem)] px-9 py-8 text-center md:px-16 md:py-12 ${right ? 'mr-0' : 'ml-0'}`}>
        <Cloud line={line} />
        <div className="relative">
          {gallery.eyebrow && <span className="block text-[10px] font-extrabold uppercase tracking-[0.16em] text-brand-blue md:text-xs">{gallery.eyebrow}</span>}
          <h3 className="font-display text-lg leading-tight text-brand-blue md:text-3xl" style={{ fontWeight: 500 }}>{gallery.title}</h3>
          <p className="sr-only">{gallery.description}</p>
        </div>
      </div>
      <div aria-hidden="true" className="relative -mx-3 mb-1 h-10 w-16 md:h-20 md:w-36">
        <Cloud line={line} />
      </div>
    </div>
  );
}

const KIDS = [
  { src: NINO_SALTANDO, width: 283.4, alt: 'Nene saltando sobre una nube', onCloud: true },
  { src: NENA_RULOS, width: 246, alt: 'Nena de rulos' },
  { src: null, width: 110, alt: '' }, // lugar desde donde despegó el globo
  { src: NENA_SENALANDO, width: 280, alt: 'Nena señalando el globo' },
  { src: BEBE_GATEANDO, width: 236.5, alt: 'Bebé gateando sobre una nube', onCloud: true },
  { src: BEBE_CHUPETE, width: 143.8, alt: 'Bebé con chupete' },
];

// Nubes del paisaje: posición en % y ancho en unidades de dibujo.
const SKY = [
  { left: '3%', top: '6%', width: 230 },
  { left: '24%', top: '22%', width: 140 },
  { left: '70%', top: '2%', width: 260 },
  { left: '88%', top: '30%', width: 110 },
];

function Playground({ scale, line, launchRef }: { scale: number; line: number; launchRef: React.RefObject<HTMLSpanElement | null> }) {
  const still = useReducedMotion();
  // En pantallas anchas los chicos entran en una sola fila.
  const kidScale = scale > 0.5 ? scale * 0.9 : scale;
  return (
    <div className="relative mx-auto max-w-6xl px-2">
      <div className="relative" style={{ height: 230 * scale }}>
        {SKY.map((cloud, i) => (
          <motion.div
            key={cloud.left}
            aria-hidden="true"
            className="absolute"
            style={{ left: cloud.left, top: cloud.top, width: cloud.width * scale, height: cloud.width * scale * 0.55 }}
            animate={still ? undefined : { x: [0, i % 2 ? -10 : 10, 0] }}
            transition={{ duration: 6 + i, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Cloud line={line} />
          </motion.div>
        ))}
      </div>
      <div className="flex flex-wrap items-end justify-center gap-x-1">
        {KIDS.map((kid, i) => {
          if (!kid.src) return <span key="despegue" ref={launchRef} aria-hidden="true" className="block h-1" style={{ width: kid.width * kidScale }} />;
          const image = <img src={kid.src} alt={kid.alt} className="relative z-10 block h-auto" style={{ width: kid.width * kidScale }} />;
          if (!kid.onCloud) return <div key={kid.alt}>{image}</div>;
          // Los que juegan con las nubes flotan apoyados en una.
          return (
            <motion.div key={kid.alt} className="flex flex-col items-center" animate={still ? undefined : { y: [0, -10, 0] }} transition={{ duration: 3.5 + i * 0.3, repeat: Infinity, ease: 'easeInOut' }}>
              {image}
              <div aria-hidden="true" className="relative" style={{ width: kid.width * kidScale * 1.05, height: 90 * kidScale, marginTop: -14 * kidScale }}>
                <Cloud line={line} />
              </div>
            </motion.div>
          );
        })}
      </div>
      <svg aria-hidden="true" className="block h-3 w-full overflow-visible" viewBox="0 0 1000 10" preserveAspectRatio="none">
        <path d="M4 4C90 7 170 2 260 5S440 7 540 4S720 3 810 6S940 4 996 5" fill="none" stroke={BLUE} strokeWidth={line} strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      </svg>
    </div>
  );
}

type Point = [number, number];

/** Curva suave que pasa por todos los puntos. */
function smooth(points: Point[]) {
  let d = `M${points[0][0]} ${points[0][1]}`;
  for (let i = 0; i < points.length - 1; i++) {
    const [a, b, c, e] = [points[Math.max(0, i - 1)], points[i], points[i + 1], points[Math.min(points.length - 1, i + 2)]];
    d += `C${b[0] + (c[0] - a[0]) / 6} ${b[1] + (c[1] - a[1]) / 6} ${c[0] - (e[0] - b[0]) / 6} ${c[1] - (e[1] - b[1]) / 6} ${c[0]} ${c[1]}`;
  }
  return d;
}

/**
 * Catálogo "en globo": el globo arriba, su recorrido en línea de puntos roja (como en un mapa)
 * que se va descubriendo al bajar, y al final el paisaje desde donde despegó.
 */
export default function BalloonCatalog({ galleries }: { galleries: BalloonGallery[] }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const routeRef = useRef<SVGSVGElement>(null);
  const launchRef = useRef<HTMLSpanElement>(null);
  const [map, setMap] = useState({ width: 0, height: 0, path: '' });
  const still = useReducedMotion();

  const scale = scaleFor(map.width || 1300);
  const line = lineFor(scale);
  const balloon = { width: 221.6 * scale, height: 278.9 * scale };

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const measure = () => {
      const width = root.clientWidth;
      const base = root.getBoundingClientRect();
      const size = scaleFor(width);
      const points: Point[] = [[width * 0.75, 276 * size]];

      (Array.from(root.querySelectorAll('[data-stop]')) as HTMLElement[]).forEach((stop, i) => {
        const row = stop.querySelector('[data-row]') as HTMLElement;
        const top = stop.getBoundingClientRect().top - base.top;
        const rowTop = row.getBoundingClientRect().top - base.top;
        const rowHeight = row.offsetHeight;
        // Cada tramo cruza hacia el lado contrario del anterior.
        const x = (f: number) => width * (i % 2 === 0 && i > 0 ? 1 - f : f);
        if (i > 0) {
          const band = rowTop - top;
          points.push([x(0.14), top - 10], [x(0.34), top + band * 0.55], [x(0.68), top + band * 0.8]);
        }
        points.push([x(0.64), rowTop + rowHeight * 0.45], [x(0.36), rowTop + rowHeight * 0.92]);
      });

      const launch = launchRef.current?.getBoundingClientRect();
      if (launch) {
        const x = launch.left - base.left + launch.width / 2;
        const y = launch.top - base.top;
        // Baja derecho por el hueco entre los chicos, sin pasarles por encima.
        points.push([x + width * 0.1, y - 520 * size], [x, y - 330 * size], [x, y - 160 * size], [x, y]);
      }
      setMap({ width, height: root.offsetHeight, path: smooth(points) });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(root);
    return () => observer.disconnect();
  }, [galleries.length]);

  // El camino se va descubriendo a medida que se baja.
  useEffect(() => {
    const reveal = () => {
      const root = rootRef.current;
      const route = routeRef.current;
      if (!root || !route) return;
      const seen = window.innerHeight * 0.75 - root.getBoundingClientRect().top;
      route.style.clipPath = still ? 'none' : `inset(0 0 ${Math.max(0, root.offsetHeight - seen)}px 0)`;
    };
    reveal();
    window.addEventListener('scroll', reveal, { passive: true });
    window.addEventListener('resize', reveal);
    return () => {
      window.removeEventListener('scroll', reveal);
      window.removeEventListener('resize', reveal);
    };
  }, [map, still]);

  return (
    <div ref={rootRef} className="relative left-1/2 mb-14 w-screen -translate-x-1/2 overflow-x-clip md:mb-20">
      <svg ref={routeRef} aria-hidden="true" width={map.width} height={map.height} className="pointer-events-none absolute left-0 top-0">
        <path d={map.path} fill="none" stroke={RED} strokeWidth={line * 1.3} strokeLinecap="round" strokeDasharray={`${14 * scale + 4} ${12 * scale + 6}`} />
      </svg>

      <motion.img
        src={GLOBO}
        alt="Globo aerostático"
        className="absolute top-0 z-10 block h-auto"
        style={{ width: balloon.width, left: `calc(75% - ${balloon.width / 2}px)` }}
        animate={still ? undefined : { y: [0, -9, 0], rotate: [-1.5, 1.5, -1.5] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      />

      {galleries.map((gallery, i) => (
        <section key={gallery.title} data-stop aria-label={gallery.title} className="relative pb-10 md:pb-16" style={{ paddingTop: i === 0 ? balloon.height * (map.width < 768 ? 0.95 : 0.55) : 0 }}>
          <TitleCloud gallery={gallery} right={i % 2 === 1} line={line} />
          <div data-row className="relative">
            <Photos gallery={gallery} line={line} />
          </div>
        </section>
      ))}

      <div className="relative" style={{ paddingTop: 40 * scale }}>
        <Playground scale={scale} line={line} launchRef={launchRef} />
      </div>
    </div>
  );
}
