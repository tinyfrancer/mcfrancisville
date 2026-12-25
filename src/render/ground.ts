import { TILE_SIZE } from '../config/world';
import { bake, inFull } from '../sprites/bake';
import { PALETTE, SHADOW_ALPHA } from '../sprites/palette';
import { PROP_ART } from '../sprites/props';
import { DECAL_ART, DECAL_PALETTE } from '../sprites/clutter';
import type { ClutterRule } from '../data/clutter';
import { GROUND_LOOKS, type GroundLookId } from '../data/seasons';
import { decalsOf, type Decal } from './clutter';
import { lawnOf } from './lawn';
import { puddlesOf, type Puddle } from './puddles';
import { PUDDLE_ART, PUDDLE_PALETTE } from '../sprites/puddles';
import type { LawnField } from '../sprites/lawn';
import {
  paintGround,
  paintSteps,
  type GroundPlan,
  type PaintedGround,
} from '../sprites/paperGround';
import { canvasBehind, resOf, stageOf } from './stage';
import { tileAt, type TileMap } from '../systems/grid';
import type { TileId } from '../types/ids';
import type { Point, Size } from './camera';
import {
  changedTiles,
  Chunks,
  chunkGrid,
  chunkRect,
  chunksInView,
  chunksTouching,
  type ChunkRect,
} from './chunks';

export { SHADOW_ALPHA };

/** Fills an ellipse centred on (cx, cy), `w` across and `h` down, as a round of paper is cut. */
export function fillPixelEllipse(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  w: number,
  h: number,
): void {
  if (w <= 0 || h <= 0) return;
  ctx.beginPath();
  ctx.ellipse(cx, cy, w / 2, h / 2, 0, 0, Math.PI * 2);
  ctx.fill();
}

let shade: HTMLCanvasElement | null = null;

/** A round of shade, darkest in the middle, drawn once and stretched to each thing's foot. */
function roundShade(): HTMLCanvasElement {
  if (shade) return shade;
  const size = 64;
  const canvas = blank(size, size);
  const g = canvas.getContext('2d');
  if (g) {
    const image = g.createImageData(size, size);
    const n = parseInt(PALETTE.ink.slice(1), 16);
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const d = Math.hypot(x + 0.5 - size / 2, y + 0.5 - size / 2) / (size / 2);
        if (d >= 1) continue;
        const t = Math.min(1, (1 - d) * 2.2);
        image.data.set(
          [(n >> 16) & 0xff, (n >> 8) & 0xff, n & 0xff, t * t * (3 - 2 * t) * 255],
          (y * size + x) * 4,
        );
      }
    }
    g.putImageData(image, 0, 0);
  }
  shade = canvas;
  return canvas;
}

/** Lays a soft shadow centred on (cx, cy), `w` across and `h` down. */
export function softShadow(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  w: number,
  h: number,
): void {
  const was = ctx.globalAlpha;
  ctx.globalAlpha = was * SHADOW_ALPHA * 1.35;
  ctx.drawImage(roundShade(), cx - w / 2, cy - h / 2, w, h);
  ctx.globalAlpha = was;
}

function context(canvas: HTMLCanvasElement): CanvasRenderingContext2D {
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('no 2d context');
  return ctx;
}

function blank(width: number, height: number): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  return canvas;
}

/**
 * How far, in tiles, beyond a chunk's edge its bake reaches: a tile is drawn from its neighbours,
 * a hedge's shadow falls a few pixels onto the tile below and a bed's onto the one beside, so a
 * chunk baked with a ring of its neighbours' tiles comes out pixel for pixel as the whole map
 * would, and the seams between chunks aren't there.
 */
const BAKE_MARGIN = 1;

/**
 * How fine the ground is painted: two to a world pixel, a touch softer than what stands on it, so
 * the town's paper people read against it. A chunk she hasn't come to before is drafted at one, so
 * a frame never waits on it, and painted fine in the frames after.
 */
const FINE = 2;
const DRAFT = 1;
/** The most chunks kept: a few screens' worth, the ones she left longest ago let go first. */
const MOST_CHUNKS = 40;
/** How far past the view the ground is painted ahead of her, in world pixels. */
const PAST = 3 * TILE_SIZE;
/** How long a frame may spend painting, in milliseconds. */
const PAINT_MS = 6;

