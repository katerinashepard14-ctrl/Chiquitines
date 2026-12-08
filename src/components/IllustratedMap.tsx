import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import GLOBO from '../assets/illustrations/globo-relleno.svg';
import NENA_SENALANDO from '../assets/illustrations/nena-senalando.svg';
import MARIPOSA from '../assets/illustrations/mariposa-relleno.svg';
import { PAPER, PAPER_SIZE, Point, bezierPoints, dashes, ink, roundedRect } from '../ink';

const BLUE = '#1D4999';
const RED = '#FF0000';
const LINE = 3;

const stroke = (points: Point[], seed: number, closed = false, width = LINE) => ink(points, width, seed, closed);
const CLOUD = bezierPoints('M38 92C15 95 2 77 14 62C0 47 11 27 36 32C39 11 69 2 88 18C105 1 141 4 150 26C176 18 199 35 188 56C203 72 189 96 162 90C151 106 119 109 104 96C87 110 52 108 38 92Z').slice(0, -1);
const cloud = (x: number, y: number, size: number): Point[] => CLOUD.map(([px, py]) => [x + px * size, y + py * size]);

// Manzanas alrededor de Mitre, entre Córdoba (arriba) y Rioja (abajo).
const BLOCKS: [number, number, number, number][] = [
  [-30, -30, 270, 110], [360, -30, 270, 110],
  [-30, 150, 270, 170], [360, 150, 270, 170],
  [-30, 390, 270, 100], [360, 390, 270, 100],
];

/** Casitas simples para dar escala a las manzanas. */
function house(x: number, y: number, w: number, h: number, seed: number) {
  return [
    stroke([[x, y + h], [x, y + h * 0.4], [x + w / 2, y], [x + w, y + h * 0.4], [x + w, y + h]], seed),
    stroke([[x - 4, y + h], [x + w + 4, y + h]], seed + 1),
    stroke([[x + w * 0.38, y + h], [x + w * 0.38, y + h * 0.65], [x + w * 0.62, y + h * 0.65], [x + w * 0.62, y + h]], seed + 2),
  ].join('');
}

/**
 * Mapa dibujado con el mismo trazo de las ilustraciones: calles, recorrido punteado rojo
 * y el globo marcando el local. Es esquemático; el botón "Ver mapa" abre el real.
 */
export default function IllustratedMap({ className = '', character = true }: { className?: string; character?: boolean }) {
  const still = useReducedMotion();
  const route = dashes(bezierPoints('M60 355C140 355 250 360 300 350C305 320 300 290 300 262C300 245 320 235 345 235', 30), 14, 11);
  return (
    <div className={`relative aspect-[3/2] w-full ${className}`}>
      <svg viewBox="0 0 600 440" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" role="img" aria-label="Mapa ilustrado: Chiquitines en calle Mitre 830, entre Córdoba y Rioja, Rosario">
        <defs>
          <pattern id="mapa-papel" patternUnits="userSpaceOnUse" width={PAPER_SIZE} height={PAPER_SIZE}>
            <image href={PAPER} width={PAPER_SIZE} height={PAPER_SIZE} />
          </pattern>
        </defs>
        <rect width="600" height="440" fill="#FFFFFF" />
        {BLOCKS.map(([x, y, w, h], i) => {
          const outline = roundedRect(x, y, w, h, 24);
          return (
            <g key={i}>
              <path d={`M${outline.map((p) => p.join(' ')).join('L')}Z`} fill="#E3EBF7" />
              <path d={stroke(outline, i + 2, true)} fill={BLUE} fillRule="evenodd" />
            </g>
          );
        })}
        <rect width="600" height="440" fill="url(#mapa-papel)" opacity="0.7" />
        <path d={house(40, 190, 52, 56, 3) + house(108, 205, 44, 42, 7) + house(494, 175, 54, 58, 11) + house(60, 12, 42, 40, 15) + house(520, 8, 40, 44, 19) + house(120, 398, 40, 38, 23)} fill={BLUE} />
        {[cloud(150, 265, 0.34), cloud(466, 262, 0.4), cloud(440, 14, 0.3)].map((points, i) => (
          <g key={i}>
            <path d={`M${points.map((p) => p.join(' ')).join('L')}Z`} fill="#FFFFFF" />
            <path d={stroke(points, i + 4, true)} fill={BLUE} fillRule="evenodd" />
          </g>
        ))}
        {route.map((part, i) => <path key={i} d={stroke(part, i + 1, false, 4)} fill={RED} />)}
        {/* El local */}
        <circle cx="362" cy="235" r="9" fill={RED} />
        <path d={stroke(roundedRect(338, 211, 48, 48, 22), 9, true)} fill={BLUE} fillRule="evenodd" />
        <g className="font-brand" fill={BLUE} textAnchor="middle">
          <text x="150" y="124" fontSize="26">Córdoba</text>
          <text x="445" y="364" fontSize="26">Rioja</text>
          <text transform="translate(309 112) rotate(-90)" fontSize="26">Mitre</text>
        </g>
      </svg>
      <motion.img src={GLOBO} alt="" aria-hidden="true" className="absolute left-[56%] top-[12%] w-[13%]" animate={still ? undefined : { y: [0, -8, 0], rotate: [-2, 2, -2] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }} />
      <p className="absolute left-[58%] top-[60%] rounded-2xl border-2 border-brand-blue bg-white px-1.5 py-0.5 text-center font-brand text-[11px] leading-tight text-brand-blue shadow-md md:px-3 md:py-1 md:text-lg">
        Chiquitines<span className="block font-sans text-[7px] font-bold uppercase tracking-widest md:text-[10px]">Local 10</span>
      </p>
      <img src={MARIPOSA} alt="" aria-hidden="true" className="absolute left-[4%] top-[5%] w-[9%]" />
      {character && <img src={NENA_SENALANDO} alt="" aria-hidden="true" className="absolute bottom-[1%] right-[2%] w-[17%]" />}
    </div>
  );
}