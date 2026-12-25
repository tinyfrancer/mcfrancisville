import { cutOf, isBaked, paperOf, spend } from '../sprites/bake';
import { PAPER_PAD } from '../sprites/paper';

/*
 * The stage the paper town stands on (docs/art_style.md, "Cut paper"). The game still lays itself
 * out in world pixels, 32 to a tile: every view, pass and effect reads a canvas `width` × `height`
 * of them and draws a sprite at its corner in them. The canvas behind it is finer, `res` of its own
 * pixels to each, and a sprite drawn onto it is drawn as its cut-paper self. Only this file knows.
 */

/** The finest the stage is drawn: three to a world pixel is one to one on an iPhone at Close. */
const FINEST = 3;

/** How long a frame may spend cutting sprites it hasn't shown before, in milliseconds. */
const CUTTING_MS = 14;

interface Behind {
  canvas: HTMLCanvasElement;
  res: number;
}

const stages = new WeakMap<object, Behind>();

/** How fine the stage is for a screen that shows `scale` device pixels to a world pixel. */
export function resFor(scale: number): number {
  return Math.min(FINEST, Math.max(2, Math.round(scale)));
}

/** The canvas really drawn on behind a stage, or the canvas itself where there's none. */
export function canvasBehind(canvas: HTMLCanvasElement): HTMLCanvasElement {
  return stages.get(canvas)?.canvas ?? canvas;
}

/** How many of its own pixels a canvas has to each world pixel: 1 for any but a stage. */
export function resOf(canvas: HTMLCanvasElement): number {
  return stages.get(canvas)?.res ?? 1;
}

type Draw = CanvasRenderingContext2D['drawImage'];

/**
 * A canvas as the game reads it, `width` × `height` world pixels, drawn on `res` times finer. It
 * stands in for the canvas everywhere in `render/`: its size, its box on the page, and a context
 * that measures in world pixels, cuts each baked sprite out of paper as it draws it, and says it
 * belongs to this canvas and not the finer one. Setting its size sizes and clears the real one.
 */
export function stageOf(canvas: HTMLCanvasElement, res = 1): HTMLCanvasElement {
  const behind: Behind = { canvas, res };
  let width = 0;
  let height = 0;
  let paper: CanvasRenderingContext2D | null = null;

  const measure = () => {
    canvas.width = Math.max(0, Math.round(width * behind.res));
    canvas.height = Math.max(0, Math.round(height * behind.res));
    settle();
  };
  // Sizing a canvas puts its context back to how it came.
  const settle = () => {
    if (!paper) return;
    paper.setTransform(behind.res, 0, 0, behind.res, 0, 0);
    smooth(paper);
  };

  const stage = {
    get width() {
      return width;
    },
    set width(w: number) {
      width = w;
      measure();
    },
    get height() {
      return height;
    },
    set height(h: number) {
      height = h;
      measure();
    },
    get style() {
      return canvas.style;
    },
    getBoundingClientRect: () => canvas.getBoundingClientRect(),
    getContext: () => {
      if (!paper) {
        paper = canvas.getContext('2d');
        if (paper) {
          dress(paper, stage as unknown as HTMLCanvasElement, behind);
          settle();
        }
      }
      return paper;
    },
  };
  stages.set(stage, behind);
  return stage as unknown as HTMLCanvasElement;
}

/** How fine a stage is drawn from now on; the next size it's given is drawn that fine. */
export function refine(stage: HTMLCanvasElement, res: number): void {
  const behind = stages.get(stage);
  if (behind) behind.res = res;
}

/** A new canvas to draw a layer of a frame on, as fine as `like` unless told otherwise. */
export function layerLike(like: HTMLCanvasElement, res = resOf(like)): HTMLCanvasElement {
  return stageOf(document.createElement('canvas'), res);
}

/** Says a new frame has begun: it may cut a few milliseconds' worth of new paper. */
export function beginFrame(): void {
  spend(CUTTING_MS);
}

function smooth(ctx: CanvasRenderingContext2D): void {
  const proto = Object.getPrototypeOf(ctx) as object;
  const own = Object.getOwnPropertyDescriptor(proto, 'imageSmoothingEnabled');
  own?.set?.call(ctx, true);
}

/** Teaches a stage's own context to draw in world pixels and paper. */
function dress(ctx: CanvasRenderingContext2D, stage: HTMLCanvasElement, behind: Behind): void {
  const plain = ctx.drawImage.bind(ctx) as Draw;
  const draw = (image: CanvasImageSource, ...at: number[]) => {
    let source = image as HTMLCanvasElement;
    const layer = stages.get(source);
    // Each way of calling it, as the one with a box of the picture and a box of the frame.
    const w = source.width;
    const h = source.height;
    let [sx, sy, sw, sh, dx, dy, dw, dh] = [0, 0, w, h, at[0]!, at[1]!, w, h];
    if (at.length === 4) [dx, dy, dw, dh] = at as [number, number, number, number];
    else if (at.length === 8)
      [sx, sy, sw, sh, dx, dy, dw, dh] = at as [
        number,
        number,
        number,
        number,
        number,
        number,
        number,
        number,
      ];
    if (sw <= 0 || sh <= 0) return;
    if (layer) {
      source = layer.canvas;
      const k = layer.res;
      plain(source, sx * k, sy * k, sw * k, sh * k, dx, dy, dw, dh);
      return;
    }
    const cut = isBaked(source) ? cutOf(source, behind.res) : null;
    if (!cut) {
      plain(source, sx, sy, sw, sh, dx, dy, dw, dh);
      return;
    }
    const k = behind.res;
    const P = PAPER_PAD;
    const kx = dw / sw;
    const ky = dh / sh;
    // A tile meets the next at its own edge; anything else keeps the edge and shadow round it.
    if (sx === 0 && sy === 0 && sw === w && sh === h && !paperOf(source).tile) {
      plain(cut, dx - P * kx, dy - P * ky, (w + P * 2) * kx, (h + P * 2) * ky);
      return;
    }
    plain(cut, (sx + P) * k, (sy + P) * k, sw * k, sh * k, dx, dy, dw, dh);
  };
  Object.defineProperty(ctx, 'drawImage', { value: draw, configurable: true });
  Object.defineProperty(ctx, 'canvas', { value: stage, configurable: true });
  // Paper has no pixels to keep square: whatever asks for them is still drawn smooth.
  Object.defineProperty(ctx, 'imageSmoothingEnabled', {
    get: () => true,
    set: () => {},
    configurable: true,
  });
}
