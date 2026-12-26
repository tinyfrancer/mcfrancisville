import { describe, expect, it } from 'vitest';
import { PAGE } from '../../src/sprites/palette';

/** How far apart two colours are to read, as WCAG has it: 1 is none, 21 is black on white. */
function contrast(a: string, b: string): number {
  const light = (hex: string) => {
    const [r, g, bl] = [1, 3, 5].map((i) => {
      const c = parseInt(hex.slice(i, i + 2), 16) / 255;
      return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    }) as [number, number, number];
    return 0.2126 * r + 0.7152 * g + 0.0722 * bl;
  };
  const [x, y] = [light(a), light(b)];
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}

/** Decision 392: the pages are dark, so it's contrast that keeps them easy to read. */
describe('the inks on the pages', () => {
  const night = ['sheet', 'sheetLit', 'well', 'tag', 'valance', 'valanceLit'] as const;
  const lit = ['pumpkin', 'lantern', 'letter'] as const;

  it.each(night)('are clear on %s', (paper) => {
    for (const ink of ['ink', 'inkSoft', 'ember'] as const) {
      expect(contrast(PAGE[ink], PAGE[paper]), ink).toBeGreaterThanOrEqual(4.5);
    }
  });

  it.each(lit)('go dark on %s, and stay clear', (paper) => {
    expect(contrast(PAGE.dusk, PAGE[paper])).toBeGreaterThanOrEqual(7);
    for (const ink of ['duskSoft', 'duskEmber'] as const) {
      expect(contrast(PAGE[ink], PAGE[paper]), ink).toBeGreaterThanOrEqual(4.5);
    }
  });
});
