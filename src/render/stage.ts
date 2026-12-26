import { cutOf, inFull, isBaked, paperOf, spend } from '../sprites/bake';
import { PAPER_PAD } from '../sprites/paper';
import { snip } from './snips';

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
/** Each canvas's stage, so one that's drawn on again and again is only dressed once. */
const fronts = new WeakMap<HTMLCanvasElement, HTMLCanvasElement>();

/**
 * How fine the stage is for a screen that shows `scale` device pixels to a world pixel; two at the
 * most when the phone is `easing` off (`pace.ts`).
 */
export function resFor(scale: number, easing = false): number {
  return Math.min(easing ? 2 : FINEST, Math.max(2, Math.round(scale)));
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
  const known = fronts.get(canvas);
  if (known) {
    refine(known, res);
    return known;
  }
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
  const front = stage as unknown as HTMLCanvasElement;
  stages.set(front, behind);
  fronts.set(canvas, front);
  return front;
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
  // The effects still place their bits as little boxes; each lies there as a snip of paper.
  const sheet = ctx.fillRect.bind(ctx);
  const lay = (x: number, y: number, w: number, h: number) => {
    if (!snip(ctx, x, y, w, h)) sheet(x, y, w, h);
  };
  Object.defineProperty(ctx, 'fillRect', { value: lay, configurable: true });
  Object.defineProperty(ctx, 'canvas', { value: stage, configurable: true });
  // Paper has no pixels to keep square: whatever asks for them is still drawn smooth.
  Object.defineProperty(ctx, 'imageSmoothingEnabled', {
    get: () => true,
    set: () => {},
    configurable: true,
  });
}

/** About how many of its own pixels the HUD's pictures are across, so a small icon's as crisp. */
const PICTURE_ACROSS = 110;

/**
 * Readies one of the HUD's own canvases for a picture `width` × `height` of the art's pixels, and
 * hands `paint` a context that draws it in cut paper, whole, however long that takes. The canvas
 * is finer than the picture, so it says how big the picture is (`--w`, `--h` and `data-art`), and
 * the HUD shows it at that size or a size of its own, never the canvas's.
 */
export function paintPicture(
  canvas: HTMLCanvasElement,
  width: number,
  height: number,
  paint: (ctx: CanvasRenderingContext2D) => void,
  res = Math.min(6, Math.max(3, Math.round(PICTURE_ACROSS / Math.max(width, height, 1)))),
): void {
  const stage = stageOf(canvas, res);
  // Setting a size clears it, and a picture that moves (a game's stage) needn't make it afresh.
  if (stage.width !== width || canvas.width !== width * res) stage.width = width;
  if (stage.height !== height || canvas.height !== height * res) stage.height = height;
  canvas.dataset.art = `${width}x${height}`;
  canvas.style.setProperty('--w', String(width));
  canvas.style.setProperty('--h', String(height));
  const ctx = stage.getContext('2d');
  if (!ctx) return;
  ctx.clearRect(0, 0, width, height);
  inFull(() => paint(ctx));
}

/** One sprite, whole, as one of the HUD's pictures. */
export function paintSprite(canvas: HTMLCanvasElement, sprite: HTMLCanvasElement): void {
  paintPicture(canvas, sprite.width, sprite.height, (ctx) => ctx.drawImage(sprite, 0, 0));
}
