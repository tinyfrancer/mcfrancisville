import type { Raster } from './sprite';

/*
 * Cut paper (the paper lantern look, docs/art_style.md). Every sprite is still a grid of keys and a
 * palette (decision 2), but it's no longer shown as pixels: `cutPaper` reads a grid as a pattern,
 * cuts each colour out as a smooth-edged sheet of its own, and stacks the sheets, the lighter ones
 * on top, so each step of a ramp casts a little shadow on the one under it. The whole piece then
 * stands a hair off whatever is behind it. It's pure, so it runs in Node as well as the browser.
 */

/** How far outside its grid a piece's cut reaches, in world pixels, for its edge and its shadow. */
export const PAPER_PAD = 4;

/** A cut piece: `res` pixels to each of the grid's, with `PAPER_PAD` world pixels round it. */
export interface Cut extends Raster {
  res: number;
}

export interface CutOptions {
  /** Whether the piece casts a shadow on what's behind it (not for a glow or the ground). */
  shadow?: boolean;
  /** Whether its inked outline is kept, as writing's is, rather than taken back to paper. */
  ink?: boolean;
  /** Whether it's a tile that repeats, cut so its edges meet its own on the other side. */
  tile?: boolean;
}

/** The night's plum, which every shadow in the game leans to. */
const SHADE = [24, 14, 40] as const;

/** How dark a piece's own shadow is, and how far it falls, in world pixels. */
const DROP = 0.36;
const DROP_REACH = 2.4;

/** The side of the tile of paper grain, in pixels. */
const GRAIN = 128;
/** How strong the grain is, as a share of full brightness. */
const GRAIN_DEPTH = 0.026;

let grain: Float32Array | null = null;

/** The tooth of the paper: soft flecks and a few long fibres, on a tile that repeats. */
export function paperGrain(x: number, y: number): number {
  grain ??= makeGrain();
  return grain[(y & (GRAIN - 1)) * GRAIN + (x & (GRAIN - 1))]!;
}

function makeGrain(): Float32Array {
  const n = GRAIN;
  let seed = 7;
  const random = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed / 2147483647) * 2 - 1;
  };
  const raw = Float32Array.from({ length: n * n }, random);
  const out = new Float32Array(n * n);
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      let sum = 0;
      for (let j = -1; j <= 1; j++)
        for (let i = -2; i <= 2; i++) sum += raw[((y + j) & (n - 1)) * n + ((x + i) & (n - 1))]!;
      out[y * n + x] = sum / 4 + raw[y * n + x]! * 0.3;
    }
  }
  for (let f = 0; f < 60; f++) {
    let x = (random() + 1) * (n / 2);
    let y = (random() + 1) * (n / 2);
    let turn = random() * 3.2;
    const length = 6 + (random() + 1) * 8;
    const tone = random() > 0 ? 1.5 : -1.3;
    for (let k = 0; k < length; k++) {
      out[(Math.floor(y) & (n - 1)) * n + (Math.floor(x) & (n - 1))]! += tone;
      turn += random() * 0.25;
      x += Math.cos(turn);
      y += Math.sin(turn);
    }
  }
  return out;
}

const luma = (r: number, g: number, b: number) => 0.3 * r + 0.59 * g + 0.11 * b;

/**
 * The grid's outline taken back to paper: a cut edge has no ink on it, so a dark pixel on the
 * outside of a shape is cut from the paper just inside it, and the lit lip and the shadow under it
 * do the work the ink did.
 */
function unink(source: Raster): Uint8ClampedArray {
  const { width: w, height: h, data: d } = source;
  const out = new Uint8ClampedArray(d);
  const solid = (x: number, y: number) =>
    x >= 0 && y >= 0 && x < w && y < h && d[(y * w + x) * 4 + 3]! > 0;
  const rim = (x: number, y: number) =>
    !solid(x - 1, y) || !solid(x + 1, y) || !solid(x, y - 1) || !solid(x, y + 1);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      if (!solid(x, y) || !rim(x, y)) continue;
      const i = (y * w + x) * 4;
      let nearest = 99;
      let from = -1;
      for (let dy = -2; dy <= 2; dy++) {
        for (let dx = -2; dx <= 2; dx++) {
          const far = dx * dx + dy * dy;
          if (far >= nearest || !solid(x + dx, y + dy) || rim(x + dx, y + dy)) continue;
          nearest = far;
          from = ((y + dy) * w + x + dx) * 4;
        }
      }
      if (from < 0) continue;
      const here = luma(d[i]!, d[i + 1]!, d[i + 2]!);
      if (luma(d[from]!, d[from + 1]!, d[from + 2]!) <= here + 12) continue;
      for (let c = 0; c < 3; c++) out[i + c] = d[from + c]!;
    }
  }
  return out;
}

/** How many of the grid's pixels away one still pulls on the cut, and how many that is across. */
const FAR = 3;
const SPAN = FAR * 2 + 1;

