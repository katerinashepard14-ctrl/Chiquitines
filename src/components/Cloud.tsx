import React, { useId } from 'react';
import { PAPER, PAPER_SIZE, Point, bezierPoints, ink } from '../ink';
import { useSize } from './InkFrame';

const BLUE = '#1D4999';
const SHEET = '#F6F8FD'; // color del papel de fondo
const CLOUD =
  'M38 92C15 95 2 77 14 62C0 47 11 27 36 32C39 11 69 2 88 18C105 1 141 4 150 26C176 18 199 35 188 56C203 72 189 96 162 90C151 106 119 109 104 96C87 110 52 108 38 92Z';
const CLOUD_POINTS = bezierPoints(CLOUD).slice(0, -1);

/** Nube de papel con el marco azul (el papel es azul solo en las flechas). */
export default function Cloud({ line, fill = SHEET, seed = 1 }: { line: number; fill?: string; seed?: number }) {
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
