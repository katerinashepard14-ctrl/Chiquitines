import React, { useEffect, useState } from 'react';
import { PenLine } from 'lucide-react';

/**
 * Botones con contorno irregular, como el trazo del logotipo.
 * Se aplica a todo elemento con el atributo data-btn:
 *   "fill"       botón relleno (alcanza con recortar el contorno)
 *   "line"       botón claro, se le dibuja el marco en azul
 *   "line-light" botón sobre fondo oscuro, marco en blanco
 *
 * Y a los cortes entre secciones, con la misma ondulación, mediante data-edge:
 *   "top"  borde superior de una sección
 *   "hang" franja que cuelga debajo de la barra de navegación
 * Con data-line se traza además la línea en azul, para cortes entre fondos claros.
 */
const STORAGE_KEY = 'chiquitines-botones';
const LINE_COLORS: Record<string, string> = { line: '#1D4999', 'line-light': '#FFFFFF' };

const AMP = 0.98;

/** Corte entre secciones: la misma onda de los botones, en línea horizontal. */
function edgePath(width: number, height: number, kind: string) {
  const wave = (x: number) => AMP * (0.65 * Math.sin((x / 32) * Math.PI * 2) + 0.35 * Math.sin((x / 14) * Math.PI * 2 + 2.7));
  const base = kind === 'hang' ? height / 2 : AMP;
  const points: string[] = [];
  for (let x = 0; x < width + 3; x += 3) points.push(`${Math.min(x, width)} ${(base + wave(x)).toFixed(1)}`);

  const line = `M${points.join('L')}`;
  const area = kind === 'hang'
    ? `M0 0L${width} 0L${[...points].reverse().join('L')}Z`
    : `${line}L${width} ${height}L0 ${height}Z`;
  return { line, area };
}

/** Traza el recorrido como fondo del elemento (el recorte deja visible la mitad interior). */
function stroke(el: HTMLElement, path: string, width: number, height: number, color: string) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><path d="${path}" fill="none" stroke="${color}" stroke-width="3.4"/></svg>`;
  el.style.backgroundImage = `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
  el.style.backgroundOrigin = 'border-box';
  el.style.backgroundRepeat = 'no-repeat';
}

/** Contorno de un rectángulo redondeado con una ondulación suave y estable. */
function wobblyPath(width: number, height: number, radius: number, seed: number) {
  const amp = AMP;
  const w = width - amp * 2;
  const h = height - amp * 2;
  const r = Math.max(4, Math.min(radius, w / 2, h / 2));
  const arc = (Math.PI / 2) * r;
  const lengths = [w - 2 * r, arc, h - 2 * r, arc, w - 2 * r, arc, h - 2 * r, arc];
  const total = lengths.reduce((a, b) => a + b, 0);
  const steps = Math.max(36, Math.round(total / 3));
  const waves = (len: number) => Math.max(1, Math.round(total / len));
  const w1 = waves(32);
  const w2 = waves(14);
  const points: string[] = [];

  for (let i = 0; i < steps; i++) {
    const t = (i / steps) * total;
    let d = t;
    let part = 0;
    while (part < 7 && d > lengths[part]) d -= lengths[part++];

    // Punto sobre el contorno y su normal hacia afuera
    let x = 0, y = 0, nx = 0, ny = 0;
    if (part % 2 === 0) {
      if (part === 0) { x = r + d; y = 0; ny = -1; }
      if (part === 2) { x = w; y = r + d; nx = 1; }
      if (part === 4) { x = w - r - d; y = h; ny = 1; }
      if (part === 6) { x = 0; y = h - r - d; nx = -1; }
    } else {
      const corner = (part - 1) / 2;
      const angle = -Math.PI / 2 + corner * (Math.PI / 2) + d / r;
      const cx = corner === 0 || corner === 1 ? w - r : r;
      const cy = corner === 1 || corner === 2 ? h - r : r;
      nx = Math.cos(angle);
      ny = Math.sin(angle);
      x = cx + r * nx;
      y = cy + r * ny;
    }

    const phase = (t / total) * Math.PI * 2;
    const offset = amp * (0.65 * Math.sin(phase * w1 + seed) + 0.35 * Math.sin(phase * w2 + seed * 2.7));
    points.push(`${(x + amp + nx * offset).toFixed(1)} ${(y + amp + ny * offset).toFixed(1)}`);
  }

  return `M${points.join('L')}Z`;
}

