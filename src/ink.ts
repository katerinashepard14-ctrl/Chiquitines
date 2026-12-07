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

/** Textura de papel (grano, fibras y manchas muy suaves) para el fondo y las nubes. */
function paper(size = 300) {
  if (typeof document === 'undefined') return '';
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const g = canvas.getContext('2d');
  if (!g) return '';
  let seed = 7;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  // Cada marca se repite en los bordes opuestos para que el mosaico no muestre empalmes.
  const wrapped = (draw: () => void) => {
    for (const dx of [-size, 0, size]) {
      for (const dy of [-size, 0, size]) {
        g.save();
        g.translate(dx, dy);
        draw();
        g.restore();
      }
    }
  };
  for (let i = 0; i < 60; i++) {
    const [x, y, r] = [random() * size, random() * size, 18 + random() * 45];
    const tone = random() > 0.5 ? '120,110,90' : '255,255,255';
    wrapped(() => {
      const blot = g.createRadialGradient(x, y, 0, x, y, r);
      blot.addColorStop(0, `rgba(${tone},0.05)`);
      blot.addColorStop(1, `rgba(${tone},0)`);
      g.fillStyle = blot;
      g.fillRect(x - r, y - r, r * 2, r * 2);
    });
  }
  for (let i = 0; i < 14000; i++) {
    g.fillStyle = random() > 0.45 ? `rgba(85,80,75,${0.04 + random() * 0.1})` : `rgba(255,255,255,${0.35 + random() * 0.5})`;
    const grain = random() > 0.93 ? 2 : 1;
    g.fillRect(Math.floor(random() * size), Math.floor(random() * size), grain, grain);
  }
  g.lineWidth = 0.7;
  for (let i = 0; i < 420; i++) {
    const [x, y, a, length] = [random() * size, random() * size, random() * Math.PI * 2, 4 + random() * 11];
    const bend = (random() - 0.5) * 5;
    g.strokeStyle = `rgba(100,90,80,${0.07 + random() * 0.1})`;
    wrapped(() => {
      g.beginPath();
      g.moveTo(x, y);
      g.quadraticCurveTo(x + (Math.cos(a) * length) / 2 + bend, y + (Math.sin(a) * length) / 2 - bend, x + Math.cos(a) * length, y + Math.sin(a) * length);
      g.stroke();
    });
  }
  return canvas.toDataURL('image/png');
}

export const PAPER_SIZE = 300;
export const PAPER = paper(PAPER_SIZE);