import { spriteSize, type Palette, type SpriteSource } from './sprite';

/*
 * The HUD's small marks, cut from paper as everything in the town is (docs/art_style.md, "Cut
 * paper"), but as shapes and not pixels: a mark sits in a line of text at one size and on a button
 * at another, so it's an SVG, sharp at both, with no canvas needed.
 */

/** How far a sheet's edge is eased round its pixels' corners, in pixels: enough to lose the steps. */
const EASE = 0.62;
/** Where the edge runs through that ease. Under a half, so a line one pixel wide is still there. */
const EDGE = 0.4;
/** Places the edge is looked for between one pixel and the next. */
const FINE = 2;

/**
 * A grid as an SVG of cut sheets, centred in a square of at least `box`: the whole shape in its
 * outline's colour first, then each colour's own sheet over it with everything still to come, so
 * two that meet share one edge and nothing shows between them. A sheet's edge is one smooth curve.
 */
export function svgOf(source: SpriteSource, palette: Palette, box = 16): string {
  const { width, height } = spriteSize(source);
  const w = Math.max(box, width);
  const h = Math.max(box, height);
  const ox = Math.floor((w - width) / 2);
  const oy = Math.floor((h - height) / 2);
  const colours: (string | null)[] = [];
  const area = new Map<string, number>();
  source.rows.forEach((row, y) => {
    if (row.length !== width) throw new Error(`row ${y} is ${row.length} wide, expected ${width}`);
    for (const key of row) {
      if (!(key in palette)) throw new Error(`key '${key}' is not in the palette`);
      const colour = palette[key] ?? null;
      colours.push(colour);
      if (colour) area.set(colour, (area.get(colour) ?? 0) + 1);
    }
  });
  // The rim's colour lies at the back, then the biggest sheets, the smallest details on top.
  const rim = rimOf(colours, width, height);
  const order = [...area.keys()].sort(
    (a, b) => Number(b === rim) - Number(a === rim) || area.get(b)! - area.get(a)!,
  );
  const left = new Set(order);
  const sheets = order.map((colour) => {
    const inside = colours.map((c) => (c !== null && left.has(c) ? 1 : 0));
    left.delete(colour);
    const d = edgesOf(inside, width, height)
      .map((loop) => curve(loop, ox, oy))
      .join('');
    return `<path fill="${colour}" d="${d}"/>`;
  });
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">` + `${sheets.join('')}</svg>`
  );
}

/** The colour most of the shape's outermost pixels are: its outline, where it has one. */
function rimOf(colours: readonly (string | null)[], width: number, height: number): string | null {
  const count = new Map<string, number>();
  const at = (x: number, y: number) =>
    x < 0 || y < 0 || x >= width || y >= height ? null : colours[y * width + x]!;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const c = at(x, y);
      if (!c) continue;
      if (at(x - 1, y) && at(x + 1, y) && at(x, y - 1) && at(x, y + 1)) continue;
      count.set(c, (count.get(c) ?? 0) + 1);
    }
  }
  return [...count].sort((a, b) => b[1] - a[1])[0]?.[0] ?? null;
}

type Dot = readonly [number, number];

