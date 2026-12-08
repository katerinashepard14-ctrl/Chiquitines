import React, { useEffect, useRef, useState } from 'react';
import { ink, roundedRect } from '../ink';

/** Tamaño en px de un elemento, para dibujar el trazo a escala real. */
export function useSize<T extends HTMLElement>() {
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

/** Contorno irregular de una tarjeta: devuelve el recorte y el trazo azul. */
export function inkFrame(width: number, height: number, line: number, seed: number) {
  const radius = Math.min(28, width * 0.09);
  const outline = width > 0 ? roundedRect(line, line, width - line * 2, height - line * 2, radius) : [];
  const clip = outline.length ? `path('M${outline.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L')}Z')` : undefined;
  return { radius, clip, path: outline.length ? ink(outline, line, seed, true) : '' };
}

/** Tarjeta con el mismo marco irregular de las fotos del catálogo. */
export function InkCard({ children, className = '', seed = 1, line = 2.6, color = '#1D4999' }: { children?: React.ReactNode; className?: string; seed?: number; line?: number; color?: string }) {
  const [ref, { width, height }] = useSize<HTMLDivElement>();
  const frame = inkFrame(width, height, line, seed);
  return (
    <div ref={ref} className={`relative flex ${className}`}>
      <div className="flex w-full flex-col" style={{ clipPath: frame.clip }}>{children}</div>
      {width > 0 && (
        <svg aria-hidden="true" width={width} height={height} className="pointer-events-none absolute left-0 top-0 overflow-visible">
          <path d={frame.path} fill={color} fillRule="evenodd" />
        </svg>
      )}
    </div>
  );
}