import React, { useEffect, useId, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import GLOBO from '../assets/illustrations/globo.svg';
import NINO_SALTANDO from '../assets/illustrations/nino-saltando.svg';
import NENA_RULOS from '../assets/illustrations/nena-de-rulos.svg';
import NENA_SENALANDO from '../assets/illustrations/nena-senalando.svg';
import BEBE_GATEANDO from '../assets/illustrations/bebe-gateando.svg';
import BEBE_CHUPETE from '../assets/illustrations/bebe-con-chupete.svg';
import { INK_UNITS, PAPER, PAPER_SIZE, Point, bezierPoints, dashes, ink, roundedRect } from '../ink';
import { NEW_ARRIVALS } from '../newArrivals';
import { PhotoGroup, PhotoInfo, photoInfo } from '../photoInfo';
import NewSticker from './NewSticker';

export type BalloonGallery = { group: PhotoGroup; eyebrow?: string; title: string; description: string; images: string[] };

const BLUE = '#1D4999';
const RED = '#FF0000';
const SHEET = '#F6F8FD'; // color del papel de fondo
const CLOUD =
  'M38 92C15 95 2 77 14 62C0 47 11 27 36 32C39 11 69 2 88 18C105 1 141 4 150 26C176 18 199 35 188 56C203 72 189 96 162 90C151 106 119 109 104 96C87 110 52 108 38 92Z';
const CLOUD_POINTS = bezierPoints(CLOUD).slice(0, -1);
const NEW_PHOTOS = new Set(Object.values(NEW_ARRIVALS));

/**
 * Todos los dibujos comparten las unidades del vector original: con una sola escala
 * (px por unidad) personajes, globo, nubes, marcos y recorrido quedan con el mismo grosor.
 */
// `width` es el de la columna: desde 640 px los cinco chicos entran siempre en una sola fila.
const artScale = (width: number) => (width < 640 ? 0.46 : Math.min(0.72, (width - 40) / 1300));
const lineFor = (scale: number) => Math.max(1.8, scale * INK_UNITS);

/** Tamaño en px de un elemento, para dibujar el trazo a escala real. */
function useSize<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const measure = () => setSize({ width: node.offsetWidth, height: node.offsetHeight });
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return [ref, size] as const;
}

/** Nube de papel con el marco azul (el papel es azul solo en las flechas). */
function Cloud({ line, fill = SHEET, seed = 1 }: { line: number; fill?: string; seed?: number }) {
  const [ref, { width, height }] = useSize<HTMLSpanElement>();
  const paper = `papel-${useId().replace(/:/g, '')}`;
  const points = CLOUD_POINTS.map(([x, y]): Point => [(x / 200) * width, (y / 110) * height]);
  const shape = `M${points.map((p) => p.join(' ')).join('L')}Z`;
  return (
    <span ref={ref} aria-hidden="true" className="absolute inset-0 block">
      {width > 0 && (
        <svg width={width} height={height} className="block overflow-visible">
          <pattern id={paper} patternUnits="userSpaceOnUse" width={PAPER_SIZE} height={PAPER_SIZE}>
            <image href={PAPER} width={PAPER_SIZE} height={PAPER_SIZE} />
          </pattern>
          <path d={shape} fill={fill} />
          <path d={shape} fill={`url(#${paper})`} />
          <path d={ink(points, line, seed, true)} fill={BLUE} fillRule="evenodd" />
        </svg>
      )}
    </span>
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
      className={`absolute top-1/2 z-20 grid h-7 w-9 -translate-y-1/2 cursor-pointer place-items-center text-white transition hover:scale-110 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:scale-100 md:h-[34px] md:w-[45px] ${direction < 0 ? 'left-0' : 'right-0'}`}
    >
      <Cloud line={line} fill={BLUE} seed={direction + 3} />
      <Icon className="relative h-4 w-4 md:h-5 md:w-5" strokeWidth={3} />
    </button>
  );
}

/**
 * Foto con marco irregular. Al pasar el mouse (o tocar) se tiñe de azul al 50%
 * y muestra nombre, talles y colores, como los sellos de "por qué nos eligen".
 */
