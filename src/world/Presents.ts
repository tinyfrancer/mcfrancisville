import type { PresentRow } from '../data/presents';
import type { Clock } from '../systems/clock';
import { dayKey } from '../systems/clock';
import {
  nextPresent,
  presentsLeft,
  presentsOn,
  repairedPresents,
  type PresentsState,
} from '../systems/presents';

/** The heap of presents beside the square's tree (1.8): which Christmas's, and how many are open. */
export class Presents {
  private readonly clock: Clock;
  private state: PresentsState;

  constructor(clock: Clock, saved?: Partial<PresentsState>) {
    this.clock = clock;
    this.state = repairedPresents(saved);
  }

  /** The heap comes the first time she's about at Christmas. */
  check(): void {
    this.state = presentsOn(this.state, dayKey(this.clock.now()));
  }

  /** How many are still wrapped. */
  get left(): number {
    return presentsLeft(this.state);
  }

  /** The next to open, or null. */
  get next(): PresentRow | null {
    return nextPresent(this.state);
  }

  /** Takes the next off the heap, or null once they're all open. */
  take(): PresentRow | null {
    const row = this.next;
    if (row) this.state = { ...this.state, opened: this.state.opened + 1 };
    return row;
  }

  snapshot(): { presents: PresentsState } {
    return { presents: { ...this.state } };
  }
}
