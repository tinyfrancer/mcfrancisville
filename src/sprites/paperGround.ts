import type { SeasonId } from '../data/seasons';
import type { TileId } from '../types/ids';
import type { LawnField } from './lawn';
import { MID } from './lawn';
import { PAPER } from './palette';
import { paperGrain } from './paper';

/*
 * The ground as a stack of paper (docs/art_style.md, "The ground is a stack of sheets"). Where the
 * tiles say what the ground is, this says how it's cut: water lowest, in sheets that step down to
 * the deep; the tracks next, laid with cut stones; the lawn over them, a sheet a tone, with the
 * tracks showing where it's cut away; then the meadow, the garden beds, and the hedges highest, all
 * leaves. Every pixel gets a colour and a height, and a second look over the heights lays the
 * shadow each sheet casts down and to the right, and the light on its near lip.
 *
 * It's worked out from the world's own pixels, so a chunk of it meets the next without a seam, and
 * it's pure, so it runs in Node as well as the browser.
 */

const TILE = 32;

type Rgb = readonly [number, number, number];

const parsed = new Map<string, Rgb>();
function rgb(hex: string): Rgb {
  let hit = parsed.get(hex);
  if (!hit) {
    const n = parseInt(hex.slice(1), 16);
    parsed.set(hex, (hit = [(n >> 16) & 0xff, (n >> 8) & 0xff, n & 0xff]));
  }
  return hit;
}
const all = (hexes: readonly string[]) => hexes.map(rgb);

