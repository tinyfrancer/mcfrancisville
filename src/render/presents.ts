import { bake } from '../sprites/bake';
import { PARCEL, PARCEL_PAPERS } from '../sprites/presents';
import type { VillagerId } from '../types/ids';

/** A present still wrapped, in its giver's paper, at 1×, for the card under the tree (1.8). */
export function drawParcel(canvas: HTMLCanvasElement, from: VillagerId): void {
  const sprite = bake(`parcel:${from}`, PARCEL, PARCEL_PAPERS[from]);
  canvas.width = sprite.width;
  canvas.height = sprite.height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(sprite, 0, 0);
}
