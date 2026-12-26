/**
 * Every colour in the game. Spooky-cute (decisions.md 3): dusky plums and mossy greens stand in for
 * black, and anything inviting is lit in warm pumpkin and candle light. Sprites reach these through
 * their own palettes of semantic keys; nothing else writes a hex.
 */
export const PALETTE = {
  night: '#2a1f3d',
  dusk: '#3b2c55',
  ink: '#140e1f',
  ghost: '#f3e9ff',

  moss: '#4f6b4a',
  mossLight: '#5d7c56',
  mossDark: '#3f5a3d',
  lavender: '#b48ce0',
  candle: '#ffd37a',
  candleBright: '#fff1c1',

  stone: '#8a7f95',
  stoneLight: '#a89fb3',
  stoneDark: '#716a80',

  water: '#3d5a8a',
  waterLight: '#5a7fb8',
  earth: '#4a3b3f',

  hedge: '#2f4a36',
  hedgeLight: '#3e5e44',
  hedgeDark: '#1f3326',

  canopy: '#355e5a',
  canopyLight: '#4a7d73',
  canopyDark: '#284a47',
  bark: '#5a4232',
  barkDark: '#3e2d22',

  pumpkin: '#f28c28',
  pumpkinLight: '#ffb35c',
  pumpkinDark: '#7a3b12',
  iron: '#2b2238',

  berry: '#6b2f45',
  berryLight: '#8a3f5a',
  rope: '#c9b28a',
  wood: '#7a5a3a',

  plum: '#5b3d7a',
  plumLight: '#7a58a0',
  teal: '#2f6b73',
  tealLight: '#3f8a92',
  cream: '#e9dcc4',
  creamShade: '#cbbba0',
  rose: '#c4587a',
  roseLight: '#e07c9b',

  skin: '#f2c6a0',
  skinShade: '#d9a07e',
  cheek: '#f59a9a',
  hair: '#3a2a2a',
  hairLight: '#5a4040',
  tee: '#4a7fd0',
  teeShade: '#3a63a8',
  denim: '#3b4f7a',
  denimDark: '#2c3b5c',

  // Her look (phase 3). Skin runs pale to deep, then two spooky-cute ones.
  skinPorcelain: '#f8dcc8',
  skinPorcelainShade: '#e2b8a0',
  skinHoney: '#dca77a',
  skinHoneyShade: '#bd8558',
  skinBronze: '#b07850',
  skinBronzeShade: '#8e5a38',
  skinUmber: '#7e5038',
  skinUmberShade: '#603a26',
  skinGhostly: '#e2d8f2',
  skinGhostlyShade: '#bfb0da',
  skinMinty: '#bfe0b4',
  skinMintyShade: '#98c08c',

  eyeBrown: '#6a4230',
  eyeBlue: '#4f8ee0',
  eyeGreen: '#4f9a5a',
  eyeHazel: '#9a7a3a',
  eyeGrey: '#8a90a0',
  eyePlum: '#8a5ab8',

  hairBlonde: '#f2d27a',
  hairBlondeShade: '#d0a84e',
  hairCoral: '#f7907e',
  hairCoralShade: '#d86a5e',
  hairBrown: '#6b4a36',
  hairBrownShade: '#4f3526',
  hairBlack: '#2e2436',
  hairBlackShade: '#1f1826',
  hairAuburn: '#a8482e',
  hairAuburnShade: '#823422',
  hairBlue: '#5a8ee0',
  hairBlueShade: '#3f6cb8',
  hairLavender: '#c4a0ec',
  hairLavenderShade: '#9c78c8',
  hairSilver: '#dcd8e8',
  hairSilverShade: '#b2acc6',

  // Her tattoos are all black and white (0.2's K3): ink, three greys worked in it, and white.
  tattooInk: '#1f1b22',
  tattooDark: '#4a4550',
  tattooMid: '#7a7480',
  tattooLight: '#b4aeb9',
  tattooWhite: '#f6f2ec',

  // Fabrics. Every piece of clothing offers at least one of the blues (personal_touches.md).
  blueFabric: '#4a7fd0',
  blueFabricShade: '#3a63a8',
  navy: '#2c3c6e',
  navyShade: '#1f2b52',
  sky: '#86b4e8',
  skyShade: '#6494cc',
  coral: '#f07e6e',
  coralShade: '#cc5e52',
  lavenderShade: '#9470c0',
  tealShade: '#24545b',
  pumpkinShade: '#d06e18',
  inkFabric: '#2e2638',
  inkFabricShade: '#211b29',
  silver: '#d4d2de',
  silverShade: '#a8a4b8',
  gold: '#f0c75a',
  goldShade: '#c49a3a',
  white: '#fbf6ee',
  scarlet: '#c0303a',
  scarletShade: '#951f2a',

  // The garden (phase 5): tilled soil, darker once it's watered, and the greens of what grows.
  soil: '#6e4c3a',
  soilLight: '#8a6149',
  soilDark: '#523628',
  /** A dry bed's dusty flecks (phase P). */
  soilDust: '#a9846a',
  soilWet: '#4a3129',
  soilWetLight: '#5e3f33',
  soilWetDark: '#382420',
  leaf: '#5c8a4c',
  leafLight: '#7aa85e',
  leafDark: '#416b3a',
  hostaBlue: '#5a8c9c',
  hostaBlueLight: '#82b0bc',
  hostaBlueDark: '#406a7a',
  hostaCream: '#e8dfae',
  lily: '#d8404e',
  lilyLight: '#f06a74',
  snap: '#e27aa6',
  snapLight: '#f6a8c8',

  // The neighbours (phase 9): fur, bone and bandages, and Cody's maroon tee.
  fur: '#8a7466',
  furShade: '#6a5448',
  furLight: '#a8948a',
  bone: '#ece6d6',
  boneShade: '#c8bea8',
  bandage: '#e4d8bc',
  bandageShade: '#bfae8c',
  maroon: '#7a2a3c',
  maroonShade: '#5a1e2c',
  guac: '#8ab84a',

  // Critters (phase 10): the luna moth's pale green, and the orbs, which glow green and blue.
  luna: '#d6f5c8',
  lunaShade: '#9fd490',
  orbGreen: '#8ee89a',
  orbGreenLight: '#d8ffd8',
  orbGreenDark: '#4fa860',
  orbBlue: '#7ab8ff',
  orbBlueLight: '#dcefff',
  orbBlueDark: '#3f78c8',
  fireflyGlow: '#eaff7a',

  // Pets (phase 11): the dogs' black, lifted just off the outline so they don't vanish into it.
  furBlack: '#3b3346',
  furBlackShade: '#2a2233',
  furBlackLight: '#564c68',

  // The scale sheet (phase C), drawn at 32: her split bob's pink and very dark brown.
  hairPink: '#f08cb8',
  hairPinkShade: '#c86a98',
  hairDarkBrown: '#4a2e2a',
  hairDarkBrownShade: '#35201f',

  // The ground at 32 (phase F): the warm clay of a cliff face.
  cliff: '#86685c',

  // The places beyond the town (phase I): the frozen creek, a toadstool's red, and a monarch's
  // orange.
  ice: '#bcd6ea',
  iceLight: '#e6f2fa',
  toadstool: '#c8424a',
  monarch: '#f07a1a',

  // The furniture sets (0.3's S3): a kitchen's sage cupboards and its copper.
  sage: '#8fae88',
  copper: '#c47a4c',
  // The second four (0.3's S4): a bathroom's mint, and a garden room's terracotta pots.
  mint: '#a3d9c4',
  terracotta: '#c4694a',

  // The light the town is washed in (phase 4), multiplied over it: white changes nothing. Night is
  // a deep lavender blue rather than black, so the town stays cozy and readable after dark.
  skyDay: '#ffffff',
  skyDawn: '#e8c2d4',
  skyGolden: '#ffdcb4',
  skyDusk: '#ad94cc',
  skyNight: '#8986c8',
  // A full moon's night (phase N): the same blue, brighter and a touch silver.
  skyMoonlit: '#a9aede',
  // A grey day's light (phase L), multiplied over the hour's: cool for rain, pale for fog.
  skyRain: '#b9bfd9',
  skyFog: '#d6d2e2',
  // Rain as it falls and splashes, and the fog drifting over everything.
  rain: '#d4e2f6',
  // A flash of lightning on a stormy day (0.2's K1): white with a touch of lavender.
  lightning: '#f1ecff',
  fog: '#eee8f6',
  // What a lamp makes of the night in the middle of its pool: paper by candlelight, never white.
  lampLight: '#ffdba4',
  // The grade by hour (V1's L3): what the frame is multiplied by under each sky, the colour of its
  // highlights. The sky colours above stay as they were for the art that mixes them. Midday is a
  // touch of warm sun, dusk a rose over the blue its shadows are lifted toward, night the old blue.
  lightDawn: '#f3cfd2',
  lightDay: '#fff9ee',
  lightGolden: '#ffdcc4',
  lightDusk: '#cca0ba',
  lightNight: '#7474b8',
  lightMoonlit: '#969fd8',
  // What the night's vignette darkens the edges toward, a cloud's shadow by day, and the silver a
  // full moon catches on the tops of things.
  vignette: '#4a4080',
  cloudShade: '#c6cadf',
  moonRim: '#e6eaff',
  // Wet ground in the rain: multiplied over the ground as it's baked, and puddles holding the sky.
  wetGround: '#c4bfd2',
  puddle: '#8890b4',
  puddleSky: '#aeb8d8',
  puddleShine: '#dfe6f6',
  // The ground (V1's L2): the lawn's tones about the moss, from the shade under a crown to the
  // grass trodden thin by a door, a meadow's and long grass's greens, a dirt track and gravel.
  grassShade: '#3c5642',
  grassCool: '#47634a',
  grassWarm: '#587548',
  grassWorn: '#66714c',
  meadow: '#647f4c',
  meadowLight: '#7a9658',
  longGrass: '#3f6044',
  longGrassLight: '#567a4e',
  dirt: '#6e5c52',
  dirtLight: '#84705f',
  dirtDark: '#5b4b46',
  gravel: '#887f86',
  gravelLight: '#a0979b',
  gravelDark: '#6a616e',
  birch: '#e4ddd2',
  // The seasons (V1's L4): snow lying on the ground, the trees and the roofs, a cool white with a
  // lavender shade in it; blossom in spring; a season's touch on the light, multiplied over it.
  snow: '#e9ecf6',
  snowLight: '#f8f9fd',
  snowShade: '#c3c9e2',
  snowDeep: '#a3a8cc',
  blossom: '#eea3c0',
  blossomLight: '#f9cfdf',
  blossomWhite: '#f7ebf0',
  springGrass: '#6f9a4e',
  summerGrass: '#5b8a48',
  lightSpring: '#fff8f8',
  lightSummer: '#fffcf0',
  lightWinter: '#eef1ff',
} as const;

