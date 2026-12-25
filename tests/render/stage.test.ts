import { afterEach, describe, expect, it, vi } from 'vitest';
import { snip } from '../../src/render/snips';
import { canvasBehind, paintPicture, resFor, resOf, stageOf } from '../../src/render/stage';

/** A 2D context that notes what's asked of it, since jsdom draws nothing. */
function recorder(): { ctx: CanvasRenderingContext2D; calls: string[] } {
  const calls: string[] = [];
  const own: Record<string | symbol, unknown> = {};
  const ctx = new Proxy(own, {
    get: (target, name) =>
      name in target ? target[name] : (..._: unknown[]) => void calls.push(String(name)),
  });
  return { ctx: ctx as unknown as CanvasRenderingContext2D, calls };
}

afterEach(() => vi.restoreAllMocks());

describe('the stage', () => {
  it('measures in world pixels, over a canvas that is finer', () => {
    const canvas = document.createElement('canvas');
    const stage = stageOf(canvas, 3);
    stage.width = 130;
    stage.height = 240;
    expect([stage.width, stage.height]).toEqual([130, 240]);
    expect([canvas.width, canvas.height]).toEqual([390, 720]);
    expect(resOf(stage)).toBe(3);
    expect(canvasBehind(stage)).toBe(canvas);
    // Asked for again, it's the same one; and a plain canvas is its own.
    expect(stageOf(canvas, 3)).toBe(stage);
    expect(resOf(canvas)).toBe(1);
    expect(canvasBehind(canvas)).toBe(canvas);
  });

  it('is two or three times finer, whatever the phone', () => {
    expect([1, 2, 3, 6].map(resFor)).toEqual([2, 2, 3, 3]);
  });

  it('says how big a picture of the HUD’s is, apart from how fine', () => {
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(recorder().ctx as never);
    const canvas = document.createElement('canvas');
    let painted = false;
    paintPicture(canvas, 16, 24, () => (painted = true));
    expect(painted).toBe(true);
    expect(canvas.dataset.art).toBe('16x24');
    expect(canvas.width % 16).toBe(0);
    expect(canvas.width).toBeGreaterThan(16);
  });
});

describe('a snip', () => {
  it('is cut for a crumb or a sliver, and a sheet is left to be a sheet', () => {
    const { ctx, calls } = recorder();
    expect(snip(ctx, 0, 0, 1, 1)).toBe(true);
    expect(snip(ctx, 0, 0, 3, 2)).toBe(true);
    expect(snip(ctx, 0, 0, 10, 2)).toBe(true);
    expect(snip(ctx, 0, 0, 2, 10)).toBe(true);
    const drawn = calls.length;
    expect(snip(ctx, 0, 0, 32, 2)).toBe(false);
    expect(snip(ctx, 0, 0, 200, 300)).toBe(false);
    expect(snip(ctx, 0, 0, 0, 4)).toBe(false);
    expect(calls.length).toBe(drawn);
  });
});