function draw(el: HTMLElement) {
  const { offsetWidth: width, offsetHeight: height } = el;
  if (!width || !height) return;
  if (el.dataset.edge) {
    const { line, area } = edgePath(width, height, el.dataset.edge);
    el.style.clipPath = `path('${area}')`;
    if (el.hasAttribute('data-line')) stroke(el, line, width, 6, LINE_COLORS.line);
    return;
  }
  const seed = [...(el.textContent || el.getAttribute('aria-label') || '')].reduce((a, c) => a + c.charCodeAt(0), 0) % 97;
  const radius = parseFloat(getComputedStyle(el).borderTopLeftRadius) || 8;
  const path = wobblyPath(width, height, radius, seed);
  el.style.clipPath = `path('${path}')`;

  const color = LINE_COLORS[el.dataset.btn ?? ''];
  if (color) {
    stroke(el, path, width, height, color);
  } else {
    el.style.backgroundImage = '';
  }
}

function clear(el: HTMLElement) {
  el.style.clipPath = '';
  el.style.backgroundImage = '';
  el.style.backgroundOrigin = '';
  el.style.backgroundRepeat = '';
}

function readPreference() {
  try {
    return localStorage.getItem(STORAGE_KEY) !== 'clasicos';
  } catch {
    return true;
  }
}

export default function HandDrawnButtons() {
  const [enabled, setEnabled] = useState(readPreference);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, enabled ? 'dibujados' : 'clasicos');
    } catch {
      /* sin almacenamiento: la elección dura mientras la página esté abierta */
    }
    if (!enabled) return;

    document.documentElement.classList.add('hand-buttons');
    const watched = new Set<HTMLElement>();
    const resize = new ResizeObserver((entries) => entries.forEach((entry) => draw(entry.target as HTMLElement)));

    const scan = () => {
      document.querySelectorAll<HTMLElement>('[data-btn], [data-edge]').forEach((el) => {
        if (watched.has(el)) return;
        watched.add(el);
        resize.observe(el, { box: 'border-box' });
        draw(el);
      });
    };

    const mutations = new MutationObserver((records) => {
      records.forEach((record) => {
        if (record.type !== 'attributes') return;
        const el = record.target as HTMLElement;
        if (el.dataset.btn) draw(el);
        else clear(el);
      });
      scan();
    });

    scan();
    mutations.observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['data-btn'] });
    document.fonts?.ready.then(() => watched.forEach(draw));

    return () => {
      mutations.disconnect();
      resize.disconnect();
      watched.forEach(clear);
      document.documentElement.classList.remove('hand-buttons');
    };
  }, [enabled]);

  // El interruptor se esconde al llegar a la barra inferior, para no tapar la firma.
  const [atFooter, setAtFooter] = useState(false);
  useEffect(() => {
    const footer = document.querySelector('footer');
    if (!footer) return;
    const observer = new IntersectionObserver(([entry]) => setAtFooter(entry.intersectionRatio > 0.8), { threshold: [0, 0.8, 1] });
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  return (
    <button
      type="button"
      data-btn="fill"
      aria-pressed={enabled}
      onClick={() => setEnabled(!enabled)}
      className={`${atFooter ? 'invisible' : ''} fixed bottom-4 right-4 z-40 hidden lg:inline-flex cursor-pointer items-center gap-2 rounded-full bg-brand-blue px-4 py-2.5 text-xs font-bold text-white shadow-lg ring-1 ring-white/50 hover:bg-[#163A7A]`}
    >
      <PenLine className="h-4 w-4" />
      {enabled ? 'Botones: dibujados' : 'Botones: clásicos'}
    </button>
  );
}
