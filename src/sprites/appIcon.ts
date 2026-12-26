import { TITLE_PAPER as T } from './palette';
import { cutPaper, PAPER_PAD } from './paper';
import { lookOf, PROP_ART } from './props';
import { rasterize, type Raster } from './sprite';

/*
 * The app's icon and its launch screen (V1's L5, decision 295; cut from paper, decision 392): her
 * plum house at night, windows lit, a jack-o'-lantern on the lawn and the moon up over the hills.
 * The house and the pumpkin are the town's own, cut as the game cuts them; the night behind is
 * torn sheets, as the title's is. What matters stays inside the middle 80%, the circle
 * a maskable icon is cut to. `npm run icons` writes the PNGs from it.
 */

/** The icon's own units, and how many pixels of the picture there are to each. */
export const ICON_GRID = 64;
const FINE = 8;
/** How wide her house is, in its own pixels. */
const HOUSE_WIDE = 176;

/** A prop from the town with its windows and candles lit, as one picture. */
function lit(id: 'homeHouse' | 'pumpkin'): Raster {
  const { source, palette } = lookOf({ id, tx: 0, ty: 0 });
  return rasterize(source, { ...palette, ...PROP_ART[id].glow });
}

type Rgb = readonly [number, number, number];

const hex = (colour: string): Rgb => {
  const n = parseInt(colour.slice(1), 16);
  return [(n >> 16) & 0xff, (n >> 8) & 0xff, n & 0xff];
};

const SKY = T.sky.map(hex);
const HILLS = [hex(T.hills[0]), hex(T.hills[1])];
const LAWN: readonly Rgb[] = [hex('#3d5a50'), hex('#2f4744')];
const MOON = { lit: hex(T.moon), shade: hex(T.moonShade) };

/** Where the night's sheets lie: how far down the sky ends, and the moon, in the picture's units. */
interface Night {
  /** Pixels to a unit. */
  unit: number;
  /** Where the last sheet of sky ends, and the lawn begins. */
  horizon: number;
  moon: { x: number; y: number; r: number };
}

/** The colour of the night at a place, in units: the front-most sheet there, shaded by the next. */
function nightAt(x: number, y: number, { horizon, moon }: Night): Rgb {
  const step = (horizon * 0.96) / SKY.length;
  let colour = SKY[0]!;
  let shade = 0;
  const under = (edge: number, sheet: Rgb) => {
    if (y >= edge) {
      colour = sheet;
      shade = 0;
    } else shade = Math.max(shade, 0.22 * Math.max(0, 1 - (edge - y) / 1.3));
  };
  for (let i = 1; i < SKY.length; i++) {
    const wave = Math.sin(x / (13 + i * 4) + i * 2.1) + Math.sin(x / (5 + i * 1.6) + i) * 0.35;
    under(i * step + wave * Math.min(1.7, step * 0.2), SKY[i]!);
    if (i === 3) {
      const d = Math.hypot(x - moon.x, y - moon.y);
      if (d < moon.r) {
        const crater = CRATERS.some(
          ([cx, cy, r]) =>
            Math.hypot(x - moon.x - cx * moon.r, y - moon.y - cy * moon.r) < r * moon.r,
        );
        const rim =
          Math.hypot(x - moon.x + moon.r * 0.1, y - moon.y + moon.r * 0.12) > moon.r * 0.95;
        colour = crater || rim ? MOON.shade : MOON.lit;
        shade = 0;
      } else if (y < i * step + step) {
        const glow = Math.max(0, 1 - (d - moon.r) / (moon.r * 1.7)) * 0.4;
        colour = colour.map((v, k) => v + (MOON.lit[k]! - v) * glow) as unknown as Rgb;
      }
    }
  }
  under(horizon - 5 - Math.sin(x * 0.075 + 0.8) * 4, HILLS[0]!);
  under(horizon - 1 - Math.sin(x * 0.12 + 2.6) * 2.4, HILLS[1]!);
  under(horizon + 2.4 - Math.sin(x * 0.05) * 1.2, LAWN[0]!);
  under(horizon + 12 + Math.sin(x * 0.09) * 1.5, LAWN[1]!);
  return colour.map((v) => v * (1 - shade)) as unknown as Rgb;
}

