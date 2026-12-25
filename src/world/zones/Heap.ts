import { PROP_FOOTPRINT } from '../../data/maps';
import { PRESENTS_AT } from '../../data/presents';
import type { PlacedProp } from '../../systems/grid';
import type { Presents } from '../Presents';
import type { Overlay } from './Overlay';
import { covers } from './Zone';

const HEAP: PlacedProp = { id: 'presentHeap', ...PRESENTS_AT, ...PROP_FOOTPRINT.presentHeap };

/** The presents beside the square's tree (1.8), solid, there for as long as one is still wrapped. */
export class Heap implements Overlay {
  private readonly presents: Presents;

  constructor(presents: Presents) {
    this.presents = presents;
  }

  /** The heap, or null with nothing left to open. */
  get prop(): PlacedProp | null {
    return this.presents.left > 0 ? HEAP : null;
  }

  propAt(tx: number, ty: number): PlacedProp | undefined {
    const prop = this.prop;
    return prop && covers(prop, tx, ty) ? prop : undefined;
  }

  blocks(tx: number, ty: number): boolean {
    return this.propAt(tx, ty) !== undefined;
  }
}
