import { VILLAGERS } from '../data/villagers';
import type { Ware } from '../data/shop';
import type { VillagerId } from '../types/ids';
import type { UnderTheTree, Unwrapped } from '../world/services/Unwrapping';
import { fitIcon } from './collection';
import { button, el, openSheet, PICTURE } from './dom';
import { boughtLine } from './messages';
import { drawWare, type WareArt } from './wares';

/** What the card under the tree may ask of the game. Like the others, it never reaches the world. */
export interface PresentsApi extends WareArt {
  view(): UnderTheTree;
  /** Unwraps the next; null once they're all open. */
  open(): Unwrapped | null;
  /** A present still wrapped, at 1×, in whoever's paper. */
  parcel(canvas: HTMLCanvasElement, from: VillagerId): void;
}

/** How many are left, in words. */
export function leftWords(left: number): string {
  if (left === 0) return 'All unwrapped, and paper everywhere.';
  if (left === 1) return 'One left, right at the back.';
  return `${left} presents with your name on.`;
}

/**
 * Under the square's tree (1.8's Christmas): the next present in its wrapping and who it's from,
 * opened at a tap to show what's inside, its tag and where it went, and then the next.
 */
export function openPresents(hud: HTMLElement, api: PresentsApi): () => void {
  const sheet = openSheet(hud, {
    title: 'Under the tree',
    line: leftWords(api.view().left),
    className: 'hud-presents-sheet',
  });

  const picture = (draw: (c: HTMLCanvasElement) => void, className: string) => {
    const canvas = el('canvas', { className: 'hud-icon' });
    draw(canvas);
    fitIcon(canvas, PICTURE);
    return el('div', { className }, canvas);
  };

  const show = (...parts: HTMLElement[]) => {
    sheet.body.replaceChildren(el('div', { className: 'hud-present' }, ...parts));
    sheet.body.scrollTop = 0;
  };

  const wrapped = () => {
    const { next } = api.view();
    if (!next) return;
    show(
      picture((c) => api.parcel(c, next.from), 'hud-present-picture'),
      el('strong', {}, `From ${VILLAGERS[next.from].name}`),
      el('p', {}, next.wrapped),
    );
    sheet.actions(button('Unwrap it', unwrap, true));
  };

  const unwrap = () => {
    const opened = api.open();
    if (!opened) return;
    const gift: Ware = opened.gift;
    show(
      picture((c) => drawWare(c, api, gift), 'hud-present-picture hud-present-open'),
      el('strong', {}, boughtLine(gift)),
      el('div', { className: 'hud-letter', textContent: opened.tag }),
    );
    sheet.line(leftWords(opened.left));
    if (opened.left > 0) sheet.actions(button('Open the next', wrapped, true));
    else sheet.actions();
  };

  wrapped();
  return sheet.close;
}
