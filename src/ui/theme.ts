import { PAGE, PALETTE } from '../sprites/palette';

/**
 * The HUD's look, in one place (docs/art_style.md, "The pages"): warm storybook paper with plum
 * ink, in a theatre cut from evening. Colours come from the game's palette so the two never drift.
 */
export const THEME = {
  touchMin: 44,
  radius: 14,
  /** Words to read: made for new readers, so its letters are plain at any size. */
  font: "'Andika', ui-rounded, 'SF Pro Rounded', system-ui, sans-serif",
  /** Titles, buttons and numbers: letters that look snipped from black paper. */
  display: "'Londrina Solid', 'Andika', ui-rounded, system-ui, sans-serif",
  mono: "ui-monospace, 'SF Mono', Menlo, monospace",
  text: PAGE.ink,
  muted: PAGE.inkSoft,
  /** A page: a sheet, a toast, a card over the town. */
  panel: PAGE.sheet,
  panelEdge: PAGE.edge,
  /** A scrap laid on a page: a thing in a shop, a line said. */
  card: PAGE.sheetLit,
  /** A tag she can press. */
  button: PAGE.tag,
  buttonEdge: PAGE.tagEdge,
  buttonText: PAGE.ink,
  /** Words that matter. On a page it has to be a dark ink; the lantern's own light is `glow`. */
  accent: PAGE.ember,
  glow: PAGE.lantern,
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
  /** The evening behind a picture of someone. */
  stage: PAGE.evening,
  stageLit: PAGE.eveningLit,
  /** The bars. */
  bar: PAGE.valance,
  barLit: PAGE.valanceLit,
  barShade: PAGE.valanceShade,
  dark: PAGE.shade,
  onDark: PAGE.sheetLit,
  /** What a scrap throws on what it lies on, and the dimmed town behind a sheet. */
  shadow: 'rgba(58, 30, 62, 0.28)',
  dim: 'rgba(32, 18, 48, 0.58)',
  /** A photo's flash and its polaroid's card (0.2's J4). */
  flash: PALETTE.white,
  polaroid: PALETTE.white,
  polaroidInk: PALETTE.ink,
} as const;
