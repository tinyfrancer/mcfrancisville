/*
 * The little pieces: what the effects, the weather and the skies are cut from (docs/art_style.md,
 * "Cut paper"). The game places them by whole world pixels, as it always has; these say what shape
 * is lying there.
 */

type Ctx = CanvasRenderingContext2D;

/** A piece this long or shorter is a snip; anything bigger is a sheet and keeps its corners. */
const SNIP = 4;
/** A sliver is up to this long, and no wider than two. */
const SLIVER = 20;

/**
 * Lays a small box as a snip of paper: a crumb is round, a stub has its corners cut off, and a
 * sliver tapers to a point at each end, so the two crossed bars of a twinkle make a four-pointed
 * star. Says false, and draws nothing, for a box that's a sheet.
 */
export function snip(ctx: Ctx, x: number, y: number, w: number, h: number): boolean {
  if (w <= 0 || h <= 0) return false;
  const long = Math.max(w, h);
  const thin = Math.min(w, h);
  if (long <= SNIP && long < thin * 3) {
    ctx.beginPath();
    // One pixel's crumb is a shade over it, so a run of them along a string has no gaps.
    if (long === 1) ctx.arc(x + 0.5, y + 0.5, 0.72, 0, Math.PI * 2);
    else ctx.roundRect(x, y, w, h, thin * 0.45);
    ctx.fill();
    return true;
  }
  if (thin > 2 || long > SLIVER || long < thin * 3) return false;
  const cx = x + w / 2;
  const cy = y + h / 2;
  const belly = thin * 0.36;
  ctx.beginPath();
  if (w > h) {
    ctx.moveTo(x - 0.5, cy);
    ctx.quadraticCurveTo(cx - belly, cy - belly, cx, cy - thin * 0.95);
    ctx.quadraticCurveTo(cx + belly, cy - belly, x + w + 0.5, cy);
    ctx.quadraticCurveTo(cx + belly, cy + belly, cx, cy + thin * 0.95);
    ctx.quadraticCurveTo(cx - belly, cy + belly, x - 0.5, cy);
  } else {
    ctx.moveTo(cx, y - 0.5);
    ctx.quadraticCurveTo(cx + belly, cy - belly, cx + thin * 0.95, cy);
    ctx.quadraticCurveTo(cx + belly, cy + belly, cx, y + h + 0.5);
    ctx.quadraticCurveTo(cx - belly, cy + belly, cx - thin * 0.95, cy);
    ctx.quadraticCurveTo(cx - belly, cy - belly, cx, y - 0.5);
  }
  ctx.fill();
  return true;
}

/** A four-pointed paper star, `r` from its middle to each point. */
export function star(ctx: Ctx, cx: number, cy: number, r: number): void {
  const waist = r * 0.16;
  ctx.beginPath();
  ctx.moveTo(cx, cy - r);
  ctx.quadraticCurveTo(cx + waist, cy - waist, cx + r, cy);
  ctx.quadraticCurveTo(cx + waist, cy + waist, cx, cy + r);
  ctx.quadraticCurveTo(cx - waist, cy + waist, cx - r, cy);
  ctx.quadraticCurveTo(cx - waist, cy - waist, cx, cy - r);
  ctx.fill();
}

/** A thread of paper through points, `width` wide. */
export function thread(
  ctx: Ctx,
  points: readonly { x: number; y: number }[],
  colour: string,
  width = 1,
): void {
  if (points.length < 2) return;
  ctx.beginPath();
  points.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
  ctx.strokeStyle = colour;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.stroke();
}

/** One corner of a frame round something she's looking at: a cut strip bent round it. */
export function bracket(
  ctx: Ctx,
  corner: { x: number; y: number; dx: number; dy: number },
  arm: number,
  width: number,
): void {
  const { x, y, dx, dy } = corner;
  ctx.beginPath();
  ctx.moveTo(x + dx * arm, y);
  ctx.lineTo(x + dx * width, y);
  ctx.quadraticCurveTo(x, y, x, y + dy * width);
  ctx.lineTo(x, y + dy * arm);
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.stroke();
}

/**
 * A sky of torn sheets, from the top down: each laid over the one above with a wavering edge that
 * drops a little shade on it, so evening comes down in layers. `reach` is how far down the last
 * begins.
 */
export function skySheets(
  ctx: Ctx,
  width: number,
  height: number,
  colours: readonly string[],
  reach = height,
): void {
  const step = reach / colours.length;
  colours.forEach((colour, i) => {
    ctx.fillStyle = colour;
    if (i === 0) {
      ctx.fillRect(0, 0, width, height);
      return;
    }
    const wave = Math.min(4, step * 0.22);
    const edge = (x: number) =>
      i * step +
      Math.sin(x / (17 + i * 5) + i * 2.1) * wave +
      Math.sin(x / (6.5 + i * 1.7) + i) * wave * 0.35;
    const cut = (lift: number) => {
      ctx.beginPath();
      ctx.moveTo(-1, height + 1);
      for (let x = -1; x <= width + 1; x += 1) ctx.lineTo(x, edge(x) - lift);
      ctx.lineTo(width + 1, height + 1);
      ctx.fill();
    };
    const alpha = ctx.globalAlpha;
    ctx.globalAlpha = alpha * 0.1;
    cut(1.6);
    ctx.globalAlpha = alpha * 0.22;
    cut(0.8);
    ctx.globalAlpha = alpha;
    cut(0);
  });
}

/** A row of stitches round something picked up, just inside its box. */
export function dashed(ctx: Ctx, x: number, y: number, w: number, h: number): void {
  ctx.save();
  ctx.lineWidth = 1.6;
  ctx.lineCap = 'round';
  ctx.setLineDash([4, 4]);
  ctx.beginPath();
  ctx.roundRect(x + 1, y + 1, w - 2, h - 2, 5);
  ctx.stroke();
  ctx.restore();
}
