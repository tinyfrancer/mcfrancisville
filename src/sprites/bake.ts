import { cutPaper, type CutOptions } from './paper';
import {
  rasterize,
  rasterizeLayers,
  type Layer,
  type Palette,
  type Raster,
  type RasterOptions,
  type SpriteSource,
} from './sprite';

const cache = new Map<string, HTMLCanvasElement>();

/** How a baked sprite is cut out of paper; a sprite here is one that can be. */
const paper = new WeakMap<HTMLCanvasElement, CutOptions>();

/** Each sprite's cut-paper selves, by how fine they're cut. */
const cuts = new WeakMap<HTMLCanvasElement, Map<number, HTMLCanvasElement>>();

/**
 * Draws a sprite once and hands back the same canvas every time after. The key names the
 * combination (sprite, palette, flip), since two palettes of one grid are two different pictures.
 */
export function bake(
  key: string,
  source: SpriteSource,
  palette: Palette,
  options: RasterOptions & CutOptions = {},
): HTMLCanvasElement {
  return cached(scaled(key, options), () => rasterize(source, palette, options), options);
}

/** `bake` for a stack of layers, such as the paper doll. The key must name every layer. */
export function bakeLayers(
  key: string,
  layers: () => readonly Layer[],
  options: RasterOptions & CutOptions = {},
): HTMLCanvasElement {
  return cached(scaled(key, options), () => rasterizeLayers(layers(), options), options);
}

/** One grid at two scales is two pictures, so the scale is part of the key. */
function scaled(key: string, options: RasterOptions): string {
  return options.scale && options.scale !== 1 ? `${key}@${options.scale}` : key;
}

function cached(key: string, draw: () => Raster, options: CutOptions): HTMLCanvasElement {
  const hit = cache.get(key);
  if (hit) return hit;
  const canvas = canvasOf(draw());
  paper.set(canvas, options);
  cache.set(key, canvas);
  return canvas;
}

function canvasOf(raster: Raster): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = raster.width;
  canvas.height = raster.height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('no 2d context');
  ctx.putImageData(new ImageData(raster.data, raster.width, raster.height), 0, 0);
  return canvas;
}

/** Whether a canvas is a sprite, and so is shown as cut paper. */
export function isBaked(canvas: HTMLCanvasElement): boolean {
  return paper.has(canvas);
}

/** Says a canvas made from sprites elsewhere (a window with its goods in) is cut as they are. */
export function asPaper(canvas: HTMLCanvasElement, options: CutOptions = {}): HTMLCanvasElement {
  paper.set(canvas, options);
  return canvas;
}

/** How a sprite is cut, for one made from it to be cut the same way. */
export function paperOf(canvas: HTMLCanvasElement): CutOptions {
  return paper.get(canvas) ?? {};
}

/**
 * How long is left to cut new paper in, in milliseconds. A place she walks into for the first time
 * has dozens of sprites to cut; a frame cuts what it has time for, and shows the rest as they were
 * baked for the frame or two until it's their turn. Without a frame to keep to, there's no end to it.
 */
let budget = Infinity;

/** Makes something that's kept (a room's walls, a chunk of ground) with all the time it takes. */
export function inFull<T>(make: () => T): T {
  const was = budget;
  budget = Infinity;
  try {
    return make();
  } finally {
    budget = was;
  }
}

/** Gives this frame so long to cut new sprites. */
export function spend(ms: number): void {
  budget = ms;
}

/**
 * A sprite cut out of paper, `res` pixels to each of its own (`cutPaper`), with `PAPER_PAD` round
 * it: made the first time it's shown that fine, and kept. Null if this frame has no time left.
 */
export function cutOf(sprite: HTMLCanvasElement, res: number): HTMLCanvasElement | null {
  let made = cuts.get(sprite);
  const hit = made?.get(res);
  if (hit) return hit;
  if (budget <= 0) return null;
  const { width, height } = sprite;
  const source = sprite.getContext('2d');
  if (!source || width === 0 || height === 0) return null;
  const from = performance.now();
  const { data } = source.getImageData(0, 0, width, height);
  const cut = canvasOf(cutPaper({ width, height, data }, res, paper.get(sprite)));
  if (!made) cuts.set(sprite, (made = new Map()));
  made.set(res, cut);
  budget -= performance.now() - from;
  return cut;
}
