import { TILE_SIZE } from '../config/world';
import { TOWN } from '../data/maps';
import { bake } from '../sprites/bake';
import { PALETTE as C, TITLE_PAPER as T } from '../sprites/palette';
import { paintGround } from '../sprites/paperGround';
import { lookOf, PROP_ART } from '../sprites/props';
import { moonAge, SYNODIC_DAYS } from '../systems/calendar';
import { parseMap, tileAt, type PlacedProp, type TileMap } from '../systems/grid';
import { hashString, seeded } from '../systems/random';
import type { Look } from '../types/look';
import { bakeDoll } from './doll';
import { softShadow } from './ground';
import { lawnOf } from './lawn';
import { glowOf } from './scene';
import { skySheets, star } from './snips';
import { layerLike, paintPicture, resOf } from './stage';

type Ctx = CanvasRenderingContext2D;

/** The corner of the town round her house that the title screen shows, in tiles. */
const CROP = { tx: 1, ty: 3, w: 8, h: 9 };
/** Where she stands in the town: on the path in front of her door. */
const HER = { tx: 4, ty: 10 };
/** The most and least of the dark garden along the foot, in world pixels, where the words sit. */
const FRONT = { least: 60, most: 104 };
/** The least sky over the town, on a phone on its side. */
const LEAST_SKY = 110;

/** How deep the garden along the foot is in a picture `height` tall: a good part of what's spare. */
function frontOf(height: number): number {
  const spare = height - CROP.h * TILE_SIZE;
  return Math.min(FRONT.most, Math.max(FRONT.least, Math.round(spare * 0.4)));
}

/** How big the title's picture is, in world pixels, to fill a screen `wide` × `tall`. */
export function titleSize(wide: number, tall: number): { width: number; height: number } {
  const town = CROP.h * TILE_SIZE;
  if (tall >= wide) {
    const width = CROP.w * TILE_SIZE;
    return { width, height: Math.max(town + LEAST_SKY, Math.round((tall / wide) * width)) };
  }
  const height = town + LEAST_SKY;
  const most = (TOWN.rows[0]!.length - CROP.tx) * TILE_SIZE;
  return { width: Math.min(most, Math.round((wide / tall) * height)), height };
}

/**
 * The title screen's picture (phase V; its sky V1's L5): a pop-up book open at her house. Behind,
 * the night in torn sheets with the moon at tonight's phase, and the hills with the castle on
 * them; then her corner of the town, cut and laid as the game lays it, at dusk with its windows
 * lit, and her at her door; and nearest, a strip of dark garden along the foot. Every season looks
 * the same here: it's the town she first saw.
 */
export function drawTitleScene(
  canvas: HTMLCanvasElement,
  look: Look,
  day: string,
  screen: { wide: number; tall: number },
): number {
  const { width, height } = titleSize(screen.wide, screen.tall);
  const front = frontOf(height);
  const horizon = height - front - (CROP.h * TILE_SIZE - 30);
  const paint = (ctx: Ctx) => {
    paintSky(ctx, width, horizon, day);
    ctx.save();
    ctx.translate(-CROP.tx * TILE_SIZE, height - front + 14 - (CROP.ty + CROP.h) * TILE_SIZE);
    paintTown(ctx, look, width);
    ctx.restore();
    paintFront(ctx, width, height, front);
  };
  paintPicture(canvas, width, height, paint, screen.tall >= screen.wide ? 3 : 2);
  return Math.max(screen.wide / width, screen.tall / height);
}

/** The night, the moon and the hills, down to where the town stands. */
function paintSky(ctx: Ctx, width: number, horizon: number, day: string): void {
  skySheets(ctx, width, horizon + 40, T.sky, horizon + 8);
  const random = seeded(hashString('title-stars'));
  const moon = { x: width * 0.74, y: Math.max(40, horizon * 0.42), r: Math.min(34, horizon * 0.2) };
  for (let k = 0; k < width / 6; k++) {
    const x = random() * width;
    const y = random() * horizon * 0.72;
    const r = k % 7 === 0 ? 3.4 : k % 3 === 0 ? 1.7 : 0.9;
    if (Math.hypot(x - moon.x, y - moon.y) < moon.r + 8) continue;
    ctx.fillStyle = k % 3 === 0 ? C.candleBright : C.lavender;
    star(ctx, x, y, r);
  }
  drawMoon(ctx, moonAge(day), moon);
  // The castle on its far hill, only its shape against the last of the light, one window lit.
  const castle = { x: Math.max(6, width * 0.06), y: horizon - 92 };
  hill(ctx, width, horizon - 14, 20, 0.011, 0.6, T.hills[0]);
  paintCastle(ctx, castle.x, castle.y + 34, T.hills[0]);
  hill(ctx, width, horizon + 2, 11, 0.02, 2.4, T.hills[1]);
  pines(ctx, width, horizon - 2, T.hills[1], 'title-far-pines', 19, 32);
  pines(ctx, width, horizon + 24, T.hills[2], 'title-near-pines', 15, 54);
  ctx.fillStyle = T.hills[2];
  ctx.fillRect(0, horizon + 22, width, 60);
}

