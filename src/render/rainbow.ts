import { PALETTE } from '../sprites/palette';
import { stageOf } from './stage';

/*
 * A rainbow after the rain (1.6's X4, decision 383): soft bands in an arc across the top of the
 * view, fixed to it as the sky is, its feet fading into the town. Baked once a view size, and laid
 * over each frame at the strength its ten minutes have come to: fading in, holding, fading out.
 */

/** Its bands, outside in. */
const BANDS: readonly string[] = [
  PALETTE.scarlet,
  PALETTE.pumpkin,
  PALETTE.candle,
  PALETTE.leaf,
  PALETTE.sky,
  PALETTE.lavender,
];
/** Each band's width, in world pixels. */
const BAND = 3;
/** How strong it is at its fullest: soft, the town showing through it. */
const STRENGTH = 0.38;
/** The parts of its ten minutes it takes to come and to go. */
const COMING = 0.03;
const GOING = 0.2;

const baked = new Map<string, HTMLCanvasElement>();

/** How strong the rainbow is `t` (0 to 1) through its time. */
export function rainbowStrength(t: number): number {
  if (t < 0 || t > 1) return 0;
  const coming = Math.min(1, t / COMING);
  const going = Math.min(1, (1 - t) / GOING);
  return STRENGTH * Math.min(coming, going);
}

/** The arc for a view `width` by `height`, its feet thinning to nothing. */
function arcOf(width: number, height: number): HTMLCanvasElement {
  const key = `${width}x${height}`;
  const done = baked.get(key);
  if (done) return done;
  const canvas = stageOf(document.createElement('canvas'), 2);
  canvas.width = width;
  canvas.height = height;
  const g = canvas.getContext('2d');
  if (g) {
    const cx = width / 2;
    const outer = Math.round(width * 0.62);
    const cy = outer + Math.round(height * 0.06);
    const fadeTo = height * 0.7;
    // Strips of tissue, the outermost laid down first and each lapping a little over the last.
    BANDS.forEach((colour, i) => {
      g.strokeStyle = colour;
      g.lineWidth = BAND + 0.8;
      g.beginPath();
      g.arc(cx, cy, outer - BAND * (i + 0.5), Math.PI, Math.PI * 2);
      g.stroke();
    });
    // Their feet thin to nothing.
    const fade = g.createLinearGradient(0, 0, 0, fadeTo);
    fade.addColorStop(0, 'rgba(0,0,0,1)');
    fade.addColorStop(1, 'rgba(0,0,0,0)');
    g.globalCompositeOperation = 'destination-in';
    g.fillStyle = fade;
    g.fillRect(0, 0, width, height);
    g.globalCompositeOperation = 'source-over';
  }
  baked.set(key, canvas);
  return canvas;
}

/** The rainbow over the view, `t` through its time. */
export function drawRainbow(
  ctx: CanvasRenderingContext2D,
  view: { width: number; height: number },
  t: number,
): void {
  const strength = rainbowStrength(t);
  if (strength <= 0) return;
  ctx.globalAlpha = strength;
  ctx.drawImage(arcOf(view.width, view.height), 0, 0);
  ctx.globalAlpha = 1;
}
