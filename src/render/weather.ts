import type { Weather } from '../data/weather';
import { PALETTE } from '../sprites/palette';
import { seeded } from '../systems/random';
import type { Point } from './camera';
import { stageOf } from './stage';

/**
 * How a day's weather looks outdoors (phase L): the colour its light is greyed by, and how lit the
 * lamps and windows are at least, so a grey day glows cosily at every hour.
 */
export const WEATHER_LOOK: Record<Weather, { tint: string | null; lamps: number }> = {
  clear: { tint: null, lamps: 0 },
  rain: { tint: PALETTE.skyRain, lamps: 0.45 },
  fog: { tint: PALETTE.skyFog, lamps: 0.3 },
};

/** Rain and fog are drawn from tiles this many pixels across, which repeat seamlessly. */
const RAIN_TILE = 128;
const FOG_TILE = 384;

/** How fast the rain falls and the fog drifts, in world pixels a millisecond. */
const RAIN_FALL = 0.42;
/** The rain leans: it moves one pixel across for every four it falls. */
const RAIN_LEAN = 0.25;
const FOG_DRIFT = [0.006, -0.004] as const;

/** How fine a tile of weather is drawn, in its own pixels to a world pixel. */
const TILE_RES = 2;

function blank(size: number, res = TILE_RES): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = stageOf(document.createElement('canvas'), res);
  canvas.width = size;
  canvas.height = size;
  const g = canvas.getContext('2d');
  if (!g) throw new Error('no 2d context');
  return [canvas, g];
}

/** Draws something at a tile's four copies of a place, so what runs off one edge comes in at the other. */
function wrapped(x: number, y: number, draw: (x: number, y: number) => void): void {
  for (const dx of [0, -RAIN_TILE]) for (const dy of [0, -RAIN_TILE]) draw(x + dx, y + dy);
}

/**
 * A tile of falling rain: leaning slivers of tissue, wrapped round its edges so it repeats without
 * a seam, the near drops longer and brighter than the far ones. Each carries its own opacity, so
 * the whole of the rain is one pass over the frame.
 */
function rainTile(): HTMLCanvasElement {
  const [canvas, g] = blank(RAIN_TILE);
  const random = seeded(11);
  g.fillStyle = PALETTE.rain;
  for (const [drops, length, thick, alpha] of [
    [18, 6, 0.5, 0.45],
    [12, 10, 0.8, 0.75],
  ] as const) {
    g.globalAlpha = alpha;
    for (let i = 0; i < drops; i++) {
      wrapped(random() * RAIN_TILE, random() * RAIN_TILE, (x, y) => {
        const lean = -length * RAIN_LEAN;
        g.beginPath();
        g.moveTo(x, y);
        g.lineTo(x + lean + thick, y + length);
        g.arc(x + lean, y + length, thick, 0, Math.PI);
        g.fill();
      });
    }
  }
  return canvas;
}

/**
 * Splashes where the rain lands, in three frames that take turns: a little ring with a drop
 * jumping from it, which on the water reads as a ripple.
 */
function splashTile(frame: number): HTMLCanvasElement {
  const [canvas, g] = blank(RAIN_TILE);
  const random = seeded(20 + frame);
  g.fillStyle = PALETTE.rain;
  g.strokeStyle = PALETTE.rain;
  g.lineWidth = 0.7;
  for (let i = 0; i < 7; i++) {
    const x = 4 + random() * (RAIN_TILE - 8);
    const y = 4 + random() * (RAIN_TILE - 8);
    const r = 1.8 + (i % 3) * 0.7;
    g.beginPath();
    g.ellipse(x, y, r, r * 0.5, 0, 0, Math.PI * 2);
    g.stroke();
    if (i % 2 === 0) {
      g.beginPath();
      g.arc(x, y - 2.6, 0.6, 0, Math.PI * 2);
      g.fill();
    }
  }
  return canvas;
}

/**
 * A tile of fog: soft value noise in three sizes, stepped into sheets of tissue whose edges only
 * just show, so it drifts as torn paper does and not as a blur. Since 0.2's K1 the clumps are
 * uneven (big banks, small wisps, and clear air between), where before they
 * were all much the same size, evenly spread.
 */
