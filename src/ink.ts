/*
 * Trazo "a tinta" como el de las ilustraciones de marca: una cinta rellena, con el borde
 * tembloroso y el grosor apenas variable, en lugar de un borde parejo de vector.
 */
export type Point = [number, number];

/** Grosor medio del trazo en las ilustraciones, en unidades del vector original. */
export const INK_UNITS = 3.9;

function resample(points: Point[], step: number, closed: boolean) {
  const all = closed ? [...points, points[0]] : points;
  const lengths = [0];
  for (let i = 1; i < all.length; i++) lengths.push(lengths[i - 1] + Math.hypot(all[i][0] - all[i - 1][0], all[i][1] - all[i - 1][1]));
  const total = lengths[lengths.length - 1];
  const count = Math.max(2, Math.round(total / step));
  const samples: { p: Point; s: number }[] = [];
  let i = 1;
  for (let k = 0; k <= (closed ? count - 1 : count); k++) {
    const s = (total * k) / count;
    while (i < all.length - 1 && lengths[i] < s) i++;
    const t = (s - lengths[i - 1]) / (lengths[i] - lengths[i - 1] || 1);
    samples.push({ p: [all[i - 1][0] + (all[i][0] - all[i - 1][0]) * t, all[i - 1][1] + (all[i][1] - all[i - 1][1]) * t], s });
  }
  return { samples, total };
}

/** Devuelve el `d` de la cinta de tinta que sigue los puntos (usar con fill-rule evenodd). */
export function ink(points: Point[], width: number, seed = 1, closed = false) {
  const { samples, total } = resample(points, Math.max(1.5, width * 0.7), closed);
  if (total === 0) return '';
  // En los contornos cerrados las ondas completan vueltas enteras para que no se note el empalme.
  const wave = (s: number, period: number, phase: number) => {
    const turns = closed ? Math.max(1, Math.round(total / (period * width))) : total / (period * width);
    return Math.sin((s / total) * turns * 2 * Math.PI + phase);
  };
  const left: Point[] = [];
  const right: Point[] = [];
  samples.forEach(({ p, s }, i) => {
    const at = (j: number) => samples[closed ? (j + samples.length) % samples.length : Math.max(0, Math.min(samples.length - 1, j))].p;
    const [a, b] = [at(i - 1), at(i + 1)];
    const length = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const normal: Point = [-(b[1] - a[1]) / length, (b[0] - a[0]) / length];
    const offset = width * (0.22 * wave(s, 24, seed) + 0.12 * wave(s, 9, seed * 2.3));
    const half = (width / 2) * (1 + 0.2 * wave(s, 15, seed * 1.7) + 0.14 * wave(s, 5.5, seed * 3.1));
    left.push([p[0] + normal[0] * (offset + half), p[1] + normal[1] * (offset + half)]);
    right.push([p[0] + normal[0] * (offset - half), p[1] + normal[1] * (offset - half)]);
  });
  const list = (pts: Point[]) => pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L');
  if (closed) return `M${list(left)}ZM${list(right.reverse())}Z`;
  // Puntas redondeadas.
  const tip = (end: number, next: number): Point => {
    const [x, y] = samples[end].p;
    const [x2, y2] = samples[next].p;
    const length = Math.hypot(x - x2, y - y2) || 1;
    return [x + ((x - x2) / length) * width * 0.5, y + ((y - y2) / length) * width * 0.5];
  };
  const last = samples.length - 1;
  return `M${list([tip(0, 1), ...left, tip(last, last - 1), ...right.reverse()])}Z`;
}

/** Puntos de una curva dada como `M x y C ... C ... Z` en coordenadas absolutas. */
export function bezierPoints(d: string, steps = 14): Point[] {
  const n = d.match(/-?\d*\.?\d+/g)!.map(Number);
  const points: Point[] = [[n[0], n[1]]];
  for (let i = 2; i + 6 <= n.length; i += 6) {
    const [x0, y0] = points[points.length - 1];
    const [x1, y1, x2, y2, x, y] = n.slice(i, i + 6);
    for (let k = 1; k <= steps; k++) {
      const t = k / steps;
      const u = 1 - t;
      points.push([
        u * u * u * x0 + 3 * u * u * t * x1 + 3 * u * t * t * x2 + t * t * t * x,
        u * u * u * y0 + 3 * u * u * t * y1 + 3 * u * t * t * y2 + t * t * t * y,
      ]);
    }
  }
  return points;
}

/** Rectángulo de esquinas redondeadas como lista de puntos. */
export function roundedRect(x: number, y: number, w: number, h: number, r: number): Point[] {
  const corner = (cx: number, cy: number, from: number): Point[] =>
    [0, 15, 30, 45, 60, 75, 90].map((a) => {
      const rad = ((from + a) * Math.PI) / 180;
      return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)];
    });
  return [...corner(x + w - r, y + r, -90), ...corner(x + w - r, y + h - r, 0), ...corner(x + r, y + h - r, 90), ...corner(x + r, y + r, 180)];
}

/** Corta una línea en tramos, para la línea discontinua. */
export function dashes(points: Point[], dash: number, gap: number): Point[][] {
  const { samples } = resample(points, 2, false);
  const parts: Point[][] = [];
  let current: Point[] = [];
  for (const { p, s } of samples) {
    if (s % (dash + gap) < dash) current.push(p);
    else if (current.length) {
      parts.push(current);
      current = [];
    }
  }
  if (current.length > 1) parts.push(current);
  return parts.filter((part) => part.length > 1);
}

/** Textura de fondo: circulitos, rayitas y destellos sueltos, con el mismo trazo. */
function texture() {
  const circle = (cx: number, cy: number, r: number) =>
    ink(Array.from({ length: 20 }, (_, i): Point => [cx + r * Math.cos((i / 20) * 2 * Math.PI), cy + r * Math.sin((i / 20) * 2 * Math.PI)]), 2.4, cx, true);
  const stroke = (...pts: Point[]) => ink(pts, 2.4, pts[0][0]);
  const star = (x: number, y: number) =>
    stroke([x, y - 8], [x, y - 3]) + stroke([x, y + 3], [x, y + 8]) + stroke([x - 8, y], [x - 3, y]) + stroke([x + 3, y], [x + 8, y]);
  const marks = [
    circle(34, 40, 6), circle(212, 118, 4.5), circle(96, 236, 5), circle(262, 262, 7),
    stroke([140, 38], [147, 33], [156, 34]), stroke([40, 140], [44, 148], [52, 151]), stroke([178, 208], [187, 205], [193, 197]), stroke([250, 38], [253, 47], [250, 55]),
    star(118, 122), star(232, 190), star(56, 280),
  ].join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300"><path fill="#1D4999" fill-opacity="0.17" fill-rule="evenodd" d="${marks}"/></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

export const TEXTURE = texture();