/** The scissors' reach: how far a pixel of the grid pulls on the cut, one table a resolution. */
const reaches = new Map<string, Float32Array[]>();
/** How round big shapes are cut, and how close to its own pixels fine work is (letters, faces). */
const SOFT = 1.02;
const FINE = 0.52;

function reachOf(res: number, soft: number): Float32Array[] {
  const key = `${res}:${soft}`;
  let hit = reaches.get(key);
  if (!hit) {
    hit = [];
    for (let s = 0; s < res; s++) {
      const at = (s + 0.5) / res - 0.5;
      const row = new Float32Array(SPAN);
      for (let i = -FAR; i <= FAR; i++)
        row[i + FAR] = Math.exp(-((i - at) ** 2) / (2 * soft * soft));
      hit.push(row);
    }
    reaches.set(key, hit);
  }
  return hit;
}

/** How much harder a line one pixel wide pulls, so an eyelash isn't cut away with the corners. */
const THIN = 1.75;
/** How much lighter or darker than both its sides a line must be to be one. */
const LINE = 11;

/**
 * Cuts a sprite out of paper, `res` pixels to each of its own. Each colour's edge is where its
 * pull is as strong as its neighbours', which rounds a staircase into a curve; the pull of a line
 * one pixel wide is stronger, so whiskers, stitches and smiles are kept.
 */
