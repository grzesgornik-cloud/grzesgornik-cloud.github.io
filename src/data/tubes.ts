// The tube sweep behind the calculator on the 2027 chassis page.
// Results live in tube-sweep.json as [roll hoop and harness bar tube, rest of frame tube, stiffness with the front loaded, with the rear loaded].
import sweep from './tube-sweep.json';

export type Measure = 'mean' | 'min' | 'front' | 'rear';
export interface Design { a: string; b: string; front: number; rear: number; k: number; mass: number; ours: boolean; check: boolean; ok: boolean }
export interface Options { target: number; tolerance: number; measure: Measure; lengthA: number; lengthB: number; off: Set<string> }
export interface Result { all: Design[]; meets: Design[]; best?: Design; ours: Design; floor: number }

const parse = (n: string) => { const [od, wall] = n.split('x').map(Number); return { od, wall }; };
const bySize = (p: string, q: string) => parse(p).od - parse(q).od || parse(p).wall - parse(q).wall;
const has = (list: string[][], a: string, b: string) => list.some((p) => p[0] === a && p[1] === b);

export const rows = sweep.designs as [string, string, number, number][];
export const hoopSizes = [...new Set(rows.map((r) => r[0]))].sort(bySize);
export const frameSizes = [...new Set([...rows.map((r) => r[1]), ...sweep.failed.map((f) => f[1])])].sort(bySize);
export const allSizes = [...new Set([...hoopSizes, ...frameSizes])].sort(bySize);
export const failed = (a: string, b: string) => has(sweep.failed, a, b);
export const defaults = (): Options => ({ target: 1750, tolerance: 3, measure: 'mean', lengthA: sweep.lengths.a, lengthB: sweep.lengths.b, off: new Set() });

export const size = (n: string) => n.replace('x', ' × ');
export const num = (v: number, d = 0) => v.toLocaleString('en-GB', { minimumFractionDigits: d, maximumFractionDigits: d });
export const same = (p?: Design, q?: Design) => !!p && !!q && p.a === q.a && p.b === q.b;

const kgPerMetre = (n: string) => {
  const { od, wall } = parse(n);
  return (Math.PI / 4) * (od ** 2 - (od - 2 * wall) ** 2) * 1e-6 * sweep.density;
};

export function solve(o: Options): Result {
  const all = rows.map(([a, b, front, rear]): Design => ({
    a, b, front, rear,
    k: { mean: (front + rear) / 2, min: Math.min(front, rear), front, rear }[o.measure],
    mass: o.lengthA * kgPerMetre(a) + o.lengthB * kgPerMetre(b),
    ours: a === sweep.current[0] && b === sweep.current[1],
    check: has(sweep.check, a, b),
    ok: !o.off.has(a) && !o.off.has(b),
  }));
  const floor = o.target * (1 - o.tolerance / 100);
  const meets = all.filter((d) => d.ok && d.k >= floor).sort((p, q) => p.mass - q.mass);
  return { all, meets, best: meets[0], ours: all.find((d) => d.ours)!, floor };
}

// How far a design is from the target, in words.
export function versusTarget(d: Design, target: number) {
  const pct = (d.k / target - 1) * 100;
  if (Math.abs(pct) < 0.05) return 'on target';
  return `${num(Math.abs(pct), 1)}% ${pct > 0 ? 'over' : 'under'}`;
}
export function versusOurs(d: Design, ours: Design) {
  if (same(d, ours)) return 'This is the pair we built the frame from.';
  const kg = d.mass - ours.mass, pct = (d.k / ours.k - 1) * 100;
  return `Next to our frame in the same sweep, that’s ${num(Math.abs(kg), 1)} kg ${kg < 0 ? 'lighter' : 'heavier'} and ${num(Math.abs(pct))}% ${pct < 0 ? 'softer' : 'stiffer'}.`;
}

// The designs worth picking from: nothing lighter is stiffer. The pair that still needs checking is left out.
export function front(all: Design[]) {
  const good = all.filter((d) => !d.check);
  return good.filter((d) => !good.some((e) => e !== d && e.mass <= d.mass && e.k >= d.k)).sort((p, q) => p.mass - q.mass);
}