/** Lays a sheet of `colour` as `draw` cuts it, over its own shade, a little up from what's behind. */
function lifted(ctx: Ctx, colour: string, draw: () => void): void {
  ctx.fillStyle = C.ink;
  ctx.globalAlpha = 0.16;
  ctx.save();
  ctx.translate(-1.2, -2.2);
  draw();
  ctx.restore();
  ctx.globalAlpha = 1;
  ctx.fillStyle = colour;
  draw();
}

function hill(
  ctx: Ctx,
  width: number,
  y: number,
  swell: number,
  pace: number,
  from: number,
  colour: string,
): void {
  lifted(ctx, colour, () => {
    ctx.beginPath();
    ctx.moveTo(-4, y + 90);
    for (let x = -4; x <= width + 4; x += 4) {
      ctx.lineTo(
        x,
        y - Math.sin(x * pace + from) * swell - Math.sin(x * pace * 2.7) * swell * 0.25,
      );
    }
    ctx.lineTo(width + 4, y + 90);
    ctx.fill();
  });
}

/** A line of pines standing along `y`, each three snipped skirts. */
function pines(
  ctx: Ctx,
  width: number,
  y: number,
  colour: string,
  seed: string,
  apart: number,
  tall: number,
): void {
  lifted(ctx, colour, () => {
    const again = seeded(hashString(seed));
    for (let x = -8; x < width + 8; x += apart * (0.6 + again() * 0.8)) {
      const h = tall * (0.6 + again() * 0.55);
      ctx.beginPath();
      for (const [top, foot, half] of [
        [0, 0.45, 0.2],
        [0.25, 0.75, 0.3],
        [0.5, 1.1, 0.38],
      ] as const) {
        ctx.moveTo(x, y - h + h * top);
        ctx.lineTo(x + h * half, y - h + h * foot);
        ctx.lineTo(x - h * half, y - h + h * foot);
        ctx.closePath();
      }
      ctx.fill();
    }
  });
}

/** The castle's outline against the sky: its keep, two towers and their flags. */
function paintCastle(ctx: Ctx, x: number, y: number, colour: string): void {
  const at = (dx: number, dy: number, w: number, h: number) => ctx.rect(x + dx, y + dy, w, h);
  lifted(ctx, colour, () => {
    ctx.beginPath();
    at(12, 22, 42, 40);
    at(4, 10, 14, 50);
    at(48, 4, 15, 56);
    at(26, 10, 14, 20);
    for (const dx of [12, 19, 40, 46]) at(dx, 18, 4, 6);
    for (const [tx, ty, w, h] of [
      [11, 10, 20, 20],
      [55.5, 4, 21, 24],
      [33, 10, 19, 18],
    ] as const) {
      ctx.moveTo(x + tx - w / 2, y + ty);
      ctx.lineTo(x + tx, y + ty - h);
      ctx.lineTo(x + tx + w / 2, y + ty);
      ctx.closePath();
    }
    ctx.fill();
  });
  ctx.fillStyle = C.candle;
  for (const [dx, dy] of [
    [9, 20],
    [31, 17],
    [54, 14],
    [54, 26],
    [24, 34],
  ] as const) {
    ctx.beginPath();
    ctx.roundRect(x + dx, y + dy, 3.4, 5.4, [1.7, 1.7, 0.3, 0.3]);
    ctx.fill();
  }
}

/** The things standing in the corner shown, the farthest back first. */
function standing(map: TileMap, right: number): PlacedProp[] {
  return map.props
    .filter(
      (p) =>
        p.tx + p.w > CROP.tx &&
        p.tx < right &&
        p.ty + p.h > CROP.ty &&
        p.ty + p.h <= CROP.ty + CROP.h + 1,
    )
    .sort((a, b) => a.ty + a.h - (b.ty + b.h));
}

