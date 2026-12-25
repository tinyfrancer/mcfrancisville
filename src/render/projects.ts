import { PROJECT_PICTURES } from '../sprites/projects';
import { bake } from '../sprites/bake';
import type { ProjectId } from '../types/ids';
import { paintSprite } from './stage';

/** A town project as it'll look built (V1's R4), at 1× for the noticeboard to scale up. */
export function drawProjectPicture(canvas: HTMLCanvasElement, id: ProjectId): void {
  const { source, palette } = PROJECT_PICTURES[id];
  const sprite = bake(`project:${id}`, source, palette);
  paintSprite(canvas, sprite);
}
