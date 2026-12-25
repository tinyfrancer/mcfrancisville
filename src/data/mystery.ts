/**
 * The case of the mayor nobody has met (decisions.md 19): the mayor's letters, the clues she pins to
 * her corkboard, and who they point at. v0 ships the first few clues; the reveal is later work.
 */

import type { PropId } from '../types/ids';
import { CHAIN, CHAIN_CLUES, REVEAL_CLUES, type ChainClueId } from './mysteryChain';

export type ClueId =
  | 'welcome'
  | 'rumour'
  | 'button'
  | 'visitorBook'
  | 'wrapper'
  | 'typewriter'
  | 'lastChapter'
  // V1's P3a: the chain to the unmasking.
  | ChainClueId
  // V1's P3b: the unmasking itself, pinned as she meets the mayor.
  | 'unmasked';

export type SuspectId = 'cornelius' | 'moonPieMan';

export interface ClueRow {
  /** On its card. */
  title: string;
  /** What she noticed. Silly, never sinister. */
  note: string;
  /** Where to look, while it's still a question mark on the board. */
  hint: string;
  /** Who it points at, if anyone. */
  points?: SuspectId;
  /** Who it clears, if anyone (V1's P3a). */
  clears?: SuspectId;
}

/** In the order they're pinned up, which is roughly the order she finds them. */
export const CLUES: Record<ClueId, ClueRow> = {
  welcome: {
    title: "The mayor's letter",
    note: "Typed on an old typewriter and signed only 'The Mayor'. Nobody in town has ever met them.",
    hint: 'Read your first letter.',
  },
  rumour: {
    title: 'A name: Cornelius',
    note:
      "A neighbour leaned in close: Scarah's crow has been seen on the town hall roof, night " +
      'after night, looking in at the window. What does he know? He only says "Pumpkin."',
    hint: 'Get to know a neighbour.',
    points: 'cornelius',
  },
  button: {
    title: 'A shiny brown button',
    note:
      'Tucked in the roots of the willow with three teaspoons and a bottle top, and a black ' +
      'feather beside them. Big, brown, and very suspicious.',
    hint: 'Have a look under the big willow in the park.',
    points: 'cornelius',
  },
  visitorBook: {
    title: "The museum's visitor book",
    note:
      "One entry, dated the middle of the night: 'Lovely critters. —M.' M for Mayor? M for Moon " +
      'Pie Man? M for… Maude? (Maude says no.)',
    hint: 'Catch five kinds of critter.',
  },
  wrapper: {
    title: 'A stack of envelopes',
    note:
      "Tucked behind the moon pies on his cart: envelopes exactly like the mayor's. He says he " +
      'just likes envelopes.',
    hint: 'Buy something from the Moon Pie Man.',
    points: 'moonPieMan',
  },
  typewriter: {
    title: "The mayor's second letter",
    note:
      'The same typewriter, and its W sticks: every W is a little darker than the rest. W… for ' +
      'wings?',
    hint: 'Wait for the mayor to write again.',
    points: 'cornelius',
  },
  lastChapter: {
    title: "The story's last chapter",
    note:
      "The mayor's October story came with a black feather tucked between its last two pages. The " +
      "mayor's typewriter, sticky W and all. Who has been reading over whose shoulder?",
    hint: "Read the mayor's October story, all four chapters.",
    points: 'cornelius',
  },
  ...CHAIN_CLUES,
  ...REVEAL_CLUES,
};

export const CLUE_IDS = Object.keys(CLUES) as ClueId[];

export interface SuspectRow {
  name: string;
  note: string;
  /** What the board says once a clue clears them (V1's P3a). */
  cleared: string;
}

export const SUSPECTS: Record<SuspectId, SuspectRow> = {
  cornelius: {
    name: 'Cornelius',
    note: 'Always on a fence. Always watching. Only ever says the one word.',
    cleared: "Cleared! The mayor's lookout, checking the town is ready. Still watching, though.",
  },
  moonPieMan: {
    name: 'The Moon Pie Man',
    note: 'Turns up on random days with his cart. Where does he go the rest of the time?',
    cleared: "Cleared! He only sells the mayor's envelopes. He's been humming ever since.",
  },
};

/** What the shiny button lies under, in town: walking up to it pins its clue. */
export const BUTTON_AT: PropId = 'willow';

/** How many kinds of critter she has caught when the visitor book turns up. */
export const VISITOR_BOOK_CRITTERS = 5;

/** How many days after the mayor's first letter the second one comes. */
export const SECOND_LETTER_DAYS = 7;

/**
 * The mayor's letters, by their number in the letter id (`mayor:0`, `mayor:1`), each pinning a
 * clue when she reads it.
 */
export const MAYOR_LETTERS: readonly { letter: string; clue: ClueId }[] = [
  {
    letter:
      'Dear {name},\n\nWelcome to McFrancisVille! The house with the bat on the door is yours, and ' +
      'everything in it. The neighbours are lovely, the pumpkins are enormous, and nothing here ' +
      "ever wilts.\n\nI'm so sorry I couldn't be there to meet you. Being mayor keeps me terribly " +
      'busy. We will meet soon. Probably.\n\nWarmly,\nThe Mayor\n\nP.S. If a crow looks at you ' +
      "as if he knows something, don't mind him. He does.",
    clue: 'welcome',
  },
  {
    letter:
      'Dear {name},\n\nA whole week! Everyone says you are settling in beautifully. I hear ' +
      "everything. It's a mayor thing.\n\nI still can't come by, I'm afraid. Mayoral business. " +
      'Very important. Very secret.\n\nWarmly, as ever,\nThe Mayor\n\nP.S. Wonderful weather ' +
      "we're having. A little spooky. Just how I like it.",
    clue: 'typewriter',
  },
  // V1's P3a: the chain's letters, `mayor:2` on.
  ...CHAIN.flatMap((step) => ('letter' in step ? [{ letter: step.letter, clue: step.clue }] : [])),
];
