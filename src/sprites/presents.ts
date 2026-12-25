import type { FurnitureId, PropId, VillagerId } from '../types/ids';
import {
  ACCENT,
  ACCENT_TWO,
  DOOR,
  fillOf,
  finish,
  INK,
  LAMP,
  LEAVES,
  lightOf,
  ROOF,
  shadeOf,
  TRIM,
  WALL,
  WHITE,
  type Material,
} from './buildings';
import type { FurnitureArt } from './furniture';
import { ball, column, palette, slab, WOOD } from './furnish';
import type { ItemArt } from './items';
import { PALETTE as C } from './palette';
import type { PropArt } from './props';
import { Sketch } from './sketch';
import type { Palette, SpriteSource } from './sprite';

/*
 * Christmas presents (1.8, decision 391): the heap beside the square's tree, a parcel in each
 * neighbour's own paper, and what's inside the ones that are new: Gourdon's skeleton nutcracker,
 * Cody's stockings, Wrapunzel's gingerbread house, Ollie's bat sleigh and a mug of cocoa.
 */

/** A present: a box in `paper` with a ribbon down and across it and a bow on top. */
function present(
  s: Sketch,
  x: number,
  y: number,
  w: number,
  h: number,
  paper: Material,
  ribbon: Material,
): void {
  slab(s, x, y, w, h, paper);
  // The lid, a shade over the box.
  s.rect(x, y + 4, w, 1, shadeOf(paper));
  const mid = x + Math.floor(w / 2) - 1;
  s.rect(mid, y, 3, h, fillOf(ribbon)).rect(mid + 2, y, 1, h, shadeOf(ribbon));
  s.rect(x, y + Math.floor(h * 0.6), w, 2, fillOf(ribbon));
  // The bow: two loops and a knot.
  s.ellipse(mid - 2, y - 2, 2.6, 2, fillOf(ribbon)).ellipse(mid + 4, y - 2, 2.6, 2, fillOf(ribbon));
  s.set(mid - 2, y - 2, shadeOf(ribbon)).set(mid + 4, y - 2, shadeOf(ribbon));
  s.rect(mid, y - 2, 3, 2, lightOf(ribbon));
}

/** The heap beside the tree: five presents stacked anyhow, one of them round. */
const PRESENT_HEAP: SpriteSource = (() => {
  const s = new Sketch(44, 42);
  present(s, 15, 12, 14, 13, DOOR, ACCENT_TWO);
  present(s, 3, 21, 16, 16, ACCENT, WALL);
  present(s, 24, 20, 17, 17, LEAVES, ACCENT);
  present(s, 13, 29, 15, 11, ROOF, ACCENT_TWO);
  // A lumpy round one from Rufus, in front, with a bite out of its bow.
  ball(s, 35, 36, 5, 4.5, TRIM);
  s.rect(34, 30, 2, 2, fillOf(ACCENT)).set(37, 30, fillOf(ACCENT));
  return finish(s);
})();

export const PRESENT_PROP_ART: Record<Extract<PropId, 'presentHeap'>, PropArt> = {
  presentHeap: {
    source: PRESENT_HEAP,
    palette: palette({
      ...WOOD,
      wall: C.cream,
      door: C.lavender,
      roof: C.sky,
      trim: C.wood,
      leaves: C.leaf,
      accent: C.scarlet,
      accentTwo: C.gold,
    }),
    shadow: { w: 38, h: 9 },
  },
};

/** One present on its own, for the card under the tree. */
export const PARCEL: SpriteSource = (() => {
  const s = new Sketch(30, 30);
  present(s, 3, 9, 24, 19, ACCENT, ACCENT_TWO);
  // The paper's spots.
  for (const [x, y] of [
    [6, 16],
    [10, 11],
    [20, 11],
    [24, 16],
    [6, 25],
    [21, 24],
    [10, 23],
  ] as const) {
    if (s.get(x, y) === fillOf(ACCENT)) s.set(x, y, lightOf(ACCENT));
  }
  return finish(s);
})();

const paper = (accent: string, accentTwo: string): Palette =>
  palette({ ...WOOD, accent, accentTwo });