const CRATERS = [
  [-0.36, -0.3, 0.17],
  [0.22, 0.2, 0.22],
  [-0.12, 0.5, 0.12],
  [0.42, -0.42, 0.13],
] as const;

/** Paints the night over a whole picture, `left` units in from its own left edge. */
function paintNight(width: number, height: number, night: Night, left = 0): Raster {
  const data = new Uint8ClampedArray(width * height * 4);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const [r, g, b] = nightAt((x + 0.5) / night.unit - left, (y + 0.5) / night.unit, night);
      data.set([r, g, b, 255], (y * width + x) * 4);
    }
  }
  return { width, height, data };
}

/** Cuts a sprite `fine` and stands it on a picture, its middle at `x` and its foot at `y`. */
function lay(onto: Raster, sprite: Raster, fine: number, middle: number, foot: number): void {
  const cut = cutPaper(sprite, fine);
  const x = middle - (sprite.width * fine) / 2;
  const y = foot - sprite.height * fine;
  const [ox, oy] = [Math.round(x - PAPER_PAD * fine), Math.round(y - PAPER_PAD * fine)];
  for (let j = 0; j < cut.height; j++) {
    for (let i = 0; i < cut.width; i++) {
      const [px, py] = [ox + i, oy + j];
      if (px < 0 || py < 0 || px >= onto.width || py >= onto.height) continue;
      const from = (j * cut.width + i) * 4;
      const to = (py * onto.width + px) * 4;
      const a = cut.data[from + 3]! / 255;
      if (a === 0) continue;
      for (let c = 0; c < 3; c++) {
        onto.data[to + c] = onto.data[to + c]! * (1 - a) + cut.data[from + c]! * a;
      }
    }
  }
}

/** The icon, 512 pixels square, full-bleed. */
export function appIcon(): Raster {
  const size = ICON_GRID * FINE;
  const night = { unit: FINE, horizon: 47, moon: { x: 49.5, y: 12, r: 7.5 } };
  const icon = paintNight(size, size, night);
  lay(icon, lit('homeHouse'), 2, size * 0.5, size * 0.83);
  lay(icon, lit('pumpkin'), 3, size * 0.27, size * 0.89);
  return icon;
}

/** A picture made smaller, each of its new pixels the mean of what it covers. */
export function shrunk(from: Raster, width: number, height: number, crop = 0): Raster {
  const data = new Uint8ClampedArray(width * height * 4);
  const [kx, ky] = [(from.width - crop * 2) / width, (from.height - crop * 2) / height];
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const sum = [0, 0, 0, 0];
      let n = 0;
      for (let j = Math.floor(crop + y * ky); j < crop + (y + 1) * ky; j++) {
        for (let i = Math.floor(crop + x * kx); i < crop + (x + 1) * kx; i++) {
          for (let c = 0; c < 4; c++) sum[c]! += from.data[(j * from.width + i) * 4 + c]!;
          n++;
        }
      }
      data.set(
        sum.map((v) => v / n),
        (y * width + x) * 4,
      );
    }
  }
  return { width, height, data };
}

/**
 * A launch screen (`apple-touch-startup-image`) of a phone's size in device pixels: the title's
 * night filling it, her house on the hill under the moon, so the phone opens on the page the
 * title is about to be.
 */
export function splash(width: number, height: number): Raster {
  const unit = Math.max(2, Math.floor((width * 0.72) / ICON_GRID));
  const across = width / unit;
  const horizon = (height * 0.62) / unit;
  const picture = paintNight(width, height, {
    unit,
    horizon,
    moon: { x: across * 0.72, y: horizon * 0.34, r: across * 0.12 },
  });
  const scale = Math.max(2, Math.floor((width * 0.62) / HOUSE_WIDE));
  const foot = (horizon + 5) * unit;
  lay(picture, lit('homeHouse'), scale, width / 2, foot);
  lay(picture, lit('pumpkin'), scale, width * 0.3, foot + scale * 16);
  return picture;
}
