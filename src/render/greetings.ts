import { RED_ONE, RED_ONE_PALETTE } from '../sprites/greetings';
import { bake } from '../sprites/bake';
import { paintSprite } from './stage';

/** Draws the little red Tesla at 1×, for Cody's greeting to drive it across. */
export function drawRedOne(canvas: HTMLCanvasElement): void {
  const sprite = bake('greeting:redOne', RED_ONE, RED_ONE_PALETTE);
  paintSprite(canvas, sprite);
}
