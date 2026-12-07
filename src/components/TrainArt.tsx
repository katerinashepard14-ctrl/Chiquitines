import React from 'react';
import { motion } from 'motion/react';

/*
 * Tren de la marca redibujado como trazo (siguiendo la ilustración "Tren") para poder
 * afinar la línea, girar las ruedas y ajustar las proporciones a cada pantalla.
 * El giro llega por variables CSS: --spin (ruedas) y --rod-x / --rod-y (biela).
 */
export const BLUE = '#1D4999';
const RED = '#FF0000';

type Point = [number, number];

/** Une los puntos con una línea apenas temblorosa, como dibujada a mano. */
function sketch(points: Point[], amp: number, closed = true) {
  const all = closed ? [...points, points[0]] : points;
  let d = `M${all[0][0]} ${all[0][1]}`;
  let travelled = 0;
  for (let i = 1; i < all.length; i++) {
    const [x1, y1] = all[i - 1];
    const [x2, y2] = all[i];
    const length = Math.hypot(x2 - x1, y2 - y1);
    const steps = Math.max(1, Math.round(length / (amp * 9)));
    for (let s = 1; s <= steps; s++) {
      const t = s / steps;
      travelled += length / steps;
      const wave = s === steps ? 0 : amp * (0.65 * Math.sin(travelled / (amp * 7)) + 0.35 * Math.sin(travelled / (amp * 3.1) + 2.7));
      const x = x1 + (x2 - x1) * t - ((y2 - y1) / length) * wave;
      const y = y1 + (y2 - y1) * t + ((x2 - x1) / length) * wave;
      d += `L${x.toFixed(1)} ${y.toFixed(1)}`;
    }
  }
  return closed ? `${d}Z` : d;
}

/** Rectángulo con las esquinas redondeadas, como lista de puntos. */
function rounded(x: number, y: number, w: number, h: number, top: number, bottom = top): Point[] {
  const corner = (cx: number, cy: number, r: number, from: number): Point[] =>
    [0, 30, 60, 90].map((a) => {
      const rad = ((from + a) * Math.PI) / 180;
      return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)];
    });
  return [
    ...corner(x + w - top, y + top, top, -90),
    ...corner(x + w - bottom, y + h - bottom, bottom, 0),
    ...corner(x + bottom, y + h - bottom, bottom, 90),
    ...corner(x + top, y + top, top, 180),
  ];
}

/** Círculo apenas irregular, como el de la ilustración. */
function circle(r: number, phase = 1) {
  const points = Array.from({ length: 40 }, (_, i) => {
    const a = (i / 40) * 2 * Math.PI;
    const k = r * (1 + 0.025 * Math.sin(3 * a + phase) + 0.015 * Math.sin(7 * a + phase));
    return `${(k * Math.cos(a)).toFixed(2)} ${(k * Math.sin(a)).toFixed(2)}`;
  });
  return `M${points.join('L')}Z`;
}

/**
 * Ruedas con el formato del manual: llanta y aro interior; la grande de la locomotora suma el centro.
 * El aro va apenas corrido del eje para que se note el giro.
 */