export interface Plot { svg: string; points: { x: number; y: number; d: Design }[] }
export function plot(r: Result, o: Options, W: number, H: number): Plot {
  const m = { l: 52, r: 12, t: 26, b: 46 };
  const xs = r.all.map((d) => d.mass), ys = r.all.map((d) => d.k);
  const x0 = Math.floor(Math.min(...xs)) - 2, x1 = Math.ceil(Math.max(...xs)) + 1;
  const y0 = Math.floor((Math.min(...ys, o.target) - 100) / 250) * 250, y1 = Math.ceil((Math.max(...ys, o.target) + 100) / 250) * 250;
  const X = (v: number) => m.l + ((v - x0) / (x1 - x0)) * (W - m.l - m.r);
  const Y = (v: number) => H - m.b - ((v - y0) / (y1 - y0)) * (H - m.t - m.b);
  const f = (v: number) => v.toFixed(1);
  let s = '';

  for (let v = Math.ceil(y0 / 500) * 500; v <= y1; v += 500) {
    s += `<line class="grid" x1="${m.l}" x2="${W - m.r}" y1="${f(Y(v))}" y2="${f(Y(v))}"/><text x="${m.l - 8}" y="${f(Y(v) + 4)}" text-anchor="end">${num(v)}</text>`;
  }
  const step = x1 - x0 > 60 ? 20 : W < 420 ? 10 : 5;
  for (let v = Math.ceil(x0 / step) * step; v <= x1; v += step) s += `<text x="${f(X(v))}" y="${H - m.b + 20}" text-anchor="middle">${v}</text>`;
  s += `<line class="axis" x1="${m.l}" x2="${W - m.r}" y1="${H - m.b}" y2="${H - m.b}"/>`;
  s += `<text class="name" x="${W - m.r}" y="${H - 6}" text-anchor="end">Tube mass, kg</text><text class="name" x="0" y="12">Torsional stiffness, Nm/°</text>`;

  s += `<path class="front" d="${front(r.all).map((d, i) => `${i ? 'L' : 'M'}${f(X(d.mass))} ${f(Y(d.k))}`).join('')}"/>`;
  s += `<line class="target" x1="${m.l}" x2="${W - m.r}" y1="${f(Y(o.target))}" y2="${f(Y(o.target))}"/>`;

  const points = r.all.map((d) => ({ x: X(d.mass), y: Y(d.k), d }));
  for (const { x, y, d } of points) {
    if (d.ours || same(d, r.best)) continue;
    s += `<circle class="${d.ok && !d.check ? 'dot' : 'dot dot--hollow'}" cx="${f(x)}" cy="${f(y)}" r="4.5"/>`;
  }
  s += `<text class="target-label" x="${W - m.r}" y="${f(Y(o.target) - 7)}" text-anchor="end">Target ${num(o.target)}</text>`;

  // Our frame: a diamond, with its name hung below in the gap between the 25 mm and 28 mm groups.
  const ox = X(r.ours.mass), oy = Y(r.ours.k), ly = H - m.b - 14;
  s += `<line class="lead lead--ours" x1="${f(ox)}" y1="${f(oy)}" x2="${f(ox)}" y2="${f(ly - 14)}"/><text class="ours-label" x="${f(ox)}" y="${f(ly)}" text-anchor="middle">Our frame</text>`;
  // The pick: tagged like the callouts on the home page, from the empty corner above the front.
  if (r.best) {
    const px = X(r.best.mass), py = Y(r.best.k), label = `${size(r.best.a)} / ${size(r.best.b)}`;
    const w = label.length * 6.9 + 18, tx = m.l + 12, ty = m.t + 14;
    s += `<line class="lead" x1="${f(px)}" y1="${f(py)}" x2="${f(Math.min(Math.max(px, tx), tx + w))}" y2="${ty + 26}"/>`;
    s += `<rect class="tag" x="${tx}" y="${ty}" width="${f(w)}" height="26" rx="2"/><text class="tag-label" x="${f(tx + w / 2)}" y="${ty + 18}" text-anchor="middle">${label}</text>`;
  }
  s += `<path class="ours" d="M${f(ox)} ${f(oy - 8)}l8 8l-8 8l-8 -8z"/>`;
  if (r.best) s += `<circle class="pick${r.best.check ? ' pick--check' : ''}" cx="${f(X(r.best.mass))}" cy="${f(Y(r.best.k))}" r="6.5"/>`;
  return { svg: s, points };
}

export function csv(r: Result) {
  const head = ['Hoops and harness bar (mm)', 'Rest of frame (mm)', 'Stiffness front loaded (Nm/deg)', 'Stiffness rear loaded (Nm/deg)', 'Average (Nm/deg)', 'Tube mass (kg)', 'Note'];
  const body = [...r.all].sort((p, q) => p.mass - q.mass).map((d) => [
    size(d.a), size(d.b), Math.round(d.front), Math.round(d.rear), Math.round((d.front + d.rear) / 2), d.mass.toFixed(1), d.ours ? 'our frame' : d.check ? 'needs checking' : '',
  ]);
  return '\ufeff' + [head, ...body].map((row) => row.join(',')).join('\r\n');
}