function PhotoCard({ src, alt, info, line, seed, isNew }: { src: string; alt: string; info: PhotoInfo; line: number; seed: number; isNew: boolean }) {
  const [ref, { width, height }] = useSize<HTMLButtonElement>();
  const [open, setOpen] = useState(false);
  const radius = Math.min(28, width * 0.09);
  const small = width < 215;
  const outline = width > 0 ? roundedRect(line, line, width - line * 2, height - line * 2, radius) : [];
  // Punto del marco en la esquina superior derecha: ahí va el centro del sello.
  const corner = line + radius * 0.29;
  const clip = outline.length ? `path('M${outline.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L')}Z')` : undefined;

  return (
    <button
      ref={ref}
      type="button"
      aria-expanded={open}
      onClick={() => setOpen(!open)}
      onBlur={() => setOpen(false)}
      onMouseLeave={() => setOpen(false)}
      className="group relative block aspect-[4/5] w-full cursor-pointer"
    >
      <span className="absolute inset-0 block overflow-hidden bg-white" style={{ clipPath: clip }}>
        <img src={src} alt={alt} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.025]" />
        <span className={`absolute inset-0 flex flex-col items-center justify-center bg-brand-blue/50 text-center text-white transition-opacity duration-300 [text-shadow:0_1px_6px_rgba(10,25,60,0.75)] group-hover:opacity-100 group-focus-visible:opacity-100 ${small ? 'gap-1 px-1.5' : 'gap-2 px-4'} ${open ? 'opacity-100' : 'opacity-0'}`}>
          <span className={`font-display leading-tight ${small ? 'text-sm' : 'text-xl md:text-2xl'}`} style={{ fontWeight: 300 }}>{info.model}</span>
          {[['Talles', info.sizes], ['Colores', info.colors]].map(([label, value]) => (
            <span key={label} className={`leading-snug ${small ? 'text-[11px]' : 'text-sm'}`}>
              <span className={`block font-semibold uppercase tracking-[0.16em] ${small ? 'text-[8px]' : 'text-[10px]'}`}>{label}</span>
              {value}
            </span>
          ))}
        </span>
      </span>
      {width > 0 && (
        <svg aria-hidden="true" width={width} height={height} className="pointer-events-none absolute left-0 top-0 overflow-visible">
          <path d={ink(outline, line, seed, true)} fill={BLUE} fillRule="evenodd" />
        </svg>
      )}
      {isNew && width > 0 && (
        <span className="pointer-events-none absolute h-0 w-0" style={{ right: corner, top: corner }}>
          <NewSticker className="-left-7 -top-7" />
        </span>
      )}
    </button>
  );
}
/** Fotos en recuadros, como en la galería original: tres por pantalla y deslizables. */
function Photos({ gallery, line, perPage }: { gallery: BalloonGallery; line: number; perPage: 3 | 4 }) {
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
    const padding = parseFloat(getComputedStyle(track).paddingLeft) || 0;
    track.scrollBy({ left: direction * (track.clientWidth - padding * 2 + gap), behavior: 'smooth' });
  };

  return (
    // De a 4, el grupo de fotos va un 20% más chico y las flechas se acercan con él.
    <div className={`relative ${perPage === 4 ? 'px-10 md:mx-auto md:w-[calc(80%+1.4rem)] md:px-14' : 'px-12 md:px-20'}`}>
      <CloudArrow direction={-1} disabled={edges.start} line={line} label={`Fotos anteriores de ${gallery.title}`} onClick={() => move(-1)} />
      <div ref={trackRef} onScroll={update} className="gallery-scroll -mx-7 -my-4 flex snap-x snap-mandatory scroll-px-7 gap-8 overflow-x-auto px-7 py-7" aria-label={`Galería de ${gallery.title}`}>
        {gallery.images.map((src, index) => (
          <div key={src} className={`relative flex-none snap-start ${perPage === 4 ? 'w-[calc((100%-2rem)/2)] md:w-[calc((100%-6rem)/4)]' : 'w-full md:w-[calc((100%-4rem)/3)]'}`}>
            <PhotoCard src={src} alt={`${gallery.title}, foto ${index + 1} de ${gallery.images.length}`} info={photoInfo(gallery.group, src, index)} line={line} seed={index + 1} isNew={NEW_PHOTOS.has(src)} />
          </div>
        ))}
      </div>
      <CloudArrow direction={1} disabled={edges.end} line={line} label={`Fotos siguientes de ${gallery.title}`} onClick={() => move(1)} />
    </div>
  );
}