function Wheel({ cx, cy, r, stroke, rings }: { cx: number; cy: number; r: number; stroke: number; rings: number[] }) {
  return (
    <g transform={`translate(${cx} ${cy})`}>
      <g style={{ transform: 'rotate(var(--spin, 0rad))' }} fill="none" stroke={BLUE} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round">
        <path d={circle(r)} fill="#fff" />
        {rings.map((ring, i) => (
          <path key={ring} d={circle(r * ring, 2.5 + i)} transform={`translate(${r * 0.035} 0)`} strokeWidth={stroke * 1.15} />
        ))}
      </g>
    </g>
  );
}
/** Medidas de un vagón en píxeles: las usan el dibujo y las fotos. */
export function wagonLayout(width: number, height: number) {
  const stroke = Math.max(2.2, Math.min(7, height * 0.01));
  const gap = width * 0.03;
  const r = Math.min(width * 0.14, height * 0.075);
  const wheelY = height - stroke - r;
  const wheelTop = wheelY - r;
  const roof = height * 0.075;
  const band = Math.max(height * 0.2, 36);
  const line = wheelTop - band;
  const windowY = roof + height * 0.03;
  const windowHeight = line - windowY - height * 0.025;
  // La foto es siempre vertical; el ancho que sobra queda como margen hasta el borde del vagón.
  const windowWidth = Math.min(width - (gap + width * 0.065) * 2, windowHeight * 0.78);
  const windowX = (width - windowWidth) / 2;
  return {
    stroke, gap, r, wheelY, wheelTop, roof, line, band,
    bottom: wheelY - r * 0.1,
    coupler: wheelY - r * 0.65,
    window: { left: windowX, top: windowY, width: windowWidth, height: windowHeight, radius: Math.min(windowWidth, height) * 0.07 },
  };
}
/** `link` es el tramo de enganche entre un vagón y el siguiente. */
export function WagonArt({ width, height, link }: { width: number; height: number; link: number }) {
  const { stroke, gap, r, wheelY, roof, line, bottom, coupler, window: win } = wagonLayout(width, height);
  const amp = stroke * 0.35;
  const top = stroke;
  // La carrocería rodea la ventana (que queda hueca para que se vea la foto).
  const body = sketch(rounded(gap, roof, width - gap * 2, bottom - roof, 3, r * 0.4), amp);
  const frame = sketch(rounded(win.left, win.top, win.width, win.height, win.radius), amp);

  return (
    <svg aria-hidden="true" width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="pointer-events-none absolute left-0 top-0 z-10 overflow-visible">
      <g stroke={BLUE} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" fill="none">
        {/* Enganches: se continúan con los del vagón vecino, así el tren va siempre unido. */}
        <path d={`M${-link / 2} ${coupler}H${gap}M${width - gap} ${coupler}H${width + link / 2}`} strokeWidth={stroke * 1.8} />
        <rect x={width + link / 2 - stroke * 1.6} y={coupler - stroke * 2.6} width={stroke * 3.2} height={stroke * 5.2} rx={stroke} fill="#fff" />
        <path d={`${body}${frame}`} fill="#fff" fillRule="evenodd" />
        <path d={sketch(rounded(gap * 0.45, top, width - gap * 0.9, roof - top, (roof - top) * 0.75, 3), amp)} fill={RED} />
        <path d={sketch([[gap, line], [width - gap, line]], amp, false)} />
      </g>
      <Wheel cx={gap + r * 1.3} cy={wheelY} r={r} stroke={stroke} rings={[0.42]} />
      <Wheel cx={width - gap - r * 1.3} cy={wheelY} r={r} stroke={stroke} rings={[0.42]} />
    </svg>
  );
}

// La locomotora se dibuja en las coordenadas de la ilustración original.
const LOCO_VIEW = { x: 50, y: 270, width: 1060, height: 800 };
const GROUND = 1066;

export function locoSize(wagonHeight: number, stroke: number) {
  const scale = wagonHeight / (GROUND - 405);
  return { width: LOCO_VIEW.width * scale, height: LOCO_VIEW.height * scale, stroke: stroke / scale };
}