/**
 * A place's ground, baked in chunks (decision 138, superseding 23's one canvas): each tile grass
 * with whatever lies on it shaped by its neighbours (`sprites/terrain.ts`), then the place's
 * clutter (fallen leaves, pebbles, lily pads), and over it all the shadows. A chunk is baked the
 * first time the camera reaches it and kept; each frame copies only the chunks under the view.
 * When the tiles change (the pond freezing over, `retile`) only the chunks they touch are baked
 * again, and when she leaves the place (`release`) the lot is let go, to be baked again as she
 * comes back to it.
 */
export class Ground {
  private map: TileMap;
  private readonly clutter: readonly ClutterRule[];
  private decals: Decal[];
  private readonly chunks: Chunks<HTMLCanvasElement>;
  /** The chunks painted fine, the one drawn longest ago first; the rest are drafts. */
  private readonly painted = new Set<number>();
  /** The chunk being painted fine, a few rows a frame. */
  private painting: { index: number; steps: ReturnType<typeof paintSteps> } | null = null;
  private done = false;
  /** That chunk's paint once it's done, for the chunk to be baked from; null bakes a draft. */
  private fine: PaintedGround | null = null;
  /** The tone at each corner of the lawn (V1's L2), from where the trees, doors and gates stand. */
  private readonly lawn: LawnField;
  /** Whether it's baked as it looks in the rain, dark and with puddles (V1's L3). */
  private isWet = false;
  private puddles: Puddle[] | null = null;
  /**
   * The season it's baked in (V1's L4): its colours, what lies on the lawn, and snow. October's
   * (`autumn`) is the ground as it always was.
   */
  private shown: GroundLookId = 'autumn';

  constructor(map: TileMap, clutter: readonly ClutterRule[] = [], chunkTiles?: number) {
    this.map = map;
    this.clutter = clutter;
    this.decals = this.decalsNow();
    this.lawn = lawnOf(map);
    this.chunks = new Chunks(chunkGrid(map, chunkTiles), (i) => inFull(() => this.bakeChunk(i)));
  }

  get size(): Size {
    return { width: this.chunks.grid.width, height: this.chunks.grid.height };
  }

  /**
   * Draws the ground under a view whose top-left is `cam`. A chunk that isn't painted yet is drafted
   * there and then, and painted fine over the next frames, a few milliseconds of each: those in
   * view first, then those just past it, so where she walks to is ready before she's there.
   */
  draw(ctx: CanvasRenderingContext2D, cam: Point, view: Size): void {
    const { grid } = this.chunks;
    for (const i of chunksInView(grid, cam, view)) {
      const rect = chunkRect(grid, i);
      ctx.drawImage(this.chunks.get(i), rect.x - cam.x, rect.y - cam.y);
      // Seen this frame, so the last to be let go of.
      if (this.painted.delete(i)) this.painted.add(i);
    }
    this.paintOn(cam, view);
  }

  /** Whether everything in and near the last view drawn is painted fine, with nothing left to do. */
  get settled(): boolean {
    return this.done;
  }

  /** Spends a little of this frame painting the next chunk that wants it, if any does. */
  private paintOn(cam: Point, view: Size): void {
    const { grid } = this.chunks;
    if (!this.painting) {
      const past = { x: cam.x - PAST, y: cam.y - PAST };
      const wide = { width: view.width + PAST * 2, height: view.height + PAST * 2 };
      const wanted = (i: number) => !this.painted.has(i);
      const index =
        chunksInView(grid, cam, view).find(wanted) ?? chunksInView(grid, past, wide).find(wanted);
      this.done = index === undefined;
      if (index === undefined) return;
      this.painting = { index, steps: paintSteps(this.plan(), chunkRect(grid, index), FINE) };
    }
    const { index, steps } = this.painting;
    const until = performance.now() + PAINT_MS;
    do {
      const step = steps.next();
      if (!step.done) continue;
      this.painting = null;
      this.chunks.invalidate([index]);
      this.fine = step.value;
      this.chunks.get(index);
      this.fine = null;
      this.painted.add(index);
      if (this.painted.size > MOST_CHUNKS) {
        const oldest = this.painted.values().next().value!;
        this.painted.delete(oldest);
        this.chunks.invalidate([oldest]);
      }
      return;
    } while (performance.now() < until);
  }