/** A fixed number from 0 to 1 for a place on a lattice, the same every time. */
function dice(x: number, y: number, salt = 0): number {
  let h = Math.imul(x + salt * 7919, 374761393) ^ Math.imul(y + salt * 104729, 668265263);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h = Math.imul(h ^ (h >>> 15), 0x85ebca6b);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

const ease = (t: number) => t * t * (3 - 2 * t);

/** Noise over a part of the world worked out once a world pixel, and read between them. */
class Field {
  private readonly made: Float32Array;
  private readonly wide: number;
  private readonly x0: number;
  private readonly y0: number;

  constructor(x0: number, y0: number, w: number, h: number, size: number, salt: number) {
    this.x0 = x0;
    this.y0 = y0;
    this.wide = w + 2;
    this.made = new Float32Array(this.wide * (h + 2));
    // Knots first, so each is thrown once however many pixels lie round it.
    const gx0 = Math.floor(x0 / size);
    const gy0 = Math.floor(y0 / size);
    const cols = Math.floor((x0 + w + 2) / size) - gx0 + 2;
    const rows = Math.floor((y0 + h + 2) / size) - gy0 + 2;
    const knots = new Float32Array(cols * rows);
    for (let j = 0; j < rows; j++)
      for (let i = 0; i < cols; i++) knots[j * cols + i] = dice(gx0 + i, gy0 + j, salt);
    let o = 0;
    for (let y = 0; y < h + 2; y++) {
      const gy = (y0 + y) / size;
      const j = Math.floor(gy);
      const fy = ease(gy - j);
      const row = (j - gy0) * cols;
      for (let x = 0; x < this.wide; x++) {
        const gx = (x0 + x) / size;
        const i = Math.floor(gx);
        const fx = ease(gx - i);
        const k = row + i - gx0;
        const top = knots[k]! * (1 - fx) + knots[k + 1]! * fx;
        const low = knots[k + cols]! * (1 - fx) + knots[k + cols + 1]! * fx;
        this.made[o++] = (top * (1 - fy) + low * fy) * 2 - 1;
      }
    }
  }

  /** The noise at a point of the world, -1 to 1. */
  at(x: number, y: number): number {
    const u = x - this.x0;
    const v = y - this.y0;
    const i = u | 0;
    const j = v | 0;
    const fx = u - i;
    const fy = v - j;
    const k = j * this.wide + i;
    const m = this.made;
    return (
      (m[k]! * (1 - fx) + m[k + 1]! * fx) * (1 - fy) +
      (m[k + this.wide]! * (1 - fx) + m[k + this.wide + 1]! * fx) * fy
    );
  }
}

/** Stones laid by eye: which one a point is on, and how far it is inside that stone's edge. */
interface Stone {
  /** The stone's own number, 0 to 1. */
  id: number;
  /** How far in from the gap between it and the next, in world pixels; under 0 is the gap. */
  inside: number;
}

/** Stones over a part of the world, `size` world pixels apart, `gap` between them. */
class Stones {
  private readonly xs: Float32Array;
  private readonly ys: Float32Array;
  private readonly ids: Float32Array;
  private readonly cols: number;
  private readonly gx0: number;
  private readonly gy0: number;
  private readonly size: number;
  private readonly gap: number;
  private readonly here: Stone = { id: 0, inside: 0 };

  constructor(part: GroundRect, size: number, gap: number, salt: number) {
    this.size = size;
    this.gap = gap;
    // A margin past the part, for a point read a little to one side of where it is.
    this.gx0 = Math.floor((part.x - 6) / size) - 1;
    this.gy0 = Math.floor((part.y - 6) / size) - 1;
    this.cols = Math.floor((part.x + part.width + 6) / size) - this.gx0 + 2;
    const rows = Math.floor((part.y + part.height + 6) / size) - this.gy0 + 2;
    const n = this.cols * rows;
    this.xs = new Float32Array(n);
    this.ys = new Float32Array(n);
    this.ids = new Float32Array(n);
    for (let j = 0; j < rows; j++) {
      for (let i = 0; i < this.cols; i++) {
        const cx = this.gx0 + i;
        const cy = this.gy0 + j;
        const k = j * this.cols + i;
        this.xs[k] = (cx + 0.5 + (dice(cx, cy, salt) - 0.5) * 0.72) * size;
        this.ys[k] = (cy + 0.5 + (dice(cx, cy, salt + 1) - 0.5) * 0.72) * size;
        this.ids[k] = dice(cx, cy, salt + 2);
      }
    }
  }

  at(x: number, y: number): Stone {
    const middle =
      (Math.floor(y / this.size) - this.gy0) * this.cols + Math.floor(x / this.size) - this.gx0;
    let near = 1e9;
    let next = 1e9;
    let mine = middle;
    for (let j = -1; j <= 1; j++) {
      for (let i = -1; i <= 1; i++) {
        const k = middle + j * this.cols + i;
        const dx = this.xs[k]! - x;
        const dy = (this.ys[k]! - y) * 1.18;
        const far = dx * dx + dy * dy;
        if (far < near) {
          next = near;
          near = far;
          mine = k;
        } else if (far < next) next = far;
      }
    }
    near = Math.sqrt(near);
    this.here.id = this.ids[mine]!;
    // Rounded as well as spaced: a stone is never bigger than its own reach.
    this.here.inside = Math.min((Math.sqrt(next) - near) / 2 - this.gap, this.size * 0.62 - near);
    return this.here;
  }
}

/** What the painter reads of a place. */
export interface GroundPlan {
  at: (tx: number, ty: number) => TileId | undefined;
  width: number;
  height: number;
  lawn: LawnField;
  season: SeasonId;
  snow: boolean;
}

/** The part of the place to paint, in world pixels. */
export interface GroundRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

/** How high each sheet lies: a shadow is as long as the drop from one to the next. */
const H = {
  deep: 0,
  bank: 4.2,
  track: 5,
  lawn: 7,
  meadow: 8.2,
  longGrass: 9,
  soil: 7.4,
  rim: 10.5,
  boards: 6.6,
  hedge: 13,
} as const;

/** How far round the part asked for is worked out as well, so shadows fall in from outside it. */
const REACH = 12;

/** What a tile is, a bit for each thing the painter asks of it. */
const HEDGE = 1;
const CLIFF = 2;
const BED = 4;
const BOARDS = 8;
const WET = 16;
const ICE = 32;
const TRACK = 64;
const MEADOW = 128;
const LONG = 256;
const STEPS = 512;

const BITS: Record<TileId, number> = {
  grass: 0,
  hedge: HEDGE,
  cliff: CLIFF,
  bed: BED,
  // A pier stands in the water, so there's no bank round it.
  boards: BOARDS | WET,
  water: WET,
  ice: WET | ICE,
  path: TRACK,
  flagstones: TRACK,
  setts: TRACK,
  dirt: TRACK,
  gravel: TRACK,
  steps: TRACK | STEPS,
  meadow: MEADOW,
  longGrass: LONG,
};

/** How many tiles out from the shore the water goes on getting deeper. */
const DEEPEST = 3;

/** The painted ground, `res` pixels to a world pixel. */
export interface PaintedGround {
  width: number;
  height: number;
  data: Uint8ClampedArray<ArrayBuffer>;
}

/** Paints a part of a place's ground, `res` pixels to each of the world's, all at once. */
export function paintGround(plan: GroundPlan, rect: GroundRect, res: number): PaintedGround {
  const steps = paintSteps(plan, rect, res);
  for (;;) {
    const step = steps.next();
    if (step.done) return step.value;
  }
}

/** How many rows of pixels are painted between one rest and the next. */
const ROWS = 12;

/** Paints a part of a place's ground a few rows at a time, for a frame to stop at any `yield`. */
export function* paintSteps(
  plan: GroundPlan,
  rect: GroundRect,
  res: number,
): Generator<undefined, PaintedGround, undefined> {
  const { season, snow, lawn } = plan;
  const at = (tx: number, ty: number) =>
    plan.at(Math.min(plan.width - 1, Math.max(0, tx)), Math.min(plan.height - 1, Math.max(0, ty)));
  const X0 = rect.x - REACH;
  const Y0 = rect.y - REACH;
  const W = (rect.width + REACH * 2) * res;
  const HH = (rect.height + REACH * 2) * res;
  const colour = new Uint8ClampedArray(W * HH * 3);
  const height = new Float32Array(W * HH);

  const c = {
    lawn: all(PAPER.lawn[season]),
    blade: rgb(PAPER.blade[season]),
    bladeLit: rgb(PAPER.bladeLit[season]),
    meadow: all(PAPER.meadow[season]),
    long: all(PAPER.longGrass[season]),
    hedge: all(PAPER.hedge[season]),
    mortar: rgb(PAPER.mortar),
    cobble: all(PAPER.cobble),
    slabGap: rgb(PAPER.slabGap),
    slab: all(PAPER.slab),
    sett: all(PAPER.sett),
    dirt: all(PAPER.dirt),
    pebble: all(PAPER.pebble),
    gravelBed: rgb(PAPER.gravelBed),
    gravel: all(PAPER.gravel),
    boardGap: rgb(PAPER.boardGap),
    board: all(PAPER.board),
    step: all(PAPER.step),
    bank: rgb(PAPER.bank),
    bankShade: rgb(PAPER.bankShade),
    water: all(PAPER.water),
    ripple: rgb(PAPER.ripple),
    ice: all(PAPER.ice),
    crack: rgb(PAPER.iceCrack),
    rim: all(PAPER.bedRim),
    soil: all(PAPER.soil),
    cliff: all(PAPER.cliff),
    bloom: all(PAPER.bloom),
    drift: rgb(PAPER.snowDrift),
  };
  const pick = (from: readonly Rgb[], n: number) =>
    from[Math.min(from.length - 1, Math.floor(n * from.length))]!;

  // What each tile here is, as bits, with room round it for its neighbours and for how far a tile
  // of water is from the shore.
  const pad = DEEPEST + 2;
  const tx0 = Math.floor(X0 / TILE) - pad;
  const ty0 = Math.floor(Y0 / TILE) - pad;
  const across = Math.floor((X0 + rect.width + REACH * 2) / TILE) - tx0 + pad + 1;
  const down = Math.floor((Y0 + rect.height + REACH * 2) / TILE) - ty0 + pad + 1;
  const bits = new Uint16Array(across * down);
  for (let j = 0; j < down; j++) {
    for (let i = 0; i < across; i++) {
      const id = at(tx0 + i, ty0 + j);
      bits[j * across + i] = id === undefined ? 0 : BITS[id];
    }
  }
  /** How many tiles in from the shore each tile of water is, 0 on land. */
  const depth = new Float32Array(across * down);
  for (let j = DEEPEST; j < down - DEEPEST; j++) {
    for (let i = DEEPEST; i < across - DEEPEST; i++) {
      if (!(bits[j * across + i]! & WET)) continue;
      let far = DEEPEST + 1;
      for (let v = -DEEPEST; v <= DEEPEST; v++)
        for (let u = -DEEPEST; u <= DEEPEST; u++)
          if (!(bits[(j + v) * across + i + u]! & WET)) far = Math.min(far, Math.hypot(u, v));
      depth[j * across + i] = far;
    }
  }

  const part = { x: X0, y: Y0, width: rect.width + REACH * 2, height: rect.height + REACH * 2 };
  const fields = new Map<number, Field>();
  /** Smooth noise over this part of the world, its knots `size` apart. */
  const noise = (x: number, y: number, size: number, salt: number) => {
    let f = fields.get(salt);
    if (!f) fields.set(salt, (f = new Field(X0, Y0, part.width, part.height, size, salt)));
    return f.at(x, y);
  };
  const laid = new Map<number, Stones>();
  const stoneAt = (x: number, y: number, size: number, gap: number, salt: number) => {
    let s = laid.get(salt);
    if (!s) laid.set(salt, (s = new Stones(part, size, gap, salt)));
    return s.at(x, y);
  };

  let wx = 0;
  let wy = 0;
  // The four tiles whose middles are round this point, and how much each has to say about it.
  let k00 = 0;
  let w00 = 0;
  let w10 = 0;
  let w01 = 0;
  let w11 = 0;
  /** How far inside the edge of the tiles with this bit the point is, in world pixels. */
  const inside = (bit: number): number =>
    ((bits[k00]! & bit ? w00 : 0) +
      (bits[k00 + 1]! & bit ? w10 : 0) +
      (bits[k00 + across]! & bit ? w01 : 0) +
      (bits[k00 + across + 1]! & bit ? w11 : 0) -
      0.5) *
    TILE;

  let tone: Rgb = c.lawn[MID]!;
  let high: number = H.lawn;
  const put = (what: Rgb, how: number) => {
    tone = what;
    high = how;
  };

  const hedge = (d: number) => {
    // Leaves in clumps, each a round of paper lying over the ones round it.
    const big = stoneAt(wx, wy, 11, -1.6, 31);
    const id = big.id;
    const bulge = big.inside;
    const tier = d < 3.2 ? 0 : id < 0.3 ? 1 : id < 0.72 ? 2 : 3;
    const low = d < 3.2;
    if (low) {
      put(c.hedge[0]!, H.hedge - 2.4);
      return;
    }
    // In winter the snow lies on the tops, and the shaded leaves show under it.
    put(
      c.hedge[bulge < 0.7 ? Math.max(0, tier - 1) : tier]!,
      H.hedge + tier * 0.9 + (bulge > 0.7 ? 0.5 : 0),
    );
  };

  const cliff = () => {
    // Torn strata: each sheet down the face a shade darker, and set back from the one above.
    const down = (((wy % TILE) + TILE) % TILE) + noise(wx, wy, 13, 5) * 2.4 + noise(wx, wy, 5, 6);
    const band = Math.min(4, Math.max(0, Math.floor(down / 7.4)));
    put(c.cliff[4 - band]!, H.lawn + 1 + (4 - band) * 1.1);
    if (down < 3.2) put(c.lawn[3]!, H.lawn + 6);
  };

  const bed = (d: number) => {
    if (d < 4) {
      put(c.rim[noise(wx, wy, 30, 9) > 0 ? 1 : 0]!, H.rim);
      return;
    }
    const row = (((wy + noise(wx, wy, 22, 8) * 1.4) % 11) + 11) % 11;
    put(c.soil[row < 3.4 ? 0 : row < 8 ? 1 : 2]!, H.soil + (row < 3.4 ? 0 : row < 8 ? 0.7 : 1.3));
  };

  const boards = () => {
    const row = Math.floor(wy / 8);
    const y = wy - row * 8;
    if (y < 1) put(c.boardGap, H.boards - 1.4);
    else put(pick(c.board, dice(row, Math.floor(wx / 96), 12)), H.boards + dice(row, 3, 13) * 0.4);
  };

  const water = (d: number) => {
    if (d < 0) {
      put(d < -1.6 ? c.bank : c.bankShade, H.bank);
      return;
    }
    const frozen = inside(ICE);
    // Farther out, how many tiles it is to the shore says how deep it goes.
    const out =
      depth[k00]! * w00 +
      depth[k00 + 1]! * w10 +
      depth[k00 + across]! * w01 +
      depth[k00 + across + 1]! * w11;
    d = Math.min(d, 9) + Math.max(0, out - 0.8) * 17;
    const swell = noise(wx, wy, 34, 14) * 4;
    if (frozen > 1 + noise(wx, wy, 9, 15) * 2) {
      const deep = d + swell;
      const n = noise(wx, wy, 26, 16);
      const sheet = deep < 6 ? 3 : n > 0.32 ? 2 : n < -0.3 ? 0 : 1;
      put(c.ice[sheet]!, 2.2 + sheet * 0.45);
      const crack = stoneAt(wx + noise(wx, wy, 9, 17) * 3, wy, 58, 0, 18);
      if (crack.inside < 0.5 && crack.inside > -4 && deep > 6) put(c.crack, 3.4);
      return;
    }
    const deep = d + swell;
    const sheet = deep < 5 ? 3 : deep < 16 ? 2 : deep < 34 ? 1 : 0;
    put(c.water[sheet]!, sheet * 1.15);
    // A ripple here and there: a thin curl of pale paper.
    const gx = Math.floor(wx / 26);
    const gy = Math.floor(wy / 15);
    if (d > 7 && dice(gx, gy, 19) < 0.24) {
      const cx = (gx + 0.35 + dice(gx, gy, 20) * 0.3) * 26;
      const cy = (gy + 0.35 + dice(gx, gy, 21) * 0.3) * 15;
      const dx = wx - cx;
      if (Math.abs(dx) < 6) {
        const y = cy + Math.sin((dx / 6) * Math.PI) * 1.5;
        if (Math.abs(wy - y) < 0.75 * (1 - (dx / 6) ** 2) + 0.12) put(c.ripple, sheet * 1.15 + 0.8);
      }
    }
  };

  const track = (d: number) => {
    const kind = at(Math.floor(wx / TILE), Math.floor(wy / TILE));
    // Past a tile's own edge the track is whichever of its neighbours runs on into it.
    const id = kind !== undefined && BITS[kind] & TRACK ? kind : nearestTrack(at, wx, wy);
    // Snow drifts in from the sides, and over the odd stone.
    const drift = snow && d < 5 + noise(wx, wy, 12, 22) * 4 + noise(wx, wy, 5, 23) * 1.5;
    if (id === 'flagstones') {
      const slab = slabAt(wx, wy);
      if (slab.inside < 0) put(snow ? c.drift : c.slabGap, H.track - 0.5);
      else put(pick(c.slab, slab.id), H.track + 0.4 + slab.id * 0.5);
    } else if (id === 'setts') {
      const row = Math.floor(wy / 7);
      const col = Math.floor((wx + (row % 2) * 5.5) / 11);
      const ux = wx + (row % 2) * 5.5 - col * 11;
      const uy = wy - row * 7;
      if (ux < 1.1 || uy < 1.1) put(snow ? c.drift : c.slabGap, H.track - 0.9);
      else put(pick(c.sett, dice(col, row, 24)), H.track - 0.2 + dice(col, row, 25) * 0.4);
    } else if (id === 'dirt') {
      const n = noise(wx, wy, 21, 26) + noise(wx, wy, 8, 27) * 0.4;
      const sheet = d < 4 ? 0 : n > 0.24 ? 2 : 1;
      put(c.dirt[sheet]!, H.track - 0.6 + sheet * 0.5);
      const s = stoneAt(wx, wy, 19, 4.6, 28);
      if (s.inside > 0 && s.id < 0.34) put(pick(c.pebble, s.id * 2.9), H.track + 1.1);
    } else if (id === 'gravel') {
      const s = stoneAt(wx, wy, 6, 0.7, 29);
      if (s.inside < 0) put(c.gravelBed, H.track - 0.6);
      else put(pick(c.gravel, s.id), H.track + 0.1 + s.id * 0.5);
    } else if (id === 'steps') {
      const y = ((wy % 11) + 11) % 11;
      put(c.step[y < 3 ? 2 : y < 9 ? 1 : 0]!, H.track + (y < 3 ? 1.6 : y < 9 ? 0.9 : 0));
      return;
    } else {
      const s = stoneAt(wx, wy, 11.5, 0.9, 30);
      const lost = d < 5 && s.id > 0.72;
      if (s.inside < 0 || lost) put(snow ? c.drift : c.mortar, H.track - 0.7);
      else put(pick(c.cobble, s.id), H.track + 0.2 + s.id * 0.7);
    }
    if (drift) put(c.drift, H.track + 1.2);
  };

  const field = (tx: number, ty: number) => lawn.corner(tx, ty);
  const grass = () => {
    const u = wx / TILE;
    const v = wy / TILE;
    const i = Math.min(plan.width - 1, Math.max(0, Math.floor(u)));
    const j = Math.min(plan.height - 1, Math.max(0, Math.floor(v)));
    const fx = Math.min(1, Math.max(0, u - i));
    const fy = Math.min(1, Math.max(0, v - j));
    const t =
      (field(i, j) * (1 - fx) + field(i + 1, j) * fx) * (1 - fy) +
      (field(i, j + 1) * (1 - fx) + field(i + 1, j + 1) * fx) * fy;
    const n = Math.min(4, Math.max(0, Math.round(t + noise(wx, wy, 15, 1) * 0.34)));
    put(c.lawn[n]!, H.lawn + n * 0.24);
  };

  const meadow = (d: number) => {
    const n = noise(wx, wy, 17, 2);
    const sheet = d < 5 ? 0 : n > 0.2 ? 2 : 1;
    put(c.meadow[sheet]!, H.meadow + sheet * 0.35);
  };
  const longGrass = (d: number) => {
    const n = noise(wx, wy, 13, 3);
    const sheet = d < 4 ? 0 : n > 0.1 ? 2 : 1;
    put(c.long[sheet]!, H.longGrass + sheet * 0.4);
  };

  for (let py = 0; py < HH; py++) {
    if (py % ROWS === 0) yield;
    wy = Y0 + (py + 0.5) / res;
    const v = wy / TILE - 0.5;
    const j = Math.floor(v);
    const fy = v - j;
    for (let px = 0; px < W; px++) {
      wx = X0 + (px + 0.5) / res;
      const u = wx / TILE - 0.5;
      const i = Math.floor(u);
      const fx = u - i;
      k00 = (j - ty0) * across + i - tx0;
      const any = bits[k00]! | bits[k00 + 1]! | bits[k00 + across]! | bits[k00 + across + 1]!;
      if (any === 0) grass();
      else {
        w00 = (1 - fx) * (1 - fy);
        w10 = fx * (1 - fy);
        w01 = (1 - fx) * fy;
        w11 = fx * fy;
        // Cut by hand: no edge is quite straight, and a grassy one is snipped into blades.
        const hand = noise(wx, wy, 11, 10) * 1.5;
        const snip = noise(wx, wy, 3.2, 11) * 1.3;
        let d = 0;
        if (any & HEDGE && (d = inside(HEDGE) + hand + snip) > 0) hedge(d);
        else if (any & CLIFF && inside(CLIFF) > 0) cliff();
        else if (any & BED && (d = inside(BED)) > 0) bed(d);
        else if (any & BOARDS && inside(BOARDS) > 0) boards();
        else if (any & WET && (d = inside(WET) + hand * 1.3) > -3.4) water(d);
        else if (
          any & TRACK &&
          // Steps are cut square through the bank they climb.
          (d = inside(TRACK) + (any & STEPS && inside(STEPS) > 0 ? 9 : (hand + snip) * 0.7)) > 0
        )
          track(d);
        else if (any & LONG && (d = inside(LONG) + hand + snip) > 0) longGrass(d);
        else if (any & MEADOW && (d = inside(MEADOW) + hand + snip) > 0) meadow(d);
        else grass();
      }
      const o = py * W + px;
      colour[o * 3] = tone[0];
      colour[o * 3 + 1] = tone[1];
      colour[o * 3 + 2] = tone[2];
      height[o] = high;
    }
  }

  // Blades snipped out of the lawn, standing up off it, and the meadow's flowers.
  const stamp = (x: number, y: number, r: number, what: Rgb, how: number) => {
    const x0 = Math.max(0, Math.floor((x - r - X0) * res));
    const x1 = Math.min(W - 1, Math.ceil((x + r - X0) * res));
    const y0 = Math.max(0, Math.floor((y - r - Y0) * res));
    const y1 = Math.min(HH - 1, Math.ceil((y + r - Y0) * res));
    for (let j = y0; j <= y1; j++) {
      for (let i = x0; i <= x1; i++) {
        const dx = X0 + (i + 0.5) / res - x;
        const dy = Y0 + (j + 0.5) / res - y;
        if (dx * dx + dy * dy > r * r) continue;
        const o = j * W + i;
        colour[o * 3] = what[0];
        colour[o * 3 + 1] = what[1];
        colour[o * 3 + 2] = what[2];
        height[o] = Math.max(height[o]!, how);
      }
    }
  };
  const blade = (x: number, y: number, lean: number, tall: number, what: Rgb, how: number) => {
    for (let k = 0; k <= 7; k++) {
      const t = k / 7;
      stamp(x + lean * t * t, y - tall * t, 1.05 * (1 - t * 0.78), what, how);
    }
  };
  const CELL = 21;
  for (let gy = Math.floor(Y0 / CELL) - 1; gy <= (Y0 + rect.height + REACH * 2) / CELL + 1; gy++) {
    for (let gx = Math.floor(X0 / CELL) - 1; gx <= (X0 + rect.width + REACH * 2) / CELL + 1; gx++) {
      const x = (gx + 0.2 + dice(gx, gy, 40) * 0.6) * CELL;
      const y = (gy + 0.3 + dice(gx, gy, 41) * 0.6) * CELL;
      const id = at(Math.floor(x / TILE), Math.floor(y / TILE));
      const roll = dice(gx, gy, 42);
      // Only where all of it lies on the grass it's cut from.
      const clear = [-6, 6].every(
        (e) => at(Math.floor((x + e) / TILE), Math.floor((y + e) / TILE)) === id,
      );
      if (!clear) continue;
      if (id === 'grass' && roll < 0.3) {
        blade(x - 2, y, -2.2, 4.6, c.blade, H.lawn + 1.5);
        blade(x + 2, y, 2.4, 5, c.blade, H.lawn + 1.5);
        blade(x, y, 0.3, 7, c.bladeLit, H.lawn + 1.9);
      } else if ((id === 'meadow' || id === 'longGrass') && roll < 0.75) {
        const how = (id === 'meadow' ? H.meadow : H.longGrass) + 1.8;
        blade(x - 2.4, y, -3, 6, id === 'meadow' ? c.meadow[0]! : c.long[0]!, how);
        blade(x + 2.4, y, 3, 6.6, id === 'meadow' ? c.meadow[0]! : c.long[0]!, how);
        blade(x, y, 0.6, 9, id === 'meadow' ? c.meadow[2]! : c.long[2]!, how + 0.4);
        if (id === 'meadow' && !snow && roll < 0.4) {
          const what = pick(c.bloom, dice(gx, gy, 43));
          stamp(x + 0.6, y - 9.5, 1.9, what, how + 1);
          stamp(x + 0.6, y - 9.5, 0.7, c.bloom[1]!, how + 1.3);
        }
      }
    }
  }

  // Light from the top left: each sheet's shadow on the ones below it, and its own near lip lit.
  const outW = rect.width * res;
  const outH = rect.height * res;
  const data = new Uint8ClampedArray(outW * outH * 4);
  const off = REACH * res;
  const longest = Math.round(9 * res);
  for (let y = 0; y < outH; y++) {
    if (y % (ROWS * 3) === 0) yield;
    for (let x = 0; x < outW; x++) {
      const o = (y + off) * W + x + off;
      const here = height[o]!;
      let dark = 0;
      for (let k = 1; k <= longest; k += k < 5 ? 1 : 2) {
        const q = height[o - k * W - ((k * 3) >> 2)]!;
        // A sheet's shadow reaches as far as it stands above what it falls on.
        const over = q - here - (k / res) * 0.95;
        if (over > dark) dark = over;
      }
      const lip = here - height[o - W - 1]!;
      let shade = 1 - Math.min(0.42, dark * 0.24 + (dark > 0 ? 0.045 : 0));
      if (lip > 0.15) shade += Math.min(0.13, 0.05 + lip * 0.035);
      shade += paperGrain((rect.x * res + x) | 0, (rect.y * res + y) | 0) * 0.022;
      const lift = shade > 1 ? (shade - 1) * 40 : 0;
      const i = (y * outW + x) * 4;
      // The shade leans to the night's plum rather than to grey.
      const cool = Math.max(0, 1 - shade) * 34;
      data[i] = colour[o * 3]! * shade + lift + cool * 0.35;
      data[i + 1] = colour[o * 3 + 1]! * shade + lift;
      data[i + 2] = colour[o * 3 + 2]! * shade + lift + cool;
      data[i + 3] = 255;
    }
  }
  return { width: outW, height: outH, data };
}

/** A flagstone: slabs in courses 25 deep, each its own width, so no two joints line up. */
function slabAt(x: number, y: number): { id: number; inside: number } {
  const DEEP = 25;
  const row = Math.floor(y / DEEP);
  const wide = 34 + Math.floor(dice(row, 0, 50) * 12);
  const shift = dice(row, 1, 51) * wide;
  const col = Math.floor((x + shift) / wide);
  // Each joint a little off the course's own spacing.
  const joint = (c: number) => c * wide + (dice(c, row, 52) - 0.5) * 11 - shift;
  let left = joint(col);
  let right = joint(col + 1);
  let mine = col;
  if (x < left) {
    mine = col - 1;
    right = left;
    left = joint(mine);
  } else if (x >= right) {
    mine = col + 1;
    left = right;
    right = joint(mine + 1);
  }
  const top = row * DEEP;
  const inside = Math.min(x - left, right - x, y - top, top + DEEP - y) - 0.75;
  return { id: dice(mine, row, 53), inside };
}

/** The track a point just off the end of one belongs to: the nearest of the tiles round it. */
function nearestTrack(
  at: (tx: number, ty: number) => TileId | undefined,
  wx: number,
  wy: number,
): TileId | undefined {
  const tx = Math.floor(wx / TILE);
  const ty = Math.floor(wy / TILE);
  let best: TileId | undefined;
  let far = 1e9;
  for (let j = -1; j <= 1; j++) {
    for (let i = -1; i <= 1; i++) {
      const id = at(tx + i, ty + j);
      if (id === undefined || !(BITS[id] & TRACK)) continue;
      const dx = Math.max((tx + i) * TILE - wx, 0, wx - (tx + i + 1) * TILE);
      const dy = Math.max((ty + j) * TILE - wy, 0, wy - (ty + j + 1) * TILE);
      const d = dx * dx + dy * dy;
      if (d < far) {
        far = d;
        best = id;
      }
    }
  }
  return best;
}