export function LocoArt({ wagonWidth, wagonHeight, smoking }: { wagonWidth: number; wagonHeight: number; smoking: boolean }) {
  const wagon = wagonLayout(wagonWidth, wagonHeight);
  const { width, height, stroke } = locoSize(wagonHeight, wagon.stroke);
  // El enganche sale a la misma altura que el de los vagones.
  const coupler = GROUND - ((wagonHeight - wagon.coupler) * (GROUND - 405)) / wagonHeight;
  const amp = stroke * 0.35;
  const puff = 'M-52 20C-70 -4 -44 -30 -22 -20C-22 -52 30 -58 36 -24C62 -34 78 6 46 20C28 40 -30 38 -52 20Z';

  return (
    <svg aria-hidden="true" width={width} height={height} viewBox={`${LOCO_VIEW.x} ${LOCO_VIEW.y} ${LOCO_VIEW.width} ${LOCO_VIEW.height}`} className="pointer-events-none absolute bottom-0 right-0 overflow-visible">
      <g stroke={BLUE} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" fill="#fff">
        <path d={sketch([[255, 842], [992, 842], [992, 935], [255, 935]], amp)} />
        {/* Trompa y caldera */}
        <path d={sketch([[250, 607], [692, 603], [692, 842], [250, 842], [196, 800], [172, 725], [192, 650]], amp)} />
        <path d={sketch([[252, 610], [238, 725], [252, 838]], amp, false)} fill="none" />
        <path d={sketch([[466, 608], [452, 725], [466, 838]], amp, false)} fill="none" />
        {/* Chimenea y cúpula */}
        <path d={sketch([[322, 604], [320, 502], [292, 435], [448, 435], [408, 502], [412, 604]], amp)} />
        <path d={sketch([[280, 402], [455, 402], [452, 437], [284, 437]], amp)} />
        <path d="M509 602C509 520 581 520 581 602Z" fill={RED} />
        {/* Cabina */}
        <path d={sketch([[690, 462], [1002, 462], [998, 936], [692, 936]], amp)} />
        <path d={sketch([[668, 420], [840, 408], [1026, 418], [1028, 462], [668, 462]], amp)} fill={RED} />
        <path d={sketch(rounded(735, 488, 222, 172, 16), amp)} />
        <path d="M762 575C780 565 825 620 815 640C790 650 745 595 762 575ZM788 622L748 658M925 524C895 535 892 600 880 655" fill="none" />
        <path d="M900 692H938" fill="none" />
        {/* Miriñaque */}
        <path d={sketch([[190, 845], [262, 845], [258, 1005], [70, 1008]], amp)} />
        <path d="M205 862L112 1002M228 866L165 1002M246 870L215 1002" fill="none" />
        {/* Enganche con el primer vagón */}
        <path d={`M996 ${coupler}H${LOCO_VIEW.x + LOCO_VIEW.width}`} fill="none" strokeWidth={stroke * 2} />
      </g>
      <Wheel cx={362} cy={GROUND - 90} r={90} stroke={stroke} rings={[0.5]} />
      <Wheel cx={566} cy={GROUND - 90} r={90} stroke={stroke} rings={[0.5]} />
      <Wheel cx={832} cy={GROUND - 137} r={137} stroke={stroke} rings={[0.54, 0.18]} />
      <path d="M362 976H566" stroke={BLUE} strokeWidth={stroke * 2.4} strokeLinecap="round" style={{ transform: 'translate(var(--rod-x, 0px), var(--rod-y, 0px))' }} />
      {smoking && [0, 1, 2].map((i) => (
        <motion.path
          key={i}
          d={puff}
          fill="#fff"
          stroke={BLUE}
          strokeWidth={stroke}
          initial={{ x: 366, y: 385, scale: 0.3, opacity: 0 }}
          animate={{ x: [366, 480, 650], y: [385, 345, 340], scale: [0.3, 0.7, 0.85], opacity: [0, 1, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.5, ease: 'easeOut' }}
        />
      ))}
    </svg>
  );
}

/** Vía fija que cruza toda la pantalla. */
export function Floor({ width, stroke }: { width: number; stroke: number }) {
  return (
    <svg aria-hidden="true" width={width} height={stroke * 3} className="pointer-events-none absolute bottom-0 left-0 z-20 overflow-visible">
      <path d={sketch([[0, stroke * 2], [width, stroke * 2]], stroke * 0.35, false)} fill="none" stroke={BLUE} strokeWidth={stroke} strokeLinecap="round" />
    </svg>
  );
}
