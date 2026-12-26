import { describe, expect, it } from 'vitest';
import { cutPaper, PAPER_PAD } from '../../src/sprites/paper';
import { paintGround, type GroundPlan } from '../../src/sprites/paperGround';
import type { Raster } from '../../src/sprites/sprite';
import { TOWN } from '../../src/data/maps';
import { parseMap, tileAt } from '../../src/systems/grid';
import { lawnOf } from '../../src/render/lawn';

/** A picture of `rows`, each letter one of `colours`, a dot nothing. */
function picture(
  rows: readonly string[],
  colours: Record<string, readonly [number, number, number]>,
): Raster {
  const width = rows[0]!.length;
  const height = rows.length;
  const data = new Uint8ClampedArray(width * height * 4);
  rows.forEach((row, y) =>
    [...row].forEach((key, x) => {
      const c = colours[key];
      if (c) data.set([...c, 255], (y * width + x) * 4);
    }),
  );
  return { width, height, data };
}

const RED = [200, 40, 40] as const;
const CREAM = [240, 225, 200] as const;

describe('a sprite cut from paper', () => {
  const RES = 3;
  const at = (r: Raster, x: number, y: number) => {
    const [px, py] = [Math.floor((x + PAPER_PAD) * RES), Math.floor((y + PAPER_PAD) * RES)];
    return [...r.data.slice((py * r.width + px) * 4, (py * r.width + px) * 4 + 4)];
  };
  const block = picture(
    Array.from({ length: 12 }, () => 'r'.repeat(12)),
    { r: RED },
  );

  it('is finer than its grid, with room round it for its shade', () => {
    const cut = cutPaper(block, RES);
    expect(cut.width).toBe((12 + PAPER_PAD * 2) * RES);
    expect(cut.height).toBe((12 + PAPER_PAD * 2) * RES);
  });

  it('keeps its colour, rounds its corners, and throws its shade down and to the right', () => {
    const cut = cutPaper(block, RES);
    const middle = at(cut, 6, 6);
    expect(middle[3]).toBe(255);
    RED.forEach((v, i) => expect(Math.abs(middle[i]! - v)).toBeLessThan(24));
    // The very corner is snipped off, and nothing is left up and to the left of it.
    expect(at(cut, 0.1, 0.1)[3]).toBeLessThan(255);
    expect(at(cut, -2.5, -2.5)[3]).toBe(0);
    expect(at(cut, 13, 13)[3]).toBeGreaterThan(at(cut, -1, -1)[3]!);
    expect(cutPaper(block, RES, { shadow: false }).data[3]).toBe(0);
    expect(at(cutPaper(block, RES, { shadow: false }), 13.5, 13.5)[3]).toBe(0);
  });

  it('keeps a line one pixel wide', () => {
    const lined = picture(
      Array.from({ length: 9 }, () => 'ccccrcccc'),
      { c: CREAM, r: RED },
    );
    const [r, g] = at(cutPaper(lined, RES), 4.5, 4.5);
    expect(r! - g!).toBeGreaterThan(80);
  });

  it('comes out the same every time', () => {
    expect(cutPaper(block, RES).data).toEqual(cutPaper(block, RES).data);
  });
});

describe('the painted ground', () => {
  const map = parseMap(TOWN);
  const plan: GroundPlan = {
    at: (tx, ty) => tileAt(map, tx, ty),
    width: map.width,
    height: map.height,
    lawn: lawnOf(map),
    season: 'autumn',
    snow: false,
  };

  it('is opaque, and as big as it was asked for', () => {
    const painted = paintGround(plan, { x: 320, y: 320, width: 64, height: 32 }, 2);
    expect([painted.width, painted.height]).toEqual([128, 64]);
    for (let i = 3; i < painted.data.length; i += 4) expect(painted.data[i]).toBe(255);
  });

  it('meets itself with no seam, since it is painted by where it is in the world', () => {
    const whole = paintGround(plan, { x: 320, y: 320, width: 64, height: 32 }, 1);
    const right = paintGround(plan, { x: 352, y: 320, width: 32, height: 32 }, 1);
    let apart = 0;
    for (let y = 0; y < 32; y++) {
      for (let x = 0; x < 32; x++) {
        for (let c = 0; c < 3; c++) {
          const a = whole.data[(y * 64 + x + 32) * 4 + c]!;
          const b = right.data[(y * 32 + x) * 4 + c]!;
          apart = Math.max(apart, Math.abs(a - b));
        }
      }
    }
    expect(apart).toBeLessThan(3);
  });
});
