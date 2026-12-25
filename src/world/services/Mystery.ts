import { BUTTON_AT, MAYOR_LETTERS, VISITOR_BOOK_CRITTERS, type ClueId } from '../../data/mystery';
import { CHAIN, UNMASKED } from '../../data/mysteryChain';
import { REVEAL_LINES } from '../../data/robBoo';
import type { PropId } from '../../types/ids';
import { fill } from '../../systems/friendship';
import { knowMayor } from '../../systems/mayor';
import { isHusband } from '../../systems/cody';
import { daysUntil, dueStep, readyOn } from '../../systems/mysteryChain';
import { VILLAGER_IDS } from '../../data/villagers';
import { dayKey } from '../../systems/clock';
import { CHAPTERS } from '../../data/story';
import { chapterId, chaptersDue, secondLetterDue } from '../../systems/mystery';
import type { Cabinet } from '../Cabinet';
import type { Casebook } from '../Casebook';
import type { WorldContext } from '../context';
import type { WorldEvent } from '../events';
import type { Friends } from '../Friends';
import type { Wardrobe } from '../Wardrobe';
import type { Mailbox } from './Mailbox';

/** What the mystery reads of the rest of the world, and changes nothing in. */
export interface MysteryReads {
  mailbox: Mailbox;
  friends: Friends;
  cabinet: Cabinet;
  wardrobe: Wardrobe;
}

/**
 * The mayor's mystery (decisions.md 19): the mayor's letters, the clues pinned to her corkboard as
 * she goes.
 */
export class Mystery {
  private readonly ctx: WorldContext;
  readonly casebook: Casebook;
  private readonly reads: MysteryReads;
  /** The last day the story's chapters were looked for, so they're looked for once a day. */
  private storyOn: string | null = null;

  constructor(ctx: WorldContext, casebook: Casebook, reads: MysteryReads) {
    this.ctx = ctx;
    this.casebook = casebook;
    this.reads = reads;
    knowMayor(this.ready(), this.met());
    ctx.signals.on('bought', ({ shop }) => {
      if (shop === 'moonPie') this.pin('wrapper');
    });
    ctx.signals.on('opened', ({ letter }) => {
      const [key, n] = letter.split(':');
      const mayor = key === 'mayor' ? MAYOR_LETTERS[Number(n)] : undefined;
      if (mayor) this.pin(mayor.clue);
      if (key === 'story' && CHAPTERS[Number(n)]?.clue) this.pin('lastChapter');
    });
  }

  /** Pins a clue to her corkboard. False if it was pinned already. */
  pin(id: ClueId): boolean {
    if (!this.casebook.pin(id, dayKey(this.ctx.clock.now()))) return false;
    this.ctx.moments.push({ kind: 'clue', clue: id });
    this.ctx.events.emit('mystery', this.casebook);
    knowMayor(this.ready(), this.met());
    return true;
  }

  /**
   * The day she met the mayor at the castle (V1's P3b): the day the unmasking's clue was pinned.
   * Null while he's still a mystery.
   */
  met(): string | null {
    return this.casebook.foundOn(UNMASKED);
  }

  /**
   * She's in the castle's great hall while the town is gathered for the mayor's hello (V1's P3b,
   * decision 303): the dust sheet comes off, and she meets Rob Boo. His clue goes up in place of
   * the last pin, quietly, so no toast gives him away before the scene does, and from then on he's
   * a neighbour like the rest. The scene, once; null if he's met already or hasn't promised.
   */
  unmask(): Extract<WorldEvent, { kind: 'unmasked' }> | null {
    if (this.met() !== null || this.ready() === null) return null;
    this.casebook.pin(UNMASKED, dayKey(this.ctx.clock.now()));
    this.ctx.events.emit('mystery', this.casebook);
    knowMayor(this.ready(), this.met());
    const name = this.reads.wardrobe.look.name;
    return { kind: 'unmasked', lines: REVEAL_LINES.map((l) => fill(l, { name })) };
  }

  /**
   * The mystery, as it moves on: the mayor's first letter once she has a name, the second a week
   * later, their October story a chapter a week, and the clues her
   * friendships and her Curiosity Cabinet turn up.
   */
  check(): void {
    const { mailbox, friends, cabinet, wardrobe } = this.reads;
    if (!wardrobe.created) return;
    const day = dayKey(this.ctx.clock.now());
    const letters = mailbox.letters;
    if (!letters.has('mayor:0')) mailbox.post('mayor:0', day);
    const first = letters.all.find((m) => m.id === 'mayor:0');
    if (first && !letters.has('mayor:1') && secondLetterDue(first.on, day)) {
      mailbox.post('mayor:1', day);
    }
    if (first && this.storyOn !== day) {
      this.storyOn = day;
      for (const n of chaptersDue(day)) mailbox.post(chapterId(n), day);
    }
    // A friend's rumour: her husband, close from the first day (V1's P5), isn't the friend made.
    const friend = VILLAGER_IDS.some((v) => !isHusband(v) && friends.hearts(v) >= 3);
    if (!this.casebook.foundOn('rumour') && friend) {
      this.pin('rumour');
    }
    if (cabinet.found >= VISITOR_BOOK_CRITTERS) this.pin('visitorBook');
    this.chain(day);
  }

  /**
   * The chain to the unmasking (V1's P3a, decision 302): the mayor's next letter once its week has
   * come, posted once. A clue to find waits where it is for her to walk up to it (`visit`).
   */
  private chain(day: string): void {
    if (this.casebook.began === null) this.casebook.began = day;
    const due = this.due(day);
    const step = due === null ? undefined : CHAIN[due];
    if (!step || !('letter' in step)) return;
    const n = MAYOR_LETTERS.findIndex((m) => m.clue === step.clue);
    const id = `mayor:${n}`;
    if (!this.reads.mailbox.letters.has(id)) this.reads.mailbox.post(id, day);
  }

  /** The step of the chain due today, if one is. */
  private due(day: string): number | null {
    return dueStep((id) => this.casebook.foundOn(id), this.casebook.began, day);
  }

  /**
   * She walked up to something in town: the button under the willow, there from the first day, or
   * the chain's clue, if it waits there today.
   */
  visit(at: PropId): void {
    if (at === BUTTON_AT) this.pin('button');
    const due = this.due(dayKey(this.ctx.clock.now()));
    const step = due === null ? undefined : CHAIN[due];
    if (step && 'at' in step && step.at === at) this.pin(step.clue);
  }

  /** How many days until a clue of the chain comes: 0 once it's due, null if further off. */
  daysUntil(id: ClueId): number | null {
    const found = (c: ClueId) => this.casebook.foundOn(c);
    return daysUntil(id, found, this.casebook.began, dayKey(this.ctx.clock.now()));
  }

  /**
   * The day the chain's last clue was pinned, when the mayor promised to say hello: the unmasking
   * (P3b) can come from then. Null until then.
   */
  ready(): string | null {
    return readyOn((id) => this.casebook.foundOn(id));
  }
}