/** Whose paper is whose: what they'd each have picked, and the ribbon. */
export const PARCEL_PAPERS: Record<VillagerId, Palette> = {
  rufus: paper(C.wood, C.scarlet),
  maude: paper(C.rope, C.navy),
  wrapunzel: paper(C.cream, C.roseLight),
  barty: paper(C.leaf, C.cream),
  agatha: paper(C.plum, C.orbGreen),
  ollie: paper(C.sky, C.scarlet),
  nessa: paper(C.teal, C.white),
  gourdon: paper(C.wood, C.pumpkin),
  hazel: paper(C.navy, C.gold),
  boothoven: paper(C.inkFabric, C.gold),
  scarah: paper(C.gold, C.scarlet),
  robBoo: paper(C.ghost, C.gold),
  cody: paper(C.scarlet, C.gold),
};

// ---- What's inside -----------------------------------------------------------------------------

/** Gourdon's nutcracker: a wooden skeleton stood to attention, all grin, a lever at his back. */
const NUTCRACKER: SpriteSource = (() => {
  const s = new Sketch(32, 58);
  const cx = 16;
  // His stand, boots and legs.
  slab(s, cx - 9, 52, 18, 5, TRIM);
  for (const x of [cx - 6, cx + 1]) {
    s.rect(x, 41, 5, 7, fillOf(WALL)).rect(x + 4, 41, 1, 7, shadeOf(WALL));
    s.rect(x - (x < cx ? 1 : 0), 47, 6, 5, INK);
  }
  // The coat, its gold buttons, sash and epaulettes.
  column(s, cx, 26, 16, (j) => 13 + j * 0.25, fillOf(ACCENT));
  s.bevel(fillOf(ACCENT), lightOf(ACCENT), shadeOf(ACCENT));
  s.rect(cx - 7, 37, 14, 2, INK).rect(cx - 1, 37, 3, 2, fillOf(ACCENT_TWO));
  for (const y of [29, 32, 35])
    s.set(cx - 3, y, fillOf(ACCENT_TWO)).set(cx + 2, y, fillOf(ACCENT_TWO));
  // Arms down at his sides, a bone hand to each.
  for (const side of [-1, 1]) {
    const x = side < 0 ? cx - 11 : cx + 7;
    s.rect(x, 27, 4, 11, side < 0 ? fillOf(ACCENT) : shadeOf(ACCENT));
    s.rect(x, 26, 4, 2, fillOf(ACCENT_TWO)).rect(x, 38, 4, 3, fillOf(WALL));
  }
  // A skull with a very wide grin, the jaw that does the cracking under it.
  s.ellipse(cx, 17, 8, 6.5, fillOf(WALL)).rect(cx - 5, 21, 10, 5, fillOf(WALL));
  s.bevel(fillOf(WALL), lightOf(WALL), shadeOf(WALL));
  s.ellipse(cx - 3.5, 17, 2, 2.5, INK).ellipse(cx + 3.5, 17, 2, 2.5, INK);
  s.set(cx - 4, 16, WHITE).set(cx + 3, 16, WHITE);
  s.rect(cx - 1, 20, 2, 1, INK).rect(cx - 5, 22, 10, 1, INK);
  for (let x = cx - 4; x < cx + 5; x += 2) s.set(x, 23, INK);
  s.set(cx - 6, 20, fillOf(ACCENT)).set(cx + 5, 20, fillOf(ACCENT));
  // His tall black hat, a gold badge and band.
  column(s, cx, 1, 11, (j) => 15 - j * 0.15, fillOf(DOOR));
  s.bevel(fillOf(DOOR), lightOf(DOOR), shadeOf(DOOR));
  s.rect(cx - 8, 10, 16, 2, fillOf(ACCENT_TWO)).ellipse(cx, 6, 2, 2.5, fillOf(ACCENT_TWO));
  return finish(s);
})();

/** One stocking hung by its loop, its toe to the right, with a fluffy cuff. */
function stocking(s: Sketch, x: number, y: number, m: Material): void {
  s.rect(x + 1, y + 4, 9, 13, fillOf(m)).ellipse(x + 9, y + 18, 7, 4, fillOf(m));
  s.rect(x + 1, y + 16, 8, 6, fillOf(m));
  s.rect(x + 9, y + 5, 1, 9, shadeOf(m)).rect(x + 3, y + 21, 11, 1, shadeOf(m));
  s.rect(x + 1, y + 5, 1, 12, lightOf(m));
  s.rect(x, y + 1, 11, 4, WHITE).rect(x, y + 4, 11, 1, shadeOf(WALL));
}

