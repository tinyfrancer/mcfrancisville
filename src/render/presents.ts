import { bake } from '../sprites/bake';
import { PARCEL, PARCEL_PAPERS } from '../sprites/presents';
import type { VillagerId } from '../types/ids';
import { paintSprite } from './stage';

/** A present still wrapped, in its giver's paper, at 1×, for the card under the tree (1.8). */
export function drawParcel(canvas: HTMLCanvasElement, from: VillagerId): void {
  const sprite = bake(`parcel:${from}`, PARCEL, PARCEL_PAPERS[from]);
  paintSprite(canvas, sprite);
}
