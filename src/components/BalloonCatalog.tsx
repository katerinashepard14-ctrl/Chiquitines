import { useContent } from '../content';
import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';
import GLOBO from '../assets/illustrations/globo.svg';
import NINO_SALTANDO from '../assets/illustrations/nino-saltando.svg';
import NENA_RULOS from '../assets/illustrations/nena-de-rulos.svg';
import NENA_SENALANDO from '../assets/illustrations/nena-senalando.svg';
import BEBE_GATEANDO from '../assets/illustrations/bebe-gateando.svg';
import BEBE_CHUPETE from '../assets/illustrations/bebe-con-chupete.svg';
import { INK_UNITS, Point, bezierPoints, dashes, ink } from '../ink';
import { ProductCatalogItem } from '../types';
import { useSize } from './InkFrame';
import PhotoCard, { Photo } from './PhotoCard';
import Cloud from './Cloud';
import ProductModal from './ProductModal';

export type BalloonGallery = { group: string; eyebrow?: string; title: string; description: string; photos: Photo[] };
const BLUE = '#1D4999';
const RED = '#FF0000';

/**
 * Todos los dibujos comparten las unidades del vector original: con una sola escala
 * (px por unidad) personajes, globo, nubes, marcos y recorrido quedan con el mismo grosor.
 */
// `width` es el de la columna: desde 640 px los cinco chicos entran siempre en una sola fila.
const artScale = (width: number) => (width < 640 ? 0.46 : Math.min(0.72, (width - 40) / 1300));
const lineFor = (scale: number) => Math.max(1.8, scale * INK_UNITS);

function CloudArrow({ direction, disabled, line, label, onClick }: { direction: -1 | 1; disabled: boolean; line: number; label: string; onClick: () => void }) {
  const Icon = direction < 0 ? ChevronLeft : ChevronRight;
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      className={`absolute top-1/2 z-20 grid h-7 w-9 -translate-y-1/2 max-lg:top-[var(--photo-center,40%)] cursor-pointer place-items-center text-white transition hover:scale-110 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:scale-100 md:h-[34px] md:w-[45px] ${direction < 0 ? 'left-0' : 'right-0'}`}
    >
      <Cloud line={line} fill={BLUE} seed={direction + 3} />
      <Icon className="relative h-4 w-4 md:h-5 md:w-5" strokeWidth={3} />
    </button>
  );
}