function channels(hex: string): [number, number, number] {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 0xff, (n >> 8) & 0xff, n & 0xff];
}

/** A colour `t` of the way from `a` to `b`, as `#rrggbb`. */
export function mix(a: string, b: string, t: number): string {
  const from = channels(a);
  const to = channels(b);
  return `#${from
    .map((c, i) => Math.round(c + (to[i]! - c) * t))
    .map((c) => c.toString(16).padStart(2, '0'))
    .join('')}`;
}

/**
 * A shading ramp of five tones around a base colour, darkest first, for art at 32 pixels a tile
 * (`docs/art_style.md`). Shadows lean toward the night's plum and lights toward candlelight, so a
 * ramp shifts hue as it goes rather than just going grey, and every ramp in the game shares the
 * same shadow and the same light.
 */
export function ramp(base: string): readonly [string, string, string, string, string] {
  return [
    mix(base, PALETTE.night, 0.62),
    mix(base, PALETTE.night, 0.32),
    base,
    mix(base, PALETTE.candleBright, 0.3),
    mix(base, PALETTE.candleBright, 0.58),
  ];
}

/** How dark a shadow is over whatever it falls on. */
export const SHADOW_ALPHA = 0.28;

/**
 * The ground's paper (docs/art_style.md, "The ground is a stack of sheets"): what each kind of
 * ground is cut from, darkest sheet first, and what a season's lawn is. Autumn is sage and straw
 * sugar paper under everything; winter is a pad of white with the blue of its own shade.
 */
