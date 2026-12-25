import type { ItemId, VillagerId } from '../types/ids';
import type { Tile } from './maps';
import type { Ware } from './shop';

/**
 * Under the tree (1.8's Christmas, decision 391): on Christmas morning there's a heap of presents
 * beside the square's tree, one from every neighbour, hers to unwrap one at a time. The heap waits
 * until she has opened the lot, long after the tree comes down (decision 11: nothing is lost).
 */

/** The days it can first be found, by month and day, round the new year: a late riser still gets it. */
export const PRESENTS_DAYS = { from: '12-25', until: '01-31' } as const;

/** Where the heap stands: on the square, beside the tree (`DECOR.christmas`). */
export const PRESENTS_AT: Tile = { tx: 25, ty: 21 };

export interface PresentRow {
  from: VillagerId;
  gift: Ware;
  /** What it was wrapped in, before she opens it. */
  wrapped: string;
  /** On the tag. `{name}` is her name. */
  tag: string;
}

/** What's in the wrapping another year, if she has the piece for good already. */
export const PRESENT_AGAIN: ItemId = 'gingerbreadBat';

/** In the order she opens them: Rufus's first, since he can't wait, and Cody's kept for last. */
export const PRESENTS: readonly PresentRow[] = [
  {
    from: 'rufus',
    gift: { outfit: 'santaHat' },
    wrapped: 'A lumpy one, mostly tape. One corner has been chewed.',
    tag: "MERRY CHRISTMAS {name}! It's a HAT! Oh no, I've told you! It matches Skelly's! I only chewed the bobble a BIT!",
  },
  {
    from: 'maude',
    gift: { furniture: 'candleCluster' },
    wrapped: 'Wrapped in brown paper with a library stamp on it.',
    tag: "Dear {name}, for reading by, once everyone's gone home and it's quiet. No due date on this one. Maude",
  },
  {
    from: 'wrapunzel',
    gift: { furniture: 'gingerbreadManor' },
    wrapped: 'A tall box, tied up in clean bandages with a lovely bow.',
    tag: "It's my best gingerbread, my darling, and the roof is on properly this year. Look at it first. Then eat it. Or don't! Wrapunzel",
  },
  {
    from: 'barty',
    gift: { item: 'christmasRoseSeed' },
    wrapped: 'A tiny packet inside a very big flowerpot.',
    tag: "Merry Christmas, {name}! They flower in the snow, these. Stubborn little things. I'm very fond of them. Barty",
  },
  {
    from: 'agatha',
    gift: { furniture: 'potionBottles' },
    wrapped: 'It rattles, fizzes, and is slightly warm.',
    tag: "{name}. The pink one's love, the green one's luck, and the last one's snacks. You'll want the last one. Agatha",
  },
  {
    from: 'ollie',
    gift: { furniture: 'batSleigh' },
    wrapped: 'Stamped, labelled, and marked THIS WAY UP on every side.',
    tag: "Special delivery, {name}! It's how the post would go at Christmas if they'd only let me. I've asked twice. Ollie",
  },
  {
    from: 'nessa',
    gift: { furniture: 'smoothStones' },
    wrapped: "A little box in lake-blue paper. It's a bit damp.",
    tag: 'I picked the smoothest ones, {name}. One for each time you sat with me on the pier. Well. I ran out of stones. Nessa',
  },
  {
    from: 'gourdon',
    gift: { furniture: 'nutcracker' },
    wrapped: 'No paper. Just a very well made crate.',
    tag: "Nutcracker. Carved him myself. Cracks nuts. Doesn't talk much. We get on. Merry Christmas, {name}. Gourdon",
  },
  {
    from: 'hazel',
    gift: { furniture: 'lunarGlobe' },
    wrapped: 'Navy paper, with every star on it in the right place.',
    tag: "{name}, you can't have the moon. I checked. So I got you the next best thing, and it fits on a table! Hazel",
  },
  {
    from: 'boothoven',
    gift: { item: 'peppermintCocoa' },
    wrapped: 'A warm tin, with a carol written out round the lid.',
    tag: 'For {name}: one cocoa, to be sipped slowly, in waltz time. The marshmallow is the rest. Yours, Boothoven',
  },
  {
    from: 'scarah',
    gift: { furniture: 'candyPail' },
    wrapped: 'A bucket with a bow on, and straw sticking out of the top.',
    tag: "Merry Christmas, {name}! Every sweet's one I'd have picked myself. Cornelius picked the shiny ones. Mind the foil. Scarah",
  },
  {
    from: 'robBoo',
    gift: { furniture: 'snowGlobe' },
    wrapped: 'Very neat paper, stamped APPROVED eleven times.',
    tag: "Dear {name}, it has a little ghost in the window, waving. It took him ages to get the nerve up. I'm so glad he did. Rob Boo",
  },
  {
    from: 'cody',
    gift: { furniture: 'christmasStockings' },
    wrapped: 'The last one, right at the back, in your favourite colour.',
    tag: "Merry Christmas, babe. One for you, one for me, and one for whichever pet gets there first. You're still my favourite present. Cody",
  },
];