/** Cody's three stockings on their string: a bat, a heart and a paw. */
const STOCKINGS: SpriteSource = (() => {
  const s = new Sketch(64, 32);
  for (let x = 1; x < 63; x++) {
    s.set(x, 2 + Math.round(Math.sin((x / 63) * Math.PI) * 2), shadeOf(TRIM));
  }
  stocking(s, 3, 5, DOOR);
  stocking(s, 24, 6, ACCENT);
  stocking(s, 45, 5, LEAVES);
  // A bat on the first.
  s.rect(6, 15, 5, 1, INK).set(5, 14, INK).set(11, 14, INK).rect(7, 14, 3, 3, INK).set(8, 17, INK);
  // A heart on the second.
  s.rect(26, 16, 2, 2, WHITE).rect(29, 16, 2, 2, WHITE).rect(26, 17, 5, 2, WHITE);
  s.rect(27, 19, 3, 1, WHITE).set(28, 20, WHITE);
  // A paw on the third: a wide pad, and four toes over it.
  s.rect(48, 18, 5, 3, WHITE).rect(49, 17, 3, 1, WHITE);
  s.set(47, 16, WHITE).set(49, 14, WHITE).set(51, 14, WHITE).set(53, 16, WHITE);
  s.set(49, 15, WHITE).set(51, 15, WHITE).set(47, 15, WHITE).set(53, 15, WHITE);
  // A candy cane leaning out of the middle one.
  s.rect(31, 2, 1, 5, WHITE).rect(32, 1, 2, 1, WHITE).set(34, 2, fillOf(ACCENT));
  s.set(31, 4, fillOf(ACCENT)).set(31, 6, fillOf(ACCENT)).set(33, 1, fillOf(ACCENT));
  return finish(s);
})();

/** Wrapunzel's gingerbread house: two crooked storeys, iced along every edge, windows lit. */
const GINGERBREAD: SpriteSource = (() => {
  const s = new Sketch(32, 40);
  // The board it stands on, snowed over with sugar.
  s.ellipse(16, 36, 14, 3, WHITE).rect(2, 37, 28, 2, shadeOf(WALL));
  // The house, a tall gable leaning a little, and a lean-to beside it.
  s.rect(17, 23, 11, 13, fillOf(TRIM));
  for (let j = 0; j < 7; j++) s.rect(17, 23 - j + 3, Math.max(1, 13 - j), 1, fillOf(TRIM));
  s.rect(5, 16, 14, 20, fillOf(TRIM));
  for (let j = 0; j < 13; j++) {
    const w = 15 - j;
    s.rect(5 + Math.floor(j * 0.7), 16 - j, Math.max(1, w), 1, fillOf(TRIM));
  }
  s.bevel(fillOf(TRIM), lightOf(TRIM), shadeOf(TRIM));
  // Icing piped down both roofs, dripping.
  for (let j = 0; j < 14; j++) {
    const x = 3 + Math.floor(j * 0.75);
    s.rect(x, 17 - j, 3, 2, WHITE);
    const r = 20 - Math.floor(j * 0.4);
    s.rect(r - 1, 17 - j, 3, 2, WHITE);
  }
  s.set(4, 19, WHITE).set(20, 20, WHITE).set(20, 19, WHITE);
  s.rect(18, 22, 12, 2, WHITE).set(20, 24, WHITE).set(24, 24, WHITE).set(28, 24, WHITE);
  // Windows aglow, a door, and gumdrops.
  s.rect(9, 12, 4, 4, LAMP)
    .rect(8, 20, 3, 4, LAMP)
    .rect(14, 20, 3, 4, LAMP)
    .rect(22, 27, 4, 4, LAMP);
  s.rect(10, 28, 5, 8, fillOf(DOOR)).set(13, 32, fillOf(ACCENT_TWO));
  s.rect(9, 27, 7, 1, WHITE);
  for (const [x, m] of [
    [5, ACCENT],
    [18, LEAVES],
    [28, ACCENT_TWO],
  ] as const) {
    ball(s, x, 34, 1.8, 1.8, m);
  }
  s.set(11, 1, fillOf(ACCENT)).set(12, 1, fillOf(ACCENT)).set(11, 2, fillOf(ACCENT));
  return finish(s);
})();