export const PAPER = {
  lawn: {
    autumn: ['#67804f', '#7a9253', '#8ea25a', '#a3ae63', '#b9a26a'],
    spring: ['#62895f', '#74a066', '#88b16e', '#9cbf79', '#b3aa7c'],
    summer: ['#54805a', '#63945f', '#74a464', '#89b26c', '#aaa572'],
    winter: ['#c3cbe6', '#d8ddf0', '#e8eaf6', '#f4f4fb', '#d3cbd2'],
  },
  blade: { autumn: '#567444', spring: '#578355', summer: '#487450', winter: '#b9a67e' },
  bladeLit: { autumn: '#a9bd80', spring: '#b9d58a', summer: '#a4c97c', winter: '#d9c79b' },
  meadow: {
    autumn: ['#a19a55', '#b5aa62', '#c9bb74'],
    spring: ['#86b35c', '#9bc268', '#b4d17c'],
    summer: ['#93ac54', '#a8bc60', '#c2cc74'],
    winter: ['#dfe3f2', '#eef0f9', '#fbfaff'],
  },
  longGrass: {
    autumn: ['#4e6d50', '#5f7f58', '#77935f'],
    spring: ['#4d7f52', '#61955b', '#7cab66'],
    summer: ['#44734d', '#578856', '#719d60'],
    winter: ['#aeb5d4', '#c9cee4', '#cdbd94'],
  },
  hedge: {
    autumn: ['#2c4a45', '#38594c', '#476b54', '#5a7d5b'],
    spring: ['#2f5447', '#3d684e', '#4f7d57', '#66935f'],
    summer: ['#2a4e44', '#36624b', '#467653', '#5b8b5a'],
    winter: ['#3b5560', '#8f9fbd', '#d3daee', '#f3f4fb'],
  },
  mortar: '#8f7d99',
  cobble: ['#c4b1bb', '#d3c2c4', '#e0d1ca', '#b7a3b4', '#cbb6b4'],
  slabGap: '#8f7c98',
  slab: ['#cfbfc1', '#d8c9c5', '#e0d2ca', '#c8b8be'],
  sett: ['#a994ad', '#b7a3b6', '#9d88a4', '#c2aebb'],
  dirt: ['#9c7a68', '#ac8a74', '#bc9a80'],
  pebble: ['#d5c2ae', '#c0a896', '#e2d2bd'],
  gravelBed: '#8e8398',
  gravel: ['#b9aeb9', '#a89cab', '#cbc1c6'],
  boardGap: '#4f3a3d',
  board: ['#a57b5b', '#b58a66', '#956c50', '#bf9870'],
  step: ['#a08e9e', '#b9a8b0', '#d2c3c3'],
  bank: '#e6d7b6',
  bankShade: '#c4ae92',
  water: ['#2c5273', '#38698a', '#4b86a0', '#79b0b8'],
  ripple: '#a9d3d1',
  ice: ['#9fc3dd', '#b7d5e8', '#d0e5f1', '#e9f4f9'],
  iceCrack: '#f7fbfe',
  bedRim: ['#7d5b46', '#97704f'],
  soil: ['#5c4037', '#6d4d40', '#7e5b49'],
  cliff: ['#5d4a5c', '#77606a', '#917777', '#ab8f85', '#c3a896'],
  bloom: ['#f3e6d0', '#e9b44c', '#d98a9e', '#c7a4dc'],
  snowDrift: '#eef0fa',
} as const;

