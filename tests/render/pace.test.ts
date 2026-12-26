import { describe, expect, it } from 'vitest';
import { JUDGED, LATE_MS, Pace } from '../../src/render/pace';
import { resFor } from '../../src/render/stage';

const run = (pace: Pace, gapMs: number, frames: number) =>
  Array.from({ length: frames }, () => pace.frame(gapMs)).filter(Boolean).length;

describe('the pace', () => {
  it('eases off once, when frame after frame is late', () => {
    const pace = new Pace();
    expect(run(pace, LATE_MS + 20, JUDGED - 1)).toBe(0);
    expect(run(pace, LATE_MS + 20, JUDGED * 3)).toBe(1);
    expect(pace.easing).toBe(true);
  });

  it('leaves a phone at 60 as sharp as it was, and eases one at 30', () => {
    const pace = new Pace();
    expect(run(pace, 1000 / 60, JUDGED * 4)).toBe(0);
    expect(pace.easing).toBe(false);
    expect(run(pace, 1000 / 30, JUDGED * 4)).toBe(1);
  });

  it('takes no notice of the page put away, or of a stumble', () => {
    const pace = new Pace();
    expect(run(pace, 5000, JUDGED * 2)).toBe(0);
    for (let i = 0; i < JUDGED * 4; i++) pace.frame(i % 4 === 0 ? 90 : 16);
    expect(pace.easing).toBe(false);
  });

  it('draws two to one from then on, and never less', () => {
    expect([resFor(3), resFor(3, true), resFor(2, true)]).toEqual([3, 2, 2]);
  });
});