  /** What the painter reads of the place, as it is in its season. */
  private plan(): GroundPlan {
    const { map, lawn } = this;
    const { season, snow = false } = GROUND_LOOKS[this.shown];
    const at = (tx: number, ty: number) => tileAt(map, tx, ty);
    return { at, width: map.width, height: map.height, lawn, season, snow };
  }

  /** Lets go of every chunk, painted and drafted. */
  private forget(): void {
    this.chunks.release();
    this.painted.clear();
    this.painting = null;
  }

  /**
   * Lays new tiles over the same map (the pond frozen over, or thawed), and lets go of every
   * chunk a changed tile reaches, so it's baked afresh the next time it's drawn.
   */
  retile(tiles: readonly TileId[]): void {
    const changed = changedTiles(this.map.tiles, tiles, this.map.width);
    if (changed.length === 0) return;
    this.map = { ...this.map, tiles: [...tiles] };
    this.decals = this.decalsNow();
    this.puddles = null;
    const touched = chunksTouching(this.chunks.grid, changed, BAKE_MARGIN);
    this.chunks.invalidate(touched);
    for (const i of touched) this.painted.delete(i);
    this.painting = null;
  }

  /**
   * Bakes the ground wet, dark with puddles on the paths, or dry again (V1's L3): every chunk is
   * let go when the day's weather turns it, and baked afresh as it's drawn; never per frame.
   */
  wet(wet: boolean): void {
    if (wet === this.isWet) return;
    this.isWet = wet;
    this.forget();
  }

  /**
   * Bakes the ground as it is in a season (V1's L4): its colours, its decals and its snow. Every
   * chunk is let go when the season (or autumn's drifts) turn, and baked afresh as it's drawn, so
   * it costs one bake a chunk a season, never a frame.
   */
  look(look: GroundLookId): void {
    if (look === this.shown) return;
    this.shown = look;
    this.decals = this.decalsNow();
    this.forget();
  }

  /** A tile's colour as baked, the average of its pixels, 0 to 255 a channel (the smoke check). */
  colourAt(tx: number, ty: number): number[] {
    const { grid } = this.chunks;
    const T = TILE_SIZE;
    const per = grid.size / T;
    const index = Math.floor(ty / per) * grid.cols + Math.floor(tx / per);
    const rect = chunkRect(grid, index);
    const chunk = this.chunks.get(index);
    const k = resOf(chunk);
    const g = context(chunk);
    const data = g.getImageData((tx * T - rect.x) * k, (ty * T - rect.y) * k, T * k, T * k).data;
    const sum = [0, 0, 0];
    for (let i = 0; i < data.length; i += 4) for (let c = 0; c < 3; c++) sum[c]! += data[i + c]!;
    return sum.map((c) => Math.round(c / (T * T * k * k)));
  }

  /** The season it's baked in now. */
  get looks(): GroundLookId {
    return this.shown;
  }

  /** The decals on the ground in its season: the place's own, less what's hidden, and the added. */
  private decalsNow(): Decal[] {
    const look = GROUND_LOOKS[this.shown];
    const rules = look.adds.length ? [...this.clutter, ...look.adds] : this.clutter;
    const decals = decalsOf(this.map, rules, (id) => DECAL_ART[id].length);
    return look.hides.length ? decals.filter((d) => !look.hides.includes(d.decal)) : decals;
  }

  /** Lets go of every baked chunk, for a place she has left. */
  release(): void {
    this.forget();
  }

  /** How many chunks are baked now, and the canvas memory they hold, in bytes. */
  get memory(): { chunks: number; bytes: number } {
    const { grid } = this.chunks;
    let bytes = 0;
    for (let i = 0; i < grid.cols * grid.rows; i++) {
      if (!this.chunks.has(i)) continue;
      const { width, height } = chunkRect(grid, i);
      const res = this.painted.has(i) ? FINE : DRAFT;
      bytes += width * height * res * res * 4;
    }
    return { chunks: this.chunks.baked, bytes };
  }

