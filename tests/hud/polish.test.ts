import { describe, expect, it, vi } from 'vitest';
import { COUNT_MS, countAt, countUp } from '../../src/hud/countUp';
import { heartsRow } from '../../src/hud/hearts';
import { price } from '../../src/hud/glyph';
import { fitIcon } from '../../src/hud/collection';
import { artSize } from '../../src/hud/dom';
import { moonAge, SYNODIC_DAYS } from '../../src/systems/calendar';

/** The chrome made a little more alive (V1's L5, decision 295). */
describe('hearts', () => {
  it('are ten drawn hearts, filled then empty', () => {
    const row = heartsRow(3);
    expect(row).toHaveLength(10);
    const srcs = row.map((h) => h.getAttribute('src'));
    expect(new Set(srcs.slice(0, 3)).size).toBe(1);
    expect(new Set(srcs.slice(3)).size).toBe(1);
    expect(srcs[0]).not.toBe(srcs[3]);
    expect(row.some((h) => h.classList.contains('hud-heart-pop'))).toBe(false);
  });

  it('pop in one after another as they are won', () => {
    const row = heartsRow(5, 3);
    const popped = row.filter((h) => h.classList.contains('hud-heart-pop'));
    expect(popped).toEqual([row[3], row[4]]);
    expect(popped.map((h) => h.style.getPropertyValue('--i'))).toEqual(['0', '1']);
  });
});

describe('Candy counting', () => {
  it('eases to the new amount and lands on it', () => {
    expect(countAt(100, 200, 0)).toBe(100);
    expect(countAt(100, 200, 0.5)).toBeGreaterThan(150);
    expect(countAt(100, 200, 1)).toBe(200);
    expect(countAt(200, 150, 2)).toBe(150);
  });

  it('jumps straight there when nothing may move', () => {
    const shown = document.createElement('span');
    const counter = countUp(shown, 40, () => false);
    expect(shown.textContent).toBe('40');
    counter.to(65);
    expect(shown.textContent).toBe('65');
    expect(counter.value()).toBe(65);
  });

  it('counts frame by frame when it may', () => {
    vi.useFakeTimers({ toFake: ['requestAnimationFrame', 'performance'] });
    const shown = document.createElement('span');
    const counter = countUp(shown, 0, () => true);
    counter.to(90);
    expect(shown.classList.contains('hud-counting')).toBe(true);
    vi.advanceTimersByTime(COUNT_MS / 4);
    const partway = Number(shown.textContent);
    expect(partway).toBeGreaterThan(0);
    expect(partway).toBeLessThan(90);
    vi.advanceTimersByTime(COUNT_MS);
    expect(shown.textContent).toBe('90');
    expect(shown.classList.contains('hud-counting')).toBe(false);
    vi.useRealTimers();
  });
});

describe('a price', () => {
  it('is the drawn sweet and the number', () => {
    const tag = price(12);
    expect(tag.textContent).toBe('12');
    expect(tag.querySelector('img.hud-glyph')).not.toBeNull();
  });
});

describe('a picture that is finer than it shows', () => {
  it('is sized by what it says it is, not by its canvas', () => {
    const canvas = document.createElement('canvas');
    canvas.width = 96;
    canvas.height = 48;
    expect(artSize(canvas)).toEqual({ width: 96, height: 48 });
    canvas.dataset.art = '16x8';
    expect(artSize(canvas)).toEqual({ width: 16, height: 8 });
    fitIcon(canvas, 48);
    expect([canvas.style.width, canvas.style.height]).toEqual(['48px', '24px']);
  });
});

describe("the title's moon", () => {
  it('is new, then full half a month on, from the calendar the full moons come from', () => {
    expect(moonAge('2000-01-07')).toBeLessThan(1);
    const full = moonAge('2026-10-26');
    expect(Math.abs(full - SYNODIC_DAYS / 2)).toBeLessThan(1);
  });
});