/** Her corner of the town, in the world's own pixels, at dusk, with whatever's lit shining. */
function paintTown(ctx: Ctx, look: Look, width: number): void {
  const map = parseMap(TOWN);
  const T32 = TILE_SIZE;
  const tilesAcross = Math.min(map.width - CROP.tx, Math.ceil(width / T32));
  const box = {
    x: CROP.tx * T32,
    y: CROP.ty * T32,
    width: tilesAcross * T32,
    height: CROP.h * T32,
  };
  const res = Math.min(2, resOf(ctx.canvas));
  const ground = paintGround(
    {
      at: (tx, ty) => tileAt(map, tx, ty),
      width: map.width,
      height: map.height,
      lawn: lawnOf(map),
      season: 'autumn',
      snow: false,
    },
    box,
    res,
  );
  const sheet = document.createElement('canvas');
  sheet.width = ground.width;
  sheet.height = ground.height;
  sheet
    .getContext('2d')
    ?.putImageData(new ImageData(ground.data, ground.width, ground.height), 0, 0);
  // The page's far edge is torn, so the town reads as a sheet standing before the hills.
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(box.x, box.y + box.height);
  for (let x = 0; x <= box.width; x += 3) {
    ctx.lineTo(box.x + x, box.y + 5 + Math.sin(x / 13) * 2.4 + Math.sin(x / 4.1) * 1.1);
  }
  ctx.lineTo(box.x + box.width, box.y + box.height);
  ctx.closePath();
  ctx.shadowColor = 'rgba(20, 12, 36, 0.6)';
  ctx.shadowBlur = 10;
  ctx.fillStyle = C.night;
  ctx.fill();
  ctx.clip();
  ctx.drawImage(sheet, box.x, box.y, box.width, box.height);
  dusk(ctx, box);
  ctx.restore();

  const props = standing(map, CROP.tx + tilesAcross).map((prop) => {
    const { source, palette, key } = lookOf(prop);
    const sprite = bake(key, source, palette);
    const foot = (prop.ty + prop.h) * T32;
    const x = prop.tx * T32 + (prop.w * T32 - sprite.width) / 2;
    return { prop, sprite, x, y: foot - sprite.height, foot };
  });
  const her = bakeDoll(look, 'down', 0);
  const feet = { x: HER.tx * T32 + T32 / 2, y: (HER.ty + 1) * T32 - 2 };
  // Everyone and everything stands on a sheet of its own, so the dusk that falls on them isn't laid
  // on the sky behind too, where a roof stands up into it.
  const above = 64;
  const stand = layerLike(ctx.canvas);
  stand.width = box.width;
  stand.height = box.height + above;
  const s = stand.getContext('2d');
  if (!s) return;
  s.translate(-box.x, above - box.y);
  for (const p of props) {
    if (p.prop.h < 1 || p.sprite.height < 12) continue;
    softShadow(ctx, p.x + p.sprite.width / 2, p.foot - 3, p.sprite.width * 1.05, 14);
  }
  softShadow(ctx, feet.x, feet.y, 22, 8);
  let drawn = false;
  const drawHer = () => {
    drawn = true;
    s.drawImage(her, feet.x - her.width / 2, feet.y - her.height);
  };
  for (const p of props) {
    if (!drawn && p.foot > feet.y + 2) drawHer();
    s.drawImage(p.sprite, p.x, p.y);
  }
  if (!drawn) drawHer();
  dusk(s, { ...box, y: box.y - above, height: box.height + above }, duskOn(stand));
  ctx.drawImage(stand, box.x, box.y - above);

  for (const p of props) {
    const glow = PROP_ART[p.prop.id].glow;
    if (!glow) continue;
    const { source, palette, key } = lookOf(p.prop);
    const lit = glowOf(`${key}:lit`, source, palette, glow);
    const big = p.sprite.width > 60;
    ctx.globalCompositeOperation = 'overlay';
    halo(
      ctx,
      p.x + p.sprite.width / 2,
      p.foot - p.sprite.height * (big ? 0.3 : 0.6),
      big ? 92 : 46,
    );
    ctx.globalCompositeOperation = 'source-over';
    ctx.drawImage(lit, p.x, p.y);
  }
}

interface Box {
  x: number;
  y: number;
  width: number;
  height: number;
}

/** Dusk over a box, as the game's light is: a sheet of its colour multiplied over what's there. */
function dusk(ctx: Ctx, box: Box, colour: CanvasImageSource | null = null): void {
  ctx.save();
  ctx.globalCompositeOperation = 'multiply';
  if (colour) ctx.drawImage(colour, box.x, box.y);
  else {
    ctx.globalAlpha = DUSK;
    ctx.fillStyle = C.lightNight;
    ctx.fillRect(box.x, box.y, box.width, box.height);
  }
  ctx.restore();
}

/** How far into the night's light the title's dusk is. */
const DUSK = 0.82;

