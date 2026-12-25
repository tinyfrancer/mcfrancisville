import { CLUES, SECOND_LETTER_DAYS, type ClueId, type SuspectId } from '../data/mystery';
import { CHAPTERS, STORY_FESTIVAL } from '../data/story';
import { festivalDay, festivalsOn } from './calendar';
import { daysBetween } from './farming';

/** Whether the mayor's second letter is due, a week after the first came. */
export function secondLetterDue(firstCame: string, today: string): boolean {
  return daysBetween(firstCame, today) >= SECOND_LETTER_DAYS;
}

/** Who her clues point at so far, in the order they were first pointed at. */
export function suspectsOf(found: readonly ClueId[]): SuspectId[] {
  const suspects: SuspectId[] = [];
  for (const id of found) {
    const who = CLUES[id].points;
    if (who && !suspects.includes(who)) suspects.push(who);
  }
  return suspects;
}

/** Who her clues have cleared so far (V1's P3a). */
export function clearedOf(found: readonly ClueId[]): SuspectId[] {
  return found.flatMap((id) => {
    const who = CLUES[id].clears;
    return who ? [who] : [];
  });
}

/** A chapter of the mayor's October story, as its letter's id. */
export const chapterId = (n: number) => `story:${n}`;

/**
 * The chapters of the mayor's story due by a day (0.2's J3), by number: those whose week of the
 * festival has come. None outside it; a chapter not had this year comes the next.
 */
export function chaptersDue(day: string): number[] {
  if (!festivalsOn(day).includes(STORY_FESTIVAL)) return [];
  const { nth } = festivalDay(STORY_FESTIVAL, day);
  return CHAPTERS.flatMap((c, i) => (c.day <= nth ? [i] : []));
}