/** Ollie's sleigh: scarlet and gold, piled with parcels, a bat straining at the rein. */
const BAT_SLEIGH: SpriteSource = (() => {
  const s = new Sketch(32, 30);
  // Runners, curled up at the front.
  s.rect(2, 27, 17, 1, fillOf(ACCENT_TWO)).set(19, 26, fillOf(ACCENT_TWO));
  s.set(20, 25, fillOf(ACCENT_TWO)).set(20, 24, fillOf(ACCENT_TWO)).set(19, 23, fillOf(ACCENT_TWO));
  s.rect(5, 25, 1, 2, fillOf(ACCENT_TWO)).rect(14, 25, 1, 2, fillOf(ACCENT_TWO));
  // Parcels, then the body in front of them.
  slab(s, 5, 9, 7, 8, LEAVES);
  s.rect(8, 9, 1, 8, fillOf(ACCENT_TWO));
  slab(s, 10, 12, 6, 6, ROOF);
  s.rect(12, 12, 1, 6, WHITE);
  s.rect(2, 16, 15, 9, fillOf(ACCENT))
    .rect(1, 12, 3, 9, fillOf(ACCENT))
    .ellipse(16, 22, 2.5, 3, fillOf(ACCENT));
  s.bevel(fillOf(ACCENT), lightOf(ACCENT), shadeOf(ACCENT));
  s.rect(2, 16, 15, 1, fillOf(ACCENT_TWO)).rect(1, 11, 3, 1, fillOf(ACCENT_TWO));
  // The rein, and the bat out in front of it with a red nose.
  s.line(17, 18, 22, 12, fillOf(ACCENT_TWO));
  s.ellipse(25, 9, 2.6, 3, fillOf(DOOR)).set(24, 5, fillOf(DOOR)).set(27, 5, fillOf(DOOR));
  s.rect(18, 5, 6, 2, fillOf(DOOR)).rect(17, 4, 3, 1, fillOf(DOOR)).set(18, 7, fillOf(DOOR));
  s.rect(27, 6, 4, 2, fillOf(DOOR)).rect(29, 5, 2, 1, fillOf(DOOR));
  s.set(26, 8, WHITE).set(24, 8, WHITE).set(28, 9, fillOf(ACCENT));
  return finish(s);
})();

export const PRESENT_FURNITURE_ART: Record<
  Extract<FurnitureId, 'nutcracker' | 'christmasStockings' | 'gingerbreadManor' | 'batSleigh'>,
  FurnitureArt
> = {
  nutcracker: {
    source: NUTCRACKER,
    palette: palette({
      ...WOOD,
      wall: C.cream,
      trim: C.wood,
      door: C.inkFabric,
      accent: C.scarlet,
      accentTwo: C.gold,
    }),
  },
  christmasStockings: {
    source: STOCKINGS,
    palette: palette({
      ...WOOD,
      wall: C.cream,
      trim: C.wood,
      door: C.lavender,
      accent: C.scarlet,
      accentTwo: C.gold,
      leaves: C.leaf,
    }),
  },
  gingerbreadManor: {
    source: GINGERBREAD,
    palette: palette({
      ...WOOD,
      wall: C.cream,
      trim: C.wood,
      door: C.barkDark,
      accent: C.scarlet,
      accentTwo: C.gold,
      leaves: C.leafLight,
    }),
    glow: { [LAMP]: C.candleBright },
    lights: [{ x: 14, y: 22, radius: 20 }],
  },
  batSleigh: {
    source: BAT_SLEIGH,
    palette: palette({
      ...WOOD,
      wall: C.cream,
      door: C.lavender,
      roof: C.sky,
      accent: C.scarlet,
      accentTwo: C.gold,
      leaves: C.leaf,
    }),
  },
};

/** Peppermint cocoa: a skull mug, a candy cane to stir it and a ghost of a marshmallow. */
export const COCOA_ART: ItemArt = {
  source: {
    rows: [
      '................',
      '.....r.w........',
      '....w...r.......',
      '........w.......',
      '..oooWWoroo.....',
      '.oCCWWWWwCCo....',
      '.oCCWkWkrCCoo...',
      '.omooooooomomo..',
      '.ommmmmmmmmo.o..',
      '.omkkmmkkmno.o..',
      '.omkkmmkkmnoo...',
      '.ommmkkmmmno....',
      '.omkmkmkmmno....',
      '..onnnnnnno.....',
      '...ooooooo......',
      '................',
    ],
  },
  palette: {
    '.': null,
    o: C.barkDark,
    m: C.cream,
    n: C.rope,
    k: C.inkFabric,
    C: C.bark,
    W: C.white,
    r: C.scarlet,
    w: C.white,
  },
};