function fogTile(): HTMLCanvasElement {
  const [canvas, g] = blank(FOG_TILE, 1);
  const random = seeded(31);
  const lattice = (cells: number) =>
    Array.from({ length: cells * cells }, () => random()) as readonly number[];
  const octaves = [
    { cells: 3, weight: 0.5, grid: lattice(3) },
    { cells: 6, weight: 0.3, grid: lattice(6) },
    { cells: 12, weight: 0.2, grid: lattice(12) },
  ];
  const smooth = (t: number) => t * t * (3 - 2 * t);
  const noise = (x: number, y: number) => {
    let sum = 0;
    for (const { cells, weight, grid } of octaves) {
      const fx = (x / FOG_TILE) * cells;
      const fy = (y / FOG_TILE) * cells;
      const x0 = Math.floor(fx);
      const y0 = Math.floor(fy);
      const at = (i: number, j: number) => grid[((j % cells) * cells + (i % cells)) % grid.length]!;
      const tx = smooth(fx - x0);
      const ty = smooth(fy - y0);
      const top = at(x0, y0) + (at(x0 + 1, y0) - at(x0, y0)) * tx;
      const bottom = at(x0, y0 + 1) + (at(x0 + 1, y0 + 1) - at(x0, y0 + 1)) * tx;
      sum += (top + (bottom - top) * ty) * weight;
    }
    return sum;
  };
  const image = g.createImageData(FOG_TILE, FOG_TILE);
  const fog = parseInt(PALETTE.fog.slice(1), 16);
  for (let y = 0; y < FOG_TILE; y++) {
    for (let x = 0; x < FOG_TILE; x++) {
      // Three thicknesses of tissue, each sheet's edge a short slope and the rest of it flat.
      const level = Math.min(3, Math.max(0, (noise(x, y) - 0.36) / 0.42) * 3);
      const sheet = Math.floor(level);
      const lap = smooth(Math.min(1, Math.max(0, (level - sheet - 0.35) / 0.3)));
      const thick = Math.min(3, sheet + lap);
      if (thick <= 0) continue;
      const at = (y * FOG_TILE + x) * 4;
      image.data[at] = (fog >> 16) & 0xff;
      image.data[at + 1] = (fog >> 8) & 0xff;
      image.data[at + 2] = fog & 0xff;
      image.data[at + 3] = Math.round(82 * thick - 6 * thick * thick);
    }
  }
  g.putImageData(image, 0, 0);
  return canvas;
}

/**
 * A tile of falling snow (phase U): flakes of two sizes, the near ones bigger, wrapped round its
 * edges so it repeats without a seam.
 */
function snowTile(): HTMLCanvasElement {
  const [canvas, g] = blank(RAIN_TILE);
  const random = seeded(41);
  g.fillStyle = PALETTE.white;
  for (const [flakes, r, alpha] of [
    [16, 0.75, 0.65],
    [9, 1.45, 0.95],
  ] as const) {
    g.globalAlpha = alpha;
    for (let i = 0; i < flakes; i++) {
      const turn = random() * Math.PI;
      wrapped(random() * RAIN_TILE, random() * RAIN_TILE, (x, y) => {
        // A near flake is a snipped square with its corners off, never quite round.
        g.beginPath();
        for (let k = 0; k < 6; k++) {
          const a = turn + (k / 6) * Math.PI * 2;
          const reach = r * (k % 2 === 0 ? 1.08 : 0.86);
          const [px, py] = [x + Math.cos(a) * reach, y + Math.sin(a) * reach];
          if (k === 0) g.moveTo(px, py);
          else g.lineTo(px, py);
        }
        g.fill();
      });
    }
  }
  return canvas;
}

/** How fast the snow falls, in world pixels a millisecond, and how far it sways as it does. */
const SNOW_FALL = 0.035;
const SNOW_SWAY = 10;

