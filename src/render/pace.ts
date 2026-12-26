/**
 * Whether a phone is keeping up with paper cut as finely as its screen can show (decision 392). The
 * stage is drawn three to a world pixel on a sharp screen, which is a lot of paper for an old
 * phone; where frames come late one after another, it's drawn two to one from then on, which is a
 * touch softer and less than half the work. It's asked anew each time the game opens.
 */

/**
 * A frame this long after the last is late: under about 36 a second. A phone saving power runs at
 * 30 however fast it could go, so it's eased off too, which suits it.
 */
export const LATE_MS = 28;
/** How many frames it judges by, and how many of them late are too many. */
export const JUDGED = 120;
const TOO_MANY = 0.6;
/** A gap longer than this is the page put away and come back to, and says nothing of the phone. */
const AWAY_MS = 400;

export class Pace {
  private seen = 0;
  private late = 0;
  private slow = false;

  /** Whether the stage should be drawn a step coarser. */
  get easing(): boolean {
    return this.slow;
  }

  /** Counts a frame, `gapMs` after the last; true for the one frame that decides to ease off. */
  frame(gapMs: number): boolean {
    if (this.slow || gapMs > AWAY_MS) return false;
    this.seen++;
    if (gapMs > LATE_MS) this.late++;
    if (this.seen < JUDGED) return false;
    this.slow = this.late > JUDGED * TOO_MANY;
    this.seen = 0;
    this.late = 0;
    return this.slow;
  }
}