/** Título de la sección dentro de una nube, alternando a izquierda y derecha. */
function TitleCloud({ gallery, right, line }: { gallery: BalloonGallery; right: boolean; line: number }) {
  return (
    <div className={`mb-2 flex items-end px-2 md:px-16 ${right ? 'flex-row-reverse' : ''}`}>
      <div className="relative w-[min(62%,23.8rem)] px-6 py-5 text-center md:px-10 md:py-7">
        <Cloud line={line} seed={right ? 4 : 2} />
        <div className="relative">
          {gallery.eyebrow && <span className="block text-[9px] font-bold uppercase tracking-[0.16em] text-brand-blue md:text-[11px]">{gallery.eyebrow}</span>}
          <h3 className="font-display text-sm leading-tight text-brand-blue md:text-xl" style={{ fontWeight: 300 }}>{gallery.title}</h3>
          <p className="sr-only">{gallery.description}</p>
        </div>
      </div>
      <div aria-hidden="true" className="relative mb-1 h-7 w-11 md:h-14 md:w-[101px]">
        <Cloud line={line} seed={5} />
      </div>
    </div>
  );
}

/** Versión sin nube: antetítulo en bold y título centrado con la tipografía del logotipo. */
function CenteredTitle({ gallery }: { gallery: BalloonGallery }) {
  return (
    <div className="mx-auto mb-3 max-w-[74%] py-4 text-center text-brand-blue md:max-w-[60%]">
      {gallery.eyebrow && <span className="mb-1 block text-[9px] font-bold uppercase tracking-[0.16em] md:text-[11px]">{gallery.eyebrow}</span>}
      <h3 className="font-brand text-lg leading-tight md:text-[27px]">{gallery.title}</h3>
      <p className="sr-only">{gallery.description}</p>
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
  { left: '3%', top: '8%', width: 161 },
  { left: '23%', top: '34%', width: 98 },
  { left: '70%', top: '2%', width: 182 },
  { left: '89%', top: '40%', width: 77 },
];
function Playground({ scale, line, launchRef }: { scale: number; line: number; launchRef: React.RefObject<HTMLSpanElement | null> }) {
  const still = useReducedMotion();
  const [groundRef, ground] = useSize<HTMLDivElement>();
  return (
    <div className="relative px-2">
      <div className="relative" style={{ height: 130 * scale }}>
        {SKY.map((cloud, i) => (
          <motion.div
            key={cloud.left}
           
            aria-hidden="true"
            className="absolute"
            style={{ left: cloud.left, top: cloud.top, width: cloud.width * scale, height: cloud.width * scale * 0.55 }}
            animate={still ? undefined : { x: [0, i % 2 ? -10 : 10, 0] }}
            transition={{ duration: 6 + i, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Cloud line={line} seed={i + 1} />
          </motion.div>
        ))}
      </div>
      <div className="flex flex-wrap items-end justify-center gap-x-1 sm:flex-nowrap">
        {KIDS.map((kid, i) => {
          if (!kid.src) return <span key="despegue" ref={launchRef} aria-hidden="true" className="block h-1" style={{ width: kid.width * scale }} />;
          const image = <img src={kid.src} alt={kid.alt} className="relative z-10 block h-auto" style={{ width: kid.width * scale }} />;
          if (!kid.onCloud) return <div key={kid.alt}>{image}</div>;
          // Los que juegan con las nubes flotan apoyados en una.
          return (
            <motion.div key={kid.alt} className="flex flex-col items-center" animate={still ? undefined : { y: [0, -10, 0] }} transition={{ duration: 3.5 + i * 0.3, repeat: Infinity, ease: 'easeInOut' }}>
              {image}
              <div aria-hidden="true" className="relative" style={{ width: kid.width * scale * 0.735, height: 70 * scale, marginTop: -6 * scale }}>
                <Cloud line={line} seed={i + 2} />
              </div>
            </motion.div>
          );
        })}
      </div>
      <div ref={groundRef} aria-hidden="true" className="h-4">
        <svg width={ground.width} height={16} className="block overflow-visible">
          <path d={ink([[4, 6], [ground.width * 0.2, 9], [ground.width * 0.45, 5], [ground.width * 0.7, 9], [ground.width - 4, 6]], line, 3)} fill={BLUE} />
        </svg>
      </div>
    </div>
  );
}
/** Centro del globo: en la vista centrada va corrido a la derecha, sin salirse. */
const balloonX = (width: number, scale: number, centered: boolean) =>
  centered ? Math.min(width * 0.9, width - (221.6 * scale) / 2 - 4) - 221.6 * scale * 0.25 : width * 0.75;

/** Cuánto sube el globo en la vista centrada: un 20% de su alto. */
const balloonRise = (scale: number, centered: boolean) => (centered ? 278.9 * scale * 0.2 : 0);

/** Curva suave que pasa por todos los puntos (como `d` de curvas Bézier). */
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
export default function BalloonCatalog({ galleries, centered = false }: { galleries: BalloonGallery[]; centered?: boolean }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const routeRef = useRef<SVGSVGElement>(null);
  const launchRef = useRef<HTMLSpanElement>(null);
  const [map, setMap] = useState({ width: 0, height: 0, route: '' });
  const still = useReducedMotion();

  const scale = artScale(map.width || 1300);
  const line = lineFor(scale);
  const balloon = { width: 221.6 * scale, height: 278.9 * scale };

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const measure = () => {
      const width = root.clientWidth;
      const base = root.getBoundingClientRect();
      const size = artScale(width);
      const points: Point[] = [[balloonX(width, size, centered), 276 * size - balloonRise(size, centered)]];

      (Array.from(root.querySelectorAll('[data-stop]')) as HTMLElement[]).forEach((stop, i) => {
        const row = stop.querySelector('[data-row]') as HTMLElement;
        const top = stop.getBoundingClientRect().top - base.top;
        const rowTop = row.getBoundingClientRect().top - base.top;
        const rowHeight = row.offsetHeight;
        // Cada tramo cruza hacia el lado contrario del anterior.
        const x = (f: number) => width * (i % 2 === 0 && i > 0 ? 1 - f : f);
        if (centered) {
          // El recorrido pasa por el margen a la altura de los títulos y nunca los cruza;
          // solo cambia de lado por detrás de las fotos.
          const side = width * (width < 640 ? 0.045 : 0.07);
          const margin = (right: boolean) => (right ? width - side : side);
          const right = i % 2 === 0;
          const titleTop = i === 0 ? rowTop - (row.previousElementSibling as HTMLElement).offsetHeight : top;
          points.push(
            [margin(right), i === 0 ? Math.max(titleTop, 330 * artScale(width)) : titleTop + 6],
            [margin(right), rowTop - 6],
            [width * (right ? 0.62 : 0.38), rowTop + rowHeight * 0.5],
          );
          if (i < galleries.length - 1) points.push([width * (right ? 0.34 : 0.66), rowTop + rowHeight * 0.8]);
          return;
        }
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
        points.push([x + width * 0.1, y - 420 * size], [x, y - 300 * size], [x, y - 150 * size], [x, y]);
      }
      const stroke = lineFor(size);
      const route = dashes(bezierPoints(smooth(points), 40), stroke * 5.5, stroke * 4)
        .map((part, i) => ink(part, stroke, i + 1))
        .join('');
      setMap({ width, height: root.offsetHeight, route });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(root);
    return () => observer.disconnect();
  }, [galleries.length, centered]);

  // El camino se va descubriendo a medida que se baja.
  useEffect(() => {
    const reveal = () => {
      const root = rootRef.current;
      const route = routeRef.current;
      if (!root || !route) return;
      // La punta va a media pantalla, para que se vea avanzar.
      const seen = window.innerHeight * 0.5 - root.getBoundingClientRect().top;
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
    <div className="relative left-1/2 mb-14 w-screen -translate-x-1/2 overflow-x-clip py-4 md:mb-20">
    <div ref={rootRef} className={`relative mx-auto ${centered ? 'max-w-[1520px]' : 'max-w-[960px]'}`}>
      <svg ref={routeRef} aria-hidden="true" width={map.width} height={map.height} className="pointer-events-none absolute left-0 top-0 transition-[clip-path] duration-700 ease-out">
        <path d={map.route} fill={RED} />
      </svg>

      <motion.img
        src={GLOBO}
        alt="Globo aerostático"
        className="absolute top-0 z-10 block h-auto"
        style={{ width: balloon.width, marginTop: -balloonRise(scale, centered), left: centered && map.width ? balloonX(map.width, scale, true) - balloon.width / 2 : `calc(75% - ${balloon.width / 2}px)` }}
        animate={still ? undefined : { y: [0, -9, 0], rotate: [-1.5, 1.5, -1.5] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      />

      {galleries.map((gallery, i) => (
        <section key={gallery.title} data-stop aria-label={gallery.title} className="relative pb-3" style={{ paddingTop: i === 0 ? balloon.height * (map.width < 640 ? 0.85 : centered ? 0.55 : 0.68) : 0 }}>
          {centered
            ? <CenteredTitle gallery={gallery} />
            : <TitleCloud gallery={gallery} right={i % 2 === 1} line={line} />}
          <div data-row className="relative">
            <Photos gallery={gallery} line={line} perPage={centered ? 4 : 3} />
          </div>
        </section>
      ))}

      <div className="relative">
        <Playground scale={scale} line={line} launchRef={launchRef} />
      </div>
    </div>
    </div>
  );
}
