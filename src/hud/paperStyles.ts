import { PAGE, PAPER, TITLE_PAPER } from '../sprites/palette';
import { svgUrl } from '../sprites/svg';
import { THEME as T } from '../ui/theme';

/*
 * What the pages and the theatre round the town are cut from (docs/art_style.md, "The pages"): the
 * lettering, the grain in the paper, and the edges snipped along the bars and the sheets.
 * Each edge is a little picture that repeats, so it's the same crisp shape at any width.
 */

const FONTS = `${import.meta.env.BASE_URL}fonts/`;

const face = (family: string, file: string, weight: number) => `
@font-face {
  font-family: '${family}';
  src: url('${FONTS}${file}') format('woff2');
  font-weight: ${weight};
  font-display: swap;
}`;

const svg = (w: number, h: number, body: string) =>
  `url("${svgUrl(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${body}</svg>`,
  )}")`;

/** The valance's foot: two scallops, one of each stripe, each with a stitched line inside it. */
const SCALLOPS = svg(
  56,
  12,
  [PAGE.valance, PAGE.valanceLit]
    .map(
      (fill, i) =>
        `<path fill="${fill}" d="M${i * 28} 0h28c0 7-6 11.5-14 11.5S${i * 28} 7 ${i * 28} 0z"/>` +
        `<path fill="none" stroke="${PAGE.lantern}" stroke-opacity=".55" stroke-width="1" stroke-linecap="round" stroke-dasharray="2.4 3" d="M${i * 28 + 4} .5c1 5 5 7.6 10 7.6s9-2.6 10-7.6"/>`,
    )
    .join(''),
);

/** The hedges along the foot: grass, a picket or two, a pumpkin and a stone, all one dark sheet. */
const HEDGE = svg(
  240,
  18,
  `<path fill="${PAGE.valance}" d="M0 18v-6c4-1 6-3 7-7 1 3 1 5 0 6 3 0 4-4 6-9 1 4 0 7-1 9 4 0 5-3 8-6 0 3-1 5-3 6h15V4l2.5-3L37 4v7h4V4l2.5-3L46 4v7h4V4l2.5-3L55 4v7h4V4l2.5-3L64 4v7h16c3 0 4-3 5-6 1 3 1 5 0 6 3 0 5-3 7-8 1 4 0 7-1 8h14c-3-6 1-9 5-8 0-2 1-3 2-3s1 1 0 3c4-1 8 2 5 8h20c2-1 4-3 5-7 1 3 1 5 0 7 3 0 5-3 6-6 1 3 0 5-1 6h20V8c0-4 3-6 6.5-6S172 4 172 8v4h14c3 0 4-3 5-8 1 4 1 6 0 8 3 0 5-3 7-6 0 3-1 5-2 6h12c3-1 5-3 6-8 1 4 1 6 0 8 4 0 6-3 7-6 1 3 0 5-1 6h20v6z"/>`,
);

/** A page's torn top edge, the lantern behind it catching the tear. */
const TORN = (() => {
  const tear =
    '5c6-2 11 0 17-1s9-3 16-2 10 2 18 1 11-3 19-2 11 3 18 2 10-3 18-2 12 3 20 2 10-3 18-2 11 2 17 2 13-1 19 2';
  return svg(
    180,
    10,
    `<path fill="${PAGE.sheetLit}" d="M0 10V${tear}v5z"/>` +
      `<path fill="none" stroke="${PAGE.lantern}" stroke-opacity=".75" stroke-width="1.4" d="M0 ${tear}"/>`,
  );
})();

/** The grain pressed into every page: a scatter of short fibres, some lighter, some darker. */
const GRAIN = (() => {
  let light = '';
  let dark = '';
  for (let i = 0; i < 90; i++) {
    const x = (i * 73) % 160;
    const y = (i * 41 + ((i * i) % 17) * 7) % 160;
    const dx = ((i * 7) % 5) - 2;
    const line = `M${x} ${y}l${dx} ${i % 3 === 0 ? 2 : 1}`;
    if (i % 2 === 0) light += line;
    else dark += line;
  }
  return svg(
    160,
    160,
    `<g fill="none" stroke-width=".8" stroke-linecap="round"><path stroke="${PAGE.ink}" stroke-opacity=".09" d="${light}"/>` +
      `<path stroke="${PAGE.wellShade}" stroke-opacity=".28" d="${dark}"/></g>`,
  );
})();

