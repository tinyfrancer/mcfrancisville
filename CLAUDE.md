# CLAUDE.md

This file gives guidance to Claude Code (claude.ai/code) when working in this repository.

## Project

**McFrancisVille** is a cozy, spooky-cute life sim, cut from paper, for the phone, made as a gift for the
user's wife. It is Animal Crossing and Stardew Valley by way of The Nightmare Before Christmas: dress
up, decorate a house, farm, befriend monster neighbours, and collect critters, pets, furniture and
clothes. **Cozy and relaxing is the brief**: nothing punishes, expires or is lost (decision 11).

It is a static site (TypeScript + Vite, Canvas 2D, and a backend, a tiny one: `api/save`, decision
323), deployed by Vercel from `main` and installed on her iPhone as a home-screen app. Saves live
in `localStorage`, and go up sealed to the cloud save beside it (`src/persistence/cloud.ts`; the
store is the user's to link, README's "Cloud save").

**1.8 is a small Christmas update** (decision 391, PR #246, save v60 → v61): presents under the
square's tree, cocoa on Christmas evening, and Wes gone from the game. **1.8 is on her phone**
(2026-12-25). **1.9 is a new look for the whole game, "Paper lantern"** (decision 392,
PR #247, save unchanged): cut paper lit like a lantern, drawing only. **1.9 is on her phone**
(2026-12-25, merged at the user's word).
**There is no plan now: the last was `docs/v1.7_plan.md`** (settled 2026-10-26, decision 387,
complete with its release, decision 390), the evening of the last day, from `v1.7-dev`: the rough
edges 1.6's review logged, the wishing well and leaf piles, and the `1.7` card, the last update
for a while, with Cody's own line on it. **1.7 is on her phone** (the release PR from
`release-1.7`, 2026-10-26, save v59 → v60); `main` is the game as it stands. The releases, oldest first: **the V1 plan was `docs/v1_plan.md`** (settled
2026-10-06, decisions 266–275, after
`docs/v1_analysis.md` found the game wide but not deep): five lanes of sessions, each one
context window, two lanes at a time, shipped as patches (0.4, 0.5…) to her phone at the user's
word, 1.0 when it is all in; its status line says which have landed. **The V1 plan is complete**
(V1's review, decision 324) and **1.0 is on her phone** (2026-10-18, PR #198 from `v1-dev`, save
v53; 0.4 before it, 2026-10-07, PR #175, save v43). 1.0.1, cut the next day (PR #201, save
v54, decisions 325 and 327), was never merged: it grew into 1.2. **The 1.1 plan is
complete** (`docs/v1.1_plan.md`, settled 2026-10-19, decision 328; its review, V1.1, decision
356): four lanes from `v1.1-dev`, the sound (the silent switch silences the game, the crickets
tamed), the refactors in "Where it hurts" and the art redesigns. **1.2 is the release PR #201**
(`v1.1-dev` → `main`, "Release 1.2 (with 1.0.1 and 1.1)", save v53 → v55), **merged by the user
on 2026-10-20: 1.2 is on her phone.** **The 1.3 plan is complete** (`docs/v1.3_plan.md`,
settled 2026-10-24, decision 357; its review, V1.3, decision 366), the last week of the user's
subscription: visitors every fortnight, her phone's frame, the creatures and the scenery, the
forwarders, from `v1.3-dev`, the model fit to each session (the personal touches, F5, dropped at
the user's word). **1.3 is the release PR #219** (`v1.3-dev` → `main`, "Release 1.3 (with
1.2.1)", save v55 unchanged), the user's to merge; `main` after it is the game as it stands.
**1.3 was merged by the coordinator at the user's word on 2026-10-25: it is on her phone.** **The
1.4 plan is complete** (`docs/v1.4_plan.md`, settled 2026-10-25, decision 367; its review, V1.5,
decision 377): content from `v1.4-dev`, every session Opus. **1.4 is on her phone** (PR #231,
2026-10-25: shinies, a winter wardrobe and two sets, ice fishing and the night sky, save v57, the
cards `1.4` and `1.4.1`). **1.5 is the release PR #234** (`v1.4-dev` → `main`, "Release 1.5":
the photo mode, the attic and Pickle the possum, save v57 → v58), the coordinator's to merge at
the user's word; `main` after it is the game as it stands. **1.5 was merged by the coordinator
on 2026-10-26: it is on her phone.** **The 1.6 plan is complete** (`docs/v1.6_plan.md`,
settled 2026-10-26, decision 378; its review, V1.6, decision 386), the last day of the user's
subscription: the festival's lights fixed and the 31st rehearsed, a ride on the big wheel,
chickens at Boo Acres, snow and puddles, small delights, the museum's skeleton and a kite, from
`v1.6-dev`, every session Opus. **1.6 is the release PR "Release 1.6"** (`v1.6-dev` → `main`,
save v58 → v59), the coordinator's to merge at the user's word; `main` after it is the game as it
stands. **1.6 was merged by the coordinator on 2026-10-26: it is on her phone.** `docs/v1.7_plan.md`
and every plan before it are complete; there is no plan after 1.7, and a session starting
cold with nothing asked of it changes nothing, reads the handoff's cold-start section and asks
the user what they'd like next.
**New neighbours come with releases**, perhaps themed to the release, never over time in play
(0.3's is Scarah, decision 214; V1's is Rob Boo, the mayor, decision 270).
**A session starting cold reads `docs/handoff.md` first**, its "If you are starting cold
after a long gap" before anything else. Forks that closed off a real alternative
go in **`docs/decisions.md`**: appended, numbered, never edited. Read it before re-opening a
settled question. `docs/personal_touches.md` holds the real-life details only the user can supply.

## Commands

```bash
npm run dev          # Vite dev server (http://localhost:5173); add `-- --host` to try it on a phone over LAN
npm run build        # production build to dist/ (no typecheck; that is its own step)
npm run preview      # serve the production build (the only way to exercise the service worker)
npm run test         # Vitest, once
npm run coverage     # the same with coverage reported (never gated)
npm run typecheck    # tsc over src/tests and, separately, scripts/
npm run lint         # ESLint
npm run format       # Prettier --write
npm run format:check # what CI runs
npm run icons        # regenerate public/icons/ from the pixel grid in scripts/make-icons.mjs
npm run sprite       # render sprites to PNGs in .sprites/ (`-- 'prop:*' --zoom=6`, `--list`, `--sheet`)
npm run smoke        # Playwright check on an iPhone-sized touch viewport; needs `npm run dev` running
npm run smoke -- town fair # only those areas (files in scripts/smoke/); `-- --list` names them
npm run smoke:offline # the first launch with no signal; needs `npm run build` and `npm run preview`
```

In a Claude Code cloud container, smoke needs `CHROMIUM_PATH=/opt/pw-browsers/chromium`. Never run
`playwright install` there. Smoke is a file per area in `scripts/smoke/` (`run.mjs` the runner and
the whole run's order, `lib.mjs` the helpers; T1, decision 335): run your own area as you work, and
the whole before each push, as below; a new section goes in its area's list and in
`run.mjs`'s `ORDER`.

CI (`.github/workflows/ci.yml`) runs lint, format, typecheck, coverage, build and browser smoke in one
job on Node 22, and typecheck, tests and build on Node 25, on every push to a PR, draft or ready
(decision 139; the repo is public, so its minutes aren't metered). The
container is where a change is tested first: run every one of those, smoke included, before each
push. Don't commit on a red suite.

## Workflow

Work happens on a branch and merges through a PR with a merge commit (not a squash), even for a doc
fix. Each phase of the plan is one PR. Keep commits separable when a change has independent parts.
Merging to `main` deploys to her phone, so a merge publishes.

**`v1.7-dev` was the integration branch for 1.7** and ends with it (`v1.6-dev` was 1.6's, `v1.4-dev` 1.4 and 1.5's, `v1.3-dev` 1.3's, `v1.1-dev` 1.1's, `v1-dev` V1's, decision 266; `v0.3-dev` 0.3's, decision
212). **The next plan makes its own from `main`** once the release PR has merged, and adds it to
`vercel.json`'s no-preview list that day (decision 265). While a plan runs, each session
branches from its branch, its PR targets it, and it is merged with a merge commit as soon as it is
green. With no plan running, a small fix branches from `main` and its PR targets `main`, the
user's to merge. `main` (her phone) gets a patch only when the user says so, as one PR from
the integration branch, because Vercel deployments are limited. Each release adds its own `NOTES`
row in `src/data/patchNotes.ts` (rows her phone never saw may be folded into one, as 1.0's holds
0.6–0.9, decision 324). A session that changes the save bumps `SAVE_VERSION` only in its last
commit, after merging the latest integration branch, and says so in its handoff heading; save-bumping PRs
merge one at a time. Vercel previews stay off for every `claude/**` branch, the dev branches and
`release-*` (a release PR's head), by
`git.deploymentEnabled` in `vercel.json` (the user's call), so pushes cost no deployments; only
`main` deploys. They stay off until the user asks for them back (remove those lines).

**Checkpoint as you go: a session can end at any moment.** Usage limits cut sessions off without
warning, a resumed session starts with no memory of the earlier one, and the container (with any
uncommitted work) can be reclaimed. Nobody can see the limit coming, so don't try to predict it;
make being cut off cheap instead:

- Commit and **push** after every meaningful step (a system and its tests, a sheet, the art for a
  feature), at least every half hour of work. Uncommitted work in the container is not saved.
- With each push, update the **"In progress"** section at the top of `docs/handoff.md`: the
  branch, what is done, what is half done and exactly where, the next steps in order, and any
  question put to the user and not yet answered. Write it for a session that knows nothing else.
- Open the phase's PR as a **draft** at the first push, so the work is visible on GitHub, and mark
  it ready when the phase is done. CI runs on the draft too, so a red check there is work now.
- A session that starts and finds "In progress" filled in, or uncommitted changes, resumes that
  work before anything else, and says so to the user.
- When the phase merges, empty "In progress".

**Personal touches are parked (decision 177, 2026-10-01).** The user wants a working game for her
first and the easter eggs after. Sessions don't ask for personal touches between phases and add no
new questions; where a touch would go, they pick the warmest sensible default and say so in the
decision. The questions already asked stay in `docs/handoff.md` under "Still to put to the user",
kept, not cleared, until the user takes them up again, and answers that arrive are recorded in
`docs/personal_touches.md` as before. v0 is a surprise (decision 14), so the user answers, never
her.

**Write the questions down too.** When touches are asked again, copy the exact prompts into
`docs/handoff.md` under "Still to put to the user", numbered, and push them. The user often answers
in a later session, and a new session can't see an earlier one's chat, only the repo. A session
that receives numbered answers reads the numbered questions there first, and clears them once the
answers are recorded.

Ask open-ended questions like these **in plain chat**, not through the multiple-choice question
tool. On Claude Code mobile that tool can't take a picked option and typed text together, and its
last question can't be revisited, so typed answers get lost.

## Architecture (the target shape; phases fill it in)

`docs/architecture.md` is the full map: the layers and what may import what, the services and
what each owns, and where it hurts. Update it when a seam moves.

- **Nothing but `src/render/` knows it is drawing.** `world/`, `systems/`, `data/`, `persistence/`,
  `hud/` and `types/` are plain TypeScript, testable with no canvas. The simulation steps in
  `update(deltaMs, now)`. The renderer reads it once a frame. New rules go in the world or a
  system, never in drawing code (decision 9).
- **Two channels out of the world:** an `EventBus` of state the HUD re-renders from, and the list
  of moments `update()` returns (a catch, a harvest, a heart) for the view and the sound.
- **Time is the real clock, injected** (decision 4). Every rule takes `now` from a `Clock`, and
  tests fake it. Anything that happens over time is derived from a stored timestamp and the 5am
  day key when it is read, never ticked while the game is closed.
- **Sprites are pixel grids in TypeScript**, recoloured by palette swap and baked to cached canvases
  (decision 2), and shown **cut out of paper** (decision 392): `cutPaper` (`src/sprites/paper.ts`)
  turns a bake into smooth layered sheets the first time it's drawn that fine, within a frame's
  budget (`beginFrame`). No image files, except the generated icons and two bundled fonts
  (`public/fonts`).
- **The canvas is a stage** (`src/render/stage.ts`, decision 392): everything in `render/` reads and
  draws in world pixels, and `stageOf` lays it on a canvas `resOf` (2 or 3) times finer. Make any
  canvas that sprites are drawn on with `stageOf` or `layerLike`, a HUD picture with `paintPicture`
  or `paintSprite`, and read real pixels (`getImageData`) through `resOf` or `canvasBehind` (the
  smoke check through `view.size()` and `view.seen()`). A small
  `fillRect` lands as a snip (`snips.ts`). The outdoor ground is painted by `src/sprites/paperGround.ts`.
- **World pixels are whole device pixels.** `src/render/pixelScale.ts` fits the canvas at an integer scale
  of _device_ pixels, nearest 12 tiles across at Close (the default) or 16 at Far, her choice in
  Settings kept by the phone in `src/settings.ts`; a room indoors is fitted by `fitRoom` and stands
  in a drawn house (decision 290). Don't set a CSS size that isn't `fitPixelScale`'s or `fitRoom`'s.
  The canvas fills the room between the HUD's bars (`placeBetweenBars`, from a whole device pixel),
  never the whole screen (decisions 135, 147).
- **Tiles are 32 pixels, and everything in the world is drawn at 32** (decisions 79, 108). Art is
  placed in world pixels. Item icons and the pets' bubbles are 16-pixel grids on purpose
  (decision 105): the HUD bakes them at 1×, and the world through `bakeIcon` (`src/render/items.ts`)
  at 2×. The bridge that baked version 0's art at 2× (`legacy.ts`) was removed in phase L.
- **Data-driven content.** Items, outfits, furniture, crops, critters, villagers, recipes and pets
  are rows in `src/data/`, keyed by id unions in `src/types/ids.ts`. Prefer a row over code.
- **Saves are versioned from the first day** (`src/persistence/`). Import the `saveService`
  singleton, never the class. When `SaveState` changes shape, bump `SAVE_VERSION`, add a step to
  `migrations.ts` with a test, and extend `isSaveState`. A save that can't be read is moved aside
  under `mcfrancisville:save:unreadable:*`, never deleted (decision 25). The backup code runs the
  same migrations, so an old code still restores.
- **The HUD is an HTML overlay** with `pointer-events: none` and furniture opting back in, framed
  (0.2's U1, decision 147): a bar along the top (her Candy, the day, the month's little touch from
  `src/data/trims.ts`, Settings) and one along the bottom, one row high (the quick bar outdoors,
  with the bag and a ☰ tray for the rest, `data-compact`; or the decorating bar, or the menu
  indoors), with the world in `hud.viewport` between them. On a phone on its side both bars sit
  side by side in one thin strip along the bottom, so the world keeps the whole width, and a
  sheet is two columns the whole height, its head and foot on the left and its body on the right
  (a landscape media query in `src/hud/styles.ts`, decisions 159, 160, 178). Its
  controls are at least 44px, and they are kept clear of the notch and home bar with
  `env(safe-area-inset-*)`. Each sheet reaches the game through an Api built by area in
  `src/wiring/apis/` (`her.ts`, `home.ts`, `neighbours.ts`…, matching `src/world/areas/`, Settings'
  in `settings.ts`), which `sheetApis` in `src/wiring/apis.ts` composes (1.1's W3), and
  every moment's cue, sheet and toast is played in `src/wiring/moments.ts` (decision 106); a toast
  stays as long as it takes to read and goes at a tap (`src/hud/ToastLine.ts`, decision 140). Every
  sheet is built by `openSheet` (`src/hud/dom.ts`: a head with a `picture` beside the title and
  its `tabs`, a scrolling body with a `panel` per tab, a foot with Done last; 0.2's U2, decision
  179), and every list of her things by `collection()` (`src/hud/collection.ts`: filters, order,
  search, "new" marks), with icons sized by `fitIcon` to fill their box (decision 109). Every
  mark in the chrome is one of the game's own 16-pixel glyphs (`src/sprites/ui.ts`, a `Glyph` in
  `src/data/glyphs.ts`, shown by `glyph()` in `src/hud/glyph.ts` as an SVG of cut sheets),
  never an emoji (V1's L5, decision 295; `tests/hud/noEmoji.test.ts`). A thing tapped in her bag is told
  by `itemCard` (`src/hud/itemCard.ts`) in the sheet's foot, in the bag and at the shop's Sell tab
  alike (decision 146).

## Where things are

- **Art:** `src/sprites/`, drawn to `docs/art_style.md` (read it before drawing anything). Props
  are grids keyed by `PropId`. The ground is `src/sprites/terrain.ts`: grass under everything, and
  each other `TileId` a piece drawn from which of its neighbours carry it on (decision 93). The
  grass is a lawn in tones, one at each corner of the tiles (`src/sprites/lawn.ts`, which corner
  takes which from noise, trees' shade and worn doorsteps in `src/render/lawn.ts`), and the dirt,
  gravel, meadow and long grass are `src/sprites/tracks.ts`, each thinning into the lawn at its
  edge (V1's L2, decision 293); the town's cobbles are worn smooth down the middle, a stone at a
  time, from the same field (1.1's A1, decision 350), and the square is flagstones laid on the
  world's grid inside a kerb, the well on setts that the flagstones ring a tile out
  (`src/sprites/paving.ts`; cobbles, flagstones and setts run on into each other, `PAVED`); trees,
  the willow, the rose bush, rocks and flowers are `src/sprites/nature.ts` (leaves painted by `paintCrown`; a prop can
  take `forms` as well as `variants`; the tree's conifer, dead tree and birch, and the woods' edge's poplar, leaning tree and broken tree, are `src/sprites/treeForms.ts`; the broken and leaning trees stand only in a wood's edge and the dead one only in the woods and by the graves, the rest in leaf, kept to where each stands by `grove` from `parseMap` and `treeFormOf` in `src/sprites/props.ts`, a map's `woods` saying which places are woods, 1.3's F4), the fountain `src/sprites/park.ts`. Buildings are built
  from the kit in `src/sprites/buildings.ts` (walls, roofs, windows, doors, awnings, signs, all in
  shared keys, decision 95): her house, Skelly and her pots in `houses.ts`, the shops, the pop-up
  and the cart in `shops.ts`, the neighbours' houses in `neighbourHouses.ts`. Water smooths a
  diagonal staircase of tiles into a slope (`slopes` in `terrain.ts`); ice is drawn on the world's
  pixels, its patches, cracks, stoned banks, melt into open water and winter snow
  (`src/sprites/ice.ts`, 1.1's A3, decision 352), and its sheen glides by in `render/life.ts`. A new prop is a grid, a palette, a `PROP_FOOTPRINT`
  row and a map legend character. Big art is drawn with `Sketch` (`src/sprites/sketch.ts`: shapes,
  lit spheres, bevels, outlines from a mask) and `ramp` in `palette.ts`. Every sprite is a row in
  `src/sprites/catalogue.ts` (decision 87), which `?gallery` shows, in production too (decision
  21), a page of 50 at a time with `&page=n` (decision 335), and `npm run sprite` renders. The scale sheet (`src/sprites/scaleSheet.ts`) is first in both.
  `npm run sprite -- 'place:*'` draws each place outdoors whole (`src/render/overview.ts`), to
  judge a layout.
  What moves on its own (V1's E5, decision 284) is `frames` on a prop's, piece's or fixture's
  art (`src/sprites/frames.ts`: whole-size `sources` or `glows`, a `period`, an `order`), picked
  by the view from the clock and a phase per tile (`src/render/frames.ts`), never world state;
  doors open as she walks up (`src/render/doors.ts`), crows and bats cross the sky
  (`src/render/sky.ts`, rows `src/data/sky.ts`), and leaves fall under the trees in autumn
  (`src/render/leaves.ts`); `view.motion()` in a dev build says what moved.
- **The town:** `src/data/maps.ts`, a picture in characters, 40×50 since phase F (decision 94). A
  multi-tile prop is a block of its letter the size of its footprint. Where neighbours stand is
  named, not numbered: `TOWN_SPOTS` (and `SPOTS` for every place), which a schedule names with
  `at` (decision 93). `tests/data/maps.test.ts` holds the edge solid but for its ways out, the
  spawn at her door, and nothing walkable out of reach. Smoke finds a building by its prop id
  (`tapProp`), never by a tile number.
- **Places and travel:** every place is a row in `src/data/zones.ts` (decision 90): its map (with
  `exits`, runs of edge tiles into the place beyond, and `doors`), the `unlock` rule that opens it
  (decision 91; every place is `{ open: true }` since decision 211, the rules kept for later), and
  its spot on the world map. Beyond the town (phase I, decisions 102–104):
  Whisperwood (old trees, toadstools, the frozen creek, which she walks only on her skates, in
  every bag from the first day: `MapZone.slippery`, `src/systems/ice.ts`, decision 140), Lantern
  Shore (the lake, its pier and floating lanterns), the castle hill (Castle Mac-A-Boo, through a
  `gate` at the lookout, its castle key still buried in the clearing as a keepsake) and the hidden clearing (a `secret` zone, not on the map until found), all
  in `maps.ts`, their props in `src/sprites/wilds.ts` and `castle.ts`. What's buried is
  `src/data/buried.ts`, dug up by `world.digging` (the `Dug` keeper, save v18). `src/world/zones/` has `MapZone` (a place outdoors), `HomeZone` and the `Zones`
  registry; `world.travel` is where she is, every crossing, and `go` by the map; `world.atlas`
  keeps the places found and opened (save v14). `tests/data/zones.test.ts` holds every way out
  joined both ways and everything reachable, and every way out paved to the edge with a
  signpost naming it (0.2's C1, decision 148): `signs` in a map, the word and line in
  `src/data/signposts.ts`, the board drawn by `signpostTo` and picked by `lookOf`
  (`src/sprites/props.ts`). The world map is `src/hud/MapSheet.ts` (🗺️, `MapApi`), whose first tab
  lays the ways out of where she is round it as a compass (`world.travel.waysOut()`, 0.2's U4),
  a tap on a known one flying her; smoke's `edges` walks every one.
- **The Hollow Fairground** (0.2's M1, decision 200) is through a `gate` at the town's south-east,
  open from the first day: `FAIRGROUND` in `maps.ts` (its own `FAIR_LEGEND`,
  `FAIRGROUND_SPOTS` at the stage and each stall), art in `src/sprites/fairground.ts` (the stage,
  four stalls, the big wheel, the fortune tent, light poles whose strings meet three tiles apart:
  `joins` from `parseMap` and a half swag a side, `LIGHT_POLE_JOINS`, 1.6's X1, decision 380),
  and the fortune tent a room (`INTERIORS.fortuneTent`, Agatha's on weekend afternoons).
  What there is to do there (0.2's M2, decision 201) is `ACTIVITIES` (`src/data/activities.ts`:
  a stall's prop or a fixture, a cost, `hours`, and a game of taps, a fortune or snacks), worked
  out in `src/systems/activities.ts` and done by `world.activities`; arriving at one opens
  `src/hud/FairSheet.ts` (`FairApi`, `hud.openFair`), or toasts when it opens. A go is paid as it
  ends; the fortune is once a day in `Takings`; a new stall is a row.
  The games are taps in time (V1's R6b, decision 315): `patternOf` deals each throw's moving thing
  from the day and the go, `score` grades a tap 0–2 by where it was (`systems/activities.ts`), the
  prize is by the go's points (`prizeRank`), never nothing; the sheet's stage is
  `render/fairGames.ts` from `sprites/fairGames.ts`, drawn with the same reads. The duck pond and the
  strength bell are stalls `9` and `0`; the day's first go at one stall is free (`freeGoOn`,
  `fortune:freeGo` in `Takings`), and the lucky duck squish is only won there (`data/fairPrizes.ts`).
  A ride on the big wheel (1.6's X2, decision 381) is a fifth row (`bigWheel`, `does: { ride }`):
  once round on the sheet's stage (`render/fairRide.ts`, art `sprites/fairRide.ts`, rules
  `systems/fairRide.ts`, `world.activities.board`/`land`), with Cody of an evening, else her
  husband or her closest neighbour at the fair, else a crow in the car opposite who says nothing
  (`CROW_VIEW`; 1.7's Y1, decision 388), the day's first ride free (`fortune:ride`, the sheet's
  line saying so only till it's had), a ticket stub the first time.
  The calendar comes there with the gate open, as it is from the start (0.2's M3, decision 202): a happening row's `fair`
  (where they gather, the calendar's words, its `set`) moves it before the stage, `venueOf` in
  `systems/happenings.ts` says where it is today, read from `systems/venues.ts` (`knowFairground`,
  told by `Travel`), and until then it's in town as before. The contest lines up along the stage
  (`lineUp1`…), the parties stand at `STAGE_SPOTS`; carols stay round the well. Market day's table
  is a shelf that `moves` to the `market` shop at the `marketStall`, and the noticeboard pins up
  the day's events with where to go (`postersOn` in `systems/notices.ts`).
- **Boo Acres** (0.3's F1, decision 241) is down the main road west of town, open from the first
  day: `BOO_ACRES` in `maps.ts` (its own `FARM_LEGEND`, `BOO_ACRES_SPOTS`), art in
  `src/sprites/farm.ts` (`FARM_PROP_ART`: Scarah's farmhouse, the barn, the greenhouse, the seed
  cart, a well and a fruit tree per fruit). Its fields are 24 beds and the farm's third and fourth
  extension rows (`plot: 3`, `4`; `Farm`'s rows are `Plot`s by place, `rowsOf` in
  `world/areas/shared.ts`, `plotPlace` in `data/zones.ts`), built after the town's two. What
  grows there (0.3's F2, decision 242): each fruit tree is a `PROP_YIELDS` row (`ORCHARD_YIELDS`
  in `src/data/orchard.ts`, with the four dishes), given by `world.gathering` a window at a time;
  Scarah's seed cart is the `seeds` shop (every seed, every day); the greenhouse is a room
  (`INTERIORS.greenhouse`) whose raised beds are `planter` fixtures, beds keyed by the room,
  where a crop grows as if in its season all year (`growsQuick`, `src/systems/greenhouse.ts`);
  and the barn's wall (`world.barn`, `src/hud/BarnSheet.ts` through `BarnApi`) stands her
  sprinklers in a whole field at once (`fieldsOf`, `sprinklersFor` in `src/systems/barn.ts`).
  Scarah's farmhouse is `scarahFarmhouse` through the farmhouse's door (0.3's F3). Boo Acres is
  the creepy-crawlies' home (below). **The hens** (1.6's X3, decision 382, save v59): the
  `coop` by the barn (`0` in `FARM_LEGEND`, art in `sprites/farm.ts`, its run's front fence
  `COOP_FRONT` drawn over them), Henrietta, Peck, Omelette and Reginald the rooster
  (`src/data/hens.ts`, art `src/sprites/hens.ts`), where each potters in the run worked out from
  the clock alone (`henAt` in `src/systems/hens.ts`, inside `RUN_FLOOR`, out from six to seven,
  drawn by the `hens` pass in `src/render/hens.ts`); `world.henhouse` (`Henhouse`, the `passive`
  area) is fed once a day from her bag (any crop or seed but an egg) for an egg from each hen by
  five the next morning, from the stored day she fed them (`eggsWaiting`), collected on
  `src/hud/CoopCard.ts` (`CoopApi`) as she walks up; Reginald crows at six if she's there (`crow`).
  The `egg` is a crop never taken as "any crop"; it goes into the custard tart and the frittata
  at the stove (known from the start) and Wrapunzel's meringue ghosts (`MERINGUE_BAKE`, baked
  instead of the day's when she brings eggs). Today says when eggs are waiting.
- **Her broom** (0.2's P1, decision 149) swoops her home from anywhere outside and back again:
  `world.travel.home()` and `back()` keep the spot she flew from (save v26, `left`), and the
  map's `go` flies too, each with a `flew` moment. `world.broom` (`Broom`) posts Agatha's letter
  on her first day in town, sets its stand (a cauldron, `broomStand`) out by her mat, and keeps
  its colours; rows in `src/data/broom.ts`, art in `src/sprites/broom.ts`, the slot first on the
  quick bar and the sheet at the stand `src/hud/BroomSheet.ts` (`BroomApi`).
- **Her look:** `src/sprites/doll.ts` draws the paper doll in layers, painting most clothes onto a
  body drawn in region keys (decision 27). It puts her together; its families are files in
  `src/sprites/doll/` (1.1's A5a, decision 354): the body (`body.ts`), the builds (`builds.ts`,
  `stout.ts`, `slight.ts`), poses and folds (`poses.ts`), painting and `finish` (`paint.ts`), the
  face, ink, hair, hats, prints, backs and cuts. **A build** (`src/data/builds.ts`: `regular`,
  hers, `stout` and `slight`; 1.1's A5a and A5b, decisions 354 and 355) is the body under the
  look: wider or narrower parts on her rows and her head, so every cut paints onto it; a cut or a
  neighbour's touch steps in from what the body measures (`measureOf`), never a column of hers,
  and an arm drawn for her is moved out or in with a build's shoulders. `tests/sprites/looksHeld.test.ts` holds her looks and every figure's as
  hashes of their layers (rerun, never `-u`, but for the figures a change means to alter). The pieces are rows in `src/data/outfits.ts` (a new one
  is a row with a description, plus a print in `OUTFIT_ART` if it has one; `fixed` if it comes in
  one colour only, decision 141); the rules for wearing them are
  `src/systems/wardrobe.ts`; `src/world/Wardrobe.ts` holds what she wears and owns, and tops an
  older save up with any first-day piece (`STARTER_WARDROBE`) it lacks, marked new (decision
  155). Gloves are a slot of their own, and overalls (`BIBS`) go on over the top. A jacket, coat,
  cape or wings is `outer`, drawn over the top, and tights are `tights`, under the bottom (0.2's
  W3, decision 161); a jacket's sleeves come up with her arms (`JACKETS`), a cape stays behind.
  What she wears on her back (`BACKS`: the cape, both wings) also has a part behind all of her
  and one over all of her but her hat (`backRows`, 0.3's A2, decision 221): behind from the
  front and side, over from behind, her hair tucked inside the cape's collar.
  Her shoes go on just under the first hem that hangs over her legs (`hangsOver`: skirts,
  dresses, the opera coat, a cape from behind), so a boot's shaft is under a skirt and over
  trousers, a neighbour's too (`shoesUnderHems`; 0.3's A1, decision 220). The winter wardrobe
  (1.4's G2, decision 371) is `src/sprites/doll/winter.ts`: its scarf is the `necklace` slot,
  outlined all round and drawn over any coat (`LYING_OVER`), a coat done up (`DONE_UP`) keeps her
  top off her raised arms, and it's sold November to February (a shelf's `months`). The creator,
  closet and salon sheets are `src/hud/LookSheets.ts`, and reach the game only through `LookApi`;
  a piece's close-up is framed to the pixels it changes on her (`closeUpOf`, `src/sprites/closeUp.ts`).
  She is 32×48 (decision 79): a cut paints body regions (upper arm, elbow, forearm…), never rows,
  and each layer is lit and softly outlined by `finish` (decision 88). Hair's shine and strands
  (`groom`) and clothes' seams and folds (`tailor`) are worked out from the shape, and her
  tattoos are a grid per design laid along an arm from the hand up (`SLEEVES`, decision 152),
  all black and white, the stripes on whichever arm she picks (`stripesArm`, her right to start);
  her hair is `hairColour` on her right and `splitColour` (or none) on her left (decision 153).
  Her bracelets stack on her left wrist (`wrist` in her look, three at most, 0.2's W1, decision
  164), drawn by `wristRows` up her arm from the hand in their beads' colours
  (`src/sprites/bracelets.ts`); a worn one stays in her bag, which never gives it up
  (`Bag.keepWorn`, `spare`, `spares`), and a neighbour wears the last one she gave them
  (`Friendship.wears`). A tall hat (the witch hat)
  rises `HAT_ROOM` rows above her, and every layer is lifted with it (`raised`, decision 131), so
  place her by her feet or measure from `sprite.height - DOLL_HEIGHT`, never from the top. Her poses (her phone, arms
  crossed, rocking out) are `src/systems/poses.ts` and `world.poses`, thrilled by the `thrilled`
  signal (decision 89). Sitting (0.2's G1, decision 174) is a `seat` on a furniture row or a
  `PROP_SEATS` row (`src/data/seats.ts`): arriving sits her (`world.sitting`, not saved), the next
  tap stands her up, and the `sit` pose is her standing layers folded at the thighs (`seated`).
  She faces what she walks up to (`facingToward`, `src/systems/facing.ts`) and acts it out (V1's
  E2, decision 281): five `ActionPose`s (crouch, pour, swing, holdUp, wave) facing her way, a
  body per view and frame (`ACTION_BODY` in `doll/poses.ts`, a crouch a `folded` body), their verbs and
  beats in `systems/poses.ts` (`VERBS`), started from moments by `verbOf` in
  `world/services/Poses.ts`; the tipped can is `src/sprites/actions.ts`. Standing, she breathes
  and blinks (`poses.rest()`, `Rest` in `dollLayers`).
- **The world:** `src/world/World.ts` composes services (`src/world/services/`, one per feature,
  built from a shared `WorldContext`) over keepers (`Bag`, `Farm`, `Home`…) and zones
  (`src/world/zones/`), and steps in `update(deltaMs)`; rules read `ctx.clock`. Callers use the
  service (`world.shops.buy`), never a forwarding method; `docs/architecture.md` is the layout and
  decision 84 the why. The parts are made and wired in `src/world/build.ts` (`WorldParts`, which
  `World` extends with the tap, the walk and the step, decision 139), each area's services by a
  function in `src/world/areas/` taking the `Shared` parts (decision 218): a new service is a
  line in its area's function, a field in `build.ts` and its assignment there. The areas are made
  in the order `AREAS` names (`src/world/areas/order.ts`, 1.1's W3, decision 342): a row each with
  what its services listen for, which is who hears a signal first, and why it stands there, held
  by `tests/world/areaOrder.test.ts`; a service that listens for something is a word in its area's
  row, and one that must hear after another goes in a later area. What the
  neighbour-facing services read of the town is one `TownReads` (decision 210), and the options a world is made from, with `fromSave`, are
  `src/world/options.ts`. `src/main.ts` is the boot, the loop and the views; the save and the
  cloud (`src/wiring/keeping.ts`), going in (`greeting.ts`), touch (`touch.ts`), the music
  (`music.ts`) and the dev handles (`debug.ts`) are `src/wiring/`'s. `World.save()` and `fromSave()` are the whole save.
  `src/render/OutdoorView.ts` draws a place outdoors and forwards taps to `tapTile`: it lays the
  ground, sorts what stands by its feet once and works out the light, and everything else is a
  `Pass` (`src/render/passes/pass.ts`: a part in any of a frame's layers, `ground`, `stand`,
  `wanted`, `over`, `lights`, `lit`) in `src/render/passes/` or beside what it draws (the yard,
  beds, fishing, fountain, holidays, doors and effects), called in the order `OUTDOOR_LAYERS`
  names (1.1's A4, decision 353; held by `tests/render/outdoorPasses.test.ts`); a new thing drawn
  outdoors is a pass and its name in those lists. A tap on something solid walks
  to the open tile beside it, and its arrival names the prop (`at`), which is how walking up to
  a building goes in. Arriving at a prop is a table keyed by prop id (`PropArrivals`,
  `src/world/arrivals.ts`; 1.1's W1, decision 340): each row given by the area that makes the
  service doing it (`arrivals` on its return, joined by `arrivalsOf`, which refuses a prop claimed
  twice), asked before a door, a way out and gathering, which stay in `World.arriveOn`; a new one
  is a row in its area, and `tests/world/arrivingAtProps.test.ts` holds what each prop does.
  What stands over a place's map (the lots, decorations, sites, stalls, a shut gate, today's
  mound, the farm's built rows, her yard) is one list of `Overlay`s in `MapZone`
  (`src/world/zones/Overlay.ts`: `propAt` and `blocks`), so a new thing standing there is an
  `Overlay` and a line in that list. Arriving is also how she gathers: trees, rocks and flower patches (yields in
  `src/data/gathering.ts`, rules in `src/systems/gathering.ts`, `world.gathering`), and the night's
  snack.
- **Walking and the camera:** `src/world/Movement.ts` walks her along an A\* path pulled taut
  (`stringPull` in `src/systems/pathfinding.ts`), as her neighbours and, since 1.1's W1, her pets
  (`Pet.walk`) walk theirs; `FollowCamera` (`src/render/camera.ts`) eases
  after her by whole pixels. Smoke's `smooth` section fails on any pixel that shimmers (decision 85).
- **Light and depth:** `src/render/ground.ts` lays the ground once, with its clutter and shadows;
  `src/render/lighting.ts` is the time of day, multiplied over each frame. `?hour=21.5` shows
  another hour's light (decision 34). A tree whose crown hides her, or something near her she
  might want, is drawn see-through (`src/render/occlusion.ts`, 0.3's A3, decision 222). Since
  V1's L3 (decision 291) the light is graded by the sky (`GRADE` in `src/render/grade.ts`), with
  dithered lamp pools (`dither.ts`), bloom, a night vignette, moonlight, cloud shadows and puddles
  (`bloom.ts`, `moonlight.ts`, `clouds.ts`, `puddles.ts`).
- **What reacts** (V1's E1 and E4, decisions 280 and 283): one effects queue, `Effects`
  (`src/render/effects.ts`, art `src/sprites/effects.ts`), shared by every view and stepped with
  the world: pops of what she got, particles and emotes, pushed from the moments by
  `src/wiring/effectsOf.ts` (the world never names an effect). A tap shows a ring and brackets
  round what she set off toward (`feelTap` in `src/wiring/taps.ts`, `World.aim`), a shrug where
  she can't go, and places pass through an iris (`src/render/transition.ts`). **Small delights**
  (1.6's X5, decision 384), each a short rule (`src/systems/delights.ts`) and a moment, nothing
  saved: `world.delights` (`Delights`, the outdoors area) lands a butterfly or moth about there on
  her hat after eight seconds still outdoors, not in the rain, once a minute (`landed`, drawn by
  `Effects`' `perch` from the critter's own art until a `flit` as she moves), gathers fireflies
  round her on summer nights on grass (`fireflies()`, `Effects.fireflies`, set each step in
  `main.ts`), has the crow on a scarecrow caw within two tiles by day once a window (`cawed`,
  `caw:` in `Takings`, lifted in `perchDrawables`), and sneezes her in spring's meadow and long
  grass once a window (`Movement.hold`, the `sneeze` verb, a shrug and a crouch, `BLESS_YOU` in
  `src/data/delights.ts` from a neighbour within four tiles); her pets at home trot over and round
  her as she comes in (`Pet.comeOver('greet')`, a `greeted` moment and a cue per pet), and Fibi
  brings her something once a day at home, never an item (`comeOver('gift')`, `PET_GIFTS` in
  `src/data/petGifts.ts`, `gift:fibi` in `Takings`, a `petGift` pop of `GIFT_ART`).
- **The seasons** (V1's L4, decision 294): `seasonOf(day)` (`src/systems/seasons.ts`) by the
  month, October still the town as it was. What lies on the ground by month is `src/data/seasons.ts`
  (decals hidden and added, snow); the colours are palette swaps in `src/sprites/seasons.ts`
  (`seasonPiece` for the ground, `seasonLook` for a prop, baked under `<key>@<season>`), the ground
  re-baked by `Ground.look`, the props by `OutdoorView.turn` (`turnProps`); in winter snow lies on the lawn, the
  tracks and the roofs and the rain falls as snow, the jack-o'-lanterns are snow lanterns (a
  prop's other shape for a season is `RESHAPED`, 1.0.1's X2, decision 327), and Nessa skates on
  the frozen pond (`src/data/skating.ts`). `?day=2027-01-15` shows winter; `npm run sprite -- 'season:*:town'`.
  **Snow days** (1.6's X4, decision 383): on lying snow (`snowyOn` in `src/systems/snow.ts`) a tap
  on herself, hands empty, rolls a snowball beside her in her yard (`Yard`'s `ball`, saved since
  save v60, 1.7's Y1), a
  tap on it rolls it bigger and the next stands a snowman, a yard piece (`SnowmanId`, rows
  `src/data/snow.ts`, art `src/sprites/snowman.ts`, his hat by his tile, `hatOf`; never indoors,
  refusal `melts`); out of her yard she throws one (`world.snow`, `Snow`), at a neighbour within
  four tiles, who laughs and throws one back; at the thaw her snowmen come in as `meltlessSnowman`
  keepsakes. Two neighbours chatting in the snow throw snowballs now and then (`chatOn`'s snowy
  beats, `Neighbourhood.snowballing`), and steps in snow leave footprints (`Effects.print`, the
  effects pass's `ground` part, from `src/wiring/underfoot.ts`'s `Trails`).
- **Weather and life outdoors** (phase L, decisions 107–108): a day is clear, rainy or foggy by its
  key (`src/systems/weather.ts`, always clear on her special days), and `world.weather`
  (`Forecast`) says which. Rain waters every bed (`rainsOn` in `systems/farming.ts`); critters are
  weighted by the weather (`WEATHER_WEIGHT`), and a few come out only in theirs (`weather` on a
  critter row). `src/render/weather.ts` draws rain and fog and greys the light; `?weather=rain`
  shows it on any day. `src/render/life.ts` draws glints on the water, swaying grass tufts and
  chimney smoke (a building marks its chimneys with `smoke` on its art) over the baked ground,
  never re-baking it. Flat clutter (leaves, pebbles, lily pads, twigs) is baked into the ground by
  each place's rules in `src/data/clutter.ts`; standing clutter (bushes, stumps, logs, benches,
  signposts, barrels, a hay bale, the scarecrow) is props in the maps, art in
  `src/sprites/clutter.ts`. The well, lamps, fences, jack-o'-lanterns, gravestones and her mailbox
  are `src/sprites/townProps.ts`; a fence takes its shape from the fence beside it (`joins` from
  `parseMap`, `FENCE_JOINS`, 0.2's K1, decision 170). The porch geese (`goose`, hers and Barty's)
  dress for the month or the holiday (`data/geese.ts`, `gooseOn` in `systems/holidays.ts`, art
  `src/sprites/geese.ts`). About a third of rainy days are thunderstorms (`stormOn`, `lastFlash`
  in `systems/weather.ts`): `drawFlash` in `src/render/weather.ts`, and a `thunder` moment's
  rumble from `world.weather`. On a rainy day she and her pets splash through the puddles
  (`underfootOn`, a `puddle` footstep), and on a clear day after a rainy one a rainbow arcs over
  the view the first ten minutes she's out (`Forecast.rainbow`, `rainbowDay`, kept in the save's
  `rainbow` since v60, `render/rainbow.ts`
  in the weather pass; a Today line, a `rainbowJar` the first time; `?rainbow` in a dev build;
  1.6's X4, decision 383).
- **The garden:** Hosta La Vista Farm, beside her house. Beds are `x` in the map (a `bed` tile,
  solid), crops are rows in `src/data/crops.ts`, the growing rules are `src/systems/farming.ts`,
  and `src/world/Farm.ts` holds which beds are tilled, what's in them and her sprinklers (save
  v22). Beds grow beyond the farm too (0.2's N1, decisions 165–166): `Farm` keys each by place
  and tile (a `Plot`, save v29), with plots by Whisperwood's creek and Lantern Shore's lake, where
  a crop's `thrives` makes it a day sooner (`Planting.quick`), and a crop planted in its own
  `season` a day sooner again, read from the day it went in (`plantedInSeason`, 0.2's N2,
  decision 176; `thrives` may name `home`, where basil likes a planter); the farm's extension rows are grass
  kept in the town map (`1`, `2`: `TileMap.plots`) until a `{ beds }` recipe builds them; and a
  `planter` piece at home is a bed wherever it stands, in any of her rooms (keyed by its room,
  1.1's W2), carried by the decorator's `moved` signal. What a visit to a bed does is one rule, `bedAction` in `src/systems/beds.ts` (phase P,
  decisions 118–120): the first tap looks (`world.garden.looking`, a card from
  `src/hud/BedCard.ts` through `BedApi`, placed each frame by `main.ts`) and the second, or the
  card's button, walks up and does it (`world.tendBed`, `world.garden.visit`); with a seed in hand
  the card offers the row. A sprinkler waters its bed and the eight round it from a stored day
  key (`growth` takes it as `sprinkled`); taken out, its days become waterings
  (`keepSprinkling`). The HUD's seed sheet (`src/hud/SeedSheet.ts`) calls `world.garden.plant`.
  Crop and sprinkler art is `src/sprites/garden.ts`, where a ripe crop is its leaves with the
  fruit stamped on; the farm is drawn by `src/render/garden.ts` (dry or watered soil, the
  sprinklers' spray, the ripe twinkle, the brackets round the bed looked at).
- **The shops:** Cobweb Corner and the Spirit Halloweenie pop-up are rows in `SHOPS`
  (`src/data/shop.ts`), with prices in `ITEM_VALUE`; the day's stock and the pop-up's lot are
  derived from the day key in `src/systems/shop.ts`. Cobweb Corner's boutique is dealt once a
  week (`everyWeek`, from `weekOf`), a whole look at a time (`sets` in a `Pick`, decision 161). `world.wallet` holds her Candy and
  `world.shops` does the buying and selling; `src/hud/ShopSheet.ts` reaches it only through `ShopApi`.
  A counter's tabs besides its shelves are `COUNTER_TABS` rows in `ShopSheet.ts`; a ware's row on
  any sheet is `drawWare` and `faceOf` (`src/hud/wares.ts`). Cobweb Corner deals **This week's
  set** whole `everyWeek` (0.3's S3).
- **Ollie's catalogue** (0.3's S1, decision 260): `Belongings.ever` keeps everything she has ever
  had that the catalogue lists (`kind:id` keys, save v41; rules in `src/systems/catalogue.ts`);
  his `postCounter` opens `src/hud/CatalogueSheet.ts` (`CatalogueApi`), and `world.catalogue.order`
  pays the shelf's full price and hands it to `world.deliveries` (`Deliveries`, `orders` in the
  save), which posts each as an `order:<kind>:<id>:<n>` letter from Ollie from 5am the next
  morning, the thing inside.
- **Gourdon's workshop** (0.3's S2, decision 261): his `carpentersBench` opens the `workshop`
  shop (`src/data/workshop.ts`): **The bench**, three pieces a day (`WORKSHOP_SHELVES`), and **His
  book**, every priced piece (`WORKSHOP_PIECES`, worked out from `FURNITURE`) made to order at
  `BOOK_MARKUP` over the shelf price (`bookPrice`, `src/systems/workshop.ts`) and sent by
  `world.workshop` through `Deliveries`. Its fourth tab is the figurines (below).
- **Inside the buildings** (phase H, decisions 98–100): every building's door (`doors` in
  `TOWN`) goes into a room that is a row in `src/data/interiors.ts` (`INTERIORS`: size, paper,
  floor, fixtures, furniture, keepsakes and the line she reads coming in), a zone of its own
  (`InteriorId`; `RoomZone` in `src/world/zones/`, drawn by `src/render/RoomView.ts`). The mat
  goes back out onto the building's door step (`doorStep`, from `PROP_FOOTPRINT`'s `door`).
  What stands there for good is a `FIXTURES` row with art at 32 in `src/sprites/interiors.ts`;
  one that `opens` a sheet (the shop counter, her salon chair, the museum's cases, which show
  what she has donated) does it through the `arrived` event in `main.ts`. Each neighbour's home
  has two keepsakes (`keepsake` hearts on a piece), hers to have one like by walking up once
  they're close (`world.interiors`, the `Keepsakes` keeper, save v17; art in
  `src/sprites/keepsakes.ts`). Walking up to Skelly or the farm sign is a toast from
  `arrivalToast` in `src/hud/messages.ts`. The pots by her door are `world.porch` (`Porch`, save
  v16): walking up to one puts the next plant in `src/data/porch.ts` round in both.
- **Her home:** `world.scene` is `home` there; walking up to her house goes in, the door mat
  goes out. The room's shape, the mat, the chest and the first day's furniture are
  `src/data/home.ts`; pieces, wallpapers and floorings are rows in `src/data/furniture.ts` (a new
  piece is a row, a drawing at 32 in `src/sprites/pieces.ts` or its family's file, and a place on
  a shop's shelf). Furniture is drawn in the building kit's materials with the helpers in
  `src/sprites/furnish.ts` (decision 105); walls, floors and the mat are `src/sprites/surfaces.ts`. What fits
  where is `src/systems/decor.ts`, `src/world/Rooms.ts` keeps the rooms and `src/world/Home.ts`
  the storage chest, and
  decorating is `world.decorating` (`Decorator`). `src/render/HomeView.ts` draws it (shared drawing is
  `src/render/scene.ts`), and `src/hud/HomeSheets.ts` reaches it only through `HomeApi`. Her home
  is rooms (0.3's H4, decision 233): `ROOMS` rows in `src/data/home.ts`, kept by `Rooms` since
  1.1's W2 (decision 341: each room's pieces with what they show and what stands on what, walls,
  floor and size, `home.rooms`), `Home` keeping what they share (the chest, the papers and
  floors she owns), with no reads of the room of its own (1.3's F6, decision 365), and everything
  that reads "the room" reading the one she's in through `home.rooms` (`home.rooms.here`,
  `home.rooms.placed`). They're all the one place, `home`: a doorway in
  a back wall (an arch, `src/sprites/doorway.ts`) is walked onto as the mat is, and crosses
  within it (`Crossing.room`, `HomeZone.through`); the back room is the `backRoom` recipe. A
  planter stands in any room, its bed keyed by its room (`Plot.room`, save v55). **The attic**
  (1.5's G6, decision 375, save v58) is a third row, `eaves`, up a ladder in the back room's wall
  (a doorway with `ladder`, `ladderArt` in `doorway.ts`) and down a hatch where its mat would be
  (`HATCH_ART`): `roomShell` draws its sloped ceiling over the wall's top row (`eavesArt`) and a
  round window showing `windowSky` (`atticWindowArt`), and in it nothing hangs on that row and no
  `TALL` piece (rising over a tile above its footprint, held to the art by
  `tests/world/attic.test.ts`) stands on the back row (`underEaves`, refusal `eaves`). It's the
  `attic` recipe, papered in its own `atticPlanks` (a row's `first`), and grows once by
  `atticExtension` (`Made` `{ room, in }`, `Rooms.grow(id)`).
  The chest takes things from her bag too (0.3's H1, decision 230): `home.items`, moved by
  `world.chest` (`Chest`; what may go is `stowable` in `src/systems/chest.ts`, never a kept thing
  or what's on her wrist), put away from the bag's card at home and taken out on the chest
  sheet's Items tab.
  What shows off what she has (0.3's H2, decision 231) is `src/data/display.ts`: set pieces
  (`SETS`: the squishy shelf, dollhouse, record crate, bead jar, bracelet board) draw one of every
  thing of their kind she owns, bag, chest and on show alike, and display pieces (`SHOWS`: bell
  jar, shadow box, plinth, terrarium, bud vase) hold one thing from her bag (`Placed.shows`),
  chosen in `src/hud/DisplaySheet.ts` (`DisplayApi`) when she walks up. `world.display`
  (`Display`) says what each shows; `showcaseLayers` (`src/sprites/display.ts`) lays the things'
  own bag icons into `Slot`s between a piece's back and front, so a new squishy or doll needs no
  drawing of its own.
  Things on tables (0.3's H3, decision 232) are `src/data/tabletop.ts`: `SURFACES` (a table, the
  dresser, the counter, the low shelf, the curiosity cabinet: how high each top is) and `SMALL`
  (lamps, vases, jars, cakes, curios and the trinkets, art in `src/sprites/tabletop.ts`). A small
  piece on a surface's tile is `on` (`Placed.on`, one to a tile; `surfaceAt`, `riderAt`,
  `ridersOf` in `systems/decor.ts`), rides along when `Rooms.move` moves its surface, goes in the
  chest with it, and is drawn raised to its top (`pieceSprite`'s `raised`).
  The furniture sets (0.3's S3 and S4, decisions 262–263) are rows in `src/data/sets.ts` (a set is
  a "suite" in code: `SuiteId`, `SUITES`, `SET_FURNITURE`; H2's `SetPiece` was taken), art in
  `src/sprites/sets.ts`, `setsTwo.ts` (the watching portrait's three looks, `WATCHERS`) and
  `setsThree.ts` (1.4's G2: Cosy Cabin, and Midnight Observatory, whose telescope `plays` the
  `telescope`'s tune); a new set is a const and a `SUITES` row. Window wallpapers (`src/data/wallsAndFloors.ts`) hang a
  window every four tiles (`windowsAlong`) showing the sky at the hour and in the weather
  (`windowSky` in `src/systems/windowSky.ts`, art `src/sprites/wallsAndFloors.ts`), drawn into the
  room's shell by `roomShell` (`src/render/room.ts`).
- **Her yard** (0.3's H5, decision 234) is the town map's `yard` box round her house, decorated
  as her rooms are: `src/systems/yard.ts` works out which tiles take a piece (`yardOf`) and
  refuses one that would cut off a tile or anything walked up to (`yardRefusal`);
  `src/world/Yard.ts` keeps what stands there, the storage chest being her home's; `Decorator`
  works on either through `Decorable` (`outdoors` says which), started from the ☰ tray's 🪴 while
  she stands in it. What may go out is `OUTDOOR` (`src/data/yard.ts`, the pieces `YARD_FURNITURE`,
  art `src/sprites/yard.ts`), drawn among the town's props by `src/render/yard.ts`; a piece there
  is solid (`MapZone.canWalk`).
- **Crafting:** her workbench is a piece of furniture (`workbench`), and arriving at it opens
  `src/hud/CraftSheet.ts`, which reaches the game only through `CraftApi`. Recipes are rows in
  `src/data/recipes.ts` (a new one is a row, plus a card price if it isn't known from the start);
  why one can't be made is `src/systems/crafting.ts`, and `world.workbench.craft` makes it. Made-only
  furniture art is `src/sprites/crafted.ts`. Her room's size comes from `roomOf` in
  `src/data/home.ts`, and an extension is a recipe that makes `{ room }`.
- **Cooking** (phase R, decision 122): a dish is a `RECIPES` row with `at: 'stove'` making an item
  of kind `dish`; a need can be `{ any: 'fish' | 'crop' | 'snack' }`, which `reckon`
  (`src/systems/crafting.ts`) fills from the plainest she has. What eating each does is
  `src/data/dishes.ts` (`effectOf`: pep, bites or a lure, a snack or treat is pep), how long and
  what a lure brings out `src/systems/cooking.ts`. `world.kitchen` (`Kitchen`) cooks, eats and says
  what a meal still does (`pace`, `eager`, `lure`, save v23); `Collecting` puts the lured critter
  out, `Fishing` reads `eager` at the cast, `Movement.step` takes the `pace`. Her stove is the
  `stove` piece (art in `crafted.ts`), and the bakery's oven `opens: { sheet: 'stove' }`; both open
  `openStove` in `src/hud/CraftSheet.ts`. Eating is the bag's Eat button (`BagApi.eat`). What eating each does is said
  from its effect by `src/hud/food.ts` on every food's card and the stove's rows, and a chip in the
  top bar shows each one while it lasts (`src/hud/MealChips.ts`, `Kitchen.buffs`, decision 223). A new
  dish is an `ItemId` in `DishId`, an item row, a `DISHES` row, a recipe row, a value, an icon
  in `src/sprites/items.ts`, and someone who loves it.
- **Her neighbours:** rows in `src/data/villagers.ts` (a weekday and a weekend schedule of stops
  by the hour, with one in every window, at named spots in any place outdoors or `inside` a
  building at one of its `stands` in `src/data/interiors.ts`; lines by closeness, loves and
  likes, favours, and the three rewards). Where each is now is `src/systems/schedules.ts`
  (phase S, decision 123): the schedule, visits to each other and to her dealt from the day key,
  and her birthday party; `Neighbourhood` walks only those where she is (decision 92), through
  doors and mats, and they're drawn in every view by `neighbourDrawables` (`src/render/villagers.ts`).
  Their happenings (the book club, the midnight bake…) are rows in `src/data/happenings.ts`,
  worked out in `src/systems/happenings.ts` (`happeningsAt` kept for the whole hour and the day, and
  for as long as `mayorTold()` says the mayor's story is told the same; 1.3's F2, decision 361; a
  new row begins and ends on a whole hour, held by a test); the window's small event (news, or something lost
  to hand back) is `world.smallEvents` (`SmallEvents`, rows in `src/data/smallEvents.ts`, the
  errand she carries in save v24); anyone may let one go on a talk (`puffs` on a villager row,
  `puffsOnTalk`), and `fill` puts her name into a line, a capital where it starts a sentence
  (decision 124; `tests/data/dialogue.test.ts` reads every line with sample names). Each has at
  least eight lines a band and a line per window, said once a day each (`linesNow`, `lineFor`
  with what's `said`, 0.2's D1, decision 151); Cody's "babe" is held to about one line in four. What
  they bring up (0.2's D2, decision 175) is `SMALL_TALK` (`src/data/smallTalk.ts`: the weather,
  a happening of theirs later, her catch today, her pet, what she holds, her day by the window),
  chosen in `src/systems/dialogue.ts` from the `TalkScene` the world hands `lineFor`, before the
  band's line every other talk.
  Everyone lives in town from the first day (decision 211). Those who once moved in later
  (phase T: Ollie, Nessa, Gourdon, Hazel, and Boothoven the ghost composer, art in
  `src/sprites/boothoven.ts`) have houses on lots (`lots` in a place's map, `systems/lots.ts`,
  drawn by `Lots` in `src/world/zones/`, art in `src/sprites/newcomerHouses.ts` and
  `newcomerPieces.ts`), and each row keeps the letter they wrote (`wrote`) for a mailbox that has
  it. **A new neighbour comes with a release**: a villager row, a home (a lot or a building), art,
  and their place in the happenings, there from the moment it lands. 0.3's is Scarah (decision
  243): her row and pieces in `src/data/scarah.ts`, their art in `src/sprites/scarah.ts`, and
  Cornelius a touch on her shoulder in `src/sprites/villagers.ts`. V1's is Rob Boo, the mayor
  (decision 303): row and pieces `src/data/robBoo.ts`, art and the town hall `src/sprites/robBoo.ts`;
  he isn't about until she meets him at the castle (`inTown` in `src/systems/mayor.ts`).
  Special days are in `src/data/specialDays.ts` (21 September, their song day, plays its own tune in town; 25 September, Dolly Parton day, fills every place with monarchs, `monarchsOn`), the rules in `src/systems/friendship.ts`, friendships and mail in `src/world/Friends.ts`, and each
  villager's walk in `src/world/Neighbour.ts`. `world.neighbourhood` is who's where and the
  walking, and `world.talk` (`Talk`, `src/world/services/Talk.ts`, 1.1's W3) the talk: `talk`,
  `reply`, `give`, `favour`/`doFavour`, the faces, friendships and best friends' letters (asked
  of `world.talk` by the view and the tests too, `Neighbourhood` having no forwarders since
  1.3's F6, decision 365); `world.mailbox`
  the letters; tapping a villager walks up to them and arrives with `villager`. Their art is
  `src/sprites/villagers.ts`, built from the doll's parts with touches of their own on top
  (`Touch`: Rufus's ears and tail, Barty's bones, Wrapunzel's wraps, decision 154), on the body
  their row's `build` names (required on every row; decision 355: Rufus, Gourdon and the Moon Pie
  Man stout, Barty, Scarah and Rob Boo slight, everyone else and Cody hers; the unrowed's in
  `UNROWED_BUILDS`); the talk and mail sheets are
  `src/hud/TalkSheet.ts` and `src/hud/MailSheet.ts`. The top bar's 👥 is the neighbours sheet (0.2's U3, decision
  180, `src/hud/NeighboursSheet.ts` through `NeighboursApi`): a page each with hearts, birthday
  (`src/data/birthdays.ts`), loves, likes and gifts by band, where they are now
  (`world.neighbourhood.whereIs`) and Find, which walks to one where she
  is (`world.seek`) and never hops. The Moon Pie Man is a shop (`moonPie`) whose
  cart stands on one of the map's `peddlerSpots` on his days. At their own stop (not a
  happening, a visit or her party) they're alive (V1's E3, decision 282): rules in
  `src/systems/neighbourLife.ts` (a stroll round the stop every 20–40 s, a breath and a blink
  each, a wave as she comes within two tiles, chatter between two together, `stanceOf`), kept
  by `Neighbour.roam`/`notice`, a seat beside the stop sits them (`seated`), and a `doing` on a
  `Stop` names their job (`WORKS` in `src/data/work.ts`, two frames of arms and what they hold
  in `src/sprites/working.ts`); `figureLayers` takes a `Stance`, and chatter's bubbles go to the
  effects layer from `src/wiring/chatter.ts`. How a face feels (V1's L7, decision 296) is a
  `Feeling` on the stance (`feel`) and on her `Rest`, drawn by `src/sprites/faces.ts` and
  `moodFaces.ts`, chosen by the line in `src/systems/moods.ts` (rows `src/data/moods.ts`): the
  talk sheet's bust and the world sprite are one face, and hers feels a moment through `poses`.
  **They know her** (V1's lane 3): what a neighbour brings up is a `Topic` (`TOPICS` in
  `src/data/smallTalk.ts`, three lines each, memory topics in `src/data/memoryTalk.ts`, the rules
  in `src/systems/remembering.ts` and `dialogue.ts`), from what she wore, gave, grew, put out and
  how long it's been (`Friendship`'s history, `src/world/Lately.ts`; P1, decision 300). A talk is
  the hello, then a **heart moment** or a **question** when one is due (`src/systems/voice.ts`:
  `HEART_MOMENTS` at 2, 4, 5, 8 and 10 hearts in `src/data/heartMoments.ts`, one `QUESTIONS` row
  each in `src/data/questions.ts`, kept in `Friendship.moments`/`answered`), and her answers are
  reply chips (`.hud-reply`; `REPLIES` in `src/data/replies.ts`); best friends miss her, ask her
  along, call and write (`src/systems/calls.ts`; P2, decision 301). Their jobs are seen and each
  has a happening with something to do (`VERBS` in `src/data/happeningVerbs.ts`, `world.joining`,
  kept in `happenings`; birthdays a day with a party, `src/data/birthdayParties.ts`); a talk's
  buttons are `TalkAction`s from `src/wiring/talkActions.ts` (P4, decision 304). **Cody is
  married to her** from the first day (P5, decision 305): `world.marriage`, `src/systems/cody.ts`
  and `src/data/cody.ts` (his evenings at hers, "how was your day?" with three answers he brings
  up the next day, `OUR_STORY` from her third day, nights in), his hearts always ten.
- **Critters:** rows in `src/data/critters.ts` (hours, habitat, the places it lives in `where`,
  rarity, `wary`, a `season` in months, `moon`), each also an item in her bag. Which are out, and
  where, is `src/systems/critters.ts`: habitats found from each place's map, and each place's
  critters dealt from the day key (decision 102). Rarity is four tiers, 12:5:2:1, with a
  legendary one waiting for its hours, weather or full moon, and `isAbout` is the one test of
  whether a critter could be out (0.2's F1, decision 150); since V1's R5 (decision 310) every
  critter comes out the day after a full moon, and since 1.3's F1 (decision 360) the day after a
  new one too (`isVisitDay`, `isNewMoon`), when out of its season or weather (`comesOut`,
  `isVisiting`), never more than about a fortnight away (a moon-bound one keeps the full moon's
  night), and the Cabinet says when (`nextChance`); seven
  holiday critters and three jumping spiders stay all year. `tests/systems/rarity.test.ts` holds
  a simulated year filling the Cabinet in about nine months (seven and a half to ten): rerun it when a critter changes. `world.collecting` has `critters`, `critterAt`,
  `netSwing` and `donate`; tapping one walks up and swings (`caught`, `fled`). Fish are critters
  too, dealt into the water in slots of their own and drawn as shadows (phase Q, decision 121):
  tapping one walks her to the bank, puts the rod in her hand whatever she holds (`Hands.takeUp`,
  1.7's Y1) and casts it (`world.fishing`,
  `src/world/services/Fishing.ts`), the line's nibbles and bite are worked out from the cast in
  `src/systems/fishing.ts`, any tap reels in, and `src/render/fishing.ts` draws the line, float
  and "!". Since V1's R6a (decision 316) a bite is shorter the rarer the fish (`BITE_MS`), a rare
  or legendary one is reeled in on a tension bar (`REELS`; a tap out of time only slackens the
  line), each catch has a size (`src/data/fishSizes.ts`, `src/systems/catchSize.ts`) and the
  Cabinet keeps each fish's best (save v52); shy critters drift a tile from her as she rushes up
  (`src/systems/drift.ts`, `Collecting.notice`). While the town's pond is frozen over the fish
  swim on under the ice, dim shadows, and a tap on one casts through a hole drawn under the float
  (`drawHole`, `holeOf` in `src/render/fishing.ts`; 1.4's G3, decision 372), with four winter
  fish in the pond and the lake December to February (the icicle smelt, bobble perch, aurora
  trout and cold moon sturgeon, which as a moon-bound critter with a season visits on every full
  moon out of it). `src/world/Cabinet.ts` is the
  Curiosity Cabinet, `src/hud/CabinetSheet.ts` the book (📖) and Wrapunzel's museum at Crumbs &
  Curios (through `CabinetApi`), `src/data/museum.ts` her labels and letters; the museum's
  cases, three tiles wide, show each donated critter's 24-pixel art in a `nooks` box. Art is
  `src/sprites/critters.ts`, drawn by `src/render/critters.ts`. **Shinies** (1.4's G1, decision
  370): every critter's second palette (`SHINIES` in `src/sprites/critterLooks.ts`, `SHINY_ART`),
  dealt by a roll of its own per slot (`isShinyDeal`, 1 in 12 to 1 in 40 by tier; a kind nine
  months caught with no shiny is charmed, `isCharmed`), glinting over the light
  (`drawShinyGlints`), kept as items of their own (`lunaMothShiny`, `src/data/shinies.ts`, worth
  double), noted in `Cabinet.shinies` and `shinyShown` (save v56), shown in place of the plain at
  the museum, carved as shiny figurines (`EVERY_CARVABLE`), two shelves, and told by Today and the
  `shiny` small talk. Shelves to finish (0.2's F2,
  decision 167) are rows in `src/data/milestones.ts`: a family caught, a season's own, a wing of
  the museum, every squishy or monster doll (kind `doll`, art `src/sprites/dolls.ts`) she has
  had; `world.milestones` works them out (`src/systems/milestones.ts`) and posts a `shelf:<id>`
  letter, the only record of one finished. Only what she has had is saved (`collected`, save
  v30). The framed critters and domes it sends are `src/sprites/milestones.ts`. The
  creepy-crawlies (0.3's C2, decision 251) are a seventh family, rows in `src/data/crawlies.ts`
  (`CRAWLIES` and `MORE_CRITTERS`: Boo Acres' own, the bats' missing tiers, winter's), art at 16 and
  24 in `src/sprites/crawlies.ts`, on habitats read from the maps (`crops`, `hay`, `fences`, `logs`,
  `rocks`, `orchard`, `habitatsOf`); a crawly wiggles where it is, and the bow spider keeps still.
  The Cabinet holds sixty, and the museum's eighth case takes them. Three of any
  critter, squishy, doll or fossil become a figurine at Gourdon's bench (0.3's C3, decision 252):
  the workshop's Figurines tab, `world.figurines`, rows made from each thing's row in
  `src/data/figurines.ts` (`FigurineId` is `` `${Carvable}Figurine` ``, none priced, all `small`),
  art from its own picture on a plinth in `src/sprites/figurines.ts`.
- **Fossils** (0.3's C1, decision 250): twelve rows in `src/data/fossils.ts` (kind `fossil`, by
  rarity 12:5:2, a value and no price), art at 24 in `src/sprites/fossils.ts`. A mound a day in
  each place stands on one of its map's `digSpots` (held clear by `tests/data/digSpots.test.ts`),
  solid, from `src/world/zones/Mounds.ts`; what's in it is `findIn` (`src/systems/fossils.ts`),
  dug once a day by walking up to it (`world.fossils`, `mound:<zone>` in `Takings`). A fossil she
  has had is found (`collected`); the Cabinet's Fossils tab shows them, the museum's seventh case
  holds the donated (`cabinet.donated`, save v43), and `fossilWing` and `fossils` are shelves.
  With every one on show (`Cabinet.assembled`, nothing saved), Gerald stands in the museum's
  middle (1.6's X6, decision 385): the `skeleton` fixture, `when: 'assembled'` on its
  `PlacedFixture`, which `RoomZone` (built with a `standing` predicate; `everything` and `things`)
  and `RoomView` leave out till then; his plaque is its `says`, and `Fossils.check` posts
  Wrapunzel's `museum:gerald` letter once.
- **The night sky** (1.5's G4, decision 373): fifteen constellations in
  `src/data/constellations.ts` (twelve by month, three while a holiday's decorations are up),
  their rules in `src/systems/stars.ts` (`skyOf`: open after 8pm on a clear day; `findableOn`:
  this month's and the two before, every one on a meteor shower's night; `tapStar`, a wrong star
  only twinkling), kept by `world.stargazing` (`Stargazing`, the outdoors area). The `telescope`
  prop by the castle hill's gate (`I` in `CASTLE_LEGEND`, art in `src/sprites/castle.ts`), and the
  pieces in `STARGAZERS` at home after dark, open `src/hud/SkySheet.ts` (`SkyApi`, drawn by
  `src/render/stargazing.ts`, stars `src/sprites/stars.ts`), or toast why not. A traced one is
  `Cabinet.stars` (save v57), the Cabinet's Sky tab, Hazel's first letter with her star map
  (`stars:first`), two shelves (`halfTheSky`, `wholeSky`), the month's faint over the castle
  hill at night (`starsPass`, `STARRY` in `src/data/sky.ts`), Today, a `stars` small-talk topic
  and the calendar Month tab's mark.
- **Photo mode** (1.5's G5, decision 374): her camera, a quick-bar slot outdoors and a tray
  button anywhere, lifts the viewfinder (`src/hud/CameraSheet.ts`, not a sheet, through
  `CameraApi`, made in `main.ts` by `src/wiring/apis/camera.ts`): `world.posing` is set, one step
  runs (neighbours within `POSE_TILES` hold a `pose` stance from `stanceOf`, pets sit facing her,
  `Pet.sitForPhoto`), and the loop stops stepping the world while it's up, the view still drawing
  from its own clock. `data-camera` hides the bars but a strip (`src/hud/cameraStyles.ts`); a
  polaroid is drawn over the canvas (`frameOf`, `drawViewfinder` in `src/render/viewfinder.ts`),
  one finger pans (`FollowCamera.pan`), a pinch or the ± goes Close or Far for the viewfinder alone
  (`lens` in `main.ts`). Filters are pixel sums (`src/render/filters.ts`, rows
  `src/data/photo.ts`), stickers and the caption's rules `src/systems/photo.ts` (six at most).
  The shutter cuts the photo (`photoFrom`) from a frame drawn by `drawForPhoto`
  (`render/photo.ts`), which the bubbles over heads leave themselves out of (1.7's Y1), as the party
  photo's is, and shows the party photo's card (`PhotoCard`, Keep
  it through `keepPhoto` / Another / Done); nothing is kept in the save.
- **Her pets:** rows in `src/data/pets.ts` (the seven pets and their accessories), with art in
  `src/sprites/pets.ts` drawn by `src/render/pets.ts`. `src/world/Pet.ts` is one pet following her
  or pottering at home, its habits read off the clock in `src/systems/pets.ts`, which also says
  where Fibi's bone is today; `src/world/Pets.ts` is what's saved. `world.petCare` has `walkWith`,
  `patPet`, `rename`, `dress` and `returnBone`; tapping a pet walks up to it and arrives with `pet`,
  which opens `src/hud/PetSheet.ts` (through `PetApi`). Ghost pets are see-through and glow.
  **They grow fond of her** (V1's R6c, decision 317, save v53): pats, walks and a treat a day
  (`FONDNESS` in `src/data/affection.ts`, rules `src/systems/affection.ts`, kept as `Pets`'
  `affection`), never less; at the first level a job on walks (`JOBS`, decided in `Pet.follow`,
  done by `PetCare.deed`) and three new pat lines (`GROWN_PATS`), at the second a trick (`TRICKS`,
  frames in `PET_ART[id].trick`, beats `TRICK_STEPS`, a Trick button); they rest by the fire, on
  the bed or sofa or a rug at home (`PET_RESTS`, `src/systems/petRest.ts`). **Pickle the possum**
  (1.5's G7, decision 376) is the seventh, hers from the moment 1.5 landed as the six are from the
  first day, last in `PET_IDS` so the six keep their rest spots: up from the evening till five
  (`pickleAwake`), asleep at home and napping on walks by day, playing dead at a pat or a
  neighbour close by (`Pet.playDead`, a `playDead` pose drawn from his `trick0`), foraging one of
  `FORAGED` a night on a night's walk (the `forage` job, `forage:pickle` in `Takings`), and both
  his tricks in one routine (playing dead, then hanging by his tail from a branch). His frames
  (`pickleFrames` in `sprites/pets.ts`) are drawn bare, in his `ribbonBow` and with his
  `tailLantern`, accessories `for` him alone (`fitsPet`; `PetArt.dressed`, picked by
  `petSource`'s accessory), the lantern's glass glowing after dark (`LANTERN_GLOW`); the
  `tinyScarf` is painted on any pet's neck.
- **Kites** (1.6's X6, decision 385): three items of kind `kite` (`src/data/kites.ts`, a `Kites`
  shelf at Cobweb Corner, icons, folded `KITE_HELD` and flying `KITE_ALOFT` art in
  `src/sprites/kite.ts`), held from the quick bar (`hands.kite`). The wind is `windyOn(day, zone)`
  (`src/systems/kite.ts`: dealt from the day key, clear days only, the castle hill windier), at the
  tiles round each place's `KITE_FIELDS` spot (the pier's `pierEnd`, the castle hill's `lookout`).
  With one in hand a tap there walks her up and lifts it, a tap on herself tries it where she is
  (`world.kite`, `Kite`: `fly`, `bringIn`, `check`; a flight isn't saved); while it's up she holds
  `holdUp` (the `holding` pose cue), any tap winds it in, and the `kite` pass
  (`src/render/passes/kite.ts`, in `over`) draws it climbing, bobbing, its tail and string. The
  first flight gives `skyOnAString`; Today says a windy day; the ambience takes `breezy`.
- **The wishing well** (1.7's Y2, decision 389): walking up to the square's `well` opens
  `src/hud/WellCard.ts` (`WellApi`); `world.well` (`Well`) takes a Candy once a day (`well:wish`)
  for a wish dealt by `wishOn` (`src/systems/well.ts`, lines in `src/data/wishes.ts`, a day drawing
  only from its own parity's, so never twice running), a lucky `wellPenny` with the first, now and
  then a pebble or bead (`comesUpOn`); a `wished` moment, its `plink` and a ripple over the water.
- **Leaf piles** (1.7's Y2): in autumn `Piles` (`src/world/zones/Piles.ts`, last of `MapZone`'s
  overlays, never blocking) deals two or three a place at the shedding trees' feet
  (`src/systems/leafPiles.ts`); a tap walks her in and `world.leafPiles` (`LeafPiles`) jumps her
  (the `jump` verb, `hopOf`, an `autumnLeaf` burst, `rustle`), flat till the window turns; the
  first jump of the day in a place (`pile:<zone>`) finds the `goldenLeaf` once ever, else a lost
  thing in town, a critter rustling out for her net (`Collecting.rustle`) or a little Candy. Drawn
  on the ground by the `leafPiles` pass in `src/render/leaves.ts`, art `src/sprites/leafPiles.ts`.
- **Presents under the tree** (1.8, decision 391): on Christmas Day (or the first day she plays up
  to 31 January) a heap stands beside the square's tree, thirteen presents, one from each
  neighbour, Cody's last: rows in `src/data/presents.ts`, rules in `src/systems/presents.ts`, the
  `Presents` keeper (save v61), the `Heap` overlay (`src/world/zones/Heap.ts`), `world.unwrapping`
  (`Unwrapping`) and `src/hud/PresentsSheet.ts`; art in `src/sprites/presents.ts`. It waits till
  the lot are open and comes again each Christmas. **A new neighbour needs a present row.**
- **The mayor's mystery:** clues, suspects (Cornelius the crow and the Moon Pie Man) and the mayor's
  letters are `src/data/mystery.ts`; when the second letter is due, `src/systems/mystery.ts`; the
  pinned clues, `src/world/Casebook.ts`. `world.mystery` pins clues as she goes (a `clue`
  moment; the button's at the willow, `BUTTON_AT`); walking up to her corkboard opens
  `src/hud/CorkboardSheet.ts` (through `MysteryApi`), Cornelius's photo `drawCrow` in
  `src/render/sky.ts`. A man named Wes was a suspect until 1.8 (decision 391): don't bring him back.
  Since V1's P3a (decision 302) the mystery comes a step a week, a letter or a clue at a prop
  (`CHAIN` in `src/data/mysteryChain.ts`, `src/systems/mysteryChain.ts`), to the mayor's promise
  (`world.mystery.ready()`), and the town theorises (`src/data/mysteryTalk.ts`). Then the unmasking
  (P3b, decision 303): a happening at the castle's great hall any evening from the promise until
  she comes, the dust sheet off on `src/hud/RevealSheet.ts`, and Rob Boo a neighbour from then
  (`inTown` in `src/systems/mayor.ts`).
- **Sound:** `src/audio/`. Every sound is a `Tune` of note lines (`tune.ts`); the cues and the
  neighbours' voices are `cues.ts` (`cueOf` maps a moment to a cue), each record's tune is
  `records.ts`, and `SoundBoard.ts` plays them with Web Audio, starting on her first touch. The
  switch on the side of her phone mutes the game unless she turns on **Play on silent** in
  Settings (1.1's H1, decision 330): then the switch is got round first in each touch
  (`session.ts`'s `SilentSwitch`: `audioSession` `playback`, or a loop of made silence; V1's S1,
  decision 321), and turning it off puts the session back at once. Every voice goes through `graph.ts`'s `Mixer`: four buses
  (effects, music, records, ambience) into a master compressor, a send each to one reverb made
  from a generated impulse, a lowpass on triangle and square voices, a `pan` per part. The
  music (0.2's H1, decision 172) is a `THEMES` row per place in `music.ts` (a melody bar by bar, a
  chord a bar, a feel, and an 8-bar `b` section played every other pass), arranged by `arrange`
  for the `Time` (the windows, and `night` from ten, sparer and slower) and varied pass to pass
  (`variationOf`: a counter-melody, an octave, a bar left out; `tuneOf(key, pass)`);
  `musicFor(zone, window, occasion)` names a `MusicKey` and `SoundBoard.setMusic` crossfades to
  it. Behind it, `ambience.ts` (`ambienceFor`: crickets, rain, wind, water, the fair's murmur, a
  hum indoors, by place, hour, weather and `waterNear`; the crickets a chorus of two that sings
  in runs and rests, `chorus(seed)`, and every noise layer ebbing on its `EBB` row, 1.1's H2,
  decision 331), read by `wiring/hearing.ts`, which also
  puts her footsteps down by ground (`FOOTSTEPS`); every HUD button ticks (`tickOnPress` in
  `hud/dom.ts`), and a question lifts at its end (`voiceOf`). The hall strums like "Wonderwall";
  the festival's tune plays in town, and Christmas's jingle while the tree is up. The pond's
  fountain (0.2's H2, decision 173) plays after dark while she's on its bank (`world.fountain`,
  `systems/fountain.ts`): any theme on its music box (`musicBox`, the key `fountain@musicBox`), its
  lamps pulsing to `SoundBoard.musicBeat` and notes floating off it (`src/render/fountain.ts`,
  through the view's `fountainBeat`). The switches (Sounds, Music, Ambience, which
  hushes only the ambience's bed, and Play on silent) are per phone (`audio/settings.ts`), on
  Settings' Sound tab, the line under Play on silent saying which way it's set. Walk
  the Tomb gets her dancing (`world.recordPlayer.dance()`), with Cody.
- **What plays** (0.2's G2, decision 190) is anything with a `plays` on its furniture or fixture
  row: her `piano` (a card at Cobweb Corner), Boothoven's grand, the hall's grand and its music box
  each play their tunes in turn (`TUNES` in `src/data/instruments.ts`, notes in
  `src/audio/pianos.ts`, `world.instruments`), a `tune` moment played on the record's bus. Boothoven
  teaches a tune a day in his parlour, hearts or none (0.2's L2, decisions 192 and 211: a 🎹 in his talk,
  `world.instruments.learn`, `learnt` on a `TUNES` row, the tunes kept in save v33) and plays their
  duet, "Forever Orbs", at the hall's piano on her anniversary
  (`anniversaryDuet`, a happening `on: { special }`).
- **The bag:** `src/world/Bag.ts`, with items as rows in `src/data/items.ts` and art in
  `src/sprites/items.ts`. The HUD follows it through `world.events` (an `EventBus`). What's new on
  the bag, closet, storage chest, Cabinet and workbench is `world.novelty` (`Novelty`, save v20),
  shown as a "new" in the collection and a dot on its button (decision 109).
- **The quick bar** (phase M, decision 110): `src/hud/QuickBar.ts` (through `QuickApi`), outdoors
  only: her hands, net, can, rod (`src/data/tools.ts`, art in `src/sprites/tools.ts`) and her seeds.
  A second tap on the rod she holds paints it (`src/hud/RodSheet.ts`, `data/rods.ts`); the colour
  is kept by the phone beside the save (`src/persistence/rod.ts`, decision 171) and handed to the
  drawing by `paintRod` (`render/scene.ts`).
  `world.hands` (`Hands`, save v20) keeps what she holds, her tools waiting by the door while
  she's indoors (`held`, decision 325); a held seed is planted straight into an
  empty bed (`world.garden.sow`). `playerDrawable` in `src/render/scene.ts` draws it in her hand:
  the net and rod from `HELD_ART`, a seed as `HELD_PACKET`, with her fist drawn over the grip
  (decision 131).
- **The day's windows and the calendar** (phase N, decisions 111–113): morning from 5, afternoon
  from noon, evening from 6 (`windowOf`, `windowKey` in `src/systems/clock.ts`, the type in
  `src/data/windows.ts`). `Takings` keeps the window a thing was taken in, so gathering and the
  noticeboard's notes come back each window; the snack and Fibi's bone once a day (`onceADay`).
  Cobweb Corner's special is a shelf dealt `everyWindow` with an `off`. The calendar is rows in
  `src/data/calendar.ts` (her special days, the holidays, the town's events) with rules worked out
  from the day key in `src/systems/calendar.ts`; `world.calendar` (`Calendar`) is today, the month
  and what's coming up, and says so when a window turns (`window`). Market day puts out a shelf
  `on` it, a full moon brings out moths and orbs (`isMoonlit`) and a silver night, a lucky Friday
  beads. A festival (0.2's J1, decision 143) is a row whose `when` spans days, kept apart from
  the day's own rows (`festivalsOn`, `festivalOn` and its countdown to a `finale`); the Halloween
  Festival is all October, with a banner across the square (`drawBanner` in
  `src/render/holidays.ts`) and one of its notes first on the board. Its evenings are trick or
  treat (J2, decision 144): walking up to a neighbour's door knocks for a sweet
  (`world.trickOrTreat`, `src/data/trickOrTreat.ts`, `src/systems/trickOrTreat.ts`); the pop-up
  puts out a Halloween shelf of costumes (a shelf may be `on` a festival); the neighbours dress up
  a few more each week (`src/data/costumes.ts`, `src/systems/costumes.ts`, `COSTUMES` in
  `src/sprites/villagers.ts`); lights hang under every building's eaves, found from its roof keys
  (`eaveLights` in `src/sprites/holidays.ts`: one string hugging the roof's edge, on round a gable
  up to `EAVE_STEEPEST` and a corner up to `EAVE_CORNER`, 1.6's X1, decision 380, held by
  `tests/sprites/eaveLights.test.ts`; a building with no door, the barn and the coop, has none);
  and it has a tune of its own (`musicFor` in
  `src/audio/cues.ts`). Its middle weeks are J3's (decision 156): the pumpkin patch on her farm
  (`pumpkinPatch`, `i` in the map) grows by the festival's day (`src/systems/pumpkinPatch.ts`,
  rows in `src/data/pumpkinPatch.ts`, art in `src/sprites/pumpkinPatch.ts`) and gives a patch
  pumpkin a day once ripe (`world.pumpkinPatch`), carved into her cat-o'-lantern at the
  workbench; film night is a happening on the festival's Saturdays (`on: { festival, weekdays }`)
  with `seats`, `faces` and a `set` (the screen and popcorn table, which `Decorations` puts out;
  art in `src/sprites/filmNight.ts`, the film shown by `src/render/passes/filmNight.ts`); and the mayor's story
  comes a chapter a week (`CHAPTERS` in `src/data/story.ts`, `story:n` letters), the last pinning a clue as
  she reads it. The 31st is J4's (decision 157, `src/data/finale.ts`,
  `world.finale`): the costume contest (a happening before the party, the town lined up at the
  stage, a 👑 in the talk sheet to crown one), the party's `set` (chili, jack-o'-lanterns, her
  cat-o'-lantern if she has one: a piece that's `hers`), Cody in the other half of her costume
  (`costumeOf`, `CODY_HALVES` in `src/sprites/villagers.ts`), their photo (a 📸 in his talk,
  cropped from the canvas by `src/render/photo.ts`, shown by `src/hud/PhotoCard.ts`) and his
  letter on 1 November with it framed (art in `src/sprites/finale.ts`). The day's chip under her
  Candy opens `src/hud/CalendarSheet.ts` (`CalendarApi`), its days marked in drawn 16-pixel marks
  (`src/sprites/calendarMarks.ts`), on tabs Today, Month and Coming up (0.2's U4, decision 181): a
  festival is one band across its days, and her neighbours' birthdays are cakes
  (`birthdaysOn`, `CalendarApi.birthdays`). The
  noticeboard by the square (`noticeboard`, `N`) is `world.noticeboard`: three notes a window
  from `src/data/notices.ts`, dealt in `src/systems/notices.ts`, opened as
  `src/hud/NoticeSheet.ts` (`NoticeApi`); the board's art shows what's up, picked by the view
  (`noticeboardLook` in `src/sprites/clutter.ts`, decision 327). **Today** (V1's R2, decision 312) is the calendar's
  first tab: `todayLines` in `src/systems/today.ts` worked out each time from `TodayFacts`, which
  `src/world/areas/upNow.ts` reads off the services (`world.upNow`), its words in
  `src/hud/todayWords.ts`, a tap on a line walking or flying her there (`src/wiring/todayGo.ts`),
  and a dot on the date chip while something's new (`src/hud/todaySeen.ts`, kept per phone); a
  neighbour asking a favour wears a parcel. **Weeks that differ** (V1's R3, decision 313): a
  daytime happening on Monday, Tuesday and Thursday and a festival week each spring, summer and
  winter (`RHYTHM_HAPPENINGS`, festivals as `CALENDAR` rows with a span), and rare events about one
  day in nine, never on a festival's own days but on its ordinary ones (decision 325), the stall's
  week never in one (`RARE_EVENTS` in `src/data/rareEvents.ts`, dealt by
  `rareEventOn`, told by `world.rareEvents` with a keepsake the first time; the wandering stall for
  a week, a meteor shower, a wayfarer, a snow day, a stray critter), Moira at the shore every July,
  and the Moon Pie Man and the pop-up told when they arrive.
- **Holidays in town** (phase U, decisions 126–127): each big holiday's decorations are a row in
  `DECOR` (`src/data/holidays.ts`), up for days either side of it by `decorOn`
  (`src/systems/holidays.ts`, from the day key); `world.holidays` (`Holidays`) says whose are up,
  what's in the sky (fireworks, snow: `SKIES`) and where Easter's eggs are (found into `Takings`).
  The square's piece and the pond frozen over in winter (`FROZEN`, walked on through
  `MapZone.isIce`) are `Decorations` (`src/world/zones/`); the door dressings,
  garlands, eggs and fireworks are drawn by `src/render/holidays.ts`, snow by `drawSnow` in
  `src/render/weather.ts`, and Skelly at Christmas (only), the pieces and the dressings are
  `src/sprites/holidays.ts`. A holiday's gathering is a `HAPPENINGS` row with `on: { holiday }`
  (`where: { party: true }` is everyone round the well); each neighbour's holiday line is
  `HOLIDAY_LINES` (`src/data/holidayLines.ts`, said first through `dayLine`), with a treat on
  Halloween (`HOLIDAY_TREATS`); the day's letters are `HOLIDAY_LETTERS`. Castle Mac-A-Boo's great
  hall (`castleHall`, art in `src/sprites/hall.ts`) is open from the start; its heart key is still
  buried in Whisperwood, a keepsake.
- **Her first day** (V1's R1, decision 311, save v50): Cody's little list of six steps in any
  order (shake the tree, plant, the stall, a note, three hellos, a snack; `FIRST_DAY_STEPS` in
  `src/data/firstDay.ts`), worked out by `src/systems/firstDay.ts` from what the town keeps and
  kept by `world.firstDay`, his line and a small gift for each and his stitched sampler with the
  last; the card is `src/hud/FirstDayCard.ts` (`FirstDayApi`), after his first hello and first in
  the tray while it's open; the date chip and the tray glow once per phone (`src/hud/hints.ts`). A
  new town starts with four seed kinds; an old town's first day is over before it starts.
- **The title screen** (decision 130): `src/hud/TitleScreen.ts` (`TitleApi`), every time she opens
  the game, its picture `src/render/title.ts`; the first time, his dedication to her follows it
  (`DEDICATION` in `src/data/greetings.ts`), and after that it's written on the title. The first
  time a phone opens a new version, the mayor's typed notes follow (decision 142): a `NOTES` row
  per version in `src/data/patchNotes.ts`, the newest being the version on her phone (a release
  adds or finishes its row), shown by `src/hud/NotesCard.ts` and again from Settings; a row's
  `handed` is someone else's line under the P.S., signed (1.7's, Cody's, decision 388). Then the
  creator or Cody's welcome. A dev build's `?skiptitle` goes straight in.
- **Greetings, visits and passive Candy** (phase O, decisions 114–116): Cody's greeting as she
  opens the game is `greetingFor` in `src/systems/greetings.ts` (lines in `src/data/greetings.ts`:
  his welcomes by time away and window, a line per holiday, the red Tesla, the Pokémon reminder),
  shown by `hud.greet` (`GreetingCard` in `src/hud/TalkSheet.ts`; the car is
  `src/sprites/greetings.ts`). `world.visits` (`Visits`, save v21) counts a visit a day and gives
  its gift (`giftFor` in `src/systems/visits.ts`, rows in `src/data/visits.ts`): `welcome` from
  `main.ts`, `check` when a day turns while she plays. The candy tree (`J`, `world.candyTree`) fills
  a little each window, and the honesty stall (`E`, `world.stall`, `src/hud/StallSheet.ts` through
  `StallApi`) sells what she grows and makes a few a window; both are worked out from a stored time by
  `windowsBetween` (`src/systems/clock.ts`) in `src/systems/passive.ts`, numbers in
  `src/data/passive.ts`, art in `src/sprites/nature.ts` and `clutter.ts`. More Candy (0.2's E1,
  decision 168): the tree now and then drops a sapling (`dropsSapling`), planted in a ring of
  earth in her yard (`saplingPlot`, `V`) and a tree of its own three days later
  (`CandyTree.tend`, `stage`, save v31); a `stallShelf` recipe (`Made` `{ shelf }`) builds the
  stall a second shelf; Cobweb Corner pays double for its week's wanted list (`src/data/wanted.ts`,
  `wantedOn` and `paysOn` in `src/systems/shop.ts`); and once a day she bakes with Wrapunzel at
  Crumbs & Curios (`world.baking`, rows in `src/data/baking.ts`, a 🧁 in her talk). Everything a
  recipe makes is worth a quarter more than its inputs, held by the economy test.
- **Town projects** (V1's R4, decision 314): rows in `src/data/projects.ts` (a bandstand on the
  square, the castle garden, a footbridge over Whisperwood's creek, her greenhouse behind her
  house, and Gourdon's ice hut on the pond's bank, 1.4's G3, whose door goes into a room,
  `INTERIORS.iceHut`, through `Sites`, and whose floor's hole, `FIXTURES.iceHole`, she fishes
  through: two fish an hour, `fishInHole` in `src/systems/fishing.ts`, the winter fish in winter
  and the pond's own the rest of the year), funded one at a time on the noticeboard's Projects tab (`src/hud/ProjectsPanel.ts`
  through `NoticeApi`) by `world.projects` (`Projects`, kept by `Works`, save v51); rules in
  `src/systems/projects.ts`. Each stands where it'll be in three stages (posts, frame, built) through
  `Sites` (`src/world/zones/`), art `src/sprites/projects.ts`; `world.projects.preview(id, stage)`
  in a dev build, `npm run sprite -- 'stage:*'`. Gathering is capped per place per window
  (`GATHERS_PER_WINDOW` in `src/systems/gathering.ts`).
- **Dev handles:** under `npm run dev`, `window.world` (the `World`), `window.view` (a
  `DebugView`) and `window.sound` (the `SoundBoard`). `?loop=manual` stops the loop (and draws the stage at two to a world pixel) so smoke can crank `view.step(ms, frames)`, which
  runs through the same fixed 120Hz step (`src/loop.ts`) as the loop. `?day=2026-12-24` opens a dev build on
  another day (at `?hour=`, or noon), to see a holiday.
- **Kept safe** (V1's S3, decision 322): `public/sw.js` precaches the shell, its list and version
  written in by the plugin in `vite.config.ts` (`src/precache.ts`), and never touches `/api/`;
  what's the phone's and not the save's (when it last backed up, Cody's weekly nudge, the notes of
  what went wrong) is `src/safekeeping.ts` and `src/errorNotes.ts`, the nudge's rule
  `src/systems/backupNudge.ts`; the party photo is kept through the share sheet
  (`src/hud/keepPhoto.ts`); `?perf`, in production too, times her phone's frames
  (`src/wiring/perf.ts`). **The cloud save** (V1's S2, decision 323) is `api/save.ts`, a Vercel
  function over an Upstash Redis store, which does nothing until the user links one (README's
  "Cloud save"; it answers 503 till then): a key each phone makes once (`cloudKey.ts`), the town
  sealed with it (`cloudSeal.ts`), sent and fetched by `src/persistence/cloud.ts`, its card in
  Settings `src/hud/CloudCard.ts`.

## Verifying a change

Game rules belong in vitest (`tests/world/`, `tests/systems/`) with a fake clock. The layers'
imports are held by `tests/architecture.test.ts`, and the economy's shape (what gathering pays
against prices, no loop that makes Candy) by `tests/data/economy.test.ts` (decision 128). Lived-in saves from the releases on her phone are
fixtures in `tests/persistence/fixtures/`, held by `tests/persistence/livedIn.test.ts`: nothing in
them is lost (decision 210); a release that changes the save's shape adds its own. The suite
is two vitest projects (`vitest.config.ts`, 1.1's T2, decision 336): `dom`, `tests/hud/` and the
few files named in `DOM`, each in a fresh jsdom; and `node`, everything else, in plain Node with
its files sharing their modules (`isolate: false`). A test outside `tests/hud/` that needs
`document` or `window` is named in `DOM`; a module-level `let` in `src/` that a world sets from
outside (as `knowFairground` does) is put back in `tests/setup.ts`, or a file finds it as the one
before left it. A world test is slow by its steps, not its building (about 50 ms): one that
settles the town for long takes a stated timeout saying why (`finale.test.ts` needed none after
1.3's F2). Smoke
(`scripts/smoke/`, a file per area) covers only what needs a real browser: booting, real touch, layout at phone
size, and the save surviving a reload. For anything visual, look at `.smoke/*.png` and the
sprites (`npm run sprite`); with previews off, the real iPhone sees it once it reaches `main`.

## Conventions

- Prettier is the source of truth (single quotes, semicolons, trailing commas, 100 columns). Run
  `npm run format` rather than hand-wrapping.
- `noUnusedLocals`, `noUnusedParameters`, `noUncheckedIndexedAccess` and `erasableSyntaxOnly` are
  on, so no `enum`s and no parameter properties.
- Comments are sparing and explain a non-obvious _why_, never narrate what the code does.
- Tone in anything she reads (dialogue, item names, UI copy) is warm, gently silly and spooky-cute,
  never scary or snarky.
