import { PAGE, PALETTE } from '../sprites/palette';

/**
 * The HUD's look, in one place (docs/art_style.md, "The pages"): storybook paper cut from
 * night, with cream ink and a lantern behind it. Colours come from the game's palette so the two
 * never drift. The three inks are CSS variables, since a thing that's lit turns them all dark.
 */
export const THEME = {
  touchMin: 44,
  radius: 14,
  /** Words to read: round and open, and heavy enough to hold up as light on dark. */
  font: "'Nunito', ui-rounded, 'SF Pro Rounded', system-ui, sans-serif",
  /** Titles, buttons and numbers: the same roundness, cut thicker. */
  display: "'Baloo 2', 'Nunito', ui-rounded, system-ui, sans-serif",
  /** The town's name on the title, and nothing else: its file holds only those letters. */
  sign: "'Chewy', 'Baloo 2', ui-rounded, system-ui, sans-serif",
  mono: "ui-monospace, 'SF Mono', Menlo, monospace",
  text: 'var(--ink)',
  muted: 'var(--ink-soft)',
  /** A page: a sheet, a toast, a card over the town. */
  panel: PAGE.sheet,
  panelEdge: PAGE.edge,
  /** A scrap laid on a page: a thing in a shop, a line said. */
  card: PAGE.sheetLit,
  /** A tag she can press. */
  button: PAGE.tag,
  buttonEdge: PAGE.tagEdge,
  buttonText: 'var(--ink)',
  /** Words that matter. */
  accent: 'var(--ink-loud)',
  /** What's picked, or lit; words on it are `onGlow`. */
  glow: PAGE.lantern,
  glowLit: PAGE.lanternLit,
  onGlow: PAGE.dusk,
  accentButton: PAGE.pumpkin,
  accentShade: PAGE.pumpkinShade,
  /** A festival's days on the calendar, and its countdown. */
  festival: PALETTE.pumpkin,
  /** How many CSS pixels each of her pixels is in a sheet's preview. */
  dollScale: 3,
  /** The box beside a sheet's title (0.2's U2), in CSS pixels. */
  picture: 72,
  /** A window cut in a page, with something in it, and the shade its edge throws in. */
  field: PAGE.well,
  fieldShade: PAGE.wellShade,
  /** A nook with a thing in it, lit from behind. */
  nook: PAGE.nook,
  nookLit: PAGE.nookLit,
  /** A letter's paper, and its rules. */
  letter: PAGE.letter,
  letterRule: PAGE.letterRule,
  /** The evening behind a picture of someone. */
  stage: PAGE.evening,
  stageLit: PAGE.eveningLit,
  /** The bars. */
  bar: PAGE.valance,
  barLit: PAGE.valanceLit,
  barShade: PAGE.valanceShade,
  dark: PAGE.shade,
  onDark: PAGE.ink,
  /** What a scrap throws on what it lies on, and the dimmed town behind a sheet. */
  shadow: 'rgba(10, 3, 20, 0.45)',
  dim: 'rgba(16, 7, 28, 0.6)',
  /** A photo's flash and its polaroid's card (0.2's J4). */
  flash: PALETTE.white,
  polaroid: PALETTE.white,
  polaroidInk: PALETTE.ink,
} as const;