/**
 * The HUD's paper (docs/art_style.md, "The pages"): pages cut from night, with cream ink and the
 * lantern behind them, and the theatre the town stands in (its bars, darker again).
 */
export const PAGE = {
  sheet: '#2f1e48',
  sheetLit: '#432f63',
  /** A window cut in the page, and the shade its edge throws in it. */
  well: '#211335',
  wellShade: '#10081d',
  edge: '#6a5192',
  /** A tag she can press. */
  tag: '#5c4484',
  tagEdge: '#24153a',
  ink: '#fff2da',
  inkSoft: '#d6c5e8',
  /** Words that matter: a price, a heading, what's on today. */
  ember: '#ffc470',
  /** The main thing to press, and what's picked. */
  pumpkin: '#f49b45',
  pumpkinShade: '#b85a1c',
  lantern: '#ffcf6e',
  lanternLit: '#fff1c4',
  /** The inks on anything lit: gold, pumpkin, or the paper of a letter. */
  dusk: '#2b1740',
  duskSoft: '#5a3350',
  duskEmber: '#7c2413',
  /** A nook a thing sits in: lit enough behind that a bat shows as well as a daisy. */
  nook: '#54407a',
  nookLit: '#8f79b4',
  /** A letter, the one page here that came from somebody else's desk. */
  letter: '#f1dfba',
  letterRule: '#d9bf92',
  /** The bars: a valance along the top and the hedges along the foot. */
  valance: '#2c1a45',
  valanceLit: '#3f2a5f',
  valanceShade: '#1c1030',
  /** The evening behind a picture: her in the mirror, a telescope's eyepiece. */
  evening: '#5b4279',
  eveningLit: '#8465a3',
  shade: '#1f1130',
} as const;

/** The title's paper hills, from the farthest to the nearest, and the sky down to them. */
export const TITLE_PAPER = {
  sky: ['#1b1236', '#2b1d52', '#43306f', '#69468a', '#a05d92', '#d98584'],
  hills: ['#6d4a86', '#4c3570', '#33264f'],
  moon: '#fbe9b8',
  moonShade: '#e9c987',
  moonDark: '#54407a',
  front: ['#241737', '#150c24'],
} as const;