export function cutPaper(source: Raster, res: number, options: CutOptions = {}): Cut {
  const { tile = false } = options;
  const { shadow = !tile, ink = tile } = options;
  const { width: w, height: h } = source;
  const d = ink ? source.data : unink(source);
  // The grid as sheets: one number a colour, with a margin of nothing round it.
  const M = PAPER_PAD + FAR;
  const gw = w + M * 2;
  const gh = h + M * 2;
  const sheet = new Uint16Array(gw * gh);
  const red = [0];
  const green = [0];
  const blue = [0];
  const known = new Map<number, number>();
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      if (d[i + 3]! < 128) continue;
      const key = (d[i]! << 16) | (d[i + 1]! << 8) | d[i + 2]!;
      let id = known.get(key);
      if (id === undefined) {
        id = red.length;
        known.set(key, id);
        red.push(d[i]!);
        green.push(d[i + 1]!);
        blue.push(d[i + 2]!);
      }
      sheet[(y + M) * gw + x + M] = id;
    }
  }
  if (tile) {
    const wrap = (v: number, n: number) => ((v % n) + n) % n;
    for (let y = 0; y < gh; y++)
      for (let x = 0; x < gw; x++)
        sheet[y * gw + x] = sheet[(wrap(y - M, h) + M) * gw + wrap(x - M, w) + M]!;
  }
  // Which pixels are part of a line one wide, and pull harder for it.
  const pull = new Float32Array(gw * gh).fill(1);
  const lights = red.map((r, i) => (i === 0 ? -999 : luma(r, green[i]!, blue[i]!)));
  // Whether a pixel is a line between the two either side of it: a stitch, a letter, a whisker in
  // the air. A band of shade down a shape's side isn't one, and is cut as round as the shape.
  const between = (id: number, a: number, b: number) => {
    if (a === id || b === id) return false;
    if (a === 0 || b === 0) return a === b;
    const light = lights[id]!;
    return Math.abs(lights[a]! - light) > LINE && Math.abs(lights[b]! - light) > LINE;
  };
  for (let y = 1; y < gh - 1; y++) {
    for (let x = 1; x < gw - 1; x++) {
      const at = y * gw + x;
      const id = sheet[at]!;
      if (id === 0) continue;
      const across = between(id, sheet[at - 1]!, sheet[at + 1]!);
      const down = between(id, sheet[at - gw]!, sheet[at + gw]!);
      const slant =
        (sheet[at - gw - 1] === id && sheet[at + gw + 1] === id) ||
        (sheet[at - gw + 1] === id && sheet[at + gw - 1] === id);
      if (across && down) pull[at] = slant ? THIN : THIN * 0.8;
      else if (across || down) pull[at] = THIN * 0.72;
    }
  }

  const W = (w + PAPER_PAD * 2) * res;
  const H = (h + PAPER_PAD * 2) * res;
  const n = W * H;
  const R = new Float32Array(n);
  const G = new Float32Array(n);
  const B = new Float32Array(n);
  const A = new Float32Array(n);
  const L = new Float32Array(n).fill(-1);
  const round = reachOf(res, SOFT);
  const close = reachOf(res, FINE);
  const pulls = new Float32Array(red.length);
  const met = new Uint16Array(SPAN * SPAN);
  for (let y = 0; y < h + PAPER_PAD * 2; y++) {
    for (let x = 0; x < w + PAPER_PAD * 2; x++) {
      const at = (y + FAR) * gw + x + FAR;
      const id = sheet[at]!;
      const flat =
        sheet[at - 1] === id &&
        sheet[at + 1] === id &&
        sheet[at - gw] === id &&
        sheet[at + gw] === id &&
        sheet[at - gw - 1] === id &&
        sheet[at - gw + 1] === id &&
        sheet[at + gw - 1] === id &&
        sheet[at + gw + 1] === id;
      if (flat && id === 0) continue;
      const light = luma(red[id]!, green[id]!, blue[id]!);
      // Round something a pixel wide the scissors go slowly.
      const fine =
        !flat &&
        (pull[at]! > 1 ||
          pull[at - 1]! > 1 ||
          pull[at + 1]! > 1 ||
          pull[at - gw]! > 1 ||
          pull[at + gw]! > 1);
      const table = fine ? close : round;
      for (let sy = 0; sy < res; sy++) {
        const ky = table[sy]!;
        let o = (y * res + sy) * W + x * res;
        for (let sx = 0; sx < res; sx++, o++) {
          if (flat) {
            R[o] = red[id]!;
            G[o] = green[id]!;
            B[o] = blue[id]!;
            A[o] = 1;
            L[o] = light;
            continue;
          }
          const kx = table[sx]!;
          let count = 0;
          for (let j = 0; j < SPAN; j++) {
            const row = at + (j - FAR) * gw - FAR;
            const k = ky[j]!;
            for (let i = 0; i < SPAN; i++) {
              const s = sheet[row + i]!;
              if (pulls[s] === 0) met[count++] = s;
              pulls[s]! += k * kx[i]! * pull[row + i]!;
            }
          }
          let most = 0;
          for (let i = 0; i < count; i++) most = Math.max(most, pulls[met[i]!]!);
          let total = 0;
          let on = 0;
          let r = 0;
          let g = 0;
          let b = 0;
          for (let i = 0; i < count; i++) {
            const s = met[i]!;
            const q = pulls[s]! / most;
            pulls[s] = 0;
            // The eighth power: a clean cut with a hair of softness on it.
            const q2 = q * q;
            const q4 = q2 * q2;
            const v = q4 * q4;
            total += v;
            if (s === 0) continue;
            on += v;
            r += red[s]! * v;
            g += green[s]! * v;
            b += blue[s]! * v;
          }
          if (on <= 0.004 * total) continue;
          R[o] = r / on;
          G[o] = g / on;
          B[o] = b / on;
          A[o] = on / total;
          if (A[o]! > 0.5) L[o] = luma(R[o]!, G[o]!, B[o]!);
        }
      }
    }
  }

  const out = new Uint8ClampedArray(n * 4);
  const steps = Math.max(2, Math.round(res * 1.1));
  const dropSteps = Math.max(2, Math.round(res * DROP_REACH));
  let dropWhole = 0;
  for (let k = 1; k <= dropSteps; k++) dropWhole += 1 - k / (dropSteps + 1);
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const i = y * W + x;
      const a = A[i]!;
      let fall = 0;
      if (shadow && a < 1) {
        for (let k = 1; k <= dropSteps; k++) {
          const sx = x - ((k * 3) >> 2);
          const sy = y - k;
          if (sx < 0 || sy < 0) break;
          fall += A[sy * W + sx]! * (1 - k / (dropSteps + 1));
        }
        fall = Math.min(1, (fall / dropWhole) * 1.25) * DROP;
      }
      const o = i * 4;
      if (a <= 0) {
        if (fall > 0.004) {
          out[o] = SHADE[0];
          out[o + 1] = SHADE[1];
          out[o + 2] = SHADE[2];
          out[o + 3] = fall * 255;
        }
        continue;
      }
      let shade = 1 + paperGrain(x, y) * GRAIN_DEPTH;
      const light = L[i]!;
      if (light >= 0) {
        // The shadow of a lighter sheet just up and to the left, and the lit lip of this one.
        let under = 0;
        for (let k = 1; k <= steps; k++) {
          if (x < k || y < k) break;
          const q = L[(y - k) * W + x - k]!;
          if (q <= light + 5) continue;
          under = Math.max(under, Math.min(1, (q - light) / 60) * (1 - (k - 1) / steps));
        }
        shade -= under * 0.26;
        const q = x > 0 && y > 0 ? L[(y - 1) * W + x - 1]! : -1;
        if (q < light - 5) shade += 0.17 * (q < 0 ? 1 : Math.min(1, (light - q) / 60));
      }
      const lift = shade > 1 ? (shade - 1) * 46 : 0;
      const alpha = a + fall * (1 - a);
      const keep = a / alpha;
      const rest = 1 - keep;
      out[o] = (R[i]! * shade + lift) * keep + SHADE[0] * rest;
      out[o + 1] = (G[i]! * shade + lift) * keep + SHADE[1] * rest;
      out[o + 2] = (B[i]! * shade + lift) * keep + SHADE[2] * rest;
      out[o + 3] = alpha * 255;
    }
  }
  return { width: W, height: H, data: out, res };
}
