import { PRESENT_AGAIN } from '../../data/presents';
import type { Ware } from '../../data/shop';
import { fill } from '../../systems/friendship';
import type { VillagerId } from '../../types/ids';
import type { WorldContext } from '../context';
import type { WorldEvent } from '../events';
import type { Presents } from '../Presents';
import type { Belongings } from './Belongings';

/** What the card under the tree shows: the next one, still wrapped, and how many there are. */
export interface UnderTheTree {
  left: number;
  next: { from: VillagerId; wrapped: string } | null;
}

/** One she has just opened. */
export interface Unwrapped {
  from: VillagerId;
  tag: string;
  gift: Ware;
  left: number;
}

/**
 * Unwrapping the presents under the square's tree (1.8's Christmas, decision 391): one at a time,
 * each put where it belongs as she opens it.
 */
export class Unwrapping {
  private readonly ctx: WorldContext;
  private readonly presents: Presents;
  private readonly belongings: Belongings;
  private readonly name: () => string;

  constructor(
    ctx: WorldContext,
    keeps: { presents: Presents; belongings: Belongings },
    name: () => string,
  ) {
    this.ctx = ctx;
    this.presents = keeps.presents;
    this.belongings = keeps.belongings;
    this.name = name;
  }

  /** The heap comes at Christmas, as she plays. */
  check(): void {
    this.presents.check();
  }

  view(): UnderTheTree {
    const next = this.presents.next;
    return {
      left: this.presents.left,
      next: next ? { from: next.from, wrapped: next.wrapped } : null,
    };
  }

  /** Opens the next; null once they're all open. */
  open(): Unwrapped | null {
    const row = this.presents.take();
    if (!row) return null;
    // Something kept once that she has already (another year's hat) is a treat instead.
    const gift: Ware = this.belongings.owns(row.gift) ? { item: PRESENT_AGAIN } : row.gift;
    this.belongings.receive(gift);
    const left = this.presents.left;
    const moment: WorldEvent = { kind: 'unwrapped', from: row.from, gift, left };
    this.ctx.moments.push(moment);
    return { from: row.from, tag: fill(row.tag, { name: this.name() }), gift, left };
  }
}