/** The map's paper country: a sea along one side, and the land in sheets of green. */
export const COUNTRY = svg(
  400,
  300,
  `<rect width="400" height="300" fill="${PAPER.water[3]}"/>` +
    `<path fill="${PAPER.water[2]}" d="M0 0h400v300H0z" opacity=".5"/>` +
    [
      [PAPER.bank, 'M52-10C20 40 66 84 40 136s18 86-6 174h420V-10z'],
      [PAPER.lawn.autumn[3], 'M66-10C38 44 80 88 56 140s16 84-4 170h420V-10z'],
      [
        PAPER.lawn.autumn[2],
        'M120-10c-20 40 30 60 70 50s70-30 110-10 60 10 120-10V-10zM96 310c10-50 60-70 110-60s80-20 130-10 60 20 80 10v60z',
      ],
      [
        PAPER.lawn.autumn[1],
        'M190-10c0 26 40 34 80 22s60 10 150-6V-10zM170 310c20-34 70-40 110-30s70-14 140 0v30z',
      ],
    ]
      .map(
        ([fill, d]) =>
          `<path fill="${PAGE.shade}" fill-opacity=".14" transform="translate(-2 -2)" d="${d}"/>` +
          `<path fill="${fill}" d="${d}"/>`,
      )
      .join('') +
    `<g fill="${PAPER.hedge.autumn[2]}" fill-opacity=".8">` +
    [
      [84, 40],
      [98, 52],
      [352, 60],
      [366, 48],
      [380, 66],
      [88, 236],
      [340, 232],
      [354, 246],
      [210, 28],
      [224, 20],
      [250, 280],
      [130, 150],
      [330, 150],
    ]
      .map(([x, y]) => `<path d="M${x} ${y}l7 12h-3l5 8h-18l5-8h-3z"/>`)
      .join('') +
    '</g>' +
    // Read by lantern light, like the page it's on.
    `<rect width="400" height="300" fill="${PAGE.evening}" fill-opacity=".3"/>`,
);

/** The night his words are written on: the title's sky in torn sheets, a few stars, and hills. */
export const NIGHT = (() => {
  const sheet = (y: number, swell: number, fill: string) =>
    `<path fill="${PAGE.shade}" fill-opacity=".22" d="M0 ${y - 4}q50 ${-swell} 100 0t100 0t100 0t100 0V844H0z"/>` +
    `<path fill="${fill}" d="M0 ${y}q50 ${-swell} 100 0t100 0t100 0t100 0V844H0z"/>`;
  const { sky, hills, moon } = TITLE_PAPER;
  const stars = Array.from({ length: 34 }, (_, i) => {
    const x = (i * 137 + 23) % 392;
    const y = (i * 89 + ((i * i) % 13) * 11) % 560;
    const r = i % 6 === 0 ? 5 : i % 3 === 0 ? 3 : 1.6;
    return `M${x} ${y - r}q0 ${r} ${r} ${r}q${-r} 0 ${-r} ${r}q0 ${-r} ${-r} ${-r}q${r} 0 ${r} ${-r}z`;
  }).join('');
  return `url("${svgUrl(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 844" preserveAspectRatio="xMidYMax slice">` +
      `<rect width="400" height="844" fill="${sky[0]}"/>` +
      sheet(150, 14, sky[1]) +
      sheet(330, 18, sky[2]) +
      sheet(560, 22, sky[3]) +
      `<path fill="${moon}" fill-opacity=".85" d="${stars}"/>` +
      sheet(700, 26, hills[1]) +
      sheet(764, 30, hills[2]) +
      '</svg>',
  )}")`;
})();