/** The dusk's colour in the shape of what's on a layer, so it falls on that and not the gaps. */
function duskOn(layer: HTMLCanvasElement): HTMLCanvasElement {
  const shape = layerLike(layer);
  shape.width = layer.width;
  shape.height = layer.height;
  const ctx = shape.getContext('2d');
  if (!ctx) return shape;
  ctx.fillStyle = C.white;
  ctx.fillRect(0, 0, layer.width, layer.height);
  ctx.globalAlpha = DUSK;
  ctx.fillStyle = C.lightNight;
  ctx.fillRect(0, 0, layer.width, layer.height);
  ctx.globalAlpha = 1;
  ctx.globalCompositeOperation = 'destination-in';
  ctx.drawImage(layer, 0, 0);
  return shape;
}

/** A round of warm light, soft to its edge. */
function halo(ctx: Ctx, x: number, y: number, r: number): void {
  const shine = ctx.createRadialGradient(x, y, 0, x, y, r);
  shine.addColorStop(0, 'rgba(255, 214, 138, 0.85)');
  shine.addColorStop(0.5, 'rgba(255, 190, 110, 0.32)');
  shine.addColorStop(1, 'rgba(255, 180, 100, 0)');
  ctx.fillStyle = shine;
  ctx.fillRect(x - r, y - r, r * 2, r * 2);
}

/** The nearest sheets: a dark bank of grass along the foot, and a darker one before it. */
function paintFront(ctx: Ctx, width: number, height: number, front: number): void {
  T.front.forEach((colour, i) => {
    const random = seeded(hashString(`title-front:${i}`));
    const blades = Array.from({ length: Math.ceil(width / 5) }, (_, k) => ({
      x: k * 5 + random() * 4,
      h: 7 + random() * 13,
      lean: (random() - 0.5) * 8,
    }));
    const top = height - front + 8 + i * 15;
    lifted(ctx, colour, () => {
      ctx.beginPath();
      ctx.moveTo(-4, height + 4);
      ctx.lineTo(-4, top);
      for (let x = 0; x <= width + 4; x += 4) ctx.lineTo(x, top + Math.sin(x / 19 + i * 2) * 3);
      ctx.lineTo(width + 4, height + 4);
      ctx.closePath();
      for (const b of blades) {
        ctx.moveTo(b.x - 1.6, top + 5);
        ctx.quadraticCurveTo(b.x, top - b.h * 0.4, b.x + b.lean, top - b.h);
        ctx.quadraticCurveTo(b.x + 1.6, top - b.h * 0.3, b.x + 1.8, top + 5);
        ctx.closePath();
      }
      ctx.fill();
    });
  });
}

/**
 * The moon at an age (days since the new moon), at `at`: lit on the right as it waxes and the left
 * as it wanes, the rest of it a shade lighter than the sky so it's always there, cut from three
 * papers with a glow round it. The sky sheet hangs tonight's the same way (1.5's G4).
 */
export function drawMoon(ctx: Ctx, age: number, at: { x: number; y: number; r: number }): void {
  const { x, y, r } = at;
  const phase = (age / SYNODIC_DAYS) * Math.PI * 2;
  const waxing = age < SYNODIC_DAYS / 2;
  const full = (1 - Math.cos(phase)) / 2;
  const glow = ctx.createRadialGradient(x, y, r * 0.8, x, y, r * 2.6);
  glow.addColorStop(0, `rgba(255, 233, 184, ${0.12 + full * 0.3})`);
  glow.addColorStop(1, 'rgba(255, 233, 184, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(x - r * 2.6, y - r * 2.6, r * 5.2, r * 5.2);
  ctx.fillStyle = T.moonDark;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  // The lit part: half the rim, and back along the terminator, an ellipse that swells either way.
  const swell = Math.cos(phase);
  const cut = (out: number) => {
    ctx.beginPath();
    ctx.arc(x, y, r - out, -Math.PI / 2, Math.PI / 2, !waxing);
    const wide = Math.abs(swell) * (r - out);
    ctx.ellipse(x, y, wide, r - out, 0, Math.PI / 2, -Math.PI / 2, waxing === swell > 0);
    ctx.fill();
  };
  ctx.save();
  ctx.fillStyle = T.moonShade;
  cut(0);
  ctx.clip();
  ctx.fillStyle = T.moon;
  ctx.beginPath();
  ctx.arc(x - r * 0.08, y - r * 0.1, r * 0.94, 0, Math.PI * 2);
  ctx.fill();
  // A few craters on what's lit, each a round pressed into the paper.
  ctx.fillStyle = T.moonShade;
  for (const [cx, cy, size] of [
    [-0.36, -0.3, 0.17],
    [0.22, 0.2, 0.22],
    [-0.12, 0.5, 0.12],
    [0.42, -0.42, 0.13],
    [0.62, 0.1, 0.08],
  ] as const) {
    ctx.beginPath();
    ctx.arc(x + cx * r, y + cy * r, size * r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}