/** Fotos en recuadros: cuatro por pantalla (dos en el celular) y deslizables. */
function Photos({ gallery, line, touch, onMore }: { gallery: BalloonGallery; line: number; touch?: boolean; onMore: (photo: Photo) => void }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });
  const count = gallery.photos.length;
  const arrivals = new Set(useContent().arrivals.map((photo) => photo.src));

  const update = () => {
    const track = trackRef.current;
    if (!track) return;
    setEdges({ start: track.scrollLeft < 4, end: track.scrollLeft + track.clientWidth > track.scrollWidth - 4 });
  };

  useEffect(() => {
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, [count]);

  // En celular las flechas van a media altura de las fotos, sin contar lo escrito debajo.
  useEffect(() => {
    const box = boxRef.current;
    const photo = box?.querySelector<HTMLElement>('.group');
    if (!box || !photo) return;
    const center = () => {
      const rect = photo.getBoundingClientRect();
      box.style.setProperty('--photo-center', `${rect.top + rect.height / 2 - box.getBoundingClientRect().top}px`);
    };
    const observer = new ResizeObserver(center);
    observer.observe(photo);
    center();
    return () => observer.disconnect();
  }, [count, touch]);

  const move = (direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    const padding = parseFloat(getComputedStyle(track).paddingLeft) || 0;
    track.scrollBy({ left: direction * (track.clientWidth - padding * 2 + gap), behavior: 'smooth' });
  };

  return (
    // El grupo de fotos va un 20% más chico que la columna y las flechas se acercan con él.
    <div ref={boxRef} className="relative px-9 md:mx-auto md:w-[calc(80%+1.4rem)] md:px-14 lg:max-w-[var(--photos,none)]">
      <CloudArrow direction={-1} disabled={edges.start} line={line} label={`Fotos anteriores de ${gallery.title}`} onClick={() => move(-1)} />
      <div ref={trackRef} onScroll={update} className={`gallery-scroll -mx-7 -my-4 flex snap-x snap-mandatory scroll-px-7 gap-3.5 md:gap-8 overflow-x-auto px-7 py-7 ${count <= 2 ? 'justify-center' : count <= 4 ? 'md:justify-center' : ''}`} aria-label={`Galería de ${gallery.title}`}>
        {gallery.photos.map((photo, index) => (
          <div key={photo.id ?? photo.src ?? photo.item.id} className="relative w-[calc((100%-0.875rem)/2)] flex-none snap-start md:w-[calc((100%-6rem)/4)]">
            <PhotoCard photo={photo} alt={`${gallery.title}, foto ${index + 1} de ${count}`} line={line} seed={index + 1} isNew={!!photo.src && arrivals.has(photo.src)} touch={touch} onMore={() => onMore(photo)} />
          </div>
        ))}
      </div>
      <CloudArrow direction={1} disabled={edges.end} line={line} label={`Fotos siguientes de ${gallery.title}`} onClick={() => move(1)} />
    </div>
  );
}
/** Antetítulo en bold y título centrado con la tipografía del logotipo. */
function CenteredTitle({ gallery }: { gallery: BalloonGallery }) {
  return (
    <div className="mx-auto max-w-[72%] pt-2 lg:mb-1 lg:max-w-[60%] lg:py-2 text-center text-brand-blue">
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
  // En celular quedan tres chicos, en una sola fila, para que no se apilen.
  const narrow = ground.width > 0 && ground.width < 640;
  const kids = narrow
    ? [KIDS[0], { ...KIDS[2], width: 60 }, KIDS[3], KIDS[4]]
    : KIDS;
  if (narrow) scale = Math.min(scale, (ground.width - 16) / 870);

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
      <div className="flex items-end justify-center gap-x-1">
        {kids.map((kid, i) => {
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
const NEXT_SECTIONS = [
  { href: '#marcas', label: 'Marcas' },
  { href: '#guia-talles', label: 'Probador de talles' },
  { href: '#ubicacion', label: 'Ubicación' },
  { href: '#contacto', label: 'Armá tu consulta' },
];

/** En escritorio, bajo los chicos: atajos a lo que sigue y una flecha para continuar bajando. */
function NextSections() {
  return (
    <nav aria-label="Secciones siguientes" className="hidden flex-col items-center gap-4 pt-8 lg:flex">
      <ul className="flex flex-wrap justify-center gap-2">
        {NEXT_SECTIONS.map(({ href, label }) => (
          <li key={href}>
            <a href={href} data-btn="line" className="block rounded-full border border-brand-blue-soft/30 bg-white px-5 py-2.5 text-sm font-extrabold uppercase tracking-wide text-[#6B5E53] transition-colors hover:bg-brand-sky hover:text-brand-blue">{label}</a>
          </li>
        ))}
      </ul>
      <a href="#marcas" aria-label="Seguir bajando" className="flex flex-col items-center text-brand-blue">
        <span className="font-brand text-xl">Seguí bajando</span>
        <ChevronDown className="h-9 w-9 animate-bounce motion-reduce:animate-none" strokeWidth={3} />
      </a>
    </nav>
  );
}

/** Centro del globo: corrido a la derecha, sin salirse. */
const balloonX = (width: number, scale: number) => Math.min(width * 0.9, width - (221.6 * scale) / 2 - 4) - 221.6 * scale * 0.25;

/** Cuánto sube el globo: un 20% de su alto. */
const balloonRise = (scale: number) => 278.9 * scale * 0.2;
/** Curva suave que pasa por todos los puntos (como `d` de curvas Bézier). */
function smooth(points: Point[]) {
  let d = `M${points[0][0]} ${points[0][1]}`;
  for (let i = 0; i < points.length - 1; i++) {
    const [a, b, c, e] = [points[Math.max(0, i - 1)], points[i], points[i + 1], points[Math.min(points.length - 1, i + 2)]];
    d += `C${b[0] + (c[0] - a[0]) / 6} ${b[1] + (c[1] - a[1]) / 6} ${c[0] - (e[0] - b[0]) / 6} ${c[1] - (e[1] - b[1]) / 6} ${c[0]} ${c[1]}`;
  }
  return d;
}

/** Curva que entra y sale en vertical de cada punto, así nunca se desborda hacia los costados. */
function upright(points: Point[]) {
  let d = `M${points[0][0]} ${points[0][1]}`;
  for (let i = 1; i < points.length; i++) {
    const [[ax, ay], [bx, by]] = [points[i - 1], points[i]];
    d += `C${ax} ${(ay + by) / 2} ${bx} ${(ay + by) / 2} ${bx} ${by}`;
  }
  return d;
}

/** Pantallas del catálogo en escritorio: la primera tanda abre sola y las demás entran de a dos. */
function slotFor(index: number, count: number) {
  if (index === 0) return 'first';
  if (index % 2 === 0) return 'bottom';
  return index === count - 1 ? 'single' : 'top';
}

/**
 * Catálogo en globo: el globo arriba, su recorrido en línea de puntos roja (como en un mapa)
 * que se va descubriendo al bajar, y al final el paisaje desde donde despegó.
 */
export default function BalloonCatalog({ galleries, album, touch, onConsult }: { galleries: BalloonGallery[]; album: Photo[]; touch?: boolean; onConsult: (item: ProductCatalogItem) => void }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const routeRef = useRef<SVGSVGElement>(null);
  const launchRef = useRef<HTMLSpanElement>(null);
  const [map, setMap] = useState({ width: 0, height: 0, route: '' });
  const [selected, setSelected] = useState(null as Photo | null);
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
      // Con la página escalada, las medidas en pantalla se devuelven a las del dibujo.
      const zoom = base.width / root.offsetWidth || 1;
      const size = artScale(width);
      const points: Point[] = [[balloonX(width, size), 276 * size - balloonRise(size)]];

      // En celular el recorrido va por el margen, junto a títulos y descripciones, y solo
      // cambia de lado por detrás de las fotos, para no cruzar ningún texto.
      const phone = window.innerWidth < 1024;
      const stops = Array.from(root.querySelectorAll('[data-stop]')) as HTMLElement[];

      (phone ? [] : stops).forEach((stop, i) => {
        const row = stop.querySelector('[data-row]') as HTMLElement;
        const top = (stop.getBoundingClientRect().top - base.top) / zoom;
        const rowTop = (row.getBoundingClientRect().top - base.top) / zoom;
        const rowHeight = row.offsetHeight;
        // El recorrido pasa por el margen a la altura de los títulos y nunca los cruza;
        // solo cambia de lado por detrás de las fotos.
        const side = width * (width < 640 ? 0.045 : 0.07);
        const right = i % 2 === 0;
        const margin = right ? width - side : side;
        const titleTop = i === 0 ? rowTop - (row.previousElementSibling as HTMLElement).offsetHeight : top;
        points.push(
          [margin, i === 0 ? Math.max(titleTop, 330 * size) : titleTop + 6],
          [margin, rowTop - 6],
          [width * (right ? 0.62 : 0.38), rowTop + rowHeight * 0.5],
        );
        if (i < galleries.length - 1) points.push([width * (right ? 0.34 : 0.66), rowTop + rowHeight * 0.8]);
      });

      if (phone) {
        const edge = Math.max(10, width * 0.032);
        let margin = width - edge;
        stops.forEach((stop, i) => {
          const row = stop.querySelector('[data-row]') as HTMLElement;
          const photo = row.querySelector('.group') as HTMLElement | null;
          if (!photo) return;
          const rect = photo.getBoundingClientRect();
          const photoTop = rect.top - base.top;
          const title = (row.previousElementSibling as HTMLElement).getBoundingClientRect();
          points.push([margin, title.top - base.top + (i === 0 ? -14 : 6)], [margin, photoTop + rect.height * 0.15]);
          margin = width - margin;
          points.push([margin, photoTop + rect.height * 0.85], [margin, stop.getBoundingClientRect().bottom - base.top]);
        });
      }

      const launch = launchRef.current?.getBoundingClientRect();
      if (launch && phone) {
        const x = launch.left - base.left + launch.width / 2;
        const y = launch.top - base.top;
        const tail = (root.querySelector('[data-tail]') as HTMLElement).getBoundingClientRect().top - base.top;
        points.push([x, tail + 130 * size], [x, y]);
      } else if (launch) {
        const x = (launch.left - base.left + launch.width / 2) / zoom;
        const y = (launch.top - base.top) / zoom;
        // Baja derecho por el hueco entre los chicos, sin pasarles por encima.
        points.push([x + width * 0.1, y - 420 * size], [x, y - 300 * size], [x, y - 150 * size], [x, y]);
      }
      const stroke = lineFor(size);
      const route = dashes(bezierPoints(phone ? upright(points) : smooth(points), 40), stroke * 5.5, stroke * 4)
        .map((part, i) => ink(part, stroke, i + 1))
        .join('');
      setMap({ width, height: root.offsetHeight, route });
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
      // La punta va a media pantalla, para que se vea avanzar.
      const rect = root.getBoundingClientRect();
      // Con la ilustración de los chicos ya en pantalla, el recorrido se completa.
      const tail = root.querySelector('[data-tail]') as HTMLElement;
      const arrived = tail.getBoundingClientRect().top < window.innerHeight * 0.4;
      const seen = arrived ? root.offsetHeight : (window.innerHeight * 0.5 - rect.top) / (rect.width / root.offsetWidth || 1);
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
    <div className="relative w-full overflow-x-clip">
      <div ref={rootRef} className="relative mx-auto max-w-[1520px]">
        <svg ref={routeRef} aria-hidden="true" width={map.width} height={map.height} className="pointer-events-none absolute left-0 top-0 transition-[clip-path] duration-700 ease-out">
          <path d={map.route} fill={RED} />
        </svg>

        <motion.img
          src={GLOBO}
          alt="Globo aerostático"
          className="absolute top-0 z-10 block h-auto"
          style={{ width: balloon.width, marginTop: -balloonRise(scale), left: balloonX(map.width || 1300, scale) - balloon.width / 2 }}
          animate={still ? undefined : { y: [0, -9, 0], rotate: [-1.5, 1.5, -1.5] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        />

        {galleries.map((gallery, i) => (
          <section key={gallery.group} data-stop data-slot={slotFor(i, galleries.length)} aria-label={gallery.title} className="catalog-stop relative pb-3 max-lg:pb-8" style={{ paddingTop: i === 0 ? balloon.height * (map.width < 640 ? 1 : 0.55) : 0 }}>
            <CenteredTitle gallery={gallery} />
            <div data-row className="relative">
              <Photos gallery={gallery} line={line} touch={touch} onMore={setSelected} />
            </div>
          </section>
        ))}

        <div data-tail className="relative">
          <Playground scale={scale} line={line} launchRef={launchRef} />
          <NextSections />
        </div>
      </div>

      {selected && (
        <ProductModal
          photo={selected}
          photos={album.filter((other) => other.src && other.item.id === selected.item.id)}
          onClose={() => setSelected(null)}
          onConsult={(item) => {
            setSelected(null);
            // Primero se cierra la ventana y después se baja al formulario.
            setTimeout(() => onConsult(item), 0);
          }}
        />
      )}
    </div>
  );
}