/** Corners cut by hand: no two quite the same. */
export const cut = (r: number) =>
  `${r}px ${Math.round(r * 0.8)}px ${Math.round(r * 1.1)}px ${Math.round(r * 0.75)}px / ` +
  `${Math.round(r * 0.8)}px ${Math.round(r * 1.1)}px ${Math.round(r * 0.75)}px ${r}px`;

/** How a scrap of paper sits on a page, `up` pixels off it, lit along its top edge. */
export const laid = (up: number) =>
  `inset 0 1.5px 0 rgba(255, 236, 205, 0.2), 0 ${up}px 0 ${T.buttonEdge}, 0 ${up + 1}px ${up * 2 + 2}px ${T.shadow}`;

/** How a window cut in a page looks: the page's edge throwing its shade in from the top left. */
export const HOLE = `inset 0 2px 3px ${T.fieldShade}, inset 1.5px 0 2px ${T.fieldShade}, 0 1px 0 rgba(255, 236, 205, 0.14)`;

export const GRAINED = GRAIN;

/** Everything gold or pumpkin, and a letter: whatever's written on these is in the dark inks. */
const LIT = [
  '.hud-primary',
  '.hud-sheet-tab[aria-selected="true"]',
  '.hud-chip[aria-pressed="true"]',
  '.hud-quick-slot[aria-pressed="true"]',
  '.hud-sky-chip[aria-pressed="true"]',
  '.hud-camera-button[aria-pressed="true"]',
  '.hud-camera-filter[aria-pressed="true"]',
  '.hud-bottom[data-open] .hud-more',
  '.hud-cal-day.hud-cal-now',
  '.hud-fair-target.hud-fair-glint',
  '.hud-ware[data-sent]',
  '.hud-project-ask',
  '.hud-toast-special',
  '.hud-map-centre',
  '.hud-map-here .hud-map-name',
  '.hud-letter',
].join(', ');

export const PAPER_CSS = `
${face('Baloo 2', 'baloo-2-latin-600-normal.woff2', 600)}
${face('Baloo 2', 'baloo-2-latin-700-normal.woff2', 700)}
${face('Nunito', 'nunito-latin-600-normal.woff2', 600)}
${face('Nunito', 'nunito-latin-800-normal.woff2', 800)}
${face('Chewy', 'chewy-title.woff2', 400)}
/* The inks: cream on a page and on every tag laid on it, and dark on whatever's lit. */
.hud, :where(.hud button) {
  --ink: ${PAGE.ink};
  --ink-soft: ${PAGE.inkSoft};
  --ink-loud: ${PAGE.ember};
}
:is(${LIT}) {
  --ink: ${PAGE.dusk};
  --ink-soft: ${PAGE.duskSoft};
  --ink-loud: ${PAGE.duskEmber};
  color: ${T.text};
}
/* A picture is finer than it's shown (\`render/stage.ts\`), so it says its size; a class can say another. */
:where(canvas[data-art]) { width: calc(var(--w) * 1px); height: calc(var(--h) * 1px); }
/* The theatre: a striped valance scalloped along its foot, and the hedges along the bottom. */
.hud-top {
  z-index: 1;
  background: repeating-linear-gradient(90deg, ${T.bar} 0 28px, ${T.barLit} 28px 56px);
  filter: drop-shadow(0 3px 3px ${T.dim});
}
.hud-top::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  top: calc(100% - 0.5px);
  height: 12px;
  background: ${SCALLOPS} repeat-x;
  pointer-events: none;
}
.hud-bottom {
  z-index: 1;
  background: linear-gradient(${T.bar}, ${T.barShade});
}
.hud-bottom::before {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: calc(100% - 0.5px);
  height: 18px;
  background: ${HEDGE} repeat-x 50% 0;
  filter: drop-shadow(0 -2px 2px ${T.shadow});
  pointer-events: none;
}
.hud-backdrop, .hud-backdrop-leaving, .hud-sheet, .hud-title, .hud-dedication, .hud-fade, .hud-flash, .hud-card { z-index: 2; }
.hud-sheet::before {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: calc(100% - 0.5px);
  height: 10px;
  background: ${TORN} repeat-x;
  filter: drop-shadow(0 -2px 3px ${T.shadow});
  pointer-events: none;
}
`;