  /** The whole ground on one canvas, for checking the chunks against (`groundSeams`). */
  whole(): HTMLCanvasElement {
    const { width, height } = this.size;
    const canvas = blank(width, height);
    const g = context(canvas);
    const { grid } = this.chunks;
    for (let i = 0; i < grid.cols * grid.rows; i++) {
      const rect = chunkRect(grid, i);
      const chunk = canvasBehind(this.bakeChunk(i));
      g.drawImage(chunk, rect.x, rect.y);
    }
    return canvas;
  }

  private bakeChunk(index: number): HTMLCanvasElement {
    const rect = chunkRect(this.chunks.grid, index);
    const res = this.fine ? FINE : DRAFT;
    const painted = this.fine ?? paintGround(this.plan(), rect, DRAFT);
    const canvas = stageOf(document.createElement('canvas'), res);
    canvas.width = rect.width;
    canvas.height = rect.height;
    const g = context(canvas);
    const { map } = this;
    const T = TILE_SIZE;
    const { snow = false } = GROUND_LOOKS[this.shown];
    g.putImageData(new ImageData(painted.data, painted.width, painted.height), 0, 0);
    g.translate(-rect.x, -rect.y);
    const tx0 = Math.max(0, Math.floor(rect.x / T) - BAKE_MARGIN);
    const ty0 = Math.max(0, Math.floor(rect.y / T) - BAKE_MARGIN);
    const tx1 = Math.min(map.width, Math.ceil((rect.x + rect.width) / T) + BAKE_MARGIN);
    const ty1 = Math.min(map.height, Math.ceil((rect.y + rect.height) / T) + BAKE_MARGIN);
    for (const d of this.decals) {
      if (d.tx < tx0 || d.tx >= tx1 || d.ty < ty0 || d.ty >= ty1) continue;
      const art = DECAL_ART[d.decal][d.look]!;
      g.drawImage(bake(`decal:${d.decal}:${d.look}`, art, DECAL_PALETTE), d.tx * T, d.ty * T);
    }
    // No puddles stand on snow; the snow's own shade does for wet (V1's L4).
    if (this.isWet && !snow) this.drawWet(g, rect, { tx0, ty0, tx1, ty1 });
    drawShadows(g, map, rect);
    return canvas;
  }

  /** The rain on the ground as it's baked: everything a shade darker, and the puddles. */
  private drawWet(
    g: CanvasRenderingContext2D,
    rect: ChunkRect,
    tiles: { tx0: number; ty0: number; tx1: number; ty1: number },
  ): void {
    g.globalCompositeOperation = 'multiply';
    g.fillStyle = PALETTE.wetGround;
    g.fillRect(rect.x, rect.y, rect.width, rect.height);
    g.globalCompositeOperation = 'source-over';
    this.puddles ??= puddlesOf(this.map);
    for (const p of this.puddles) {
      if (p.tx < tiles.tx0 || p.tx >= tiles.tx1 || p.ty < tiles.ty0 || p.ty >= tiles.ty1) continue;
      g.drawImage(bake(`puddle:${p.look}`, PUDDLE_ART[p.look]!, PUDDLE_PALETTE), p.x, p.y);
    }
  }
}

/**
 * The shadow each thing that stands here lays on the ground, down and to the right as every sheet's
 * falls (the ground's own sheets lay theirs in `paintGround`): soft at its edge, and darkest at its
 * foot. Every prop on the map is drawn, so one that crosses a seam is the same on both sides of it.
 */
function drawShadows(g: CanvasRenderingContext2D, map: TileMap, rect: ChunkRect): void {
  const T = TILE_SIZE;
  for (const prop of map.props) {
    const { w, h, dy = 0 } = PROP_ART[prop.id].shadow;
    const cx = (prop.tx + prop.w / 2) * T;
    const y = (prop.ty + prop.h) * T - 2 - dy;
    if (cx + w < rect.x || cx - w > rect.x + rect.width) continue;
    if (y + h < rect.y || y - h > rect.y + rect.height) continue;
    softShadow(g, cx + w * 0.05, y, w * 1.12, h * 1.25);
  }
}