/** The closed edges round what's `inside` a grid, eased, in its pixels. */
function edgesOf(inside: readonly number[], width: number, height: number): Dot[][] {
  // The field: how much of the paper round each place is this sheet, on a grid `FINE` to a pixel
  // that runs a pixel and a half past the picture, so an edge always closes.
  const pad = 3;
  const cols = width * FINE + pad * 2;
  const rows = height * FINE + pad * 2;
  const place = (i: number) => (i - pad + 0.5) / FINE;
  const ease = (d: number) => 0.5 * (1 + Math.tanh(d / EASE / 0.8));
  // How much of pixel `p` counts at place `v`: the ease in at its near side, less that at its far.
  const weight = (v: number, p: number) => ease(v - p) - ease(v - p - 1);
  const field = new Float64Array(cols * rows);
  for (let j = 0; j < rows; j++) {
    const y = place(j);
    for (let i = 0; i < cols; i++) {
      const x = place(i);
      let sum = 0;
      for (let py = Math.max(0, Math.floor(y) - 2); py <= Math.min(height - 1, y + 2); py++) {
        const wy = weight(y, py);
        for (let px = Math.max(0, Math.floor(x) - 2); px <= Math.min(width - 1, x + 2); px++) {
          if (inside[py * width + px]) sum += wy * weight(x, px);
        }
      }
      field[j * cols + i] = sum;
    }
  }
  // Marching squares: each cell the edge crosses gives a step from one of its sides to another,
  // the inside always on the same hand, and the steps are strung into loops by where they meet.
  const next = new Map<string, { to: string; at: Dot }>();
  const f = (i: number, j: number) => field[j * cols + i]!;
  const between = (a: number, b: number) => (EDGE - a) / (b - a);
  for (let j = 0; j < rows - 1; j++) {
    for (let i = 0; i < cols - 1; i++) {
      const [a, b, c, d] = [f(i, j), f(i + 1, j), f(i + 1, j + 1), f(i, j + 1)];
      const at = [a, b, c, d].map((v) => v > EDGE);
      const code = (at[0] ? 8 : 0) | (at[1] ? 4 : 0) | (at[2] ? 2 : 0) | (at[3] ? 1 : 0);
      if (code === 0 || code === 15) continue;
      const side = {
        n: { key: `h${i},${j}`, dot: [place(i + between(a, b)), place(j)] as Dot },
        s: { key: `h${i},${j + 1}`, dot: [place(i + between(d, c)), place(j + 1)] as Dot },
        w: { key: `v${i},${j}`, dot: [place(i), place(j + between(a, d))] as Dot },
        e: { key: `v${i + 1},${j}`, dot: [place(i + 1), place(j + between(b, c))] as Dot },
      };
      for (const step of STEPS[code]!) {
        const from = side[step[0] as keyof typeof side];
        const to = side[step[1] as keyof typeof side];
        next.set(from.key, { to: to.key, at: from.dot });
      }
    }
  }
  const loops: Dot[][] = [];
  while (next.size > 0) {
    const start = next.keys().next().value!;
    const loop: Dot[] = [];
    let key = start;
    for (let step = next.get(key); step; step = next.get(key)) {
      next.delete(key);
      loop.push(step.at);
      key = step.to;
    }
    if (loop.length > 2) loops.push(loop);
  }
  return loops;
}

/** For each way a cell's corners can be in or out, the sides an edge crosses it between. */
const STEPS: readonly (readonly string[])[] = [
  [],
  ['sw'],
  ['es'],
  ['ew'],
  ['ne'],
  ['nw', 'se'],
  ['ns'],
  ['nw'],
  ['wn'],
  ['sn'],
  ['wn', 'es'],
  ['en'],
  ['we'],
  ['se'],
  ['ws'],
  [],
];

/** A loop of dots as a path of curves through the middles between them. */
function curve(loop: readonly Dot[], ox: number, oy: number): string {
  const say = (n: number) => String(Math.round(n * 10) / 10);
  // Every other dot is plenty once it's a curve, except on a loop too small to spare any.
  const dots = loop.length > 12 ? loop.filter((_, i) => i % 2 === 0) : loop;
  const point = ([x, y]: Dot) => `${say(x + ox)} ${say(y + oy)}`;
  const middle = (a: Dot, b: Dot): Dot => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  let d = `M${point(middle(dots.at(-1)!, dots[0]!))}`;
  dots.forEach((dot, i) => {
    d += `Q${point(dot)} ${point(middle(dot, dots[(i + 1) % dots.length]!))}`;
  });
  return `${d}z`;
}

/** An SVG as a URL an `<img>` or a stylesheet can take. */
export function svgUrl(svg: string): string {
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}