/** Snow falling over everything on a snowy holiday (phase U), in two layers at their own pace. */
export function drawSnow(ctx: CanvasRenderingContext2D, cam: Point, nowMs: number): void {
  const snow = tile('snow', snowTile);
  const sway = Math.sin(nowMs / 1400) * SNOW_SWAY;
  cover(ctx, snow, cam, sway, nowMs * SNOW_FALL);
  ctx.globalAlpha = 0.7;
  cover(ctx, snow, cam, RAIN_TILE / 2 - sway, RAIN_TILE / 3 + nowMs * SNOW_FALL * 0.6);
  ctx.globalAlpha = 1;
}

/** Each tile, made the first time a rainy or foggy day needs it. */
const tiles = new Map<string, HTMLCanvasElement>();
function tile(key: string, make: () => HTMLCanvasElement): HTMLCanvasElement {
  let found = tiles.get(key);
  if (!found) {
    found = make();
    tiles.set(key, found);
  }
  return found;
}

/**
 * Covers the frame with a repeating tile, shifted so it stays put in the world as the camera moves
 * (or drifts across it by `dx`, `dy`).
 */
function cover(
  ctx: CanvasRenderingContext2D,
  source: HTMLCanvasElement,
  cam: Point,
  dx: number,
  dy: number,
): void {
  const size = source.width;
  const wrap = (n: number) => ((n % size) + size) % size;
  const ox = wrap(Math.round(dx - cam.x)) - size;
  const oy = wrap(Math.round(dy - cam.y)) - size;
  for (let y = oy; y < ctx.canvas.height; y += size) {
    for (let x = ox; x < ctx.canvas.width; x += size) ctx.drawImage(source, x, y);
  }
}

/**
 * What of the weather lies on the ground, under everything standing on it: the rain's splashes
 * and ripples. Drawn over the baked ground, never into it.
 */
export function drawWeatherGround(
  ctx: CanvasRenderingContext2D,
  weather: Weather,
  cam: Point,
  nowMs: number,
): void {
  if (weather !== 'rain') return;
  const frame = Math.floor(nowMs / 110) % 3;
  ctx.globalAlpha = 0.55;
  cover(
    ctx,
    tile(`splash:${frame}`, () => splashTile(frame)),
    cam,
    0,
    0,
  );
  ctx.globalAlpha = 1;
}

/**
 * What of the weather is in the air, over everything: the rain falling, or the fog drifting in two
 * layers, each at its own pace. Drawn before the light, so the night darkens it and the
 * lamps' pools brighten the fog round them.
 */
export function drawWeatherAir(
  ctx: CanvasRenderingContext2D,
  weather: Weather,
  cam: Point,
  nowMs: number,
): void {
  if (weather === 'rain') {
    const fall = nowMs * RAIN_FALL;
    cover(ctx, tile('rain', rainTile), cam, -fall * RAIN_LEAN, fall);
  } else if (weather === 'fog') {
    const fog = tile('fog', fogTile);
    ctx.globalAlpha = 0.45;
    cover(ctx, fog, cam, nowMs * FOG_DRIFT[0], nowMs * FOG_DRIFT[0] * 0.3);
    ctx.globalAlpha = 0.3;
    cover(ctx, fog, cam, FOG_TILE / 2 + nowMs * FOG_DRIFT[1], FOG_TILE / 3);
    ctx.globalAlpha = 1;
  }
}

/** How long a flash of lightning lasts, flicker and fade. */
const FLASH_MS = 520;

/**
 * A flash of lightning over everything on a stormy day (0.2's K1): two quick flickers and a
 * fade, drawn over the light so it brightens the night too. Gentler with reduced motion asked
 * for: one soft brightening, no flicker.
 */
export function drawFlash(
  ctx: CanvasRenderingContext2D,
  since: number | null,
  reduced: boolean,
): void {
  if (since === null || since < 0 || since >= FLASH_MS) return;
  const fade = 1 - since / FLASH_MS;
  const alpha = reduced
    ? 0.12 * fade
    : since < 70
      ? 0.42
      : since < 150
        ? 0.08
        : since < 230
          ? 0.3
          : 0.3 * (1 - (since - 230) / (FLASH_MS - 230));
  ctx.globalAlpha = alpha;
  ctx.fillStyle = PALETTE.lightning;
  ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);
  ctx.globalAlpha = 1;
}
