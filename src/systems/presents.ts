import { PRESENTS, PRESENTS_DAYS, type PresentRow } from '../data/presents';

/**
 * What the save keeps of the presents under the tree (1.8, save v61): the Christmas the heap came,
 * by its year, and how many of it she has opened, in `PRESENTS`' order.
 */
export interface PresentsState {
  year: number | null;
  opened: number;
}

export const NO_PRESENTS: PresentsState = { year: null, opened: 0 };

/**
 * The Christmas a day's heap would be for: the year of the 25th of December it falls on or after,
 * through January. Null the rest of the year.
 */
export function christmasOf(day: string): number | null {
  const md = day.slice(5);
  const year = Number(day.slice(0, 4));
  if (md >= PRESENTS_DAYS.from) return year;
  return md <= PRESENTS_DAYS.until ? year - 1 : null;
}

/** The heap as a day finds it: a new one the first time she's about at Christmas, or as it was. */
export function presentsOn(state: PresentsState, day: string): PresentsState {
  const year = christmasOf(day);
  // An older heap she never finished is tidied into the new one: she opens the lot again.
  return year !== null && (state.year === null || year > state.year) ? { year, opened: 0 } : state;
}

/** How many are still wrapped. */
export function presentsLeft(state: PresentsState): number {
  return state.year === null ? 0 : Math.max(0, PRESENTS.length - state.opened);
}

/** The next to open, or null once they're all open. */
export function nextPresent(state: PresentsState): PresentRow | null {
  return state.year === null ? null : (PRESENTS[state.opened] ?? null);
}

/** Read from a save, with anything out of place put right. */
export function repairedPresents(saved: Partial<PresentsState> | undefined): PresentsState {
  if (!saved || typeof saved.year !== 'number' || !Number.isInteger(saved.year)) {
    return { ...NO_PRESENTS };
  }
  const opened = Number.isInteger(saved.opened) ? Math.max(0, saved.opened!) : 0;
  return { year: saved.year, opened: Math.min(opened, PRESENTS.length) };
}
