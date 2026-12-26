# Decisions

Append at the bottom; never edit an entry except to mark it superseded (and then add the entry that
supersedes it). An entry belongs here when a choice closed off a real alternative: it says what was
chosen, who chose it, what was rejected, and why, so the same argument is not had twice. A choice
with no alternative is not a decision and belongs as a comment beside the code instead.

Entries 1–12 were settled while planning version 0 (`docs/v0_plan.md`), in one conversation on
2026-09-26.

## 1. Pixel art, 2D, top-down

**2026-09-26 · the user · supersedes nothing** · _her size superseded by 32; the density by 79_

The game is drawn as 2D top-down pixel art on 16×16 tiles, with characters 16×24.

**Rejected:** low-poly 3D in Three.js, which is the pipeline the user's other game already has and
would have been cheaper to start.

**Why:** Stardew Valley's look is the closer match to what she loves, and pixel art reads as cozy
at phone size.

## 2. Sprites are drawn in code

**2026-09-26 · the user, on Claude's recommendation · supersedes nothing**

Every sprite is a grid of characters in a TypeScript file plus a palette of semantic keys (`s`
skin, `h` hair, `t` top…). They are baked to cached canvases at runtime. There are no image files,
except the app icons, which iOS insists on and which are generated from the same kind of grid by
`scripts/make-icons.mjs`.

**Rejected:** free CC0 asset packs (Kenney, itch.io), and a mix of packs for terrain and code for
characters.

**Why:** a palette swap makes every outfit, hair colour, furniture piece and pet recolourable for
free, and collecting is the heart of the game, so variety has to be cheap. Packs have a fixed
style, their spooky-cute coverage is patchy, and they are hard to recolour.

## 3. Spooky-cute all the time

**2026-09-26 · the user · supersedes nothing**

The whole town is Halloweentown-cozy all year: pumpkin lanterns, bats, friendly ghost and monster
neighbours, gothic-cute furniture and clothes. It is never scary. Dusky plum and moss stand in for
black, and anything inviting is lit in warm pumpkin and candle colours.

**Rejected:** cozy by day with spooky only at night, and a normal cozy town with spooky
collectibles mixed in.

**Why:** she loves Beetlejuice, The Nightmare Before Christmas and Wednesday, and a town that is
always that is the game's identity rather than a seasonal event.

## 4. The real-world clock, with the day rolling over at 5am

**2026-09-26 · the user (the clock); Claude (5am) · supersedes nothing**

Day and night, crop growth, daily resets, shop stock and critter hours follow the phone's local
clock, as in Animal Crossing. Anything that happens over time is _derived_ from stored timestamps
when it is read, never ticked while the game is closed. The "day key" rolls over at 5am local time.

**Rejected:** in-game days that you sleep to advance (Stardew); a midnight rollover.

**Why:** she'll play in short check-ins, and a real clock rewards coming back without ever
punishing time away. 5am rather than midnight is so a late-night session doesn't flip the shop
mid-play.

## 5. iPhone first: a home-screen app, autosave, and a backup code

**2026-09-26 · the user, on Claude's recommendation · supersedes nothing**

She plays on an iPhone. The game is an installable web app (manifest, `display: standalone`,
apple-touch-icon) that she adds to her Home Screen. It autosaves to `localStorage` on every
meaningful change and on `visibilitychange`/`pagehide`, asks for `navigator.storage.persist()`, and
offers a copy/paste backup code in Settings.

**Rejected:** cloud save on a small Vercel backend. It is deferred, not refused, and could be a
later version.

**Why:** Safari deletes a website's script-written storage after seven days without a visit, and a
Home Screen app is exempt. The backup code covers a lost or replaced phone with no server, no
login and nothing to run.

## 6. What version 0 contains

**2026-09-26 · the user · supersedes nothing**

Version 0 has a character creator and wardrobe, house decorating, farming, villager friendships,
critter catching with a collection book, pets, crafting, and a shop whose stock changes daily.

**Rejected:** nothing was left out of what was offered. Fishing, seasons, festivals, multiplayer
and cloud save are simply not in v0.

**Why:** these are the loops she enjoys (collecting, homemaking, friends), and each is small enough
to build in a session or two.

## 7. Personal touches

**2026-09-26 · the user · supersedes nothing**

The game includes their real pets, the user as a villager, and inside jokes and places. The details
are collected in `docs/personal_touches.md`.

**Rejected:** keeping it generic.

**Why:** it is a gift.

## 8. No game engine: a Canvas 2D renderer at a low, whole-number-scaled resolution

**2026-09-26 · Claude · supersedes nothing**

The game draws with the browser's Canvas 2D API into a small backing canvas, about 15 tiles across
the short side of the screen. That canvas is scaled up by a whole number of _device_ pixels with
smoothing off (`src/render/pixelScale.ts`).

**Rejected:** Phaser, which is a large API to learn for a tile-and-sprite game and which the
user's other project moved off; PixiJS, whose WebGL isn't needed at this sprite count; and scaling
by whole CSS pixels.

**Why:** a cozy top-down game needs tiles, sprites sorted by y, and a camera, and those take a few
hundred lines. Keeping the renderer thin also keeps the game engine-free (decision 9). Whole CSS
pixels are not whole device pixels at a devicePixelRatio of 3, and the art would shimmer.

## 9. The simulation is engine-free, and the renderer only draws it

**2026-09-26 · Claude · supersedes nothing**

`src/world/` owns the town, the player, villagers, critters and pets, and steps them in
`update(deltaMs, now)`. `src/render/` reads them and draws. There are two channels out of the
world: an `EventBus` of state for the HUD, and a list of moments (a catch, a harvest, a heart) that
`update` returns for the view and the sound.

**Rejected:** writing rules inside rendering code.

**Why:** it's the seam that made the user's MMO testable, and it lets whole days of farming,
friendship and collecting run in vitest with a fake clock.

## 10. Tap to move, with A\* on the tile grid

**2026-09-26 · Claude · supersedes nothing**

Tapping the ground walks there along an A\* path. Tapping a thing (a villager, a crop, a critter,
furniture) walks next to it and then acts on it.

**Rejected:** a virtual joystick. It could come later as an option.

**Why:** one thumb, no precision, and it's how the user's other game already plays on a phone.

## 11. Cozy rules: nothing punishes, expires or is lost

**2026-09-26 · Claude · supersedes nothing**

- Crops never wither, and watering only speeds them up.
- Friendship never decays.
- Nothing is lost for being away.
- There is no stamina bar, and catching can be retried forever.

**Rejected:** Stardew-style withering, stamina and friendship decay.

**Why:** "cozy and relaxing" is the brief, and she should never open the game to bad news.

## 12. A new private repo, deployed by Vercel

**2026-09-26 · Claude, as the plan the user approved · supersedes nothing**

The game lives in `tinyfrancer/mcfrancisville` (private). Vercel builds and deploys it from `main`,
and every PR gets a preview URL to try on her phone.

**Rejected:** a folder inside the user's MMO repo.

**Why:** the two projects share tools, not code, and a separate repo keeps each one's history,
CI and CLAUDE.md about itself.

## 13. The service worker is network first

**2026-09-26 · Claude · supersedes nothing**

`public/sw.js` fetches from the network and caches what it gets. It serves the cache only when the
network fails. It is registered in production only, and Vercel serves it with `no-cache`.

**Rejected:** cache first (the usual app-shell pattern), and no service worker at all.

**Why:** cache first serves the old build until a second launch, which is confusing when the new
thing was just announced. With no service worker, the installed app shows an error with no signal.
Network first costs nothing noticeable at this size.

## 14. Version 0 is a surprise

**2026-09-26 · the user · supersedes nothing**

She doesn't see the game until v0 is handed to her. Every question that would have been hers (her
colours, the currency's name, what goes in the starter wardrobe) is the user's to answer, and
nothing she might see (a shared link, a notification, a Home Screen icon on a shared device) should
give it away before then. The repo stays private, and the handover in phase 12 includes a first
launch that opens straight into the character creator, with no test save of the user's carried over.

**Rejected:** showing her as it grows and letting her steer it.

**Why:** it's a gift.

Entries 15–20 came from the user's answers to `docs/personal_touches.md`, on 2026-09-26.

## 15. Her likes are scattered through the game, not the theme of it

**2026-09-26 · the user · supersedes nothing**

Her favourite things (Dolly Parton, roses, bats, bracelets, squishies, pizza, blue, true crime) turn
up as things to find, catch, craft, buy and be given, among plenty of generic spooky-cute content.
Roughly one find in five is one of hers.

**Rejected:** a game built around her likes.

**Why:** the user's words: "here's your game with only things you like" might be boring. Stumbling
on them is the delight.

## 16. Every neighbour is a spooky creature, and Cody's villager is a vampire

**2026-09-26 · the user, with Claude · supersedes nothing**

All the villagers are spooky-cute creatures, including Cody's, who is a vampire drawn with Cody's
real look: long curly hair, glasses, jeans and a maroon ¾-sleeve tee.

**Rejected:** a human villager for Cody.

**Why:** the user chose a vampire if the others are creatures, and decision 3 makes them all
creatures.

## 17. Pets who have passed are gentle ghost pets

**2026-09-26 · Claude, on the user's answers · supersedes nothing**

Wybie and Elvira are adoptable as translucent, softly glowing ghost pets. They keep their real
markings and habits: Elvira's heart over one eye and her cuddling, Wybie's zoomies. They are never
sad or frightening in tone. Florence, Fibi, Dolly and Gary are adoptable as themselves.

**Rejected:** leaving them out, or remembering them with a memorial object only.

**Why:** a friendly ghost pet is at home in a spooky-cute town, and it keeps them with her.

## 18. Hair is changed at the Muse Hair Salon

**2026-09-26 · Claude · supersedes nothing**

The character creator sets hair once. After that, hair style and colour change at the Muse Hair
Salon in town, named for the salon she dreams of opening. It isn't in the wardrobe.

**Rejected:** hair as one more tab of the wardrobe.

**Why:** it gives her dream a building in v0, and it makes a visit to town part of changing her
look.

## 19. The mayor's letter is a cozy mystery that runs through the game

**2026-09-26 · the user (a mystery); Claude (its shape) · supersedes nothing**

Her first letter comes from a mayor nobody in town has seen. Clues arrive as friendship, collection
and real-date milestones are reached, and they pin to a corkboard-and-red-string furniture piece in
her house, a nod to her love of true crime and Judge Judy. v0 ships the letter, the corkboard and
the first few clues. The reveal is later work.

**Rejected:** a plain welcome letter from a known mayor.

**Why:** it's a long-running reason to come back, told in the genres she loves, and it can grow
with the game.

## 20. Special days follow the real clock

**2026-09-26 · Claude, on the user's answers · supersedes nothing**

- **04-08:** Cody's villager wishes her a happy birthday a day early, as Cody always jokes, and
  another villager corrects the date.
- **04-09:** the real birthday party.
- **06-06:** an anniversary letter and an orb gift ("forever orbs") that counts the years since 2020.

Only month-day pairs are in code. Her birth year is kept out, because the production URL is
public.

**Rejected:** nothing; this was simply offered.

**Why:** the real clock (decision 4) makes a date-keyed surprise nearly free, and these are the
days that matter.

## 21. `?gallery` ships in production

**2026-09-26 · Claude · supersedes nothing**

`?gallery` swaps the game for a scrolling page of every sprite at 4×. It is available in production
builds too, not only under `npm run dev`.

**Rejected:** a dev-only gallery.

**Why:** Vercel previews are production builds, and a real phone is where pixel art has to be
judged. The trade-off is that anything drawn is visible to whoever knows the URL. That's fine while
nothing in it is secret; revisit it before the personal-touch art (the pets, Cody's villager) lands,
if that matters.

## 22. Paths are eight-way, and never cut a corner

**2026-09-26 · Claude · supersedes nothing**

A\* steps diagonally as well as straight. A diagonal step is allowed only when both tiles it passes
between are open.

**Rejected:** four-way paths, which zig-zag across open ground; and unrestricted diagonals, which
walk through the corners of fences and houses.

**Why:** tap to move should look like walking straight to where you tapped.

## 23. The ground is drawn once, and each frame copies the visible part

**2026-09-26 · Claude · supersedes nothing**

`TownView` draws every tile of the map once, to an offscreen canvas the size of the map (480×768 for
the town). Each frame then blits the visible window of it, and draws props and the player on top,
sorted by where their feet are.

**Rejected:** drawing each visible tile every frame.

**Why:** the ground never changes, so one `drawImage` replaces a few hundred, which matters on the
cheap phones decision 8 is protecting. Anything that changes — crops, dug soil, the day/night tint
— is drawn on top rather than into the ground canvas.

## 24. Cody's vampire villager is the one who welcomes her back

**2026-09-26 · the user · supersedes nothing**

When she opens the game, Cody's vampire villager greets her with a sarcastic-but-loving line that
depends on how long she's been away. It arrives with the villager in phase 9, and phase 2's save
keeps `lastPlayedAt` so the line has something to go on.

**Rejected:** a rotating pet greeting; no greeting at all.

**Why:** the user's pick. It also puts Cody in the first thing she sees each day.

## 25. A save the game can't read is set aside, never deleted

**2026-09-26 · Claude · supersedes nothing**

If the stored save won't parse, won't migrate or doesn't have the right shape, it is copied to
`mcfrancisville:save:unreadable:<timestamp>` and the game starts fresh. If it can't be copied, it
is left where it is.

**Rejected:** the MMO's approach of deleting an unmigratable save.

**Why:** the cozy rules (decision 11) say nothing is lost, and a bug in a migration is exactly how
something would be. A set-aside save can be recovered by a later fix; a deleted one can't.

## 26. The backup is a line of text, not a file

**2026-09-26 · Claude · supersedes nothing**

Settings shows the save as a code: `MFV1-` followed by the save's JSON, deflated and in URL-safe
base64. On browsers without `CompressionStream` it is `MFV0-` followed by plain base64 JSON.
Restoring runs the code through the same migrations as a stored save, so an old code still works.
Restoring stops the autosaver and reloads, so the page's exit can't save the old town back over
the restored one.

**Rejected:** downloading and uploading a save file; cloud save (decision 5 defers it).

**Why:** a code pastes anywhere — Notes, a text to Cody — and needs no file picker. File downloads
from an iOS Home Screen app are awkward and easy to lose.

Entries 27–31 came from building phase 3, the creator and the wardrobe, on 2026-09-26.

## 27. Clothes are painted onto a body drawn in region keys

**2026-09-26 · Claude · supersedes nothing**

The paper doll's body is drawn once per facing and walk frame in keys that name body regions (`b`
torso, `a` arm, `l` leg, `f` foot…), all of which map to her skin. Most clothes are rules over
those regions ("the torso down to the hem, and the top of each arm"), so a tee, jeans or boots is
worked out for every facing and frame from the body. Only what changes the silhouette (skirts,
hair, the hat, glasses) or sits on top (prints, pendants) is drawn by hand (`src/sprites/doll.ts`).

**Rejected:** a hand-drawn grid per piece, per facing and per frame, the way phase 1's placeholder
was drawn.

**Why:** that is about twelve grids a piece, and collecting clothes is the heart of the game.
Painting keeps a new piece to a row in `src/data/outfits.ts`, and walk frames can never
disagree with the clothes on them.

## 28. A save from before the creator has no look, so the creator opens

**2026-09-26 · Claude · supersedes nothing**

The v1 → v2 migration sets `look: null`, and a save with no look opens the creator, just as a new
game does. The closet is filled with the phase 3 starters either way.

**Rejected:** giving an old save the default look, as the phase 2 handoff had planned.

**Why:** a v1 save has no name in it, and only she can type that. The only v1 saves are test
saves (decision 14), so the cost is one extra trip through the creator.

## 29. Colours are part of what she wears, not separate items

**2026-09-26 · Claude · supersedes nothing**

Each piece of clothing lists the fabrics it comes in, at least one of them a blue, and she switches
between them freely in the closet. The save stores which piece she owns by id, and what she wears as
a piece and a fabric.

**Rejected:** each colourway as its own item to find or buy.

**Why:** a palette swap is free (decision 2), and "a blue in every palette" is easiest to keep when
every piece has its colours in one row. Phase 6 can still sell pieces; it doesn't have to sell
colours.

## 30. The creator opens on a look that is already her

**2026-09-26 · Claude · supersedes nothing**

The creator's starting look is her split dye, gauges, tattoo sleeves, a Scream Dion tee, jeans,
boots and the bat pendant. She can change any of it, but all she has to do is type her name.

**Rejected:** a neutral starting look for her to build up.

**Why:** it's a gift from someone who knows her, and seeing herself on the first screen says so.

## 31. Gauges and tattoos can be changed in the closet

**2026-09-26 · Claude · supersedes nothing**

The creator sets gauges and tattoos, and so does the closet's Extras tab afterwards. Only hair is
kept for the salon (decision 18).

**Rejected:** leaving them to the creator only, which runs once.

**Why:** nothing should be fixed forever by one early tap, and she may simply want her arms bare in
a sundress.

## 32. She stands 16×32, two tiles tall

**2026-09-26 · the user · supersedes the character size in 1** · _superseded by 79_

Her paper doll is 16×32: a 12-pixel-wide head, a torso with room for two-row sleeves and a print,
and legs long enough for a skirt to end above boots. Villagers and pets are drawn to her scale.

**Rejected:** staying at 16×24, which is the Animal Crossing proportion and cheaper to draw.

**Why:** the user wanted more visibility into her styles, and clothes are the heart of the game.
The cost of changing her size grows with every cut, print and hairstyle, and every villager drawn
to her scale, so it was settled before the shop (phase 6) and villagers (phase 9) add more.

## 33. The bag has no limit

**2026-09-26 · Claude · supersedes nothing**

The bag holds any number of stacks of any size, with no weight. The sheet shows at least four rows
of five slots and adds a row whenever the last one fills, so it looks roomy without ever saying no.

**Rejected:** a fixed number of slots with a "bag full" message, and stack caps.

**Why:** a full bag means leaving something behind, and nothing she finds should ever be turned
away (decision 11). The plan's "generous slots" is kept as how it looks, not as a limit.

## 34. Time of day is a light map multiplied over the finished frame

**2026-09-26 · Claude · supersedes nothing**

Each frame is multiplied by a light map: the sky's colour for the hour (dawn pink, golden hour,
dusk, a lavender-blue night) plus warm stepped pools around lanterns, windows, jack-o'-lanterns,
moonpetals, the night's snack and her. What glows (window glass, lantern glass, carved faces) is a
palette of the sprite's own keys, baked as a layer and drawn back over the night through a layer
that everything in front of it rubs out. By day the lamps are out. `?hour=` draws the town in
another hour's light; in production it changes only the light, and in a dev build it moves the
town's clock too, so the smoke check can find the night's snack.

**Rejected:** a second, night-time palette for every sprite; a flat translucent overlay with no
lamplight; and letting `?hour=` move the clock in production.

**Why:** one light map works on every sprite, present and future, for free, and pools of lamplight
are what make a night feel cozy rather than just dark. A production `?hour=` that moved the clock
could hand out tomorrow's wood.

## 35. What she gathers comes back whole at 5am, and nothing is felled

**2026-09-26 · Claude · supersedes nothing**

A tree gives 3 wood and a rock 2 stone once a day, and a flower patch gives 2 flowers. Each
remembers the day key it was taken on, and is ready again when the key changes. Trees stay standing,
rocks show as pebbles and patches as sprouts until then. Flowers are picked by walking onto the
patch; walking through it picks nothing.

**Rejected:** chopping trees down and replanting (Animal Crossing, Stardew); respawn timers of so
many hours; picking flowers by walking through them.

**Why:** the town never looks worse for her visit (decision 11), the day key already exists
(decision 4) so nothing new ticks, and a patch picked only where she stops can't be emptied by
accident on the way somewhere else.

## 36. The late-night snack is one treat a night, somewhere in town

**2026-09-26 · Claude · supersedes nothing**

From 8pm until the day turns over at 5am, one snack waits at one of four spots (beside her door, the
top of the square, by the well, down by the pond). Which snack and which spot come from a hash of the
day key, so it is the same all night with nothing saved but whether she found it. It glows,
twinkles and sits in its own pool of light, and finding it gets a special toast.

**Rejected:** a snack always by her door; a snack chosen at random and saved; one snack per spot.

**Why:** "late-night snackies" should feel like a small treat she goes looking for
(personal_touches.md), and deriving it from the day key keeps it within decision 4's rule that
nothing is ticked or rolled while the game is closed.

## 37. Garden beds are tended from beside them, never walked on

**2026-09-26 · Claude · supersedes nothing**

Her farm is two rows of raised garden beds with a path all round. A bed is solid: tapping it walks
her to the open tile beside it, and arriving tills it, waters what's growing or picks what's ripe,
as decision 10 already said a crop would work. A tilled, empty bed opens a sheet asking which seed
to plant. She tills a bed once and it stays tilled.

**Rejected:** open soil she walks over, acting on the tile she stops on as flower patches do; and
a separate tap to open the seed sheet after tilling.

**Why:** a crop she stood on would hide her or be hidden by her, and beds two deep can always be
reached from the path. Opening the seed sheet right after tilling makes a new bed one tap, not two.

## 38. Growth is counted in mornings, and a watered day counts twice

**2026-09-26 · Claude · supersedes nothing**

A planting stores when it went in, how many days it was watered on, and the last day key it was
watered. Its growth is the number of 5am mornings since planting plus the days it was watered,
each watering counting from the next morning. A crop is ripe when its growth reaches its `days`
(2 for pumpkins and hostas, 3 or 4 for the rest), so watering every day halves the wait. Watering
is once a day and never needed, and a ripe crop waits forever.

**Rejected:** growth in real hours from the planted-at timestamp; watering as a flat bonus of
hours; a watering that counts the same day, which would ripen a pumpkin while the can was still
dripping.

**Why:** "come back tomorrow" is how the rest of the town works (decisions 4 and 35), and a
whole-day count can say exactly when something will be ripe, which every toast does.

## 39. Every harvest gives its seed back

**2026-09-26 · Claude · supersedes nothing**

Picking a crop puts the crop and one of its seed in her bag, and leaves the bed tilled and empty.
A new game (and a save from before phase 5) starts with a few of every seed: four pumpkin, two of
the rest.

**Rejected:** seeds only from the shop, which isn't built until phase 6; a daily free seed packet;
crops that regrow in place.

**Why:** she can never run out and be stuck with an empty garden (decision 11), and it needs
nothing new saved. Phase 6's shop still matters: it's where more seeds, and more beds' worth of
them, come from.

## 40. A blue rose is decided when the rose is planted

**2026-09-26 · Claude · supersedes nothing**

One rose planting in eight comes up as a blue rose instead of two pink ones, and one day in twelve
the rose bush gives a blue rose. Which is decided by a hash of the bed and the moment it was planted
(for the bush, its place and the day key), so a rose bound to be blue shows blue blooms in the bed
before she picks it. The same `rare` field on a yield could make anything else rare later.

**Rejected:** a random roll at picking time.

**Why:** nothing is rolled or ticked while the game is closed (decision 4), and seeing a blue rose
open in her own garden is the moment, better than learning of it from a toast.

Entries 41–45 came from building phase 6, Candy and the shops, on 2026-09-26.

## 41. Candy is a number in the save, not something in the bag

**2026-09-26 · Claude · supersedes nothing**

_How much a new game starts with is superseded by decision 77 (300)._

Her Candy is one whole number in the save (v5), shown in a pill in the top-left corner and at the
top of each shop's sheet. A new game starts with 100, and so does a save from before the shops.

**Rejected:** a stack of Candy in the bag, like the MMO's gold item.

**Why:** the bag holds things to look at, sell and give. Candy there would need a rule saying it
can't be sold for Candy, and it would scroll out of sight. A counter always on screen is how every
game she loves shows money.

## 42. The day's stock is dealt from pools by the day key, and never sells out

**2026-09-26 · Claude · supersedes nothing**

Each shop's shelves are rows in `src/data/shop.ts`: so many wares a day, drawn from a pool. What is on
them is a seeded shuffle of the pool, keyed by the shop, the shelf and the day key, so it's the same
all day and new at 5am with nothing saved. She can buy as many of a bag item as she likes; a piece
of clothing is bought once and then shows as hers. Cobweb Corner always has two pairs of fancy shoes
and the pop-up one, because she loves shoes.

**Rejected:** Animal Crossing's one of each thing a day, with what's left saved; stock rolled at 5am
and saved.

**Why:** deriving it keeps decision 4 (nothing is rolled or ticked while the game is closed), and a
shelf that sells out is a small "no" that the cozy rules (decision 11) don't need.

## 43. The furniture shelf waits for the house

**2026-09-26 · Claude · supersedes nothing**

Phase 6 sells seeds, clothes, squishies, records and pizza. Furniture, and the pop-up's spooky
decor, arrive with phase 7, as more shelves in `SHOPS`.

**Rejected:** selling furniture into the bag now, for the house to use later.

**Why:** phase 7 settles what a piece of furniture is (its footprint, its turns, its art at room
scale). Selling pieces first would fix that shape before the room they go in exists, and a shelf is
one row to add once it does.

## 44. The pop-up shop is in town on about four days in seven, on one of six lots

**2026-09-26 · Claude · supersedes nothing**

Spirit Halloweenie, the parody pop-up, stands on one of the map's `popUpLots` on days whose key
hashes to it (about four in seven), and on which lot is from the same hash: an empty lot, beside
the well, among the graves, overhanging the pond, and so on. While it's there it is solid, and
walking up to it opens its counter. It sells costumes and fancy shoes, and buys nothing. A save
standing on its lot starts her at her door instead.

**Rejected:** a building always in the same place; a pop-up that waits until she has visited; a
wandering position saved in the save.

**Why:** "they always pop up in random places" is the joke (personal_touches.md), and the day key
makes it free. Four days in seven keeps it a surprise without her going a week without seeing it.

## 45. Cobweb Corner pays a fixed price for anything but purse butter, and clothes stay hers

**2026-09-26 · Claude · supersedes nothing**

Every item has a value in `ITEM_VALUE`; the shop pays it at once, and sells what it stocks for
twice that. A harvest is worth about 20 a day of growing, so waiting longer pays a little more.
Purse butter is worth nothing to anyone but her, so the shop politely won't take it. Clothes have
their own prices and are never sold back.

**Rejected:** prices that change by the day (a turnip market); a shipping bin that pays overnight
(Stardew Valley); selling clothes back.

**Why:** a fixed price is easy to trust and paying at once means no waiting. Purse butter is her
joke and a gift for later (phase 9). A closet that only ever grows keeps decision 11.

Entries 46–50 came from building phase 7, her home and decorating it, on 2026-09-26.

## 46. Her home is a second scene on the town, and she walks about in it

**2026-09-26 · Claude · supersedes nothing**

`Town` knows which scene she is in (`town` or `home`). Walking up to her plum house goes in, onto a
door mat, and walking onto the mat goes back out to her front step. Indoors she walks, taps and
arrives exactly as in town, with the room's own walkability, and the save says whether she was
indoors. The room is a fixed shape in `src/data/home.ts` (a back wall three tiles tall over a floor
eleven deep), not a map in characters, and a view of its own draws it.

**Rejected:** a room as a second `MapSource` (its tiles would need the town's tile art, and nothing
in it is fixed but the chest and the mat); a decorating screen with no her in it, as a menu.

**Why:** walking into her own house and about her own room is the Animal Crossing moment, and
reusing the town's walking means a tap on a lamp walks her to the lamp for free.

## 47. Furniture stands, lies or hangs, and nothing she places can shut anything off

**2026-09-26 · Claude · supersedes nothing**

A piece is on one of three layers: the floor (solid), a rug (walked on, and stood on by floor
pieces), or the wall (three rows of it, so a house can be as full of pictures as hers is). A piece
fits if it's on its own layer, off the mat and the chest, off her, and over nothing else on that
layer, and a floor piece only if every bit of open floor can still be reached from the door and the
chest from some of it. A saved piece that no longer fits goes in the chest.

**Rejected:** free placement that can wall her in; a separate wall-decor mode; wall pieces only in a
few fixed hooks.

**Why:** the cozy rules (decision 11) mean the room can never trap her or lose something she owns,
and one rule of reachability allows every layout that isn't a trap.

## 48. Decorating is tap to pick up and tap to put down, and a piece turns by mirroring

**2026-09-26 · Claude · supersedes nothing**

While decorating, a tap on a piece picks it up (it floats in a candlelit outline), a tap elsewhere
puts it down there if it fits (choosing whichever way round covers the tapped tile), and a tap on
it again sets it down. Turning flips most pieces left to right; the pumpkin armchair has a side and
a back and turns all four ways; symmetrical pieces don't turn.

**Rejected:** dragging pieces, and drawing four sides of every piece.

**Why:** a tap is what the town already understands (the tap slop in `main.ts`), a drag under a
thumb hides the piece being dragged, and four sides of thirty pieces would be the whole phase's art
again for a difference she'd rarely see.

## 49. Furniture is bought into the chest in any number; walls and floors are owned like clothes

**2026-09-26 · Claude · supersedes nothing**

Cobweb Corner deals two floor pieces, a wall piece, a wallpaper and a flooring each day; the pop-up
deals two pieces of spooky decor, the second two-headed duck among them. Furniture can be bought
again and again, into her storage chest, and is never sold back. A wallpaper or flooring is bought
once and is hers to put up whenever she likes. The mystery corkboard isn't sold: it's hers from the
start, for the mayor's mystery (decision 19).

**Rejected:** selling furniture back; wallpaper as a stack of rolls used up when hung.

**Why:** a room of two of the same lamp is her choice to make, and nothing she owns should be spent
by using it (decision 11). Prices run from 240 to 900 Candy, a day or two of the garden.

## 50. Her house is furnished from the first day, old saves included

**2026-09-26 · the user (a house that isn't bare); Claude (what's in it) · supersedes nothing**

A new game's home has a bat-wing bed, a pumpkin armchair on a moon rug, Duckworth & Duckworth (the
two-headed duck) under their dome, four pictures and spooky things on the wall and the mystery
corkboard, with her succulents in the chest to put out herself. Save v6 gives an older save the
same house, written out in the migration.

**Rejected:** an empty house to fill; an older save arriving at an empty house.

**Why:** she keeps her real house fully decorated (personal_touches.md, "Her home"), so a bare one
wouldn't be hers, and the duck is there from day one because hers always are.

Entries 51–55 came from building phase 8, crafting, on 2026-09-27.

## 51. She makes things at a workbench in her home, hers from the first day

**2026-09-27 · Claude · supersedes nothing**

The workbench is a piece of furniture (2×1, it mirrors) standing in her room from the first day, and
walking up to it opens the craft sheet. It can be moved or put away like any piece, and it is sold
nowhere. Save v7 puts one into an older house where a new game's stands, or into the chest if she
has put something there.

**Rejected:** a workbench in town, as a prop; crafting from the bag, anywhere.

**Why:** making things at home is the Animal Crossing moment, and a piece of furniture needed
nothing new: `Town` already arrives at pieces (as at the record player), and the house already
keeps everything she owns safe.

## 52. Recipes are known or learned from cards, and making is instant

**2026-09-27 · Claude · supersedes nothing**

A recipe is a row in `src/data/recipes.ts`: what it needs from her bag and what it makes (a thing
for her bag, a piece for her chest, or her house bigger). Most bracelets, a few pieces and both
extensions are known from the start; the rest are recipe cards, one a day on Cobweb Corner's
Crafting shelf, bought once and kept like a wallpaper. Phase 9's villagers teach recipes through
`town.learn`. Making one takes what it needs and gives what it makes there and then. The save keeps
what she has learned; the starting ones are known whatever the save says, so a later build can add
one without a migration.

**Rejected:** crafting that takes time and is collected later; recipes found at random in the
town; recipes that are used up.

**Why:** waiting has no part in a cozy rule (decision 11) when a garden already asks her to wait,
and a card on a shelf is a small, clear promise of what's next.

## 53. Beads turn up in rocks and trees, and in a bead bin; bracelets are gifts

**2026-09-27 · the user (love, smiles and football); Claude (the rest) · supersedes nothing**

Seven beads, hearts, LOVE letters, smileys, a tiger-orange football, a scarlet-and-grey football,
a bat and a ghost, are found as well as the stone in about every other rock and the wood of one tree
in eight, fixed for the day like a blue rose, and two are dealt to Cobweb Corner's shelf each day.
Six bracelets are strung from them. Bracelets are items, worth a little more than their beads, for
phase 9's villagers to love as gifts.

**Rejected:** beads only from the shop; beads as a crop; bracelets she wears on the doll.

**Why:** "found beads" was the brief, and the rocks and trees are already where she finds things.
Rocks are few, so they give beads often. A worn bracelet would be one pixel on her wrist at 16×32.

## 54. Her house grows bigger in two extensions, never a second room

**2026-09-27 · Claude, from the user's wish for a bigger house · supersedes nothing**

The house has a size, 0 to 2, and each extension she builds at the workbench makes the one room
wider and deeper (13×11 floor, then 17×13, then 21×15), growing right and toward her. Every piece
stays where she put it, the chest stays in its corner, and the door mat moves to the middle of the
new front edge. The extensions cost wood and stone only: 60 and 20, then 120 and 40.

**Rejected:** a second room through a doorway; extensions bought with Candy; a bigger house built
overnight.

**Why:** one room that grows keeps decision 46 whole (one scene, one camera, one set of decorating
rules), and growing away from the wall and the chest means no placement is ever made worse (47).
Wood and stone are what she gathers every day, so building is a few days' happy work rather than
saving up.

## 55. Pieces made at the workbench are sold nowhere, and have no price

**2026-09-27 · Claude · supersedes nothing**

A stump stool, a jack-o'-lantern, a vase of roses, pressed flowers, a stone hearth, a moonflower
lamp, a candy-corn wreath, a hosta planter, a little gargoyle, a blue rose under glass and a
ghost-pepper garland can only be made. A piece without a price is one no shop sells; the corkboard
and the workbench have none either.

**Rejected:** also selling the made pieces.

**Why:** something only she can make is worth making, and it gives her crops and flowers a use
beyond selling them.

Entries 56–61 came from building phase 9, villagers and friendship, on 2026-09-27.

## 56. Her neighbours are out in town at every hour, and never asleep

**2026-09-27 · Claude · supersedes nothing**

Six villagers (Maude the ghost librarian, Rufus the werewolf florist, Wrapunzel the mummy baker,
Agatha the witch, Barty the skeleton gardener, and Cody the vampire) each have a stop for each block
of hours and amble there when the block turns, pathfinding round the pop-up and the cart. They have
no houses to go into and never sleep; on her birthday they all gather round the well. They aren't
solid, and one she's walking up to or talking to waits for her. They're drawn from the paper doll's
own parts in their own colours, with creature touches on top; Maude is a sheet. Wrapunzel's bakery,
Crumbs & Curios, stands east of the square with its museum waiting for phase 10.

**Rejected:** a house for each villager; villagers who go home to bed at night; hand-drawn sprites
for each.

**Why:** she may only ever play late at night, and a friend who is always asleep then is a friend she
can never make. Six houses would crowd the map and the art for nothing she could do in them yet.
Built from the doll, a villager is a row of colours and a few touches rather than thirty-six grids.

## 57. Friendship only grows: a talk and a gift count once a day, and nothing is ever lost

**2026-09-27 · Claude · supersedes nothing**

A heart is 100 points, up to ten hearts. The day's first talk is worth 10, the day's first gift 50
if loved, 25 if liked and 10 otherwise, and a favour 40. Nobody dislikes anything, points never go
down, and a second gift the same day is politely turned down and stays in her bag. Every bracelet is
loved by everyone (decision 53). Cody loves his burrito bowl ("chipotle is mah liiiiffeee"), purse
butter and pizza, and says "You're my orb." to a bracelet.

**Rejected:** disliked gifts and lost friendship for ignoring someone (Animal Crossing's grumpiness);
unlimited gifts a day.

**Why:** decision 11. A day's talk and gift from ten hearts is about three weeks per friend, so six
friendships are months of reasons to come back without any of them being a chore.

## 58. Rewards come by mail at three, six and ten hearts: a recipe, something to wear, and a piece

**2026-09-27 · Claude, from the plan · supersedes nothing**

A mailbox stands by her door, its flag up while a letter waits. Each villager writes at three hearts
with a recipe they teach (five recipe cards became taught: the moonflower lamp, blue rose dome,
candy-corn wreath, ghost-pepper garland and hosta planter), at six with something to wear, and at
ten with a piece for her home, all sold nowhere. Cody's three-heart letter brings the Walk the Tomb
record, the nod to the song they danced to the night they met. Letters are kept for good, and what
came with one is taken out when she first opens it. On 04-09 everyone writes, with a birthday cake;
on 06-06 Cody writes, counting the years (the orb gift is phase 12's).

**Rejected:** rewards handed over in conversation; a letter for every heart.

**Why:** a letter is a second little moment, and it keeps gifts somewhere she can read them again.
Three a friend is eighteen letters, each worth waiting for.

## 59. Favours are dealt by the day key, and are never missed

**2026-09-27 · Claude · supersedes nothing**

About a third of the villagers ask for a few of something she gathers, grows or can buy on any one
day, the same all day and different tomorrow, as the shop's stock is (decision 42). Handing it over
brings 40 points and some Candy, a little more than the things would sell for. A favour not done is
simply not asked again tomorrow.

**Rejected:** favours saved until done; favours with a deadline.

**Why:** nothing expires on her (decision 11), and a favour that waited forever would become a
to-do list. Today's asks are a suggestion, never a debt.

## 60. Cody welcomes her every time she opens the game

**2026-09-27 · the user (decision 24); Claude (its shape) · supersedes nothing**

Every time the game opens, Cody says one line with his portrait, chosen by how long she has been
away (minutes, hours, a day, a few days, a week, weeks), or the special day's line on 04-08, 04-09
and 06-06; a brand-new game gets his hello after the creator. She answers "Hi, Cody!". He calls her
babe; everyone else uses the name she typed. Now and then he farts, a little lavender puff, and her
answer is her own "You're getting on mah nerves!".

**Rejected:** a toast she might miss; a welcome only once a day.

**Why:** the user's pick (decision 24), and a sheet makes it a moment rather than a flicker. One tap
is little to ask for a hello every time.

## 61. The Moon Pie Man is a shop that turns up, not a villager

**2026-09-27 · the user (who he is); Claude (his shape) · supersedes nothing**

The Chocolate Banana Watermelon Moon Pie Man sets up his cart on one of four spots on about two days
in seven, read from the day key like the pop-up but by a hash of his own. He stands behind his
counter in dark glasses and a hat, and walking up to it opens his shop: moon pies, moon pie bites and
two of the night's snacks. He has no friendship and says almost nothing, for the mayor's mystery.

**Rejected:** a seventh villager; a peddler who wanders about.

**Why:** a mystery is better kept at arm's length, and the pop-up already showed that a shop which
turns up somewhere different is a small delight on its own.

Entries 62–66 came from building phase 10, critters and the collection book, on 2026-09-27.

## 62. Critters are things in her bag, and the Curiosity Cabinet remembers them

**2026-09-27 · Claude · supersedes nothing**

Each of the nineteen critters is also an item (`kind: 'critter'`), so a catch goes in her bag, where
it can be kept, sold at Cobweb Corner, given to a neighbour or donated. The Curiosity Cabinet keeps
the day she first caught each kind and which are on show, and neither is ever forgotten, whatever
became of the critter itself. Save v9 adds it.

**Rejected:** a separate critter collection she keeps them in; a book that only counts what she
still holds.

**Why:** the bag, selling and gifts already work for anything in it, so "donated, kept or sold" is
free. A book that forgot a critter she sold would be a small loss, and nothing is lost (decision 11).

## 63. The hour's critters are dealt from the day key onto habitats found in the map

**2026-09-27 · Claude · supersedes nothing**

Each hour, five different kinds of critter about at that hour are dealt, weighted by rarity (6, 3 and
1), onto tiles of their habitats: open ground by the lanterns, trees, pumpkins, gravestones and
flower patches, the pond's bank, and the pond's edge. The habitats are worked out from the map, and
leave out her door, the snack's spots, the flower patches themselves and every neighbour's stop. A
catch is remembered in `taken` for the rest of the hour. Every hour has at least four kinds about,
so she always finds something whenever she plays, and the luna moth and the orbs are night only.

**Rejected:** spawn timers or positions saved in the save; critters wandering about the town;
hand-placed spots for every critter.

**Why:** decision 4: nothing ticks while the game is closed, and what's out is the same all hour on
any phone. Habitats from the map mean a new lantern or tree brings its critters with it.

## 64. A catch is a walk up and a swing; only a rare critter flutters off, and only once

**2026-09-27 · Claude · supersedes nothing**

Tapping a critter walks her up beside it (or the pond's bank beside a fish) and she swings her net.
The three rare ones (the luna moth, the vampire bat and the pair of orbs) flutter off to the nearest
spot of their habitat at least two tiles away the first time, and are caught the second. A flier can
be tapped in the air above its tile too.

**Rejected:** a timing game at the swing; critters scared off by her running; a chance to miss.

**Why:** "a gentle tap to catch, retryable forever" (the plan, and decision 11). A tiny chase makes a
rare one feel rare without ever making her fail.

## 65. She has had her net from the start

**2026-09-27 · Claude · supersedes nothing**

There is no net to buy or make; she swings one whenever she walks up to a critter, and it's only
drawn mid-swing.

**Rejected:** a net sold at Cobweb Corner or made at the workbench.

**Why:** she has no watering can or axe either (decisions 35 and 37), and a tool to buy first would
be a gate in front of the thing she'd most like to do.

## 66. The museum is a sheet at Crumbs & Curios, and Wrapunzel writes as it fills

**2026-09-27 · the user (whose museum); Claude (its shape) · supersedes nothing**

Walking up to Wrapunzel's bakery opens the museum: the critters in her bag it hasn't got yet, to
donate one of each, with a label from Wrapunzel, and nineteen cases, full or waiting. At ten on show
Wrapunzel writes with a luna moth lamp, and when every case is full, with a curiosity cabinet for her
home (letters `museum:10` and `museum:19`). Wrapunzel needn't be there: she leaves a note.

**Rejected:** a museum room she walks around in; a reward for every donation.

**Why:** a second indoor scene is a lot of map and art for a place she visits to hand things over,
and a sheet shows every case at once on a phone. Two letters are milestones worth waiting for.

Entries 67–71 came from building phase 11, the pets, on 2026-09-27.

## 67. The pets are hers from the first day, all at home, and one at a time walks with her

**2026-09-27 · Claude, from the plan · supersedes nothing**

All six pets live in her home from the first day, old saves included (save v10). Walking up to one
opens its sheet, and "Come for a walk" makes it the one that follows her about town and in and out
of her door; any other that was walking goes home. In town only the walking one is about. Cody's
first hello says the babies are waiting at home.

**Rejected:** adopting them one by one, from a shelter or a letter; several pets following her at
once.

**Why:** they're their real pets, so they were always hers; a shelter would say otherwise. One at a
time keeps the town readable on a phone and gives each a turn out.

## 68. What a pet is doing is worked out as it goes, from her and the clock; only its name and its accessory are saved

**2026-09-27 · Claude · supersedes nothing**

A pet (`src/world/Pet.ts`) follows her or potters about her room, and its habits come from where she
is and stretches of the clock read through a hash: Florence naps under her blanket once she stands
still, and at home is awake only one stretch in four; Elvira curls up beside her; Dolly barks at a
neighbour who comes close and hides on her far side; Wybie runs laps with the zoomies; Fibi whines
and Gary manages a "…"; the two of them smell a little now and then. Gary is slow, and like any pet
more than ten tiles behind, he's simply beside her again. Nothing about where a pet stands is saved.

**Rejected:** saved positions and timers; a mood or needs to look after.

**Why:** decision 4 (nothing ticks while the game is closed) and decision 11 (nothing to neglect). A
pet that's always pleased to see her is the whole point.

## 69. Pets wear one thing round the neck, owned like her walls and floors

**2026-09-27 · Claude · supersedes nothing**

An accessory is a collar (plain, spiked or with a bell) or a bandana, painted over three keys in a
pet's grids: the band, a bandana's point, and a collar's spikes or bell. Once she owns one, any pet
can wear it, and several can wear the same. She starts with Fibi's pink spiked collar and three
bandanas, Dolly in the blue one; eight more are sold two a day on Cobweb Corner's "For the pets"
shelf. Florence's blanket is part of her, not an accessory.

**Rejected:** hats and other slots; accessories used up by wearing them.

**Why:** the neck is where their real ones are (personal_touches.md), and one slot drawn as keys
works on a cat, a dog and a snail without a grid per pet per accessory.

## 70. Fibi's bone turns up on most days, by the day key, in town or under the furniture

**2026-09-27 · Claude, on the user's answer · supersedes nothing**

On about five days in seven, one of Fibi's bones is lying somewhere: beside a tree, pumpkin or
gravestone in town, or, one day in three, on the floor in front of a piece of furniture at home.
Walking onto it picks it up; it can't be sold or given to a neighbour, and giving it to Fibi from
her sheet makes her day, with hearts rather than whines for the rest of it. Where it is comes from
the day key, like the snack, and finding it is remembered in `taken`; only the count of bones
brought back and the day of the last are saved.

**Rejected:** a bone in a garden bed (a tap on a bed tends it); a reward for bringing one back.

**Why:** it's her real habit, and a small errand whose reward is a happy dog is exactly the size of
thing the game is made of.

## 71. Ghost pets are see-through, float a little, and glow after dark

**2026-09-27 · Claude (decision 17's shape) · supersedes nothing**

Wybie and Elvira are drawn in their real colours at about three-quarters opacity, a couple of pixels
off the ground with a small bob, with a pale glow (blue for Wybie, green for Elvira, like the orbs)
that shows after dark. Otherwise they do everything the others do.

**Rejected:** a white, sheet-like ghost look; a glow by day too.

**Why:** their markings are what make them them, Elvira's heart above all, and a soft glow at night
is spooky-cute rather than sad.

Entries 72–77 came from building phase 12, the finishing touches, on 2026-09-27.

## 72. The inside jokes and Dolly nods are things to find in the shops, not gifts

**2026-09-27 · Claude, on the user's answers · supersedes nothing**

The Long neck Yoshi plushie, the rhinestone guitar and the butterfly frame are furniture on Cobweb
Corner's shelves, and the coat of many colours is a patchwork dress-length coat on its clothes
shelf, each dealt by the day key like everything else there. The plushie is its own long-necked
green creature, named for the saying, and Rufus mentions it once they're friends.

**Rejected:** handing them over in a letter on the first day; drawing anyone else's dinosaur.

**Why:** decision 15: stumbling on one of hers among everything else is the delight.

## 73. The mayor's mystery: two letters, six clues pinned by milestones, and no reveal yet

**2026-09-27 · Claude (decision 19's shape) · supersedes nothing**

The mayor writes once she has a name, and again a week after. Clues are pinned to her corkboard as
she reads those letters, reaches three hearts with anyone, catches five kinds of critter, buys from
the Moon Pie Man, and catches Wes lurking; each pinned clue is saved with its day (save v11), and
the corkboard sheet shows those found, a hint for each still to find, and the two suspects (Wes and
the Moon Pie Man) once a clue points at them. The clues point both ways on purpose; who the mayor is
stays open.

**Rejected:** clues as more letters only (a clue found in town belongs on the board at once); a
timed trail that could be missed.

**Why:** every clue comes from something she'd do anyway, so the mystery moves as she plays, and
nothing about it can be failed (decision 11).

## 74. Wes lurks beside a tree at the edge of the screen, a minute at a time, and is gone once she's near

**2026-09-27 · Claude, on the user's answer · supersedes nothing**

About one minute in four, Wes stands half hidden beside a tree somewhere she'd just see him on a
phone (at least five tiles off, and within the screen). Where is worked out as the minute starts,
from where she is; nothing about him is saved. Once she's within three tiles he's gone; the first
time he leaves his trench-coat button, a clue, and after that a silly line. Tapping him walks her
over.

**Rejected:** Wes as a neighbour to talk to; a Wes that runs off along a path.

**Why:** the joke is that he's always lurking and very bad at it; being glimpsed and never caught is
the whole of him until the mystery says more.

## 75. The anniversary letter is one line, and brings a new pair of forever orbs each year

**2026-09-27 · the user (the line); Claude (the orbs) · supersedes nothing**

On 06-06, Cody's letter says "I love you to the moon and back", and nothing else but "Babe" and
"Forever orbs, Cody". It encloses the forever orbs, a green and a blue orb in a glass globe that
glows after dark; walking up to it says how many years it has been since 2020. Each year's letter
brings another.

**Rejected:** counting the years in the letter itself; one orb whose number changes.

**Why:** the user asked for just that line. The orbs keep the count, and a shelf of them grows with
the marriage.

## 76. Sound is synthesised from tunes written as data, and the music hushes for a record

**2026-09-27 · Claude (decision 2, for sound) · supersedes nothing**

Every sound is Web Audio oscillators and a little noise, played from `Tune`s written as note lines
in `src/audio/`: cues for the moments `update()` returns, a patter of blips for each neighbour's
voice, a quiet music-box waltz on a loop, and an original tune per record in the style of its band
(no real melody is copied). Nothing plays until her first touch, as iOS requires. A record stops the
waltz until it ends or she goes out; records follow the Music switch. The Sounds and Music switches
belong to the phone (`localStorage`, not the save or the backup code). Walk the Tomb gets her
dancing, and since Cody never comes indoors otherwise, he comes over from next door to dance with
her for the length of it.

**Rejected:** audio files; a music track per place or hour; putting the switches in the save.

**Why:** no files keeps the build tiny and the style of the art; a phone's own quiet preference
shouldn't travel with her town to another phone.

## 77. A new game starts with 300 Candy

**2026-09-27 · Claude (the balance pass) · supersedes decision 41's amount only**

A new game starts with 300 Candy instead of 100: enough for a record, a squishy or a bandana on the
first visit to Cobweb Corner. Old saves keep what they have. Everything else in the economy stands:
a thorough day earns around 1,500 Candy (flowers and wood most of it, each bed about 20 a day of
growing), a casual one a few hundred, against 250–900 for most furniture and clothes.

**Rejected:** cheaper prices across the board; more Candy from each find.

**Why:** the first day of a gift should end with something bought, and the rest already paces at a
piece or two a day.

Entries 78–83 settled the version 0.1 plan (`docs/v0.1_plan.md`), from the user's answers on
2026-09-27.

## 78. The world grows as connected zones around a bigger town

**2026-09-27 · the user, on Claude's recommendation · supersedes nothing**

The town becomes a larger hub, joined at its edges and doors to separate areas (Whisperwood,
Lantern Shore, the castle hill and more), each its own small map with a short fade between them and
a world map to travel between places she has found. Areas can stay locked until something
happens. Neighbours are placed exactly only in her zone and follow their schedules on paper
elsewhere.

**Rejected:** one big seamless map, whose pre-drawn ground (decision 23) would take ~10 MB and
whose every system would run everywhere at once, and which makes an area hard to gate or hide;
chunk streaming, which is the most engineering of the three for a game this size.

**Why:** small zones stay cheap on her phone, gating and secrets come for free, and a new area
later is a row and a map: room to grow.

## 79. The art doubles in density: 32-pixel tiles and chibi characters at 32×48

**2026-09-27 · the user (bigger, now); Claude (the size and proportions) · supersedes the sizes in
1 and 32**

Tiles are 32×32. She, her neighbours and newcomers are 32×48 in chibi proportions: a big head with
big eyes, a small body. Buildings are 4–6 tiles wide. The redraw is staged across phases C, D, F,
G, J and L; until each part is redrawn, its old 16-pixel grid is baked at double size, so the game
always runs. Sprites stay grids in code with palette swaps (decision 2), with new helpers and a
render-to-PNG script to make bigger grids practical.

**Rejected:** keeping 16-pixel tiles and 16×32 characters with bigger buildings (Claude's first
recommendation), which the user turned down in favour of more detail now rather than a second
redraw later; 32×64 characters, which are more realistic than cute; smaller characters; zooming
out.

**Why:** the user wants more room for detail and a cuter, more stylised look, and redrawing now,
before 0.1 adds a world's worth of new art, is far cheaper than redrawing it all later.

## 80. Version 0 saves are test saves, and 0.1 starts a fresh save chain

**2026-09-27 · Claude, on the user's answer · supersedes nothing**

She hasn't played v0. So 0.1 doesn't migrate v0 saves across the re-laid, re-scaled world: a v0
save (or backup code) is set aside under `mcfrancisville:save:unreadable:*` as decision 25 says,
never deleted, and the game starts fresh. From 0.1's first save on, every change of shape is a
migration with a test again.

**Rejected:** migrating v0 positions, homes and furniture into a world whose tile size, layout and
rooms all change.

**Why:** that would cost a phase to protect saves nobody has. Setting them aside keeps decision 25:
nothing is deleted.

## 81. The day has three check-in windows: morning, afternoon and evening

**2026-09-27 · the user, on Claude's proposal · supersedes nothing**

The day key still rolls at 5am (decision 4). Within a day there are three windows, from 5am, noon
and 6pm. Gathering, the shop's specials, the noticeboard, critter spawns and small events refresh
per window, and neighbours do different things in each. Things that grow (crops) still count
mornings (decision 38).

**Rejected:** one daily refresh (v0), and hourly refreshes, which would make play feel like a chore
to keep up with.

**Why:** she plays in short check-ins, and three a day gives each one something new without asking
for more.

## 82. Passive Candy is a candy tree and an honesty stall

**2026-09-27 · the user · supersedes nothing**

A candy tree by her house fills a little each window, to be shaken when she visits. An honesty
stall at the farm sells whatever crops she leaves in it while she's away, at the shop's price.

**Rejected:** interest on saved Candy, and a daily allowance, which reward nothing she did.

**Why:** the user liked the candy tree, and saw farming as the natural passive income. Both fill
while she's away and wait for her, which is the cozy rule.

## 83. The "backend" is the codebase: no server, and structure first

**2026-09-27 · the user · supersedes nothing**

"Solid backend" means a clean, modular codebase that won't slow down or tangle as the game grows,
not a server. 0.1 has no server; phase A splits `Town` into services, and every phase ends with a
design review.

**Rejected:** a server for cloud saves or live content (decision 5 still defers it).

**Why:** the user's words: avoid spaghetti that causes slowdowns or issues down the line.

## 84. The World is services over a shared context, and callers use the services

**2026-09-27 · Claude, in phase A · supersedes nothing**

`Town` became `World`: a thin composer of services (`src/world/services/`), each built from a
`WorldContext` (clock, state bus, a signal bus between services, queued moments) and exactly the
keepers it needs. Services tell each other things by signal (`bought`, `opened`), never by
reaching into each other. The HUD, renderer and tests call the service (`world.shops.buy`), with
no forwarding methods on the World. The layout is in `docs/architecture.md`.

**Rejected:** an entity-component system (far more machinery than a game with one player and a
dozen neighbours needs, and it would hide the rules she feels in generic loops); one central store
with reducers (every change a message, which makes the simple things verbose in plain TypeScript);
keeping `Town` as a facade over the services (1,700 lines of forwarding that grows with every
feature, the spaghetti decision 83 is about).

**Why:** each feature's rules are one file with its own state, snapshot and dependencies in its
constructor, testable alone; a new feature is a new service rather than more `Town`; and the
signals keep features that react to each other (the mystery and the shops) from knowing each
other.

## 85. Movement steps at 120Hz, the camera eases by whole pixels, and paths are pulled taut

**2026-09-27 · Claude, in phase B · supersedes nothing**

The world steps at a fixed 1/120 s, whatever the frame, with no interpolation. The camera eases
after her (a focus trailing her by about 150 ms). What the view uses is her whole-pixel lead over
it, which changes one pixel at a time and only on a step where the change can't move the ground
backwards. Her paths are A\* pulled taut against a body just under half a tile either side, so she
walks any angle across open ground.

**Rejected:** a camera locked to her (the simplest cure for the shimmer, but the plan asked for
ease, and a dead stop reads as stiff); easing the camera and rounding its focus on its own, which
puts her on one screen pixel and then the next as the two round on different frames, the same
shimmer by another route; rounding her position and the lag separately, which steps the camera
back a pixel as she turns a corner; a 60Hz step with the render interpolated between steps (more
state for every moving thing, for no gain at 120 steps a second); Theta\* or a navmesh (more
machinery than a town of tiles needs; pulling the A\* path gives the same walks here).

**Why:** smoke's frame dump showed her flickering a pixel back and forth on every walk. It no
longer does, and it holds on any phone because the steps are the same length everywhere.

## 86. Old art is baked at 2× where the world draws it, and the screen fits nearest 16 tiles

**2026-09-27 · Claude, in phase C · supersedes the fit in 1 (at least 15 tiles across)**

`TILE_SIZE` is 32. Version 0's grids stay as they are, 16 pixels to a tile, and the world bakes
them twice the size (`bakeOld` in `src/render/legacy.ts`, a `scale` on `bake`), with every length
measured against them (an offset, a shadow, a light's reach) written `old(n)`. The ground and the
rooms are drawn whole at the old size and enlarged once. The HUD's icons and portraits still bake
at 1×. When a phase redraws a sprite at 32, its `bakeOld` and `old` calls go with it, so what is
left to redraw is whatever still says `old`. The screen now fits the whole device-pixel scale
that shows nearest 16 tiles across its short side, judged as a ratio, rather than the largest
that shows at least 15.

**Rejected:** marking each old grid as old in `src/sprites/` (the same grid is drawn into the
world and into the HUD at different sizes, so the scale belongs to where it's drawn, not to the
grid); drawing the whole world at 16 and enlarging the frame (no room for new art at 32); a
scale flag defaulting to 2 everywhere (the HUD would double silently); keeping "at least 15
tiles", which at 32-pixel tiles gives an iPhone SE 23 tiles across and an XR 26, all tiny.

**Why:** the game has to keep running while the art is redrawn over six phases (decision 79),
and the bridge should be easy to see and easy to take down. On a current iPhone the view is the
same as before, about 18 tiles across; the smallest and largest phones now land between 12 and
19 instead of between 15 and 26.

## 87. Every sprite is listed once in a pure catalogue, and the scale sheet stays out of the game

**2026-09-27 · Claude, in phase C · supersedes the gallery's own list**

`src/sprites/catalogue.ts` names every sprite and draws it without a canvas. The gallery, `npm run
sprite` and a test that draws everything all read it, so a new sprite is added in one place and
can't be missing from any of them. Big new art is drawn with `Sketch` (shapes, lit spheres,
bevels, outlines from a mask), and still comes out as a grid of keys and a palette (decision 2).
The scale sheet's her, Cody, house, skeleton, tree and ground are drafts in
`src/sprites/scaleSheet.ts`, shown only in the gallery: the game keeps drawing version 0's art
until phases D, F and G replace it, taking what the user liked from the sheet.

**Rejected:** the gallery keeping its own hand-written list beside a second one for the script;
rendering PNGs in a headless browser (slow, and the grids need no canvas); a PNG encoder
dependency (Node's zlib does it in thirty lines); putting the scale sheet's her into the game
straight away (phase D's job, with her poses and every outfit, and the user wants to judge the
size first).

**Why:** the art is about to be redrawn across six phases, and each needs a quick way to look
at what it drew, on the phone and off it, before it's wired in.

## 88. Her doll at 32×48 is painted onto body regions, and each layer is finished on its own

**2026-09-28 · Claude, in phase D · supersedes the 16×32 of 32 (she is 32×48, decision 79)**

The doll (`src/sprites/doll.ts`) is redrawn with `Sketch` at 32×48, after the scale sheet. Its
body is drawn in region keys finer than before: an upper arm (`a`, a short sleeve), an elbow (`e`,
a ¾ sleeve), a forearm (`w`, a long sleeve), a hand, a torso, hips, legs and feet. A cut paints
regions, never rows, so it follows the arm wherever a pose puts it. Every layer is then finished
on its own (`finish`): light on its top-left edges, shade on its bottom-right ones, and a soft
outline in its colour's darkest `ramp` tone, drawn only where it meets her own outline or the air
(so a tee draws no line across her arm), or all round for something drawn over her, like a hat.
Her poses are whole bodies facing the front (her phone, arms crossed, devil horns, a head-bang),
and a pose's arms that rise in front of her hair are a second part drawn over it. The neighbours,
Wes and the Moon Pie Man are built from the same parts; version 0's doll was kept for them in
`oldDoll.ts` only until they were redrawn in the same phase, and is gone. The pets are sketched
at 32 from round shapes. A critter gets a 24×24 sprite for the town beside its 16×16 grid, which
stays its bag icon until the HUD is redrawn (phase M).

**Rejected:** compositing all her layers and outlining the result once (the soft outline is each
layer's own colour, and palette swaps work per layer); a hand-typed grid per pose and cut (four
poses times every cut, and every new piece of clothing times them all); poses from every side (a
pose is a moment she turns to face you, and three times the art); drawing each critter at 32 and
shrinking its bag icon (the HUD's icons wait for phase M).

**Why:** the user locked in the scale sheet's look, and the paper doll's promise (decision 27), a
new piece of clothing is a row, has to survive a doll that now moves her arms.

## 89. She idles and rocks out from rules on the clock, thrilled by a signal

**2026-09-28 · Claude, in phase D · supersedes nothing**

`world.poses` (`src/world/services/Poses.ts`) keeps how long she has stood still and when she was
last thrilled; `src/systems/poses.ts` turns those into a pose. After eight seconds still she
checks her phone, then crosses her arms, taking turns with a moment's plain standing between; a
tap, a walk, a talk, a pat, decorating or a dance stops it. A rare catch (after her net comes
down), a loved gift, the first of each crop she ever picks, and opening a letter from Cody send a
`thrilled` signal, and she rocks out for 2.4 seconds on the beat. The first of each crop needs a
record, so save v13 adds `harvested` (and her face's `freckles` and `nosePiercing`, which a save
from before them doesn't have: she keeps the face she chose).

**Rejected:** reading the thrills off `update`'s moments in the World (a loved gift and an opened
letter come from the HUD, not a step, and the World would grow a rule); rocking out at every
harvest (a chore of a dance by the tenth pumpkin); idling on a timer the view keeps (rules live in
the world, decision 9).

**Why:** personal_touches.md, "Her, drawn bigger": she checks her phone or crosses her arms, and
rocks out at the big moments.

## 90. Places are rows with their ways out in their maps, and every crossing goes through Travel

**2026-09-28 · Claude, in phase E · builds on 78**

Every place is a row in `ZONES` (`src/data/zones.ts`): its name, a line and an icon for the world
map, its map, the rule that opens it, and where it sits on the map. A map's ways out are runs of
tiles at its edge (`exits` in its `MapSource`), each naming the zone beyond; walking onto one goes
through, and coming back she steps in on the tile just inside, level with where she left the other
side. A building's door is a `doors` row (the town's `homeHouse` into `home`), and she comes back
out onto the map's spawn. Her home stays code (`HomeZone`), since its room is her house's size.

`Travel` (`src/world/services/Travel.ts`) owns which place she is in, and every crossing, by the
edge, a door or the world map, goes through it: it stands her in the new place, sends a `crossed`
signal (the decorator, the record player and the pet out walking hear it), and finds the place the
first time, with a `found` moment and, for Whisperwood, a letter. The world map (🗺️) shows the
places she has found joined by their paths, a question mark down each path not yet taken, and
goes straight to any place found and open, arriving at its spawn. Each new place fades in from dark
in 320 ms, a CSS overlay under the HUD, so the renderer doesn't know about it. Each place outdoors
is drawn by an `OutdoorView` made the first time she goes there. Whisperwood and Lantern Shore
arrive as first drafts drawn from the town's tiles, 36 rows so they fill a phone; phase I redraws
them. Trees and flowers outside the town are keyed with their place (`whisperwood:prop:7,16`).

**Rejected:** exits as a legend character (it can't say where it leads, and would be a second
source of truth beside the row); an exit anywhere she steps on it mid-walk (only arriving counts,
so a path never carries her through by accident); a map that travels only between places joined to
where she is (the map is for going far without the walk); a fade that darkens before the crossing
too (it would hold her in place for a beat on every step off an edge).

**Why:** the plan's phase E, and "Where it hurts" 2: every crossing through `doorAt` and `entry`,
with a registry instead of `town | home`, so a new place is a row and a map.

## 91. A shut place opens by a rule, and once open stays open; the shore opens with their skates

**2026-09-28 · Claude, in phase E · supersedes nothing**

A place's `unlock` is data: open from the start, having something in her bag, so many hearts with
a neighbour, having been somewhere, so many kinds of critter caught, or all of several. The rules
are pure (`holds` in `src/systems/zones.ts`), checked each step, and the first time one holds the
place is opened for good in the `Atlas` (`src/world/Atlas.ts`, save v14, which also keeps the
places found), with an `opened` moment. Walking to the way into a shut place is a `shut` moment
whose toast is the hint. Lantern Shore opens with the ice skates from their first date
(personal_touches.md, "After phase D"): Cody posts them the first time she finds Whisperwood, and
the frozen creek between them is no trouble with skates on. The skates are a `keepsake`: not sold
and not given.

**Rejected:** working out "open" from the rule every time without saving it (skates sold or given
away would freeze the creek again, and decision 11 says nothing is lost); a locked gate prop (new
art for a place phase I redraws, and the frozen creek says it better); the skates as a shop find
(it's their first date; it should come from Cody).

**Why:** the plan's "unlock rules as data", so a place, a neighbour or (in phase U) the frozen pond
can wait on something happening without a new branch in the code.

## 92. Neighbours are walked only in her place, and elsewhere are simply at their stop

**2026-09-28 · Claude, in phase E · builds on 56**

A villager's stop can be in any place outdoors (`zone` on a `Stop`; Rufus picks wildflowers in
Whisperwood in the morning, and Agatha gathers herbs there after dark). Each neighbour knows the
place they're in. In the place she is in, they walk as before, and when their next stop is
somewhere else they walk to the way out toward it (`nextZoneToward`) and are gone. Anywhere else
they aren't walked at all: they're at their stop, and when their stop comes to be where she is,
they come in by the way from where they were, and walk on. While she's at home, everyone is simply
at their stop, so coming out finds the town as the clock says.

**Rejected:** walking every neighbour in every place all the time (paths across maps she can't see,
for nothing); placing them at their stops only when she arrives somewhere (she'd never see anyone
leave or come in); letting her follow a neighbour through an exit to talk (she lets them go).

**Why:** the plan's "neighbours placed exactly only in her zone and by schedule elsewhere", with
room for phase S's schedules per window and visits.

## 93. The ground is auto-tiled from each tile's neighbours, over grass, and where neighbours stand is named in the map

**2026-09-28 · Claude, in phase F · builds on 23**

The ground is redrawn at 32 (`src/sprites/terrain.ts`). Every tile is grass underneath, and any
other ground (path, water, hedge, garden bed, and the new cliff and steps) is a piece laid over it,
drawn by `Sketch` from which of its eight neighbours carry the same ground: a distance to the edge
for every pixel, with outer corners rounded, inner corners wrapped round their point, and each
kind painting from that distance (a pond's far bank a face of earth and its near one a lip, a
path's worn kerb with grass creeping over, a hedge's scalloped front). There are 47 shapes; each
shape and look is drawn once and cached, and the ground is still baked whole once per place
(decision 23). Textures that cross tiles (hedge clumps, cliff stones) repeat every 32 pixels so
tiles meet without a seam, which is why a cliff has one look. Props still drawn at 16 are listed
in `render/legacy.ts` (`propScale`), since the density belongs to where art is drawn (decision 86).

A villager's stop names a spot (`at: 'graves'`) in its place's `SPOTS` (`src/data/maps.ts`),
typed so a stop can only name a spot in the place it's in, rather than giving a tile. Re-laying the
town moved every stop; phase G moves the buildings again and phase S adds a stop per window, and
each of those is now one line in the map rather than a hunt through every schedule. Smoke finds
buildings, beds and ways out from the map for the same reason.

**Rejected:** a hand-drawn tile for each of the 47 shapes of each ground (hundreds of grids, and
a new ground is another 47); the RPG Maker quarter-tile scheme (five quarter pieces per ground,
still hand-drawn, and quarters can't carry a bank that's taller on its far side); drawing the
edges with rectangles in the renderer as v0 did (the ground's look would live in the renderer,
decision 9); spots as characters in the map's picture (too few characters left, and a spot is a
place to stand, not ground).

**Why:** the plan's "tiles redrawn with auto-tiled edges (paths, water, cliffs)", with a new
ground a function and a palette rather than a sheet of tiles, and a town that can be re-laid
without breaking its neighbours.

## 94. The town is re-laid as a 40×50 hub, and her garden moves with it in save v15

**2026-09-28 · Claude, in phase F · builds on 78**

The town grows from 30×48 to 40×50. Her house and the farm are top-left, the lantern-lit square
with the well in the middle with Cobweb Corner, the Muse and Crumbs & Curios round it, the
graveyard garden bottom-left, and a park bottom-right round the pond, with the fountain that lights
up at night in the middle and the big willow on its bank (personal_touches.md, "After phase E").
A lookout sits up a cliff at the top, reached by steps, where the way to the castle hill will open
(phase I). The main road runs east out to Whisperwood. Each building stands in room for the one
phase G draws, 4–6 tiles wide, with its door on the same tile, and the meadows west and east are
left open for the neighbours' houses. Save v15 moves the beds she tilled (and what grows in them)
onto the farm, which is the same two rows of eight a little further along, and stands her at her
door if she was in town.

**Rejected:** keeping the 30×48 town and only swapping its art (no room for bigger buildings,
the park or the lookout); a much bigger town (its ground canvas grows with its area: 40×50 at 32
pixels a tile is 7.8 MB, against 5.9 MB before; decision 78's cheap zones are where to grow);
dropping plantings the new farm doesn't have (decision 11: nothing is lost, even on a test save).

**Why:** the plan's F2, "the town re-laid as the hub, with room for the bigger buildings and
exits to the new zones".

## 95. Buildings are built from one kit of parts, in keys that mean the same in every building

**2026-09-28 · Claude, in phase G · builds on 2, 79**

Every building outdoors is drawn at 32 with `Sketch` from one kit (`src/sprites/buildings.ts`):
walls in six textures, sloped and gable roofs, windows in four shapes with their glass and glint,
doors that return where they are, awnings, sign boards and a small pixel lettering for their
names. Each part paints the same keys in every building (a wall's five tones, a roof's, the
trim's, the door's, stone, two accents, leaves, and the glass), so a building is its shape plus a
palette built from a handful of base colours, and one `WINDOWS_LIT` lights every window after
dark. `PropArt.door` records each front door's frame, and a test holds it at least 28 by 52 and
centred over a tile at the front. Her house, the shops, the pop-up, the cart and the neighbours'
houses (`houses.ts`, `shops.ts`, `neighbourHouses.ts`) are each a function of a page or so.

**Rejected:** one grid recoloured per building, as version 0 did (the plan asks for every
building its own exterior); typing each building's grid by hand (a 176×184 grid is 32,000
characters, and ten of them couldn't share a fix); a building's own keys for its own parts (every
building would need its own glow palette and outline map, and a fix to the windows would be ten).

**Why:** the plan's "every building redrawn with its own exterior (no more one grid in three
colours)", at a cost that lets phase H's interiors and phase T's newcomers' houses come from the
same kit.

## 96. Each neighbour has a house in town, shut until phase H, and Cody lives next door

**2026-09-28 · Claude, in phase G · builds on 16, 94**

Maude, Rufus, Agatha, Barty and Cody each have a house in town, drawn after its owner:
Maude's gothic library up by the lookout, Rufus's thatched log cabin and Agatha's witch-hat
cottage in the west meadow, and Barty's potting cottage and Cody's gothic manor along the road
below the cliff. Wrapunzel lives over Crumbs & Curios. Whose house is whose is a row in
`src/data/houses.ts`; walking up to one names it and finds a note on the shut door (`shut`),
since going in is phase H's. Skelly says his name the same way, and the farm sign's line joined
them in `arrivalToast` rather than as another case in `main.ts`. Cody has a house of his own, as
the game has always had him (he "hears it from next door" when she dances).

**Rejected:** houses only once phase H has insides for them (the plan draws the exteriors here,
and the town needs them to look lived in); houses in a zone of their own (a neighbourhood she
has to travel to, when the town was re-laid with meadows for them); Cody living with her (the
game's Cody is her neighbour, with his own schedule round town; the user can say otherwise).

**Why:** the plan's "each neighbour's house after its owner", ready for phase H to open.

## 97. The pots by her door bring the next plant round each time she walks up

**2026-09-28 · Claude, in phase G · builds on 11**

The two pots by her front door (personal_touches.md, "After phase F") hold one plant between
them, kept by the `Porch` and saved from v16: orange mums to start, then plum mums, succulents
and little hostas (`src/data/porch.ts`). Walking up to either pot puts the next one round in both,
with a `potted` moment. Every plant is hers from the first day.

**Rejected:** a sheet to pick from (a whole sheet for four choices; phase M's collection
component is the place for a bigger outdoor decorating choice); plants bought at a shop first
(nothing to find, for something that's just a nice touch); each pot on its own (a mismatched
pair by the door by accident, from a mistap).

**Why:** "pots she can change: the mums to start, and other potted plants she can swap in", at
the smallest size that does it; a new plant is a row and a shape.

## 98. The insides of buildings are places of their own, laid out as rows, and she comes out at the door

**2026-09-28 · Claude, in phase H · builds on 78, 90**

Every building in town has an inside: Cobweb Corner, the Muse, Crumbs & Curios, and each
neighbour's home. Each is a zone (`InteriorId`, part of `ZoneId`), a row in `ZONES`, and a room
laid out in `INTERIORS` (`src/data/interiors.ts`): its size, its paper and floor, what stands in
it, and a line she reads on coming in. The town's `doors` lead in; the mat inside the door leads
back out, and she comes out on the tile in front of that building's door (`doorStep`, from the
door's column in `PROP_FOOTPRINT`). A room is fixed: `RoomZone` walks it, and `RoomView` draws
it, sharing the walls, floor and furniture placing with her home (`render/room.ts`), whose walls
are now drawn at 32 round the old paper and boards. Going into a building is not finding a place:
buildings aren't on the world map, and being inside one counts as being in the town outside
(`outsideOf`). Her neighbours stay outdoors for now; being at home in their houses by the hour is
phase S's schedules.

**Rejected:** one scene type for every room, her home included (hers is decorated and grows, and
a building's is neither, so the one would carry both sets of rules); drawing the insides in the
town's map (the town's ground canvas would grow, and a door is how the game has always done it);
coming back out onto the map's spawn, as her home did (every building would put her at her own
door); neighbours home by the hour now (their walks through doors are a change to every schedule,
which phase S makes anyway).

**Why:** the plan's phase H, "an interior scene per building, generalised from her home's", with a
new building's inside a row and a picture.

## 99. What stands in a building for good is a fixture, drawn at 32, and the sheets open inside

**2026-09-28 · Claude, in phase H · builds on 95**

Counters, shelves, the salon chairs and mirrors, the oven, the museum's cases and a signature
piece in each home (Maude's bookshelves, Rufus's flower buckets, Agatha's great cauldron, Barty's
potting bench, Cody's pipe organ) are `FIXTURES`, not furniture: never hers, never sold, drawn at
32 from the building kit's materials (`src/sprites/interiors.ts`). A fixture either says a line or
`opens` a sheet: walking up to Cobweb Corner's counter opens the shop, her salon chair the salon,
and any of the museum's six cases (a family each) the museum. Walking up to those buildings
outside now goes in, where it used to open the sheet at the door. The cases show each critter
she has donated in a nook behind their glass. The rooms are furnished with her own furniture's
pieces as well, still drawn at 16 until phase J.

**Rejected:** fixtures as unpriced furniture (every rule and test about furniture would need a
third kind that isn't hers, and they'd be the only furniture at 32); keeping the sheets at the
doors with the insides only to look at (then nothing inside is worth walking up to).

**Why:** a shop you walk into and a counter you walk up to is how every cozy game's town works,
and it makes the insides worth visiting.

## 100. Each neighbour's home has two keepsakes she can have one like, at two and five hearts

**2026-09-28 · Claude, in phase H · builds on 58**

In each neighbour's home (Wrapunzel's in her bakery) two pieces are keepsakes: floating candles
and a wingback chair at Maude's, a bucket of roses and a paw-print rug at Rufus's, a potion shelf
and a witch-hat lamp at Agatha's, a seedling tray and a skull planter at Barty's, a cupcake tower
and a mummy teapot at Wrapunzel's, and a velvet settee and a stained-glass bat at Cody's. Walking
up to one says whose it is and that they might let her have one like it; from two hearts (the
first) and five (the second) walking up to it puts one just like it in her storage chest, once,
with a fuss. Save v17 keeps which she has been given. Cody is her husband, so his line says he's
saving one for her rather than waiting to be friends.

**Rejected:** posting them by letter at the milestones (the letters at three, six and ten hearts
already do that, and a piece seen in their home first is the point of it); selling them once a
friendship allows (paying a friend for their furniture isn't cozy); saying the hearts needed (a
friendship isn't a sum; the talk sheet shows the hearts).

**Why:** the plan's "items only friendship with them unlocks", in the houses themselves.

## 101. Her pin-up portrait in the Muse is painted from her look as it is, and the salon is black and gold

**2026-09-28 · the user (the portrait, black and gold); Claude (how) · builds on 27, 99**

The user asked for a wall painting of Seana as a pin-up girl in the Muse, with black and gold
decorations, "maybe modifiable later" (personal_touches.md, "After phase H"). The portrait is a
wall fixture (`pinUpPortrait`): a gold frame round a black-and-gold sunburst, and her painted
into it by `RoomView` from her doll in a new `pinup` pose (a hand behind her head, the other on
her hip, and a wink), in whatever she's wearing and however her hair is now. The salon's chairs,
dryers and basin are black and gold, its walls a black-and-gold damask (also sold at Cobweb
Corner, so she can have it at home), with gold candelabras either side.

**Rejected:** a fixed painting of her first look (it would stop looking like her the first time
she restyled, and "modifiable" is better met by it following her); a piece of furniture she could
move home (it's the salon's, as its advertisement; one for her home can come later as a row);
the `pinup` pose as an idle she falls into (it's for the portrait; her idles stay her own).

**Why:** her salon should have her on its wall, and a portrait that restyles with her is one she
changes by playing.

## 102. Each place outdoors deals its own critters, and a critter says where it lives

**2026-09-28 · Claude, in phase I · builds on 63**

A critter row names the places it lives (`where`): most of the town's live in one or two of the
new places too (the velvet bat in the woods and at the castle, the lily frog at the shore and in
the clearing), and nine new ones live only beyond the town, two of them in one place only (the
wishing moth in the hidden clearing, the monarch at the castle). Each place's habitats are found
from its map as the town's are (`placeHabitats`), with a new one, beside a clump of toadstools,
and each place deals its own five an hour from the day key and its name, so the woods and the
town differ at the same hour. A catch outside the town is keyed with its place, as a tree is.
`Collecting` holds every place outdoors and is asked for the critters where she is, which closes
"Where it hurts" 2 for critters. The Curiosity Cabinet says where to look, the clearing only as
"somewhere hidden in the woods". The museum's cases hold six each (three a shelf), and
Wrapunzel's last letter comes with all 28 on show; the monarch sits with the moths ("Moths and
butterflies"), so the museum still has six cases.

**Rejected:** a second `Collecting` per place (the net, the takings and the museum are one);
every critter in every place its habitat is (the new places would be the town again); a seventh
museum case for butterflies (the room was laid out for six, and one butterfly isn't a family).

**Why:** the plan's "their critters", and a reason to go to each place at each hour.

## 103. The castle opens with a key buried in a secret clearing, dug up once and for good

**2026-09-28 · Claude, in phase I · builds on 91 · the name, the user's to change**

The plan's secrets, chained: a trail of toadstools in Whisperwood leads to a gap in the thicket,
the hidden way to the hidden clearing, which is a `secret` place (the world map shows no question
mark down the way to it until she has been). In the middle of its ring of toadstools is a mound;
walking up to it digs up the castle key (`BURIED` in `src/data/buried.ts`, the `Digging` service
over a `Dug` keeper, save v18), which opens the castle hill (`unlock: { has: 'castleKey' }`), and
the gate's hint says where to look: "deep in Whisperwood where the toadstools grow in a ring".
What's dug up is remembered apart from the key, so a mound never fills back in. The castle is
Castle Mac-A-Boo, after Mac-A-Cheek, one of the two castles at the place they were married (the
venue's own name stays out of the code, as the user asked; it can be changed). Cody writes the
first time she gets there. Monarchs are everywhere up there: resting on the castle and the wedding
arch, on its gateposts, catchable in the garden, and fluttering about by day, drawn only
(`butterflies` on a map), since a cloud of them to catch would make the net the point.

**Rejected:** the castle open from the start (their wedding castle should be found, and the plan
asks for a locked gate and a buried thing); the key given by a neighbour at some hearts (a secret
she finds herself is the point of this phase); a shovel to dig with (another tool for one hole);
"dug" read from whether she has the key (a sold or given key would fill the hole back in); the
castle's inside now (its hall is better with phase U's anniversary, or when she can do something
there).

**Why:** the plan's I2, "the castle hill and a secret place", and "a hidden path, a locked gate, a
buried thing, a critter found in one place only".

## 104. A gate hangs one tile in from a way out, and stands in the way while the place is shut

**2026-09-28 · Claude, in phase I · builds on 90**

A way out can have a `gate` (the castle hill's, both ends). The gate hangs across the tiles just
inside the edge, between two posts, since nothing on a map's very edge can be seen (the camera
stops at it). While the place beyond is shut, the gate is a thing standing in the way
(`MapZone.shutGates`, a `gate` prop never written in a map): the tiles under it can't be walked
on, and walking up to it is the `shut` moment with its hint, as arriving at the frozen creek is.
Once the place opens the gate is drawn swung back against its posts, and the way is open.

**Rejected:** a gate on the edge row (only its foot would ever be seen); a gate drawn over walkable
tiles while shut (she'd seem to walk through a locked gate to be told it's locked); exits away from
the edge (every rule about ways out, landings and the tests that hold them assumes the edge).

**Why:** the plan's "a locked gate", in a way any way out can use.

## 105. Furniture is drawn in the building kit's materials, and her lamp is hers from the first day

**2026-09-28 · Claude, in phase J · builds on 95 · the lamp's place, the user's to change**

Every piece of furniture, and the walls, floors, door mat and storage chest, is redrawn at 32 the
way phase H drew the fixtures: a shape painted in the building kit's material keys and a palette of
a few base colours (`buildingPalette` with fire, `palette` in `src/sprites/furnish.ts`), finished by
`finish`'s soft outlines. The helpers every indoor thing shares (`slab`, `bevelIn`, `ball`,
`candle`, `frame`, `pot`, `column`, `bat`) live in `furnish.ts`. `slab` bevels only its own box, so
two blocks of one material stay two (the kit's `bevel` works on every pixel of a key). A wall or
floor is drawn over three tiles and folded onto one (`tile` in `src/sprites/surfaces.ts`), so a
motif across an edge repeats. The pieces the shops sell and her first day's moved to
`src/sprites/pieces.ts`, and the surfaces to `surfaces.ts`, which closes "Where it hurts" 6 for
furniture. Item icons stay at 16: they read well in the sheets.

Her floral stained-glass lamp (personal_touches.md, "After phase I") stands beside her pumpkin
armchair from the first day, as a reading lamp, and no shop sells it. Save v19's step puts it in
the storage chest of any home furnished before it, since a room already arranged has no spot kept
for it.

**Rejected:** grids typed a pixel at a time at 32 (four times the pixels of version 0's, and a
recolour would be a retype); a palette of hand-picked keys per piece (the kit's keys already mean
light, fill, shade and outline, and `finish` knows them); the lamp on Cobweb Corner's shelves (a
thing from the user should be hers, not a purchase); placing it in an old save's room (where a
piece goes is hers to decide, and any tile might be taken).

**Why:** the plan's phase J, "furniture and made-only pieces redrawn for the bigger rooms", and the
lamp the user asked for, glowing after dark like the windows.

## 106. The sheets' Apis are built in `wiring/`, and an arrival is a handler per kind of visit

**2026-09-28 · Claude, in phase K · builds on 83, 84 · open to change**

Phase K's review moved two things phase A had marked as hurting. The Api adapters and the routing
of moments to cues, sheets and toasts left `main.ts` for `src/wiring/` (`sheetApis` in `apis.ts`,
`playMoments` in `moments.ts`), a layer of its own that, like `main.ts`, may import anything:
the adapters join the world's services to `render/`'s drawing and the sound. `main.ts` keeps the
loop, the save, the views and touch. In the world, a visit carries its `kind`, and `World.arrivals`
is a table with one handler per kind, typed over every kind, so a new one fails to compile until
it says what arriving does.

**Rejected:** the Apis under `src/hud/apis/`, as phase A's note suggested (the HUD would then
import the World and the renderer at runtime, which the layers forbid it); an Api file beside each
sheet (the same problem, a dozen times); an `Arrivals` class of its own (it would need nearly every
service and her movement handed in, a second World by another name); a `Map` of handlers keyed by
string (it can't check that every kind has one).

**Why:** the plan's phase K, "fix what drifted before the second half builds on it". Phases L to R
add sheets (the collection UI, the calendar, fishing, cooking) and kinds of visit (a fishing spot,
a stove), and each would have landed in the two longest methods in the game.

## 107. The weather is the day's, from its key: rain waters the garden, and two critters wait for theirs

**2026-09-28 · Claude, in phase L · builds on 4, 11, 63 · open to change**

A day is clear, rainy or foggy, dealt from its day key (`weatherOn` in `src/systems/weather.ts`,
about three days in twenty each for rain and fog), the same all day and in every place, and always
clear on her special days. Nothing is saved: the key is the weather. `world.weather` (`Forecast`)
says what today is, and tells her once, the first time she steps outdoors on a rainy or foggy day
(kept only while the game is open, so a reload says hello again rather than nagging).

What it changes: rain waters every bed, so her can has nothing to do that day and each rainy day
since planting counts as a watering (`rainsOn` in `systems/farming.ts`); frogs and fish are
likelier in rain and orbs and moths in fog (`WEATHER_WEIGHT`, by family); and two new critters come
out only in their weather, the raindrop frog in rain and the veil moth in fog, so the museum's
cases have a third shelf and Wrapunzel's last letter comes at thirty. Outdoors, rain falls and
splashes, fog drifts, and the light is greyed a little with the lamps and windows lit at every
hour (`render/weather.ts`). `?weather=rain|fog` draws one on any day, as `?hour=` does the night.

**Rejected:** weather by the hour or the window (a day of it is easier to notice and plan round,
and phase N's windows can split it later); rain that stops her gathering or wilts anything (cozy
rules, decision 11); weather saved in the save (it would need a migration to say what the key
already says); a critter out only on one weather _and_ one hour (one that rare would be a chore);
a weather icon in the HUD (the town shows it, and the toast says it).

**Why:** the plan's phase L, "rain and fog days from the day key, which change what's out".

## 108. What moves outdoors is drawn over the baked ground, and the clutter that doesn't is baked into it

**2026-09-28 · Claude, in phase L · builds on 23, 85, 86, 93**

Everything phase L adds that moves is drawn each frame over the baked ground, only where the
camera is, and the ground is never baked again (`render/life.ts`): glints on open water and ice,
tufts of long grass on about one grass tile in four that lean as gusts cross the place, and smoke
from the chimneys a building marks with `smoke` on its art. Clutter that doesn't move is baked
into the ground once, by each place's rules (`data/clutter.ts`: fallen leaves under trees, pebbles
on paths, lily pads, twigs), placed by tile hash. Clutter that stands (bushes, stumps, logs,
benches, signposts, barrels, a hay bale, the scarecrow) is props placed by hand in the maps, solid
like any prop. The last of version 0's props were redrawn at 32 at the same time, so the bridge of
decision 86 is gone: nothing in the world is baked at 2× but item icons and the pets' bubbles,
which stay at 16 on purpose (decision 105) and go through `bakeIcon`.

**Rejected:** re-baking the ground each frame or on a timer (the town's is 1,280×1,600); animated
tiles in the terrain pieces (every tile would be drawn each frame); scattering standing clutter by
hash (it would land in doorways and on the ways she walks, and the maps' tests couldn't see it);
leaves as a prop (hundreds of drawables for something flat).

**Why:** the plan's phase L, "clutter and small details in every zone; water shimmer, chimney
smoke, swaying grass", within the frame budget: measured beside `main`, a clear day costs a few
milliseconds of draw at 4× throttle, a rainy one about 12% and a foggy one about 19%.

## 109. One sheet design, one collection, and "new" marks worked out by comparing

**2026-09-28 · Claude, in phase M · builds on 33, 106 · open to change**

Every sheet is built by `openSheet` (`src/hud/dom.ts`) the same way: a head that stays put (its
title, a line, and whatever should stay in sight: her Candy, a search box, the filters), a body
that scrolls, and a foot with what can be done and the button that closes it last. The bag, the
closet, the storage chest, the Curiosity Cabinet and the workbench are one component
(`src/hud/collection.ts`): a grid of slots or a list of rows, filter chips (only those with
something under them), an order she can change (by kind, which is the collection's own order,
new first, A to Z, most first), a search box once there are twelve or more, and a little "new"
on anything that arrived since she last looked. How she last filtered and sorted each is kept
while the game is open. Every icon is drawn at 1× and scaled by the largest whole number that
fits its box (48 for a slot, 64 for a row), so a 16-, 24-, 32- or 64-pixel grid is always whole
pixels; a critter's icon is now its 24-pixel art from the town, not the old 16-pixel grid.

What's new is `world.novelty` (`Novelty`): it keeps what was on each collection and, when one
changes, marks what wasn't there before, until she opens that collection and closes it again.
The marks are saved (save v20), so a gift that comes while the game is closed is still new when
she looks. Nothing that gives her things knows about it.

**Rejected:** a timestamp on every bag stack, closet piece and recipe (five save shapes to change
for one badge, and "newest first" would have been the only use); marks set by each service as it
gives something (a dozen places to remember, and one forgotten is a badge that never shows);
marks kept per phone like the sound switches (a restored backup would lose them); clearing a mark
as each slot scrolls into view (hard to be sure she saw it, and it flickers); a tab per shelf, as
the closet and workbench had (they don't scale past five or six, and filters can be searched).

**Why:** the plan's phase M, "one collection component (scroll, sort, filter, search, 'new'
badges) for the closet, bag, furniture storage, cabinet and recipes; one sheet design for every
HUD sheet". Sorting by colour or by favourite waits on the user's answers (questions 4 and 5).

## 110. The quick bar holds one thing, never stops her doing anything, and follows what she does

**2026-09-28 · Claude, in phase M · builds on 11, 37, 109 · open to change**

Outdoors, a bar along the bottom (`src/hud/QuickBar.ts`, through `QuickApi`) shows what she can
hold: her hands, her net, her watering can, and each seed in her bag. `world.hands` (`Hands`)
keeps what she's holding (save v20). A seed in her hand is planted straight into the next empty
bed she walks up to, tilled first if it's wild, without the seed sheet; she keeps holding it
until it runs out, then her hands are empty. Nothing needs a tool: a tap on a bed still does what
the bed needs, and a tap on a critter still swings the net. What she holds follows what she does
instead: watering picks up the can, and a swing the net, unless she's holding a seed. What she
holds is drawn in her hand at 1× (the doll's density), behind her when she faces away, and put
away while she dances, poses or swings.

**Rejected:** tools that gate their action (a tap on a bed with the net doing nothing is a
punishment for a wrong pick, decision 11); the bar indoors (nothing there uses it, and the decor
bar has the bottom); a seed held by the HUD only (a reload would drop it, and the world's rule
that plants it couldn't be tested); a fixed number of slots she arranges herself (too much to
manage for three tools and a few seeds; phase P's rows and phase Q's rod can revisit it).

**Why:** the plan's phase M, "a quick bar for what she's holding (seeds, can, net, rod)". The rod
is phase Q's, and planting a whole row from the bar is phase P's.

## 111. Three windows a day: what she gathers and the special come back each, and the rest keeps its day

**2026-09-28 · Claude, in phase N · builds on 4, 35, 42, 81 · open to change**

The windows are the morning (5am), the afternoon (noon) and the evening (6pm, until the day turns
over at 5), worked out from the clock (`windowOf`, `windowKey` in `systems/clock.ts`, the type in
`data/windows.ts`). What refreshes each window: the trees, rocks, flower patches and toadstools she
gathers (`Takings` now remembers the window a thing was taken in, `2026-09-28@morning`), Cobweb
Corner's special (a shelf dealt each window, a quarter off, its full price struck through), and
the notes on the noticeboard (decision 113). What keeps its day: the rest of the shops' stock
(what she saw in the morning is still there after lunch), the night's snack and Fibi's bone
(`onceADay`), the pop-up and the Moon Pie Man, the weather (decision 107), a neighbour's talk, gift
and favour, and the crops, which still count mornings (decision 38). The critters were already
dealt each hour, finer than a window, and stay so. A resting tree says when it's back ("More this
afternoon!"), and when a window turns while she plays she's told, once, with a soft chime (a
`window` moment); one that turned while the game was closed needs no word.

Nothing new is saved: a save from before kept bare day keys in `taken`, which are simply never
this window, so the first load after the update finds everything ready once (generous, never a
loss), and the bone, compared by its day, stays found.

**Rejected:** refreshing the whole shop each window (a thing she meant to come back for would be
gone by lunch); a window's gathering that has to be collected before the next or it's lost
(decision 11); windows at other hours, or four of them (the user settled three, decision 81);
counting crops by the window (it would make three harvests a day and unbalance Candy);
migrating old takings to window keys (a step to write for one generous reload).

**Why:** the plan's phase N, "the three windows (decision 81) and what refreshes in each".
Neighbours doing different things in each window is phase S's.

## 112. The calendar is rows with rules, worked out from the day key, and opened from the day's chip

**2026-09-28 · Claude, in phase N · builds on 4, 20, 81 · open to change**

Every day on the calendar is a row in `CALENDAR` (`data/calendar.ts`): her special days (from
`SPECIAL_DAYS`, so decision 20's month-days stay the one source), the big holidays (New Year's
Day, Valentine's, St Patrick's, Easter, the Fourth of July, Halloween, Thanksgiving, Christmas
Eve and Day, New Year's Eve) and the town's own events. Each has a rule (`When`): a fixed date,
the nth or last weekday of a month, days from Easter (the Gregorian computus), each full moon (the
day whose noon, in UTC so every phone agrees, is within half a day of full), or a weekday on a
date. `systems/calendar.ts` works out what's on any day from its key alone, so nothing is saved
and every year takes care of itself.

The holidays are only on the calendar for now; their decorations, events and dialogue are phase
U's. The town's events each do one small thing already: on **market day** (the first Saturday of
the month) Cobweb Corner puts out a market table of three extras (a shelf `on` the event); on the
night of a **full moon** the moths and orbs are three times likelier and the night is brighter
and silver outdoors (`underFullMoon`); on a **lucky Friday** (the 13th, which here is the luckiest
day there is) beads turn up four times as often.

`world.calendar` (`Calendar`) says what today is (its window, weather, what's on, and whether the
pop-up or the Moon Pie Man is in town), a month, and what's coming up. The HUD shows the day as a
chip under her Candy (the window's icon, the date, and what's on), which opens the calendar
sheet: today, a month of days to page through with what's on each marked, a tap on a day to say
what, and the next few days with something on.

**Rejected:** a 📅 corner button (the top-right row is full on a phone at home, with the decorate
button); a calendar on her wall at home only (she should see the day's window anywhere);
holidays saved or fetched (a rule per row needs neither); the pop-up's and the Moon Pie Man's
days shown ahead (they're a nice surprise on the day, and the calendar says so on it); lunar
tables (the mean synodic month is right to a day, which is all a day key can hold).

**Why:** the plan's phase N, "the calendar system (fixed and floating holidays, town events) and
its sheet". The user's answer to question 9 (a town event she'd love) can land as a row.

## 113. The noticeboard: three notes a window from three neighbours, answered from her bag

**2026-09-28 · Claude, in phase N · builds on 11, 59, 81 · open to change**

A noticeboard stands at the top of the square, beside the bench. Walking up to it opens its notes:
three each window, each from a different neighbour, dealt from `NOTICES` (`data/notices.ts`) by
the window key, some only in the windows they fit (a moth to read by in the evening). A note asks
for something she can gather, grow, catch or buy, says it in its neighbour's voice, and shows how
many she has; handing it over (`world.noticeboard.answer`) pays her Candy (30, and half again what
it would sell for) and a little friendship with whoever pinned it (15 points, through
`Neighbourhood.thank`, so a heart it crosses still posts its letter). An answered note is kept in
`Takings` as `notice:<slot>` for the window, so the save didn't change. A note she doesn't answer
is simply taken down at the end of the window: nothing is owed.

**Rejected:** folding the notes into the favours (a favour is one neighbour's, asked in a talk,
once a day; the board is the town's, several at once, per window, and a reason to cross the
square); notes that stay up until answered (the board would fill with what she can't do yet and
never change); notes that ask for things from places she hasn't opened (they'd be a list of what
she can't have); a reward item per note (Candy and a heart are enough, and the shops turn Candy
into anything).

**Why:** decision 81 lists the noticeboard among what refreshes each window, and the plan's list
has "a noticeboard of small requests that refresh each window", which no other phase builds.

## 114. Cody still greets her, and what he says is picked from the day key, the window and time away

**2026-09-28 · Claude, in phase O · builds on 24, 81, 112 · open to change**

Cody stays the one who greets her as she opens the game (decision 24); phase O varies what he
says (`greetingFor` in `systems/greetings.ts`, the lines in `data/greetings.ts`). On one of her
special days it's that day's line, every time. On the first visit of any other day, a holiday or
town event on the calendar gets its own line from him, and on a plain day about one in twelve is
**the red Tesla** (it drives across his greeting, he starts to say something, and her answer is
"Red one! 👊": she always gets him first) and about one in ten **the Pokémon reminder**, both
picked by hashing the day key. Otherwise it's his welcome back: within a quarter of an hour, later
in the same window, a new window (good morning, afternoon or evening, by the window), a few days,
a week, a fortnight. Each list is picked from by the window key, so coming and going within a
window doesn't reshuffle what he said. The greeting card also shows what her visit brought
(decision 115).

**Rejected:** a different neighbour or a pet greeting her some days (decision 24 was the user's
pick for Cody; the user's answer to question 10 can still add one); the Tesla or the reminder on
any open rather than a day's first (it would stop being a surprise); a real red Tesla rolling
through town for her to tap (marked "maybe" in the user's list; it's a later touch, and the
greeting's car is drawn so it could be reused).

**Why:** the plan's phase O, "the greeting system, with weighted variants chosen from the day key
(holiday, the red Tesla, the Pokémon reminder, Cody's usual)".

## 115. A visit is a day she opens the game; each brings a gift, and they count up, never down

**2026-09-28 · Claude, in phase O · builds on 11, 81 · open to change**

Each day key she opens the game on is one visit (`world.visits`, the `Visits` service, save v21:
the count and the last day). The first visit of the game's opening is counted by
`welcome(lastPlayedAt)`, which `main.ts` calls to greet her, so the gift is on Cody's card; a day
that turns over while she plays is counted by `check()` with a `visit` moment and a toast. Each
visit brings a gift worked out from its number alone (`giftFor` in `systems/visits.ts`): a round
of seven (Candy, seeds, a bead, Candy, a snack, seeds, Candy, the seeds and beads taking turns
round to round) and a table of milestones (a welcome treat on the first, furniture at 7, 30, 50,
100, 150, 200 and 365, squishies at 14 and 75, Candy every hundredth past the table). Candy goes
in her purse, items in her bag, furniture in her storage chest.

**Rejected:** a streak or a login calendar that resets (decision 11: a missed day is never a loss,
and the plan says "count visits, never streaks"); a gift she has to go and collect, from the
mailbox say (it would be one more thing to miss); one gift a window (three a day is too many
presents, and the tree already fills each window); clothes as milestone gifts (she may have bought
them already).

**Why:** the plan's phase O, "login gifts by visits".

## 116. The candy tree fills by windows up to a week's, and the honesty stall sells four a window

**2026-09-28 · Claude, in phase O · builds on 4, 11, 42, 81, 82 · open to change**

Decision 82's passive Candy. **The candy tree** stands in her front yard (`J`), a little round
tree on a candy-cane trunk hung with sweets. It grows 15 Candy a window since she last shook it
(`windowsBetween` in `systems/clock.ts`), up to a week of windows (21, 315 Candy), and walking up
to it shakes it all down (`world.candyTree.shake`, a `shook` moment); a tree nobody has shaken yet
holds three windows' worth, so the first shake finds something. It's drawn bare, with a few sweets
or laden, and wiggles as she shakes it. Save v21 keeps when she last shook it.

**The honesty stall** stands outside the farm gate (`EE`). Walking up to it takes the Candy in its
tin (a `stallSold` moment, what sold and for how much) and opens its sheet: what's on it, taken
back with a tap, and what she grows in her bag, put out with a tap. It takes only harvests (the
rare ones too), 24 things at most, and sells four things a window, what she left longest ago
first, at Cobweb Corner's price, worked out from when its sales were last worked out
(`settleStall` in `systems/passive.ts`), never ticked while the game is closed. It's drawn with its
crates heaped while anything is on it. Save v21 keeps its stock, what sold since she last came
by, and the tin.

**Rejected:** a tree that fills without end (a month away would be a thousand Candy, more than the
game's prices are balanced for; a week's cap still greets her back from a long trip with a laden
tree); a tree that has to be shaken each window or loses it (decision 11); a stall that sells only
while the game is closed (the windows are how everything else refreshes, and a rule on
"closed" would need the time she left); selling at more than the shop pays (the stall's gift is
that it sells while she's away, not a better price); flowers she picks wild on the stall (it's the
farm's).

**Why:** decision 82, and the plan's phase O, "the candy tree and the honesty stall". The user's
answer to question 12 (which candy, what the sign says) can change the sweets, the sign, and what
the stall takes.

## 117. CI runs once a PR is ready, not on every checkpoint push to a draft

**2026-09-29 · Claude, at the start of phase P, for the user · builds on 3 · open to change**

The repo is private, so GitHub's free plan meters its Actions minutes (2,000 a month), and every
push to a phase's PR ran three jobs (gates on Node 22 and 25, and smoke), each billed rounded up to
the minute: about eight minutes a push, 237 runs in the three days to phase O. The checkpoint rule
pushes every half hour, so most of those runs checked work that was already checked in the
container. Now a **draft PR runs nothing**. Every check (lint, format, typecheck, tests, build and
smoke with the container's Chromium) is run in the container before each push, as it always was,
and CI is the confirmation, **once the PR is marked ready** and on each push after that. Gates and
smoke are **one job** on Node 22 (one `npm ci`, one minute rounded up); Node 25 runs on a push to
`main` or by hand (`workflow_dispatch`). Vercel was already cut to `main` only (`vercel.json`).

**Rejected:** making the repo public for unlimited minutes (her personal touches are in it); a
path filter for docs-only pushes (a PR's paths are its whole diff, so it never skips mid-phase);
dropping CI on PRs altogether (the merge into `v0.1-dev` or `main` would be unchecked by anything
but the session that wrote it).

**Why:** the user, 2026-09-29: "running into issues with our free tiers of GitHub actions and
vercel deploys".

## 118. A tap on a bed looks first; the second tap does what the pop-up said

**2026-09-29 · Claude, in phase P · builds on 11, 37, 110 · open to change**

The user asked for farming that explains itself: "more information on a tap, a pop-up, and easier
planting". The first tap on a bed now does nothing to it and doesn't walk her anywhere: it puts
up a small card (`src/hud/BedCard.ts`, through `BedApi`) saying what's growing, when it will be
ripe, whether it has had a drink today and from what (her can, the rain, a sprinkler), and what a
tap will do, as its button. A second tap on the same bed, or the button, walks her up and does it.
A tap anywhere else takes it down. What the card says and what the visit does come from one rule,
`bedAction` in `systems/beds.ts`, so they can't disagree. `world.garden.looking` is the bed it's
about (the `bed` event), and `world.tendBed` walks up to do a job there.

The card sits over its bed when there's room, and otherwise (the farm is at the top of town, so
usually) docks above the quick bar, with brackets round the bed so it's clear which it means. It's
hidden until it's placed and ignores taps for 400ms, because a phone sends a tap's click after the
finger lifts and it mustn't land on a button that wasn't there. Toasts go along the bottom while
she's in the top part of the screen, so they don't cover the bed she just tended.

**Rejected:** acting on the first tap and saying what happened after (that was version 0, and it
tilled or watered before she knew it would); a long press for the card (nothing on a phone says a
long press is there); a card only once she has walked up (a walk before she knows what it's for);
skipping the card when a seed or the can is in her hand (one rule for every bed is easier to
trust than one that changes with the quick bar).

**Why:** the user's note for 0.1 (`personal_touches.md`, "Version 0.1"), and the plan's phase P,
"a tap always says what it will do before it does it".

## 119. A sprinkler stands in a bed's corner and waters that bed and every bed touching it

**2026-09-29 · Claude, in phase P · builds on 4, 11, 38 · open to change**

A sprinkler is made at the workbench from 6 stone and 3 wood, a recipe known from the start, and
is an item in her bag (a new kind, `gear`, on the Crafts shelf). Held on the quick bar, it goes in
the back corner of whichever bed she walks up to, whatever is growing there, and waters that bed
and the eight around it (`SPRINKLER_REACH`) every day from the day it went in. Three, well placed,
water all sixteen beds. Nothing ticks: the `Farm` keeps each sprinkler's bed and the day key it
went in (save v22), and growth counts a sprinkled day as it counts rain, from the next morning
(`growth` in `systems/farming.ts`), never twice with the rain or with the day she watered by hand
before fitting it. A sprinkled bed needs no can. The card on a bed with one offers to take it out,
and then each day it watered becomes a watering of that crop's own (`keepSprinkling`), so nothing
it grew is undone. A sprinkler in a bed the map no longer has goes back into her bag.

**Rejected:** a sprinkler that takes up a bed (she'd lose beds for it); one on the path (the path
round the beds is how every bed is reached, decision 37); watering from the next morning only (she
would see a thirsty bed under a sprinkler she had just put in); a sprinkler that waters on a
schedule while the game is open (decision 4); sprinklers bought rather than made (the plan says
from the workbench, and stone and wood are what she gathers most).

**Why:** the plan's phase P, "sprinklers from the workbench". Growth is unchanged (decision 38):
a sprinkler waters, it doesn't speed anything past what her can would.

## 120. With a seed in her hand, the card offers to plant the whole row

**2026-09-29 · Claude, in phase P · builds on 110, 118 · open to change**

When the seed in her hand would go into a bed, its card also offers "Plant the row (n)": the empty
beds in that bed's row either side of it, the nearest first and left before right, tilled as it
goes, as far as her seeds go (`rowToSow` in `systems/beds.ts`, a `sowedRow` moment). Only when
more than one bed would be planted. The seed stays in her hand until it runs out, as before.

**Rejected:** the whole farm at once (more than she might want of one crop); a drag along the beds
(hard to get right on a small screen, and nothing else in the game drags); watering a row with the
can (the sprinklers are for that, and a row of seedlings a day needs no can).

**Why:** the plan's phase P, "planting a row from the quick bar", and the user's "easier planting".

## 121. Fish are critters caught on a rod: a shadow, a cast, nibbles, and a bite that comes round again

**2026-09-29 · Claude, in phase Q · builds on 4, 11, 62, 102, 110 · open to change**

Every fish is still a row in `CRITTERS` (family `fish`), so her bag, the Curiosity Cabinet,
Wrapunzel's museum and the save take them unchanged, and no save version moves. What changes is
how they're caught. They are dealt into each place's water apart from the net's critters, into
slots of their own after them (`FISH_PER_HOUR`, three, and one more in the rain, which they love;
the net's critters are four an hour now, since fish no longer take their slots). In the water a
fish is only its shadow (its shape in the pond's deepest colour, a small one its 16-pixel shape)
with a ring on the water now and then so it can be found; what glows on it still glows after dark.

A tap on a shadow, with anything in her hands, walks her to the bank beside it and casts her rod
(a tool on the quick bar, from the first day, like the net). From the float landing, the fish
takes an interest in rounds (`roundOf` in `systems/fishing.ts`): a wait of one to two and a half
seconds, up to two nibbles that dip the float (two more for a rare, wary fish), then a bite, the
float under and a "!" over her head, for 1.5 seconds. A tap anywhere on the bite lands it. A tap
earlier reels in empty, the fish still there to cast to again; a bite let go is followed by
another round, forever, and she's told so once. Every round is worked out from the cast's time and
the fish's key, never rolled or ticked; walking off, or the hour turning, brings the line in.

Four new fish make nine, a full museum case: the pumpkinseed, the black catfish, the fog eel (fog
only) and ✦ the rare **blue moonfish**, after dark at Lantern Shore, told like the blue rose.
Wrapunzel's last letter comes at 34 kinds.

**Rejected:** a separate `FishId` and table (the Cabinet, museum, bag and save would each need a
second path for the same thing); netting fish as before (the plan asks for a rod); a timing bar or
a tug of war (the plan's "a forgiving catch"; tapping on the bite is the whole of it); a fish that
swims off after a miss ("retryable forever"); fish drawn whole in the water (the shadow makes
reeling one in a small surprise, and the Cabinet still says what's where); casting into empty water
(nothing would bite, and a tap on water already walks her to its edge).

**Why:** the plan's phase Q: "a rod, fish as data (windows, zones, weather, rarity), a forgiving
catch (tap on a bite, retryable forever), fish in the cabinet and museum, ✦ a rare blue fish".
Question 17 (the water creature she adores) may yet rename or redraw the rare one.

## 122. Dishes are stove recipes; eating one does a small thing until the window turns

**2026-09-29 · Claude, in phase R · builds on 4, 11, 52, 81, 110, 121 · open to change**

Cooking is crafting at another station. A dish is a `RECIPES` row with `at: 'stove'` that makes an
item of the new kind `dish`, so it's learned, sold as a card (on a Cobweb Corner shelf of its own,
the Cookbook), marked new and saved exactly as the workbench's recipes are, and the stove's sheet
is the workbench's with another title (`openStove`). Her recipe book stays on the `Workbench`
(`known`); `world.kitchen` (`Kitchen`) lists the stove's and cooks them. A need at the stove can be
**any fish, any crop or any snack** as well as a named thing (`Need` is `{ item }` or `{ any }`):
`reckon` in `systems/crafting.ts` sets the named things aside first, then takes the cheapest she has
of the kind, and what she has most of, so a rare fish goes in the pot only when it's all she has.
Her **little black stove** stands beside the workbench from the first day (an old home finds it in
its storage chest, save v23), and Wrapunzel's oven opens the same sheet (`opens: { sheet: 'stove' }`).

**Late-night snackies count:** the night's snacks go into dishes as "any snack", the midnight
snackie plate is cooked only after dark (`night` on its row, `CantMake` `'night'`), a dish cooked
after dark is told as a late-night snackie, and a snack or treat can be eaten from the bag.

Eating is a button in the bag. Each dish has one **effect**, lasting from when she ate until the
window turns (`lasts` in `systems/cooking.ts`, from a stored time, never ticked): **pep** (she walks
35% quicker, `Movement.step`'s `pace`), **bites** (the fish bite sooner and hardly nibble, fixed at
the cast) or a **lure** for a family (moth, bat, frog, orb, beetle): one of that family that lives
in the place she's in comes out on its habitat near her, one out at this hour first and then one
she hasn't caught, and is caught once (its takings key is `lure:<when she ate>`). A snack or a treat
is pep. The `Kitchen` keeps when she last ate for each effect (`kitchen` in the save); eating
another of the same kind starts it again. Every neighbour likes a dish (`reactionTo`), and each
loves one or two with a line of their own.

**Rejected:** a separate `DishId` table and sheet (the recipe book, cards, "new" marks and save
would each need a second path); cooking as a timed minigame (the plan asks for cozy, and
nothing else in the game is timed); effects that last a day or stack in strength (one window is a
check-in's worth, and nothing to plan around); a lure that brings out a critter outside its place
(the Cabinet's "where to look" would stop being true); growth or Candy boosts (decision 38 keeps
growth as it is, and a Candy effect would want balancing in phase V); dishes spoiling (decision 11).

**Why:** the plan's phase R: "a stove at home and in the bakery; recipes from crops, fish and
finds; dishes neighbours love, and ✦ small, cozy effects (a snack that lures a critter).
Late-night snackies count." Questions 19–21 (her favourite dish, her late-night snack, a kitchen
thing she'd recognise) may add a dish or redraw the stove.

## 123. Neighbours keep a weekday and a weekend, go indoors, and visit each other and her

**2026-09-29 · Claude, in phase S · builds on 56, 81, 92, 98 · open to change**

A neighbour's schedule is two lists of stops by the hour, **weekday** and **weekend** (Saturday
and Sunday by the day key, so Friday night past midnight is still Friday's), each with a stop
starting in every window. A stop can be **inside** a building (`{ inside, stand }`): at home, at
work (Maude in her library, Wrapunzel behind her counter), or at a shop (Cody among the records
at Cobweb Corner, Agatha at the Muse). Each room has `stands`, the places people stand in it, the
first for whoever keeps it, all clear of the mat and of anything she'd tap. They're drawn in
every view, and tapped and talked to indoors as outdoors. At noon at the weekend everyone is out
in town, so the square is lively.

**Visits** are dealt from the day key (`visitsOn`), a few hours in each window (9–11, 2–5, 7–10,
never at noon or across midnight): in about two windows in three one neighbour calls on another,
standing beside them wherever the host is and turned to them; and once a day, in one window,
someone **pops round to hers**, waiting just inside her door, with a line of their own for when
she finds them (`dropsBy`, once a visit). Nobody is a guest and a host at once, and there are no
visits on her birthday, when everyone is at the party. Nothing is saved: where anyone is comes
from the hour and the day key (`whereabouts` in `systems/schedules.ts`), and `Neighbourhood`
places guests after everyone else so no two share a tile.

Neighbours walk in and out through the doors she uses: to a building's door step and gone, in on
a room's mat; their paths are pulled taut with `stringPull`, as hers are. One she's talking to,
or walking up to, stops where they are (mid-stride if need be) rather than finishing the tile.

**Rejected:** neighbours asleep at home at night (decision 56's reason holds: she may only ever
play late, so everyone is always somewhere she can go and find them, and those at home are
awake); a schedule per window as three separate lists (hours already fall into windows, and the
test holds each window to a stop); visits written into the schedules (dealt by the day key, the
same pair doesn't meet at the same time every week); a guest sent to the host's own house
whether or not the host is in (a visit that finds nobody is no visit); visits to her home
announced with a toast wherever she is (she finds them, or doesn't: nothing is missed, decision
11); saving where anyone is (it's all derived).

**Why:** the plan's phase S1: "a schedule per neighbour for each window, weekdays and weekends,
visiting each other and her". Phase H gave every neighbour a house worth going into; this puts
them in it some of the time. Question 22 (a lazy weekend of theirs) may yet reshape the weekends.

## 124. Happenings, one small event a window, a puff now and then, and lines that read with any name

**2026-09-29 · Claude, in phase S · builds on 11, 111, 123 · open to change**

Her neighbours' **happenings** are rows (`src/data/happenings.ts`: who, which days, the hours,
where, a line each, and maybe a small gift once, kept in `Takings`), worked out from the day key
over their schedules and visits, and under her birthday party: Maude and Agatha's book club in
the library, Wrapunzel's midnight bake, a spell of Agatha's gone mildly wrong, Rufus howling at
the full moon from the lookout, Barty's Sunday seed swap, movie night at Cody's. Nothing about
them is saved.

The town has **one small event a window**, dealt from the window key (`smallEventOf`): about half
the time a neighbour has news (a "!" over their head until she's heard it), otherwise one of them
has lost something in town, which glints where it lies until she walks onto it and carries it
back for a little Candy and friendship. What she's carrying is saved (`errand`, save v24), so a
window turning on the way loses nothing; whether she's heard or found it is kept in `Takings`.

**Anyone can let one go**, not only Cody: a small chance on a talk, never the first of the day,
with each neighbour's own excuses (`puffs`), Cody's still the likeliest, and his keys unchanged
so his fall where they always have. The puff is drawn over whoever it is, indoors too.

**Her name reads right in every line** (the dialogue fix): `fill` tidies stray spaces, gives her
name a capital where it starts a sentence, and says "friend" when there's none; lines where a
two-word name read like one more thing on a list ("Have you eaten, Pumpkin Pie?") put her name
first or after a greeting; and `tests/data/dialogue.test.ts` renders everything she can read with
one-word, two-word, long, lower-case and empty names.

**Rejected:** small events that can be missed or expire with a cost (decision 11: a lost thing
waits, and one she's carrying stays hers to hand back); a timed event queue saved in the save
(derived from the window key instead, as the notices are); happenings as schedule stops (they
come and go by day and hour, and the schedules stay readable); a fart on the first talk of the
day (hello first); lowercasing or "correcting" the name she typed beyond the first letter of a
sentence (it's her name as she wrote it).

**Why:** the plan's phase S2: personal events, random small events, a small chance anyone farts,
and the dialogue fix with its sample-names test.

## 125. Newcomers write a month apart, move in the next day, and live on lots of their own

**2026-09-29 · Claude, in phase T · builds on 4, 11, 91, 92, 95, 98, 123 · open to change**

A newcomer is a neighbour like any other (a `VILLAGERS` row with a schedule, lines, loves,
favours, keepsakes and three rewards) that isn't in town on her first day: its row has a
`newcomer` field with its letter, where it lives, what it waits on and what it says on moving day.
Four for now: **Ollie** the postie (a human, in a red post cottage by the south road), **Nessa**
the shy lake monster who lights the lanterns (a boathouse at Lantern Shore, once she's found the
shore), **Gourdon** the pumpkin-headed carpenter (a pumpkin past the bakery, who only comes in
September to November), and **Hazel** the stargazer, Maude's pen pal (an observatory in
Whisperwood, once Maude is at three hearts).

**One a month:** thirty days after her first day, and thirty after each letter since, the first
newcomer in order who is happy to come that month and isn't waiting on anything (an `Unlock`, as a
place's) writes; one who is waiting lets the next come first. They **move in the next day**. Only
the day each wrote is saved (`newcomers`, save v25, with `since`, the day the month runs from);
who lives here, who's moving in and whether a letter is due are worked out from it
(`systems/newcomers.ts`), looked at once a day. After a long time away only one comes, and the
next a month later: they arrive one at a time, never in a crowd, and nothing is missed (decision
11).

**Lots:** each newcomer's house stands on a lot (`lots` in their place's map), open ground until
then with a "SOON" sign, "SOLD" the day their letter comes, and from moving day their house, drawn
from the building kit, with their boxes stacked by the door for the day. `Lots` makes all of it
solid like the stalls, and the door (in the map's `doors`) goes in like any other. On moving day
they stand by their door and say so first; after it they keep their hours, and pay and get
visits like everyone else (only those settled here are dealt visits: `callers`).

**Rejected:** newcomers by visit count (the plan says a month, and the calendar is the game's
clock); a date fixed per newcomer from her first day (after a long absence several would land at
once, and one waiting on a place would never come); houses written in the map and shut until
their owner comes (four empty houses on her first day, and no moment of it going up); a newcomer
who can leave (decision 11: nobody is lost); a moving van driving in (question 27 may yet ask for
one, or a welcome basket or a housewarming, as the way they arrive).

**Why:** the plan's phase T: "one newcomer a month, humans and monsters, random townsfolk for now;
some arrive only after something happens (a zone opens, a friendship, a holiday). Each with a house
spot, a schedule and a story." Questions 25–27 (a neighbour she'd love, friends or family moving
in, how an arrival should feel) may add a newcomer or change how they come.

## 126. Holidays dress the town for days either side, from the day key, and gather everyone

**2026-09-29 · Claude, in phase U · builds on 4, 11, 93, 112, 123, 124 · open to change**

Each of the eight big holidays has a **set of decorations** (`DECOR` in `data/holidays.ts`), up
for some days before it and after it: Christmas all December (to the 30th), Halloween all
October, the others a few days to a week. Christmas Eve's are Christmas's, New Year's Eve's New
Year's. Which set is up is worked out from the day key (`decorOn` in `systems/holidays.ts`), never
saved; where two could share a day (Easter can come days after St Patrick's), the nearer holiday
wins, and a holiday's own day is always its own. While a set is up, every front door in every
place wears its dressing (a wreath, a heart, a shamrock, a rosette…), garlands of bulbs or bunting
hang between the square's lamps (`GARLANDS`), and one piece stands in the square (`Decorations`, a zone
part solid like the stalls: a spooky tree, a pumpkin tower, a long harvest table…). She's told the
morning a set goes up, the first time she's out in town, and only while the game is open, like the
weather's word. The sky has fireworks on the Fourth and round New Year's midnight, and snow on
Christmas Eve and Day (`SKIES`), drawn only. **Skelly dresses up for Christmas and nothing else**
(a Santa hat and fairy lights, lit after dark): the user's "he does nothing else through the year:
he only dresses up for Christmas". **In winter the park pond freezes over** for skating, their
first date (`FROZEN`, 15 December to 15 January): its water is walked on (`MapZone.isIce`), nothing
is dealt into it to fish, and the view bakes a winter ground once, with the pond as ice.

**Events** are happenings with `on: { holiday }` (decision 124's table), and a new place for them,
`{ party: true }`: everyone round the well at their birthday-party spots. Halloween, Thanksgiving,
carols on Christmas Eve and the countdown are parties; the dip, the Valentine's tea, the jig, the
egg hunt and the fireworks picnic are a few friends at a spot or indoors. A holiday's gathering
comes before any everyday happening it meets (Halloween's party over a Friday's midnight bake).
**Dialogue**: every neighbour has a line for every holiday (`HOLIDAY_LINES`), their first on the
day after her own days' (`dayLine`); on Halloween each also hands her candy corn, once (`treat:`
in `Takings`). **Letters** come on the day (`HOLIDAY_LETTERS`, `holiday:year`): a little spooky
tree for her house from everyone at Christmas, Cody on Valentine's, the mayor at New Year.
**Easter's egg hunt**: eight eggs hidden on grass by the year (`EGG_SPOTS`), found by walking onto
them, kept for the day in `Takings` (`egg:`, once a day). No save version moves.

**Rejected:** decorations saved and put up by her (a chore, and one she'd have to take down);
props written into the maps for every holiday (eight sets of tiles that are only sometimes
solid, and a test for each); every holiday its own event system (a happening already has who,
where, when, lines and a gift); a holiday line that replaces the neighbour's usual pool all day
(once is a greeting, all day is a script); eggs that stay hidden past Easter (a hunt is a day's
fun, and nothing is lost by missing it: decision 11); Skelly in a hat for every holiday (drawn,
then taken out: the user asked for Christmas only); the pond frozen all winter, December to
February (three months of no fishing in town is too long a wait, decision 11), or skating as a
minigame (walking on the ice is the skate).

**Why:** the plan's phase U: "decorations up and down with the calendar, events and dialogue for
the big holidays… Halloween, which is every day here but gets a party… At Christmas her yard
skeleton wears a Christmas hat and is strung with lights", and personal_touches.md, "After
phase D": "the frozen pond for skating is still phase U's". Questions 28–29 (the holiday she loves
most, a decoration from their own home) may add to any of it.

## 127. The castle's hall opens with a heart key buried where the frozen creek bends

**2026-09-29 · Claude, in phase U · builds on 91, 98, 103, 104 · open to change**

Castle Mac-A-Boo gets an inside (personal_touches.md, "After phase I"): its great doors (a door in
the castle hill's map) go into **the great hall** (`castleHall`, a room like any building's), shut
until she has the **heart key** (`unlock: { has: 'hallKey' }`). The key is buried under a mound on
the bank where Whisperwood's frozen creek bends, where they'd have skated on their first date, and
the locked doors' hint says as much ("somewhere you once went skating"). The hall is set for their
anniversary: their wedding cake, a portrait of the two of them in a gilt frame (painted in from
how she and Cody look now, as her pin-up is), a music box with two dancers, and stained-glass
windows of monarchs. The first time she goes in, Cody writes (`found:castleHall`, the first room
with a letter); a room isn't on the world map, so there's no "found" toast.

**Rejected:** the key in the anniversary letter (she'd wait up to a year to go in); the key at the
castle itself (no finding in it); the hall only open on their anniversary (decision 11: nothing is
kept from her by the calendar); a second castle zone outdoors (the hall is a room).

**Why:** the user's "Castle Mac-A-Boo keeps its name, and she should be able to go inside it
eventually: a hall, say, for their anniversary", and "another hidden key: yes". Question 30 (what
she should find inside, and somewhere meaningful for the key) may yet change what's in it or
where the key is.

## 128. What she gathers is small change; Candy comes from growing, catching and her neighbours

**2026-09-29 · Claude, in phase V · builds on 35, 41, 45, 77, 82, 111 · open to change**

Phase V's balance pass measured a round of each place (every tree, rock and flower patch she can
reach, once a window) against the shops' prices. Gathering paid about 16 Candy a tap: a round of
the town, a couple of minutes' walking, was worth 740 (more than any outfit), and a round of
Whisperwood's 175 trees nearly 2,900, so every price in the game was a few minutes away and the
candy tree, the notes, favours and visit gifts were rounding errors beside a forest. The sprinkler
was also worth less than the stone and wood it's made of.

So **raw finds are small change**: wood 2, stone 3, wildflowers, toadstools and milkweed 4, and
the rose bush a rose a window (a bed's harvest takes four days, and the castle's five bushes paid
like twenty beds). That's about 8 Candy a tap everywhere, so a place with more trees is only more
walking. A round of the town is now about 390 (between a squishy and an outfit), a day of three
rounds and the candy tree buys the dearest thing in the shops, and Candy comes mostly from what
takes care: growing (unchanged, about 20 a day a bed), catching, cooking, and her neighbours'
notes and favours, which pay on top of what she hands over. Prices are unchanged. Starting Candy
stays 300 (decision 77).

`tests/data/economy.test.ts` holds the shape, not the numbers: nothing sold is free, nothing
made is worth less than what went in or can be bought, made and sold at a profit, a note or a
favour pays more than it takes, every tap pays about the same in every place, a round of the town
sits between a squishy and twice the cheapest outfit, and the dearest thing is within a day.

**Rejected:** raising prices instead (every shelf re-priced, and the candy tree and gifts, sized
against prices, shrink with them); fewer trees that shake in the wilds (a forest where only some
trees give is a rule she'd have to learn); a daily cap on what the shops buy (a limit is a
punishment, decision 11).

**Why:** the plan's phase V ("a balance pass: Candy, prices, rewards, windows"). Question 33
(saving up for something big, or buying on a whim) is still to be answered: the knobs are
`ITEM_VALUE` and `PROP_YIELDS`, and the test's bands say what moving them does.

## 129. A whim buyer finds a treat on a short visit, and never everything at once

**2026-09-29 · the user, answering question 33; Claude, after phase V · builds on 82, 128 · open to change**

The user: "She's a whim buyer. But she shouldn't just get everything immediately. But not so slow
she doesn't enjoy it." Decision 128's balance already keeps her from everything at once (a round
of the town is about 390 Candy; the dearest pieces take a day), so it stays, and the candy tree
grows a little more (20 a window, from 15), so a short visit once a day finds a handful waiting.
`tests/data/economy.test.ts` now holds both halves: half a round of the town, a day on the tree and
a visit's Candy buy the cheapest outfit, and the dearest piece in the shops costs more than a whole
round and the tree.

**Rejected:** prices cut for a whim buyer (she'd have everything in a week, and the shelves are
the only thing that turns over); a daily allowance (Candy for opening the game, not for playing it).

## 130. A title screen every time, and his dedication to her after it the first time

**2026-09-29 · the user, answering question 31 · builds on 24, 114 · open to change**

The user: "I want a title screen, and then I greet her and say 'to my beautiful perfect angel baby
wife, who is my whole world.'" The game opens on its title every time (`src/hud/TitleScreen.ts`):
McFrancisVille over her plum house, Skelly and the candy tree, cut from the town and drawn as it
lays out with her at her door (`src/render/title.ts`), and "Tap to begin". The first time, his
words follow on a card of their own, signed "Love, Cody", with a heart for her answer (`DEDICATION`
in `src/data/greetings.ts`); after that they're written on the title, so he greets her every
time. Whether she has seen the card is kept per phone (`mcfrancisville:dedicationSeen`), like the
install hint: a new phone shows him saying it again, which is no hardship. Then the creator or
Cody's welcome, as before. A dev build's `?skiptitle` goes straight in (smoke's reloads).

**Rejected:** the card every time (three taps to get in, and his words would become a hurdle);
the card only once and never again (he asked to greet her, and the title keeps doing it); the
dedication in the save (a save version for one flag she can't lose anything by).

## 131. Tall hats get room above her; what she holds is drawn at the world's size, in her fist

**2026-09-29 · Claude, from the user's notes after phase V · builds on 79, 88, 110 · open to change**

Her hair reaches the top row of her 32×48, so the witch hat was squashed into it (its point cut
off, her hair bulging round the cone). A tall hat now has `HAT_ROOM` (12) rows above her: every
layer of her is lifted by blank rows (`raised` in `src/sprites/doll.ts`), so her feet stay put and
whatever places her by her feet needs nothing; her hand, the portraits, the closet's close-up, a
neighbour's bubble and the HUD's preview measure from her body instead of the picture's top.

What she holds was a 16-pixel icon beside a hand that hung empty. The net and rod are now drawn at
the world's size (`HELD_ART` in `src/sprites/tools.ts`), a seed is a packet the size of her fist
(`HELD_PACKET`), and her own fist, a patch of her picture, is drawn again over the handle
(`fist` on a drawable's `held`), so it runs through her hand. The quick bar keeps the icons.

**Rejected:** a taller doll for everyone (every offset in the game, for one hat); a gripping hand
drawn into the doll (a pose per tool and facing, when re-drawing her own fist does it); the tools
doubled from their icons (a watering can as wide as she is).

## 132. 0.2 lands as small sessions on `v0.2-dev`, fixes first, releases to `main` at the user's word

**2026-09-29 · the user · builds on 83, 117**

Version 0.2 is planned as sessions that each fit one context window and end with a green PR into
`v0.2-dev` (`docs/v0.2_plan.md`). Fixes and the "is it fun" rebalance come first (she's playing
now), then October's festival, then new content, but the sessions are small enough that the order
is a preference: nothing is cut for running out. `main` gets a release only when the user says so
(Vercel deployments are limited); the repo is public now, so CI runs on drafts again.

**Rejected:** phases the size of 0.1's (a session that can't finish loses its context); merging
each session to `main` (a deployment each).

**Why:** the user: "an iterative approach, so we shouldn't run out if the sessions are small
enough."

## 133. October is a festival that unfolds week by week

**2026-09-29 · the user · builds on 111, 126**

The town already dresses for Halloween for the 30 days before it (decision 126), but nothing says
so and there's nothing to do. October becomes the Halloween Festival: the calendar shows it as an
event that spans the month, with a countdown, and each week of October opens something new (trick
or treat, costumes, a pumpkin patch, a story in chapters, the finale on the 31st). Each week is a
session, so they can land while October is on; whatever's left lands next year by the calendar.

**Rejected:** one big Halloween day (it's every day here, and a month is what the user asked
for); everything landing on 1 October (it can't, and unfolding is better anyway).

**Why:** the user: "all of October should be an in-game Halloween event"; "are there any special
events we can add, or something on the calendar to know it's Halloween?"

## 134. Fun is both the hunt and the checklist

**2026-09-29 · the user · builds on 62, 102**

She had half the Cabinet in under an hour. Critters get four tiers with real odds, a season and
their places, so the last of them takes the year (the hunt); and finishing a shelf or a museum
wing earns something (the checklist). Both, because the user said both.

**Rejected:** rarity alone (a finished Cabinet is still finished); rewards alone (a Cabinet that
fills in an hour has nothing to reward).

## 135. The UI is a frame: bars top and bottom, the world between, every sheet redesigned

**2026-09-29 · the user · builds on 109**

Fixed bars top and bottom with the world's viewport between them, never under them, so the edges
of a place (the way above the farm, the clearing's gap) are always reachable. Every sheet is
redesigned to one frame for a game that will keep growing, and nothing 0.1 could do is lost (a
smoke check per sheet). A relationships sheet is new.

**Rejected:** overlays that stay as they are (they cover the edges: the user's "getting above the
plants" and "the mushroom circle is impossible"); a redesign that drops a sheet.

**Why:** the user: "total redesign, but we don't want to lose anything"; "UI always present on top
and bottom, gameplay always interactive."

## 136. Sitting is just sitting, and the piano plays a tune

**2026-09-29 · the user**

Walking up to a seat sits her down and the next tap stands her up; nothing else happens. A piano
plays one of a few tunes when she walks up to it. Furniture that does a small thing on arrival is
a `plays` on its row.

**Rejected:** sitting that passes time or opens a menu; a playable keyboard.

## 137. The new neighbour is Boothoven, and the new place is the Hollow Fairground

**2026-09-29 · Claude, at the user's "your call" · open to change**

The town has no music maker, and 0.2 adds a piano, the fountain's tune and music for every place:
so the newcomer is Boothoven, a ghostly composer who moves in with a grand piano, teaches it,
and plays a duet with her at the hall on their anniversary. The new place answers "more to do"
rather than "more to walk": the Hollow Fairground beyond the graveyard, a stage and a ring of
stalls where the calendar's events happen and there's always a game, an activities table so the
next stall is a row.

**Rejected:** another wild place (there are three; what's missing is somewhere things happen);
a villager without a job the town lacks.

## 138. The ground is baked in chunks, lazily, and let go of when she leaves a place

**2026-09-30 · Claude · supersedes 23's one canvas, keeps its "copy, don't redraw"**

The ground of a place outdoors is baked in 8×8-tile chunks (256×256 pixels), each the first time
the camera reaches it, and a frame copies only the chunks under the view (`render/ground.ts`,
`render/chunks.ts`). A chunk is baked with a one-tile ring of its neighbours' tiles and every
prop's shadow, so it comes out pixel for pixel as the whole map would and there's no seam
(smoke's `ground` section counts the pixels that differ from a whole bake: none). When the
tiles change (the pond freezing over or thawing), only the chunks a changed tile reaches are
baked again; when she leaves a place, its view rests and lets every chunk go, to be baked again
as she comes back, behind the fade in from dark.

**Rejected:** one canvas per place kept for good (the town's 7.8 MB, a second one frozen over, and
every place she has been: about 23 MB across five, and a bigger place would make it worse); an
LRU cap on the chunks of the place she's in (on her phone the view covers most of the town at
once, so a cap would thrash; letting go on leaving is where the memory is); re-baking the whole
ground for the frozen pond (a corner of it changes).

**Why:** the fairground is coming (decision 137), and `docs/architecture.md`'s first "where it
hurts" was the one canvas. A chunk bakes in about a millisecond and a place's worth in a few
dozen, so baking as she goes costs nothing she can see.

## 139. The world's wiring is a base class of its parts; CI runs on every PR again

**2026-09-30 · Claude, in session A2 of 0.2 · supersedes 117 · open to change**

`src/world/build.ts` holds `WorldParts`: every keeper, zone and service as a field, the
constructor that makes and wires them (in the order that matters, unchanged from 0.1), the
options a world is made from (`WorldOptions`, `fromSave`) and what of it is saved (`save()`).
`World` extends it with what she does in it: a tap, a walk, an arrival and the step. The one
thing the parts call back into is `forget()`, which drops the walk she was on when she crosses
somewhere or starts decorating. Callers are unchanged (`world.shops`, `fromSave` from
`World.ts`). `World.ts` went from 884 lines to under 400.

**Rejected:** a builder function returning the parts, merged onto the class with
`Object.assign` and a same-named interface (typescript-eslint's recommended rules forbid the
merge, for good reason: nothing would check that every part is made); callers reaching the parts
through `world.parts.shops` (every caller and test would change for no gain); a function per
area (people, places, home), as `docs/architecture.md` weighed at 0.1's end (the forward reads
between areas, `Travel` before the zones' gates and `Neighbourhood` for the small events' thanks,
would cross the functions).

**CI:** the repo is public since 2026-09-29, so its Actions minutes aren't metered, and decision
117's reason is gone. Every PR, draft or ready, runs gates and smoke on Node 22 and the gates on
Node 25 on each push; both jobs also run on a push to `main` and by hand. The container still runs
the whole suite, smoke included, before every push.

**Saves:** 0.2 begins at v25, where 0.1 ended, with no bump; `migrations.ts` says so, and a test
holds a step from every version 0.1 made to today's, since her phone has 0.1's saves.

## 140. Ice needs her skates; toasts last as long as they take to read; puffs from a stirred hash

**2026-09-30 · Claude, in session B1 of 0.2 · open to change**

**Ice:** the frozen creek (and the pond, frozen over in winter) is walked by her only with her
skates in her bag, so the way on to Lantern Shore reads the same as the rule that opens it. It's
her ground, not the zone's: `MapZone.slippery` says what's ice, `World.canWalk` is the ground as
she can walk it, and `Movement.walkTo` takes any `Ground`. Neighbours and pets still cross the
ice, since their paths (Nessa to the shore) mustn't depend on what's in her bag. A tap on ice
without skates walks her to the nearest bank of that stretch (`banksOf`, `src/systems/ice.ts`),
where she steps out and slides straight back facing it (`Movement.slip`), with a `slipped`
moment. Lantern Shore's unlock stays `{ has: 'iceSkates' }`, and nothing shuts it again
(decision 11): without skates she can always leave by the world map. **Rejected:** ice solid
until she has skates, with the shut place's toast at the edge (no slip, and a tap on the ice would
do nothing at all); a walk onto the ice that ends where she tapped and then slides her back the
whole way (a long walk on ice she can't walk on).

**Toasts:** a toast stays a second plus sixty milliseconds a letter (about 200 words a minute),
never under three seconds nor over twelve, and a tap on it sends it off. Only a tap on the toast
itself: a tap on the world is a walk, and shouldn't also throw away what she's reading. The shown
toast takes pointer events, so the tap doesn't walk her too; smoke's `tapTile` taps through the
world where a toast covers the tile, as she'd wait or send it off first.

**Puffs:** FNV-1a's low bits depend only on each letter's low bits, so `hashString(key) % 4` over
keys that count up repeats with the digits: Cody puffed on exactly every fourth talk.
`hashMixed` (FNV-1a with murmur3's finish) deals the talk puffs, their lines and the idle puffs.
The rest of the game's deals keep `hashString`, since changing it would reshuffle every shelf,
critter and forecast on the day she updates; a new deal over keys that count up, taken `%` an
even number, should use `hashMixed`.

**Mounds:** a seed or sprout's mound sits in the middle of the bed's furrows, a grown crop's on
the last furrow, and a test holds every mound inside the soil.

## 141. Every outfit says what it is; a few come in their one colour only; gifts say what they are

**2026-09-30 · Claude, in session B2 of 0.2 · open to change**

**Descriptions:** every `OUTFITS` row has a `description`, which the shop shows (followed by
"Comes in rose, blue or cream." when it recolours) and the closet's foot shows under the name of
the piece she last picked, over its swatches. It says what the piece is and never its colour,
unless it only has one. "Comes in N colours, blue among them" is gone.

**Fixed pieces:** `fixed: true` on a row means it comes in its one fabric, and a test holds
`fixed` exactly when there's one. `recolours(id)` is the one rule the shop and the closet read;
the creator never offered colours. Fixed: the Tigers jersey (Bengals orange, the 49 in white and
black), the scarlet-and-grey jersey (team colours) and Cody's maroon tee (it matches his, and has
the colour in its name). Every piece that recolours still comes in a blue. A saved look wearing a
fixed piece in another colour is put back in its own by `repairLook`, which already falls back to
a row's first fabric, so there's no save change. **Rejected:** fixing the band tees too, as the
plan's line suggested ("the band tees' prints"): their prints were always drawn in their own
colours over any fabric, so it's only the tee that changes, as a real band tee comes in a few;
and she starts in Scream Dion in blue.

**The hand:** "Empty hands. Tap a bed and it gets what it needs: digging, watering or picking."
The old line's "a seed asks which" meant the seed card, and read as if a seed would talk.

**Wes:** the lines when he's gone again say what she sees (a tree, a beetle, the tip of a hat)
rather than a "Wes-shaped gap".

**Gifts:** a piece a neighbour gives her says what it is, not who it's from (the luna moth lamp,
the forever orbs, the telescope…); who gives what is for the neighbours' page (U3). A
description may still name someone when that's what the thing is (Cody's matching tee, the
portrait of Cody, Agatha's spare broom). The dialogue test reads every description (items,
outfits, furniture, accessories, critters, tools) as whole sentences, with no colour counts, and
none of what anyone gives her saying "from" or "by" a neighbour.

## 142. What's new is the mayor's typed notes, the newest only, once per phone, never to a new town

**2026-09-30 · Claude, in session B3 of 0.2 · open to change**

**The notes:** a `NOTES` row per version in `src/data/patchNotes.ts`, oldest first and only
added to, three to five lines and a P.S., typed by the mayor (nobody has met them, and their
letters already say how busy they are). The newest row _is_ the version on her phone
(`currentVersion` in `src/systems/patchNotes.ts`), so there's no second version number to keep
in step: a release to `main` adds its row, or finishes the newest one if it hasn't gone out yet.
`package.json`'s version stays as it is.

**When:** after the title (and the dedication), before Cody's hello, the first time she opens a
version: `notesToShow(lastSeen, hasTown)`. Only the newest row: a phone that skipped a release
hears about the latest, which is all she has. Never to a town that begins today, since nothing
in it is new to her; that phone remembers its version at once. The version seen is kept per phone
under `mcfrancisville:notesSeen`, like the dedication (it's the phone that showed them, not the
town), and written only once she's closed the card, so shutting the app on it shows it again. A
phone from 0.1 has no key and a town, so it gets 0.2's notes. `?skiptitle` skips them too.

**The card:** an ordinary sheet (`openSheet`), the letter's panel in a typewriter face, the lines
arriving one after another (all at once under reduced motion), and "Thank you, Mayor!" to go on.
Settings has "What's new in 0.2" to read them again, so a card tapped away too fast isn't lost.

**Rejected:** every unseen version's notes stacked on one card (only ever one version behind, in
practice, and a longer card is a worse joke); a typewriter that types letter by letter with a
tap to skip (slower to read on the one day it matters, and one more timer in the HUD); showing
0.2's notes to a new town as a "welcome" (they're about things she never saw).

## 143. A festival is a calendar row that spans days, shown beside a day's own rows, never among them

**2026-09-30 · Claude, in session J1 of 0.2 · open to change · builds on 112, 126, 133**

**The shape:** a festival is a `CALENDAR` row of kind `festival` whose `when` is a span
(`{ from: 'MM-DD', until: 'MM-DD' }`, both days kept, allowed to run over the new year), with the
holiday it counts down to (`finale`) and its `banner`'s words. `happeningOn` still means rows
that fall on a day of their own; `festivalsOn(day)` gives the festivals a day falls in, and
`festivalOn(day)` the first as it stands (`FestivalDay`: which of its days, of how many, and how
many till the finale). `Today.festival` carries it to the HUD. A second festival is a row.

**Where it shows:** the calendar sheet puts it first under Today with its countdown, bands its
days in the month (a pumpkin underline, so each day's own marks still show over it) and lists it
under Coming up on its first day only; the day chip counts down beside its date; the morning's
toast says it's on (a day's own row speaks first) and how long to go; the title screen says so
under the picture; a banner hangs from the middle of the square's top garland (drawn with its
string, so a festival without a garland still has one); and while it's on, the first of the
board's three notes is always one of its own (`during` on a `NOTICES` row).

**Rejected:** the festival in `happeningOn` like any other row (every October day would lead with
it, crowding out market day's and the full moon's marks, and Cody would greet her with it 31
days running); a festival as a `DECOR` row (the decorations are the town dressing up, and a
festival is what's on; they coincide for Halloween only because both are October); the banner as
a solid prop in the square (it would block the paths, and hanging it overhead reads as a banner).

**Why:** decision 133 wants the calendar to know October is a festival, and the plan wants the
shape to be one any later festival reuses.

## 144. Trick or treat is a knock at a neighbour's door, and October unfolds in costumes

**2026-09-30 · Claude, in session J2 of 0.2 · open to change · builds on 126, 133, 143**

**Trick or treat:** on an evening of the Halloween Festival (the window from 6pm, by the 5am
day), walking up to a neighbour's door is a knock instead of going in, once a day a door
(`knock:` in `Takings`, `onceADay`). She's handed a sweet dealt from the day key per door, by
them if they're in or from a bowl on the step with a note if they're out; a second walk up goes
in as ever, and a door with a happening on inside (the midnight bake) simply opens. The sweets are
her own (question 43): the gummy cluster, the rare one she hopes for (1 in 12, a little fuss when
it comes), and chewy dots, sour ghouls and candy corn; the candy tree drops one with its Candy all
October. Rules in `systems/trickOrTreat.ts`, the service `world.trickOrTreat`.

**Costumes:** hers are ten outfit rows on a `Halloween` shelf at the pop-up, out on the
festival's days (`on` a shelf takes a festival now), with the pop-up in town every one of them;
three couples' costumes from question 44, named in the game's own words. The neighbours' are one
each (`src/data/costumes.ts`), put on in a week of the festival and kept to the end, so more of
the town dresses up each week (decision 133's unfolding) and everyone by the last; she's told who
the first time she's out on the morning they do. The art overrides a figure's clothes and hats
(`COSTUMES` in `sprites/villagers.ts`), baked under its own key.

**Lights and the tune:** the houses' strings of lights (question 29) are found from each
building's own pixels, under its roof keys and above its door, so a new building is lit with
nothing to measure; a building with no roof opts out (`noEaves`). The festival has its own tune
in place of the waltz, chosen from the day's festivals (`musicFor`).

**Rejected:** a knock that also goes in (the sweet would be lost under the room's welcome toast,
and a knock is the point); a sweet on every talk in October (the talk already gives Halloween's
treat on the 31st, and a door is where trick or treat happens); a costume per neighbour per week
(four times the art for a month, and one costume put on and kept reads as a town dressing up);
measured eave lines per building (fourteen numbers to keep in step with the art).

## 145. The second list joins 0.2, each callout at its cause

**2026-09-30 · Claude, after session J2 of 0.2 · open to change · builds on 11, 79, 128, 132, 135**

**What:** after J2 the user sent eight more callouts, and they join 0.2 as sessions of their own
rather than wait for 0.3: B4 (selling one thing), P1 (a portal), N1 and N2 (the garden), E1
(Candy), W1–W3 (her wardrobe), and K3 split into a bigger pass over her (the tattoo sleeves
redrawn with it) and K4 over the neighbours. The plan's "The second list" table says where each
lands; the touches for crops and dishes move from F2 to N2, and the gloves and comfy tee from K3
to W2.

**The shapes, proposed for their sessions to settle:** the portal is an item on the quick bar
that goes home, with a twin at home that goes out (the map's travel stays as it is, and reads as
the same portal); a bracelet is worn from her bag, where it stays marked worn and can't be sold
or given by accident (not turned into an outfit piece, which would part the one she wears from
the one she could gift); more beds come as extensions of the farm into blocks the map keeps for
them, plots in two other places and planters, with `Farm` keyed by place; new Candy is bounded by
the day or window, and making something adds value only from what she gathered or grew (decision
128's no-loop rule); the starter clothes are added to an old save's closet on load, since pieces
are only ever added.

**Rejected:** holding the list for 0.3 (the fixes and the fun are what she asked for now); the
design pass at a bigger size from the start (it reopens decision 79 and every piece of clothing;
K3 tries 32×48 first and puts a bigger doll to the user only if that can't hold the detail);
fixing the sell counter only in U2's redesign (she hit it now, and it's a small session).

**Why:** decision 132's order, fixes first: B4 goes next, and K3 lands before the wardrobe
sessions so new clothes are drawn once, on the finer doll.

## 146. What she tapped in her bag is a card in the sheet's foot, the same in the bag and the shop

**2026-09-30 · Claude, in session B4 of 0.2 · open to change · builds on 109, 145**

A tapped thing from her bag is told by one card (`itemCard` in `hud/itemCard.ts`): its picture
small beside its name and count, a line about it, and its buttons. It sits in the sheet's foot,
beside Done, so however full her bag and however far down she tapped, it's in sight. The bag uses
it (with Eat), and so does Cobweb Corner's Sell tab, which is now the bag's own collection
(its filters, order and search, `BAG_GROUPS` and `bagEntries`): **Sell 1 for** its price, a − n +
(`howMany`) that counts up to all she has and prices the button as it goes, and **Sell all**.
On the Sell tab the greeting gives its line to her bag. Smoke fills her bag past the fold, taps
its last slot and sells one without scrolling.

**Rejected:** the counter in the head beside her Candy (the head already holds her Candy, the
message, the tabs and the finder, and a card there would push her bag off a phone); scrolling to
the counter after a tap (the body would jump under her thumb, and she'd lose her place); a big
picture on the card (the slot she tapped shows it big and highlighted, and the foot's height is
her bag's room).

## 147. The frame: what she has along the top, what she can do along the bottom

**2026-09-30 · Claude, in session U1 of 0.2 · open to change · builds on 135**

The bars of decision 135 are split by what they hold: along the **top**, what she has and when
it is (her Candy, the day's chip, a little touch for the month, Settings at the end); along the
**bottom**, what she can do (the quick bar outdoors, over the menu row of the bag, closet, map
and book, with Decorate first at home). The world is the room between them: the canvas is fitted
to it from a whole device pixel and nothing of it is drawn under a bar, so a place's top and
bottom rows are always a tap away. The month's touch is a row a month (`data/trims.ts`: a pumpkin
in October, a little tree in December), for the user's "cute, simple, intuitive, not disruptive,
with little seasonal touches" (question 53). Decorating takes the menu's row and its hint floats
over the world, as the quick bar's line does, so the bars keep their height while she plays in a
place and the room never jumps under her thumb; they change only as she goes in or out, under
the fade.

**Rejected:** all the buttons along the top as before (with the day's chip they need two rows,
and the bottom still needs the quick bar); the menu row and the quick bar in one scrolling row
(tools and sheets mixed, and her seeds off the end); the decorating bar as a third row (the room
jumps up as she starts, and a tap lands where the piece used to be); drawing the world under
translucent bars (the edges would be seen but not tapped, the thing the user hit).

## 148. Ways out: a worn way to the edge, a signpost by it, and the map's list

**2026-09-30 · Claude, in session C1 of 0.2 · open to change · builds on 90 and 147**

Every way out of every place is paved to the very edge (path, steps or the frozen creek) and has
a **signpost** by it. A signpost is a row in its map's `signs` naming the place it points to:
`parseMap` puts that on the prop, works out which way its board points from where the way out
is, and refuses a signpost that names nowhere. The board carries the place's word
(`data/signposts.ts`: TOWN, WOODS, SHORE, CASTLE, PSST), and walking up to one reads its line, a
small pun with the place's name in it (question 55). How a prop looks where it stands is one
function, `lookOf` in `sprites/props.ts`, which the view and the overview share.

Whisperwood's hidden way was the callout: a one-tile gap at the top, under the crowns of the
trees in front of it. Its path now leaves the north road at the herb glade, runs east along the
toadstools and up to a gap two tiles wide with a lantern by it, and the trees whose crowns hid
it are gone. The clearing's way back is two tiles wide and paved too. The plan's "past the
creek" is taken as the woods' paths reaching both, since the creek is south and the clearing
north: at the crossroads one signpost points up to the clearing and one down to the shore.

The world map lists the ways out of the place she's in, by edge (`Travel.waysOut`, `sideOf`):
named once she has been, "somewhere still to find" before, and "a way nobody takes" for the
secret one. Smoke's `edges` section walks from each place's start to each of its ways out by
real taps, each on the furthest tile of the way that is on screen and clear of the bars.

**Rejected:** the word drawn over the world by the renderer (a word is part of the sign's
art, and the overview and gallery should show it too); signposts pointing two ways at once
(two boards at 32 pixels crowd each other, and a sign where each way leaves reads plainer);
naming the hidden clearing on the map before she finds it (it stays a secret, as decision 102
had it; the sign's "psst" is the hint).

## 149. Her broom: a tap home from anywhere outside, and back to exactly where she left

**2026-09-30 · Claude, in session P1 of 0.2 · open to change · builds on 90, 145, 147**

**The broom** (question 50) is a keepsake in her bag, first on the quick bar once she has it, and
ridden rather than held: a tap swoops her from anywhere outside onto her mat. Agatha sends it the
day she has come to town on a second day, so a new game's first day isn't crowded and an older
town gets it on its first day of 0.2 (one rule, `visits ≥ 2`). Opening the letter sets its stand
out by her mat: a little cauldron the broom stands in, bristles up, like an umbrella in its pot
(a post with a hook, the first drawing, looked like a gallows). Walking up to the stand opens the
broom: **fly back** to the very tile she flew home from, kept in the save (`left`, v26), or
**anywhere** by the world map, whose travel now flies too and says so. Every flight is a `flew`
moment: the fade, a swoop, and as she hops on one of her calls, now and then "Sistaaaaaaahs!" or
"Booooook!" (question 56). Its ribbon and bristles are hers to colour (question 57), drawn on the
quick bar, in her bag and on the stand. Home is just her house, and nobody waits (58, 59).

**Rejected:** the broom as a tool held in her hand (a tap should do it, not two); flying home from
indoors (the quick bar is outdoors only, and a door is a step away); keeping the spot after she
flies back (the sheet would offer "back" to where she already is); Agatha's spare broom (the
furniture she gives at ten hearts) as the one she rides (it's a keepsake to lean in a corner, and
the broom home shouldn't wait on a friendship); a hook on the wall by the door (her room has no
front wall; the mat is at the open front edge).

## 150. Real rarity: four tiers, seasons, and a Cabinet that takes most of a year

**2026-09-30 · Claude, in session F1 of 0.2 · open to change · builds on 62, 102, 121, 134**

**Four tiers**, dealt 12:5:2:1 by weight (`RARITY_WEIGHT`). A legendary one also waits for its
moment, and a test holds every legendary to one: at most six hours of the night, a weather, or
the full moon. Six are legendary: the pair of orbs (11pm–4am), the wishing moth (11pm–3am in
the hidden clearing), the Hercules beetle (9pm–2am among the old trees, question 60), the axolotl (rainy evenings by Whisperwood's creek), the glowing jellyfish
(10pm–3am at Lantern Shore) and the blue moonfish (only the night of a full moon). The last two
are her top fish (question 17). A critter bound to the moon has a dozen nights a year, and that
is its rarity, so on its night it is dealt at a common's weight (`MOON_BOUND_WEIGHT`). At a
legendary's weight on those nights alone it wasn't found within two years of simulated play.

**Seasons** are months on the row (`season: [from, to]`, round past December), on fifteen of
forty-one critters. Six of them are two months long, one for each pair of months (mist newt,
candle moth, raindrop frog, fireflies, jewel beetle, pumpkin bat), so whenever she starts, the
last case is about ten months off. `isAbout` is the one test of whether a critter could be out
(hours, season, weather, moon), read by the deal, the lure and the Cabinet's ✦. A lure never
brings out a legendary critter, or one out of season.

**How long it takes is a test** (`tests/systems/rarity.test.ts`): a year of play at an hour a
day, the hour dealt from the day between 8am and 1am, going to the two places where the
Cabinet's hints point to the most still to find. From the first of every month, the Cabinet
fills in 9–10 months, and about a third is still to find after the first month. A player who
never reads the hints is not the model: the hints are how the game tells her where to go.

Seasons emptied the town by day, so four daytime critters joined (tombstone toad, mourning
cloak, reed frog, ladybug), each a new palette on an existing family's drawing, and a few
critters' hours were stretched to cover dusk. The Cabinet's hint names the tier, the hours, the
weather or moon, where, and the months. The axolotl lives on the creek's banks (the `creek`
habitat, open ground beside the ice), since the creek is frozen and it can't be fished.

Wrapunzel's last letter comes at 41 cases now. A `museum:34` letter already in a mailbox still
reads as the letter for a full museum (`MUSEUM_FORMERLY_FULL`), so nothing is lost. A town that
had filled all 34 gets the letter, and its cabinet, a second time at 41.

**Rejected:** season as a spring/summer/autumn/winter name (months say it plainly and let a
season span two of them); gating the rarest behind the fairground (M1 isn't built; it brings
its own critters then); a legendary critter at weight 1 on top of the full moon (hardly ever
found); a simulated player who ignores the Cabinet (it measures luck, not the game).

## 151. More to say: once a day each, a line per window, and Cody's four names for her

**2026-09-30 · Claude, in session D1 of 0.2 · open to change · builds on 16, 24, 114**

**Every neighbour has at least eight lines a band** (hello, friend, close, night) and a line for
each window of the day (`Lines.windows`), and **says each only once a day**: `lineFor` takes the
lines said today, orders what she could hear now (`linesNow`: the band, the window's line, and
the night's after dark) by a hash of the day and the line, and says the first she hasn't heard.
Only when every one has been said do they come round again. What's been said is kept in memory
beside the day's talk count, which was never saved either, so a reload can repeat a line;
saving it would be a save change for very little.

**Cody's names for her** (question 36) go round: mi amor, babe, booby and honey bunny, each in
five or more places. "Babe" went from about two lines in three to about one in four (15–30% by
test) across everything he says: talk, greetings, holidays, her special days and his letters.
His orb line keeps its "babe". "Guess what?" "What?" "Chicken butt." (question 10) is a
now-and-then greeting as she opens the game, shaped like the red Tesla's, eight days in a
hundred. Agatha and Cody call Wes the creeper (question 40).

**Rejected:** saving the lines said today (a save change to stop a repeat after a reload);
rotating the pool by the talk count as before (night lines joining at 8pm changed the pool and
brought a line round twice); a line per window per band (thirty more lines a neighbour for a
difference she'd hardly notice; one each is enough to make the time of day heard); swapping
every "babe" for her name (he calls her babe; the callout was how often, not that he does).

## 152. Her in more detail, at 32×48: detail worked out from her shape, and ink laid along each arm

**2026-09-30 · Claude, in session K3 of 0.2 · open to change · builds on 27, 79, 88**

**Decision 79 holds**: the pass showed 32×48 can carry a finer face, hair, clothes and both
sleeves, so no bigger doll was put to the user. What changed is where the detail comes from:

- **Her face** is drawn by hand as before, finer: eyes four wide and round (an ink rim, a tall
  highlight, the iris lightening toward the bottom, mirrored for the other eye), brows that show
  where a fringe allows (the face is under the hair), a nose, lips of two tones and a softer
  blush mixed from her own skin.
- **Hair** gets its shine and strands from the style's own shape (`groom` in `doll.ts`): a band
  of light two rows in from the top of the hair on the lit side, and shaded strands fanning from
  the parting. A new style needs no shine points; the old fixed points were removed.
- **Clothes** get their seams, folds and shade from one pass per kind of cut (`tailor`): a top
  creases where it meets her arms and pulls in to the waist, a crew neck has a rim, and trousers
  a fly, pockets and knees. Only plain fabric is touched, so prints and trims stay whole, and a
  new piece of a known cut is tailored for free.
- **Her arms** are four wide at the shoulder and elbow and three at the wrist, with a hand four
  wide (the art style allowed 3–4), in every pose. Neighbours share the body, so they have it
  too; K4 is their own pass.
- **Her tattoos** are a grid per arm and pattern (`SLEEVES`), shoulder first, laid on by walking
  up each arm from her hand (8-connected, so a row across a straight arm is one step) and across
  it from the outside in. The same grid lands on a hanging, raised or crossed arm, from the
  front, side or back (her right arm on the viewer's left from the front, the other way from
  behind, and the near one from the side), and a sleeve covers what it would. The Beetlejuice
  sleeve (question 49) is stripes and a sandworm through green on her left arm, in the game's own
  shapes; the evenstar, a black-eyed Susan and a line of script are on her right. The rose
  (question 65) is six by four, on her chest only, and the sundress's scoop is a row deeper at
  the front to show it. Tattoos are worked out on her whole body even for the arms raised in
  front of her hair, which fixes the rose showing over her tee in those poses.
- **Cody's cape is lined in maroon** (question 64).

**Rejected:** a bigger doll (48×64 was the fallback; the pass didn't need it, and it would
redraw every piece of clothing); per-style shine points (they didn't follow a new style);
tattoos painted per row and column of a standing arm (they fell apart on a raised or crossed
one); 4-connected distances up the arm (a wider elbow over a narrower wrist skewed the rows).

## 153. Her tattoos black and white, the stripes on the arm she picks, split dye any two colours

**2026-09-30 · the user, on seeing K3 · builds on 27, 152**

She liked K3's designs, and three things changed. **Her tattoos are all black and white**, as hers
are: the ink's keys are ink, three greys and white, so the stripes, the sandworm, the star, the
flower and the rose still read apart. **The striped (Beetlejuice) sleeve is on her right arm**,
and which arm is hers to pick (`stripesArm`, a row under Tattoos in the creator and closet), the
stars and flowers going on the other; `SLEEVES` is keyed by design, not by arm. **Split dye is any
two colours**, picked apart: `hairColour` is her right side and `splitColour` her left, or none for
one colour all over (a row in the creator and the salon). The two fixed pairs became their halves
(pink and dark brown; coral and blonde), and pink and dark brown are colours of their own. Save
v27 turns an old pair into its halves and puts the stripes on her right.

**Rejected:** a coloured and a black-and-white choice for the ink (hers are black and white, and
nobody asked for colour); a mirror setting that swaps both sleeves and the rose (only the sleeves
have a side); keeping the fixed pairs beside free choice (two ways to get the same split).

## 154. The neighbours in more detail: a touch of their own on her parts, drawn as touches

**2026-09-30 · Claude, in session K4 of 0.2 (question 67: "Claude's call") · open to change ·
builds on 27, 88, 152**

The neighbours were already built from her body, face, hair and clothes, so K3's finer face,
hands, hair shine and tailoring reached them for free. K4 gives each **something of their own**,
drawn as touches on those parts (`Touch` in `src/sprites/villagers.ts`, worked out from the body
for every view and frame, like her clothes), rather than a hand-drawn sprite per neighbour:

- **Rufus** has hair gone to a mane (`shaggy`, from any style's shape, as `curly` is for Cody),
  tall wolf ears with his flower crown between them, a muzzle that pushes out past his face from
  the side, flecks of fur, pale claws and a bushy tail behind him.
- **Wrapunzel's** wraps are bands with a lit edge over the next one's shade, open round her eyes,
  with a loose end trailing from her wrist.
- **Barty's** bones are worked out from the body's regions: collarbones, breastbone and curving
  ribs, a spine and shoulder blades from behind, two bones down each forearm, knuckles; his
  skull twinkles and grins, and a daisy is in his hat.
- **Maude** holds a library book and wears her glasses on a chain. Her glow lights her sheet, not
  the book (a test holds it).
- **Cody's** cape has a high collar standing up past his hair, lined in maroon, and a garnet clasp.
- **Agatha** has plum lips (`lips` on a figure's row), a beauty mark, a pointier nose from the side
  and a crescent pendant.
- **The newcomers:** Ollie's cap badge and a letter peeking from his satchel; Nessa's scales and a
  shell in her hair; Gourdon's pumpkin with curved ribs, a curly stalk, carved triangle eyes and a
  toothy grin whose pale flesh shows at each cut (only the carving glows, held by a test), and a
  tool belt; stardust in Hazel's hair.
- **The Moon Pie Man** gets a glint on his shades, a smile, a bow tie and a moon on his hat;
  **Wes** a belted, double-breasted trench coat with its collar up, and a combed moustache.

Costumes keep what isn't replaced (Rufus's tail under his sheep's hood is the joke; Ollie's
satchel comes off for the ringmaster's coat). The before-and-after page went to the user before
merging, as K3's did.

**Rejected:** a hand-drawn sprite per neighbour (twelve people times four facings and three
frames, and the doll's improvements would stop reaching them); folds in Maude's sheet (two
vertical lines read as legs); bandage folds in a darker grey (they read as dirt); a shadow under
Wes's hat brim (the brim's outline sits on that row, and a row lower covers his eyes).

## 155. A fuller closet: twelve pieces from the first day, a slot for gloves, and older saves topped up

_2026-09-30, session W2._ Her closet starts with twelve more everyday pieces, chosen by Claude
(question 51) around her two touches: **her pink gardening gloves** (question 14) and **her comfy
shirt**, oversized with long sleeves (question 34). With them: a cozy hoodie, a moth cardigan worn
open over a vest, a stripy long-sleeve (a nod to a certain striped ghost), leggings, overalls, a
skater skirt, joggers, rain boots (she loves a thunderstorm, question 1), a bobble beanie and a
big hair bow. Each is a row with a description and a cut of its own, drawn to K3's detail.

- **Gloves are a slot of their own** (`gloves`, optional like a hat), not a top's or a
  necklace's, so she can wear them with anything and take them off with a tap. They're drawn over
  her hands and a frill at the wrist, after the top, so they sit over a long sleeve's cuff, and
  they come in pink only (`fixed`): the touch is pink gloves.
- **Overalls go on over the top.** A bottom is drawn under the top, which would hide the bib, so
  a `BIBS` cut is layered just after the top instead. Every other bottom is as it was.
- **Her comfy shirt is a size too big**: it paints over her outline where her side meets the air
  (never on a line across her), so it hangs a pixel out past her sides and arms.
- **A save from before gets the new pieces as it loads** (`Wardrobe.added`): whatever of
  `STARTER_WARDROBE` it lacks is added, and marked new in the closet (`Novelty.mark`), so she finds
  them. Pieces are only ever added, so there's no migration and no save bump.

**Rejected:** gloves as a necklace or a top (the shelf would lie, and she couldn't wear them with
her tees); a scarf (it has no slot that isn't a necklace's, and the closet would call it one);
putting the new pieces on sale instead (the plan asks for them from the first day; W3 is the
shop's pass); leaving an older save's new pieces unmarked (nothing would tell her they'd come).

## 156. October's middle: a patch that grows on the farm, film night on the avenue, and a story Wes ends

**2026-09-30 · Claude, in session J3 of 0.2 · open to change · builds on 133, 143, 144**

**The pumpkin patch** (question 31: they go every October) is a prop on her farm, three tiles by
two below the beds, until the fairground (M1) gives it a home of its own. How it looks is read off
the day, never stored: resting under straw outside the festival, then sprouting (from the 1st),
flowering with little green pumpkins (the 8th) and ripe (the 15th), by the festival's day
(`patchStage`, rows in `data/pumpkinPatch.ts`). Once it's ripe, walking up to it picks her a
**patch pumpkin**, once a day (`pumpkin:` in `Takings`, `onceADay`); before, it says how it's
coming on. **Her carving is a cat** (questions 47 and 73): the workbench's cat-o'-lantern recipe,
known from the start, takes a patch pumpkin, and the carving is a whole cat's head, ears and all,
cut through so it glows after dark with its face left in the skin. It's furniture, so it lives
in her room; J4 lights it round the square.

**Film night** (questions 31 and 71) is a happening on the festival's Saturdays but its finale
(`{ festival, weekdays }` on a row, the finale left to the party), and a festival's happening
comes before an everyday one as a holiday's does, so Cody's movie night gives way to it. Everyone
living in town has a seat of their own on the avenue below the square (`where: { seats }`) and
faces the screen (`faces` on a row) when she isn't near. What's set out for it (the screen and a
table of popcorn) stands all its day, solid, as a `set` on the row that `Decorations` puts out
beside a holiday's piece; the screen shows the friendly ghost film while it's on, lit after dark.
Cody hands her a tub of popcorn. The film is named for what it is (the friendly ghost film),
never its title.

**The story** is four chapters from the mayor, a week apart, each a nod in the game's own words
(question 46): a stranded couple at a castle on a stormy night and a dance everyone knows; a
fuzzy critter with three rules; a phone call asking her favourite scary film, answered with a
giggle; and a film night to end on. The first three come in the post on the festival's 1st, 8th
and 15th (`story:n` letters, all that are due, in order, however late she first opens the game).
**Wes drops the last** as he scarpers, the first time she spooks him from the 22nd, and reading it
pins a clue (`lastChapter`): typed on the mayor's typewriter, sticky W and all. That is the
mystery's step, and nothing is revealed.

**Rejected:** a patch that tracks what she did to it (watering it, a save for it) when the brief is
a patch she visits, not a chore; carving from a menu of faces (the touch is a cat); film night
round the well (the banner hangs over the square's top edge, and a screen there faced the wrong
way or blocked the way north); the last chapter in the post (Wes carrying it is the mystery's
step); a chapter a day, or all four on the 1st (decision 133's unfolding).

## 157. The 31st: a contest she judges by talking, the party's set, Cody's other half, a photo from the game itself

**2026-09-30 · Claude, in session J4 of 0.2 (questions 28, 44, 47, 48, 75–77) · open to change ·
builds on 144, 156**

**The contest** is a holiday happening of its own, before the party on the 31st (six till eight),
so it comes first in the evening's order: everyone in costume stands in the film night's seats on
the avenue, facing the judge, before a stage set out all day (a backdrop, curtains and COSTUME
CONTEST on its valance; the fairground's stage is M1's). **She judges by walking the line** and
talking to each (question 48): the talk sheet has a 👑 for anyone in costume at the contest or
the party, until she crowns one. The winner is thrilled (a line each), takes home the Golden
Gourd, sparkles gold for the rest of the night and is a loved gift's worth closer; one of the
others is a good sport about it. Who she crowned is kept in `Takings` for the night (`crown:`,
once a day), because nothing needs it after.

**The party** keeps its hours and its place round the well, and gets a `set`: Cody's white chicken
chili on a table (question 76; a bowl from him, the host, on a second chat, after his Halloween
line), jack-o'-lanterns round the square, and **her cat-o'-lantern among them if she has carved
one** (question 47): a set's piece may be `hers`, put out only while she owns that furniture,
which `Decorations` asks as it goes. Every neighbour's party line now matches the costume J2 gave
them.

**Cody wears the other half of hers** (question 44): whichever couple's costume she's in, he's its
partner (a bug catcher to her butterfly, a lion to her lion tamer, the other meddling kid), and in
none, his own lion. `world.finale.costumeOf` says what anyone is dressed as, and the figure is
baked under that key.

**Their photo** (question 75: "us in our costumes") is a 📸 in Cody's talk at the finale: the
sheet closes, the screen flashes, and a polaroid shows the game's own canvas cropped round the two
of them, at whole pixels, captioned with what they went as. **Cody writes on 1 November**
(question 77) with the photo framed for her wall: a festival letter, posted the day after its last
day (`finaleLetterId`), its frame a drawn piece of the two of them in costume.

**Rejected:** a judging sheet listing everyone (she asked to walk the line and pick); keeping the
winner in the save (it matters for the night only); drawing the photo from her look and Cody's
half as a grid (the canvas already has them, in her actual clothes, and a crop is what a photo
is); Cody always the butterfly (the touch is the other half of hers); a prize for her as well
(being the judge is hers; the photo is her keepsake).

## 158. 0.2 goes to her phone now, for October; the rest of the plan ships as 0.2.x

**2026-09-30 · the user, with Claude · open to change · builds on 132, 142**

The plan had 0.2 go to `main` once, at V1, after every session. On 30 September the Halloween
Festival (J1–J4) was built and the next day was its first; everything after it was at least
twenty sessions away. **The user released `v0.2-dev` to `main` as 0.2 that day**, so she has
the whole of October, and **the sessions still to do ship as 0.2.x**: `v0.2-dev` stays the
integration branch and the plan stays `docs/v0.2_plan.md`, a release is one PR from `v0.2-dev`
to `main` when the user says so, and each adds a `NOTES` row of its own (0.2.1, 0.2.2…) rather
than finishing 0.2's. V1's review runs before the last of them.

The 0.2 notes were rewritten in B3's five lines (decision 142 holds: a longer card is a worse
joke), biggest first, to cover what had landed. They hint at the 31st's contest and Agatha's
parcel without giving away the photo or Cody's letter.

**Rejected:** holding 0.2 until V1 (the festival's evenings and its 31st don't come back until
next year; the story's chapters would have caught up, the rest wouldn't); a release per session
(Vercel deployments are limited, decision 132).

## 159. 0.2.1: one row along the bottom, the bars down the sides on a phone on its side, and the heart key in the open

_2026-10-01, a priority fix after 0.2 reached her phone._ She hit three things at once:

- **On its side the game was unplayable.** The bars kept their heights (178 of 390px), the world
  was a 212px strip, and the fit picks its zoom from the short side, so the town was drawn at 1×.
  Now a landscape phone (`orientation: landscape` and at most 560px tall) stands the bars down
  either side: what was along the top runs down the left, the quick bar (scrolling) and the menu
  down the right. The world keeps the whole height and its usual zoom.
- **Upright, the bottom bar was too tall** (two rows, 120px). The quick bar and the menu now share
  one row (62px). While the quick bar is out, the bag stays in the row and the closet, map and
  Cabinet wait in a little tray behind ☰ (`.hud-menu-more`, `data-compact`, `data-open`), with a
  "new" dot on ☰ when either has one. Indoors, with no quick bar, they sit in the row as before.
- **The heart key couldn't be found.** Its mound, by the bend in the frozen creek, was under a
  willow's crown and three trees'; the pocket of ground it's in is walled by the creek, so only
  her skates reach it, and without them a tap on the mound did nothing at all. The trees moved
  out of a little glade round it (a test holds it clear), the castle doors' hint names the bend,
  and a tap on anything she could reach only across the ice, without skates, walks her to the
  edge to try it and slip (`toTheIce` in `World`), as a tap on the ice does.

**Rejected:** locking the game upright (iOS ignores a home-screen app's orientation, and she
turned it on purpose); folding the whole menu into one button (the bag is reached for most, so
it stays a tap away); shrinking the buttons below a thumb (44px is the floor); moving the key
somewhere she could reach without skates (it's where they'd have skated, and the skates are the
point).

## 160. On its side, one thin strip along the bottom, not bars down the sides

_2026-10-01, after 0.2.1 reached her phone._ She liked how much of the town a phone on its side
showed, and 0.2.1's bars down either side (decision 159) took that away: about 250 of 844px of
width. Now a landscape phone puts both bars side by side in one strip along the bottom, one row
high (62px): her Candy, the day and Settings at its left, the quick bar, the bag and ☰ at its
right, the tray opening upwards as it does upright. The month's trim is left out there for room.
The world takes the whole width and 328 of 390px, at its usual zoom (2× at a devicePixelRatio of
3, about 39 tiles across: very nearly the whole town's width). It's one CSS grid change; nothing
moves in the DOM.

**Rejected:** floating the buttons over the world (decision 147: nothing of a place hides under
a control); going back to two full bars (that's what made it unplayable); zooming out to 1× on
its side (everything a third the size: the reason 0.2 was unplayable sideways).

## 161. Cooler clothes: a jacket over the top, tights under, and a boutique that deals a whole look a week

_2026-10-01, session W3._ Her answer to question 72 asked for more than tees: fancy, pricey
outfits (a spaceman suit) and Halloween costumes; question 68 for a Walk the Tomb band hoodie.

- **Two new optional slots, `outer` and `tights`.** A jacket is worn _over_ a top, not instead of
  it, so it's a slot of its own, drawn after the top (and after overalls) and before shoes; the
  closet has a Jackets rail and a Tights rail. The moto, the denim jacket and the opera coat are
  worn open, the top showing down the middle; their sleeves come up with her arms in a pose. A
  cape and bat wings are `outer` too, hung round her (only where she isn't, from the front) and
  over her from behind, and stay behind her when her arms go up. Tights are drawn under the
  bottom, so a skirt lies over them and trousers hide them. `outfit` is a partial record, so a
  save is unchanged (no bump), as with W2's gloves.
- **Nineteen pieces, sixteen new cuts:** a corset (laced, a sweetheart neckline in lace), a tulle
  skirt, fishnets and stripy tights, the three jackets, a velvet dress, a ball gown (the corset's
  bodice and a skirt to the floor), a spaceman suit (all of her, a size too big, a panel of
  lights) and its bubble helmet (a rim only: glass is see-through), a tiara, platform boots, the
  vampire cape (Cody's maroon lining), bat wings, mummy wraps and devil horns; the Walk the Tomb
  hoodie has the record's tombstone on its pocket, below where a pendant hangs, and a skirt has a
  bat print.
- **The boutique is one whole look a week**: a shelf at Cobweb Corner dealt from the Monday its
  week starts on (`everyWeek`, `weekOf`), new at 5am Monday, and a pick may deal `sets` whole, so
  the spaceman suit always comes with its helmet. Four looks: space, the midnight ball (gown and
  tiara), velvet (dress and opera coat), and goth (corset, tulle, fishnets, platform boots). Each
  piece is dear (up to 1300 for the gown) but within a day's rounds (decision 128), at full price,
  never a special. The clothes shelf deals two a day from twelve, and the pop-up's Halloween shelf
  five from fourteen (the cape, wings, wraps and horns join it).

**Rejected:** a jacket as a top (she couldn't wear it over her band tees, which is the point);
tights as a bottom (a skirt is a bottom); dealing boutique pieces one at a time (half a spaceman);
a boutique shelf every day (it's meant to be a thing to look forward to, and to save up for);
painting the bubble helmet's glass (it hid her face). On this 32×48 doll a skirt and boots leave
only a row or two of shin, so tights show best with low shoes; they're shown barefoot under a
dress in their close-up, and the fishnets' description says what they're for.

## 162. No one talks of a newcomer before they've moved in

_2026-10-01, from her playing 0.2._ She kept hearing about Hazel, who hadn't come to town: Maude,
Rufus, Agatha, Wrapunzel, Barty and Cody all have everyday lines that name a newcomer (Hazel,
Ollie, Nessa or Gourdon), and they were said from the first day. Hazel writes only once Maude is
a friend (three hearts), and the others come a month apart at most, so for weeks the town talked
of people she couldn't find.

Now a line that names a neighbour who doesn't live in town yet waits till they do: `lineFor`
takes `away` (who hasn't moved in, from `Neighbourhood`) and leaves out any line, and any special
day's or holiday's first line, that names one as a whole word (`mentions`). The same holds for a
newcomer's own lines naming one still to come. The lines are kept, not rewritten: once everyone
has come, they're all said again.

**Rejected:** rewriting the lines without the names (they're the town's little bits of gossip
about each other, and lovely once you've met them); moving the newcomers in sooner (the wait is
how they arrive, one at a time, each with a letter); a list of which lines name whom (the name in
the line is the list, so a new line needs nothing more).

## 163. Two lanes of the plan run side by side, overnight

_2026-10-01, the user's call._ With the rest of 0.2 broken into small sessions, the user asked
whether they could run in parallel, overnight. They run in **two lanes**, each its sessions in
order: lane 1 is the save (W1, N1, F2, E1, each of which changes the save's shape, so they can't
run beside each other), lane 2 art, sound and talk (K1, K2, H1, H2, G1, D2, N2, none of which
does). One coordinating session starts each plan session as a fresh cloud session when the one
before it in its lane has merged, and checks in about every half hour. Each lane session merges
its own PR into `v0.2-dev` once green, as before (decision 132); nothing goes to `main` without
the user.

What the two would otherwise both reach for is split: only lane 1 touches `SAVE_VERSION`;
decisions are numbered in blocks (lane 1 from 164, lane 2 from 170), so they may sit out of order
in this file; questions to the user likewise (86 on, 96 on); each lane writes its own heading
under "In progress" in the handoff. The rules are in the handoff, where every session starts.

**Rejected:** three lanes (with the fairground's, the usage limit goes three times as fast and
the user wanted to see a night of two first); every remaining session at once (four change the
save, and U2 redraws every sheet); one routine taking the next session every few hours (safe,
but no faster); a lane session starting the next itself (a cloud session can't yet message
back, and a fresh session per plan session keeps each one in a single context window).

## 164. Her bracelets are worn on her left wrist, and kept in her bag while they are

_2026-10-01, session W1, overnight (lane 1); the warmest defaults, with questions 84–85 open._ A
bracelet she strings can be worn: the look has a `wrist`, up to three bracelet ids nearest her
hand first (save v28; step 27 starts every look bare, her bracelets all still in her bag). A worn
one **stays in her bag**, counted, and the bag itself won't let it go: `Bag.remove` never takes
what she has on, and the sell tab, the gift list, notices and the honesty stall see only her
`spares`, so nothing goes by accident however a sheet asks. The bag marks a worn one "on", with
Wear and Take off on its card, and the closet has a Wrists row of chips. It's drawn on her
**left** wrist, a band each up her forearm from her hand in its beads' colours (the icons'
colours, `src/sprites/bracelets.ts`), with a darker rim standing out past the line round her arm
so it reads as a ring; it's found by walking up the arm from the hand (`armBands`, shared with her
tattoos), so it follows her arm in every view and pose, and over her sleeves and gloves. From the
side facing right her left wrist is turned away, and none shows. A neighbour she gives a bracelet
to wears the last one given (`Friendship.wears`, optional in the save), on their wrist as on hers;
Maude, a ghost in a sheet, keeps hers out of sight.

**Rejected:** taking a worn bracelet out of her bag (it would vanish from her bag, and
putting one back would need a path of its own); asking each
sheet to check what's worn (one guard in the bag is one place to be right); her right wrist (her
phone and her net are in that hand, and the striped sleeve is there); a slot of its own in the
outfit (a stack isn't one piece, and the pieces are `OUTFITS` rows, not bag items); a bracelet
row per neighbour (the last one given is enough to see, and needs no list).

## 165. Beds are kept by place and tile, and two places beyond the town have a plot of their own

_2026-10-01, session N1 (lane 1)._ `Farm` keys every bed by the zone it's in and its tile (`Plot`,
a zone left off meaning the town), so the town, Whisperwood, Lantern Shore and her home can each
have beds with the same rules: rain, sprinklers (in their own place only), the bed card, the row
planting and the honesty stall all work the same everywhere. Save v29: step 28 puts every saved
bed and sprinkler under `town` and counts no extension rows (`farmRows: 0`). A town bed's key is
what it always was (`bed:tx,ty`), so a rose that was going to come up blue still does. Whisperwood
has four beds by the creek under the trees and Lantern Shore four on the south bank by the lake
(`x` in their maps; the creekside spot moved a tile). A crop row's `thrives` names the plots where
it grows a day sooner: hostas and bat flowers in the shade of the woods, moonflowers and spider
lilies by the lake. That's fixed on the planting as it goes in (`Planting.quick`), never slower
anywhere (decision 11), and her toast says so. A bed a save has that's no longer anywhere (a
planter gone from a save) gives back the seed of what grew in it, as a stray sprinkler does.

**Rejected:** threading the zone through every growing rule (the planting carries the one fact
that differs); new crops for the plots (N2's); rain skipping her indoor planters (one rule
everywhere is easier to trust, and it's never a loss).

## 166. The farm grows by extension rows on grass kept for them, and planters are beds at home

_2026-10-01, session N1 (lane 1)._ The town's map keeps grass for two rows of beds (legend `1`
and `2`, `TileMap.plots`): the first below the farm's two rows, the second along the top past
the hostas, outside the fence. A recipe builds each (`{ beds: n }`, like the room's `{ room }`,
built in order: "New garden row", 30 wood and 10 stone, then the "Hosta-side row", 50 and 20),
both known from the start; `Farm.extend` counts them, `MapZone` makes a built row solid, and
`OutdoorView` re-bakes only the chunks it touches, as for the frozen pond. The scarecrow and the
hay bale moved to keep a way in from the gate. The **planter box** (`planter` on a furniture row,
a recipe known from the start, 4 wood and 2 stone) is a bed wherever it stands at home; her crop
stands on its soil (`PLANTER_SOIL`). Moving it carries what grows in it (`moved` signal from the
decorator); putting it away gives back the seed, or the harvest and the seed if it was ripe. The
workbench has a Garden group for the rows, the planter and the sprinkler.

**Rejected:** Barty offering the rows once he's a friend (the plan's "or": a recipe is one rule
she already knows, and Barty's letters each carry one gift already); planters on the porch (her
porch pots already change, and furniture lives indoors); a third town row (no room left inside
the fence without cutting the farm off from its gate).

## 170. Outdoors polished: fences that join, the willow, the well, the geese and the storms

_2026-10-01, 0.2's K1 (lane 2)._ The outdoor half of "a fresh polish on everything", with two of
her touches.

- **Fences join like the ground.** `parseMap` gives every fence (`fence` and `fencePost` alike) a
  `joins` mask of which neighbours are fence (1 up, 2 right, 4 down, 8 left), and `lookOf` picks
  one of sixteen drawings by it (`FENCE_JOINS`, `PropArt.joined`). A run across is pickets on two
  rails, a run up the screen is end on; a stout post with a ball on top stands at every end,
  corner and junction. The map's letters stay as they were: `f` and `|` now draw the same.
- **The willow** is a smaller dome with single strands of leaves, fewer and thinner, arching out
  and falling; the ones behind are drawn only where nothing else is, and none is outlined.
- **The well is four tiles wide** (`WWWW`), with a trough of mums either side of it and fallen
  leaves round it (a clutter rule on the path `near` the well). The party spots either side of it
  moved a tile out (`wellWest`, `wellEast`).
- **The art notes outdoors:** the fog in three sizes of noise on a wider tile, so it comes in
  banks and wisps with clear air between; the grass tufts taller, in two greens; the little
  tree's bat plum, hanging off the boughs; the frozen creek ending at the lake in a ragged lip
  (`THAW_*` bits on an ice tile's mask, the sides that open onto water); Nessa's boathouse down
  at the water's edge with a little jetty.
- **Porch geese** (`personal_touches.md`, "Clutter (2)"): a plaster goose by her path and one by
  Barty's door (`z`, prop `goose`), in an outfit for the month, or the holiday while its
  decorations are up (`data/geese.ts`, `gooseOn`), all October the festival's. Hers and Barty's
  can differ (a witch and a ghost; Santa and a reindeer). Walking up to one says what it's
  wearing. The first goose in the map is hers. Nothing is saved.
- **Thunderstorms** ("Weather (1)"): about a third of rainy days are storms (`stormOn`, from the
  day key). A flash comes at most once in forty seconds, worked out from the clock
  (`lastFlash`), drawn over the light as two flickers and a fade (one soft brightening with
  reduced motion); a far-off rumble (`thunder`, the `rumble` cue) follows a couple of seconds
  later, indoors too. The day's word says it's a storm. The lines that say rainy days are good
  days are D2's.

**Rejected:** a third map letter for corners (the map should read as a fence, not as its
joints); making the well's sprite bigger on its old two tiles (it would overhang the tiles
people stand on round it); a `storm` weather of its own (the critters, the rain on the beds and
the Cabinet's words all treat a storm as rain, which it is); a flash on a fixed timer (the clock
gives every reload the same storm); a goose that's a keeper she dresses (that's a save change,
and lane 2 doesn't make them; dressing it could be a later session's).

## 167. Shelves to finish are worked out from the Cabinet; only what she has had is saved

_2026-10-01, session F2 (lane 1)._ Reasons to come back (the plan's F2, her answers 5, 63 and
64). Eighteen shelves are rows in `src/data/milestones.ts` (`MILESTONES`), each a `Shelf`: a
family caught (six), a season's own (four: a critter belongs to the season its `season` starts
in, autumn from September, winter from December, spring from March, summer from June; an
all-year critter to none), a wing of the museum (a family donated, six), or every squishy or
every monster doll she has ever had. `world.milestones` (`Milestones`) works each out from the
Cabinet and the bag (`progressOf` in `src/systems/milestones.ts`) when the bag or the Cabinet
changes, and posts the shelf's letter (`shelf:<id>`, read by `letterOf`) once it's full. **The
letter is the only record of a finished shelf**: the mailbox never sends one twice, so no
`given` list is saved, and a shelf finished before this build sends its letter the first time
she plays it.

- **What comes:** a family caught, a framed one for her wall (the framed luna moth for the
  moths, as she answered; a vampire bat, the axolotl, a wisp, the Hercules beetle and a mounted
  blue moonfish); a wing, a little glass dome with one of its critters; a season, a monster doll;
  every squishy, Cody's squishy shelf; every doll, Agatha's haunted dollhouse. All from
  Wrapunzel but the last two. The framed pieces and domes are drawn as a frame or a dome with
  the critter's own town-sized picture laid in (`specimen` in `src/sprites/milestones.ts`, its
  keys moved to ones the building kit never uses), so they're always the critter she caught.
- **Monster dolls** (her answer 5, "the game's own, never the brand's"): eight items of a new
  kind, `doll`, drawn from one doll grid with what makes each herself laid on top
  (`src/sprites/dolls.ts`). One a day on Cobweb Corner's Goodies shelf, and a season's shelf
  sends one. Agatha likes them.
- **Save v30:** `collected`, every squishy and doll she has ever had, so selling one never takes
  a shelf back (decision 11). The step starts it empty; whatever is in her bag is counted as the
  game opens.
- **Where she sees it:** the Cabinet's "Shelves to finish" under the cases (each shelf's count,
  a tick when done, and her squishies and dolls as shadows until she has had them); the museum
  shows a wing per family, each filling as she donates. Wrapunzel's letters at ten and all 41 on
  show stay as they were.

**Rejected:** a saved list of rewards given (the letters already are one); shelves by rarity
(the families and seasons are what the Cabinet already shows); a display piece that shows
whichever critters she donated (one per wing is enough, and a piece's art is baked once); doll
furniture she arranges (a dollhouse is a piece like any other).

## 168. More ways to make Candy: each bounded by a window, a day, a week or a tree, never by a loop

_2026-10-01, session E1 (lane 1)._ The plan's E1 and her answer 79 (baking with Wrapunzel).
Five ways, each held by something time makes, so `tests/data/economy.test.ts` still finds no loop
that makes Candy from nothing (decision 128):

- **Making adds value.** Everything a recipe makes for her bag is worth a quarter more than its
  plainest inputs at least (pumpkin pie 150, rose jam 200 were below it), and what's made only of
  what the shops sell still never sells for more than buying it all cost.
- **The stall takes what she makes.** `STALL_WARES` is every crop's harvest and everything a
  recipe makes for her bag, at the shop's own price. A `stallShelf` recipe (`Made` `{ shelf: 1 }`,
  wood and stone, known from the start) builds a second shelf: 16 more places and 3 more sold a
  window (`stallHolds`, `stallSells`; `stall.shelves`, save v31).
- **Cobweb Corner's wanted list.** Three things a week at double (`WANTED_PAYS`): a common or
  uncommon critter living in town in every season, weather and moon; a crop; and a dish with
  something in it no shop sells (`src/data/wanted.ts`). Dealt from the week (`wantedOn`,
  `paysOn` in `systems/shop.ts`), so nothing is saved; said on the Sell tab's line and pinned on
  the noticeboard. The stall still sells at the plain price: it sells while she's away, across
  weeks.
- **Candy saplings.** A shake of the candy tree that brings down Candy drops a sapling about one
  window in five (`dropsSapling`, hashed from the window, so shaking twice can't fish for one),
  while she has fewer than three trees counting those in her bag. It's a keepsake, never sold or
  given, planted in one of two rings of earth in her yard (`saplingPlot`, `V` in the town map, at
  her yard's west corner and by the farm gate), and a candy tree three days later that fills and
  shakes like the first (`CandyTree.tend`, `stage`; `candyTree.saplings`, save v31).
- **Baking with Wrapunzel.** Once a day, while both are in Crumbs & Curios, a 🧁 in her talk:
  the day's bake (three, dealt from the day key in `src/data/baking.ts`), 60 Candy, two to take
  home and a little friendship (`world.baking`, `Baking`, kept in `Takings` as `bake:`).

**Rejected:** a cap on how many wanted things she sells (a limit is a punishment, decision 11;
the pools are what bound it); saplings anywhere she taps (a tree on a path or in a bed is a mess
the map can't hold, and two named rings are a place to look forward to); the stall selling wanted
things at double (it would pay double for a week she wasn't there); baking as a minigame (her
answer asked for a little job, and a tap in the talk she already opens is the gentlest).

## 171. Indoors and small things: 24-pixel museum cases, close-ups framed to the piece, and a rod she paints

_2026-10-01, 0.2's K2 (lane 2), overnight; the warmest defaults, with questions 98–100 open._ The
indoor and small half of "a fresh polish on everything", with two of her touches.

- **The museum shows the town's 24-pixel critters.** A case is three tiles wide (`museumCase`,
  96×90), four critters a shelf on three shelves behind dusky glass so a pale moth stands out; the
  museum half of Crumbs & Curios is re-laid round them, the room two tiles wider (20), the cases
  in two rows of three with a walkway between, the front row far enough forward that she isn't
  hidden walking behind it. The 16-pixel `frames` are left for the smallest fish shadows and the
  butterflies.
- **The closet's close-ups are framed to the piece** (`closeUpOf`, `src/sprites/closeUp.ts`): the
  pixels that change when she takes it off, centred, at 16, 24 or 48 a side (each a whole number
  of times into the 48-pixel picture). Shoes and a necklace come in at 3×, a top or a hat at 2×
  (a wide brim may lose its tips rather than show all of her), a cape at 1×. Above her is clear
  air, so a hat is centred in its frame.
- **Small things from the art notes:** a fish's shadow has a rim of the water's light
  (`rimmed`), the bite's "!" is a bubble half again as big, the catfish's whiskers curl, a dish's
  steam is wisps paler at the tip, the pie has a bat with ears and wings, the stove's kettle a
  spout two pixels thick with steam off it, the pumpkin stool a carved face in ink, the bed card
  shows the bed as it stands at 32 (`drawBedPicture`) rather than the crop's icon, and the
  calendar's days are marked in drawn 16-pixel marks (`CALENDAR_MARKS`), not emoji. The emoji
  stay in the calendar's lists, as they do across the HUD.
- **Her teal stand mixer** ("The kitchen (21)"): `tealMixer`, the game's own, on Cobweb Corner's
  floor shelf at 420 Candy, in `src/sprites/touches.ts` with the other touches.
- **Her rod's colour** ("The rod (18)"): eight paints (`data/rods.ts`, `ROD_PAINT`), the float
  left as it is. A second tap on the rod she's holding opens `src/hud/RodSheet.ts`. The colour is
  **kept by the phone beside the save** (`src/persistence/rod.ts`), as the sound switches are,
  and handed to the drawing by `paintRod` in `render/scene.ts`: lane 2 doesn't change the save's
  shape (decision 163), and it's only how the rod looks. A backup code doesn't carry it. A later
  save-lane session can fold it into the save by reading the phone's key in a migration.

**Rejected:** cases a family wide each (the fish and frogs would need a case of their own size,
and six sizes of case for one room); overlapping 16-pixel boxes kept with bigger critters (they'd
cover each other); a fixed box per slot for the close-ups (what made a hat mostly her face);
waiting for the save lane to paint the rod (her touch would wait a session for a field that
changes nothing but a colour); tying the rod to the broom's ribbon (one choice for two things she
picks separately); drawing the calendar's lists in pixel marks as well (the rest of the HUD speaks
in emoji; the grid is where they were too small to read).

## 172. Music by place and window: a theme a row, arranged three ways, crossfading

_2026-10-01, 0.2's H1 (lane 2), overnight; "Wonderwall" for the hall (her answer 30), question 100
(another song) open, so the rest are the game's own._

- **A tune is a row, not a score.** `src/audio/music.ts` keeps a `THEMES` row per place: a melody
  written bar by bar between `|`s, a chord a bar, a metre and a feel (`waltz`, `oompah`, `ripple`,
  `rock`, `lute`, `chime`, `strum`). `arrange` writes the parts from it, so a new place's music is
  a row, and a bar the wrong length throws (the tests read every one).
- **Eight places and the festival.** The town keeps its music-box waltz, note for note; Whisperwood
  is a slow waltz over a rippling arpeggio, Lantern Shore a rocking boat song, the castle hill a
  stately air on a lute, the hidden clearing a few held bells, her home a lullaby waltz, and every
  shop and neighbour's house shares one bright browsing tune (`placeOf`). Castle Mac-A-Boo's hall
  strums F♯m7, A, Esus4, B7sus4 with E and A ringing over each, the way their first dance was
  played, under a melody of the game's own: like it, never it, as the records are.
- **Three windows, one row.** A morning plays a touch quicker with a brighter bell and a dewdrop
  over each bar; an evening slower, softer, with a pad holding each chord; the afternoon as
  written. So every place has three tunes without writing twenty-four.
- **The festival plays in town only.** While the Halloween Festival is on its oom-pah takes the
  town's place; the woods, the shore, indoors and home keep their own, so October still sounds
  different from place to place. (J2 had it everywhere, in place of the one waltz.)
- **`SoundBoard.setMusic` takes a `MusicKey`** (`town@evening`), from `musicFor(zone, window,
festivals)`, set on every fixed step in `main.ts` (so smoke's manual steps hear it too). Each tune
  plays through a fader of its own on the music bus; a new key fades the old one out over a second
  and a half while the new one fades in, and stops what of the old was still to come. Records still
  stop the music outright. `sound.musicPlaying` is the key playing, for smoke, which hears her home's
  tune come in at her door and the town's back outside.
- **`audio/` still reads no rule.** The window comes from `windowOf` in `main.ts`; `music.ts` takes
  a `DayWindow` and the zone, and nothing about the save changed.

**Rejected:** a whole tune written out per place and window (twenty-four scores to keep in step,
and a morning that's a different song isn't the same place waking up); crossfading by playing both
tunes on for a few seconds of scheduled notes (the old one stops at the lookahead's edge with a
click; a fader is smooth); the real "Wonderwall" melody (the game copies no tune; the strum and
the ringing strings say it); the festival tune everywhere in October (it would hide H1 all month).

## 173. The fountain's music box: a fourth arrangement, heard from its bank after dark

_2026-10-01, 0.2's H2 (lane 2), overnight; questions 101 (a song for the fountain) and 102 (a
Christmas song) open, so both tunes are the game's own._

- **Who's by it is a rule, what it plays is the music's.** `world.fountain` (`Fountain`, keeping
  nothing) says whether she stands within `FOUNTAIN_REACH` (7.5 tiles) of a fountain's middle
  once its lamps are more than half lit (`fountainLit`, `systems/fountain.ts`): anywhere on the
  bank round the pond, from about a quarter past six till a quarter to seven in the morning. A
  test holds every tile of the bank in reach and her door out of it.
- **A music box is an arrangement, not a theme.** `MusicKey` is `theme@arrangement`, and the
  arrangement is a window or `musicBox` (`musicBox` in `audio/music.ts`): the melody high on
  bright tines (up an octave if the tune sits low), a broken chord under it and a low tine a bar,
  every part plucked, a touch slower. So any theme can go on the box: the fountain's own waltz
  most of the year, the Halloween Festival's while Halloween's things are up, Christmas's jingle
  while the tree is.
- **Christmas plays in town while its tree is up** (1–30 December), as the festival does in
  October: `christmas`, a jingle with sleigh bells (a `sleigh` feel, `hat` noise on the half
  beats). `musicFor` now takes an `Occasion` (festivals, decor, fountain) rather than a list.
- **The lamps pulse to what's heard.** `SoundBoard.musicBeat()` is how far through its tune the
  music is, in beats; `main.ts` hands the view `fountainBeat` (the box's beat, or, with the
  music off, the beat it would be on by the clock), and `render/fountain.ts` swells the
  fountain's lights on each beat (an even step of radius, so only a few pools are drawn) and
  floats a quaver off the jet per beat, left and right in turn. The notes stay still for a phone
  that asks for less motion; the lamps still pulse.

**Rejected:** the fountain as a theme of its own with no box (Halloween and Christmas would need a
box version written each); the fountain's tune layered over the town's (two tunes in different
keys and tempos); hearing it only right at the water's edge (the pond is wide: the bank is the
fountain's place); a flicker by the clock unrelated to the tune (the brief is "pulsing to it").

## 174. Sitting is her standing, folded; seats are rows, and nothing about it is saved

_2026-10-01, 0.2's G1 (lane 2), overnight; question 104 (a favourite spot to sit) open, so the
seats are the town's benches, the log and stump in the woods, and the chairs indoors._

- **A seat is a row.** `seat: { height }` on a furniture row (the pumpkin armchair, the wingback,
  the velvet settee, both stools, her makeup chair), and `PROP_SEATS` (`data/seats.ts`) for the
  bench, the fallen log and the stump. `height` is how far up from the floor at its front edge
  her hips rest, judged against `sit:*` in the gallery (her sat on each). The salon chair stays
  a fixture that opens the salon.
- **Walking up sits her down; the next tap only stands her up** (decision 136). `world.sitting`
  (`Sitting`) holds where she sits (`seatOn`: the end of a long seat nearest her), and the arrival
  that brought her there still says its line. Any walk, crossing or decorating stands her up.
- **The pose is her standing layers with her thighs folded out** (`seated` in
  `sprites/doll.ts`): `SIT_DROP` rows taken out at `SIT_FROM`, measured from her feet so a tall
  hat is untouched, and as many blank rows put on top. Her knees point at us and her hands rest
  on the seat beside her. Every outfit sits without art of its own, since it's the same layers.
  A chair turned to the wall seats her with her back to us, drawn behind its back; sideways she
  still faces us. `scene.ts` draws her with her hips on the seat, just in front of it.
- **Not saved.** She keeps the tile she walked to, so a reload has her standing beside the seat,
  and lane 2 still hasn't changed the save's shape.
- **Her big comfy makeup chair** (personal_touches.md, "Furniture (3)"): blush-pink velvet with
  a buttoned back, rolled arms, a gold heart on top and a gold footrest ring she puts her feet
  on, on Cobweb Corner's furniture shelf (`makeupChair`, art in `sprites/touches.ts`).

**Rejected:** a sitting body drawn per facing with bent legs (every hand-drawn skirt and the
side views would need a sitting version too; the fold works for every look); moving her onto the
seat's tile (it's solid, and her saved tile would be somewhere she can't stand); a side-on sit
for chairs turned sideways (the side view folded reads as short legs, not sitting); sitting
saved across a reload (decision 136: nothing else happens, so there's nothing to come back to).

## 175. What a neighbour brings up is a topic row, chosen before their own lines every other talk

_2026-10-01, 0.2's D2 (lane 2), overnight. Her touches: her day (the school run, a quiet hour,
family evenings), rain and storms, 21 and 25 September (personal_touches.md, "Talk (D1, D2)" and
"Dates")._

- **A topic is a row, a line each.** `SMALL_TALK` (`data/smallTalk.ts`) has thirteen topics
  (storm, rain, fog, a happening of theirs later today, what she caught today, the pet walking
  with her, her net, can, rod or a seed in her hand, and her day by the window), each with a line
  in every neighbour's own voice. `{catch}` is the critter with its "a" (`aCritter`), `{pet}` the
  name she gave it, `{happening}` and `{place}` from `HAPPENING_CALLED` and the happening's row.
  Rainy days are good days: every rain and storm line says so.
- **Chosen in `systems/dialogue.ts`, before the band's line.** `smallTalk` lists what fits now,
  sky first and her day last; `lineFor` says the first she hasn't heard from them today, unless
  the last thing they said was one, so their own lines still come every other talk. The day's own
  line (a special day, a holiday) comes first, and happenings, visits and small events still come
  before any of it. A line naming a newcomer waits as every line does.
- **The world hands it a `TalkScene`** (`talkScene()` in `world/build.ts`): today's weather and
  storm, what's in her hand, her last catch today (`Collecting.caughtToday`), and the pet beside
  her. Nothing is saved: a reload forgets the catch, which only means a line fewer.
- **21 September and 25 September are special days** (`septemberSong`, `dollyDay`): a line from
  everyone first (Cody's is his greeting that day), a row and a drawn mark on the calendar, and
  clear skies as on her other days. Their song is theirs to sing, so the lines only know the date,
  and in town the music is a bouncing tune of the game's own (`septemberSong` in
  `audio/music.ts`, `special` in `Occasion`). On Dolly Parton day every place has at least
  sixteen monarchs (`monarchsOn`, `systems/calendar.ts`), and the lines nod to her (big hair,
  rhinestones, a coat of many colours, nine to five), never a likeness or a lyric.

**Rejected:** small talk mixed into the band's lines by the day's hash (a rainy day might never be
mentioned); small talk every talk while any fits (her day and what she holds nearly always fit,
and the neighbours would stop sounding like themselves); one shared line per topic with a
neighbour's name swapped in (they each have a voice); saving today's catch (lane 2 never changes
the save, and it's worth only a line); a tune like the song itself (it's theirs, and the brief
says never the song's).

## 176. A crop's season is read off the day it went in; each new food crop feeds a dish someone loves

_2026-10-01, 0.2's N2 (lane 2), overnight. Her touches: pretty flowers and a vegetable or two
(question 13), spaghetti and chips and guacamole (19, 20), fun things to grow and food for dishes
the neighbours like (52); questions 86–87 (a crop for a planter, a plant for the new plots)
answered by default (personal_touches.md, "Collecting")._

- **Twelve crops, half flowers.** Tomatoes, garlic, basil, avocado, sweetcorn (the corn maze's)
  and glow gourds (the game's own, glowing after dark like the moonflowers); sunflowers, black
  tulips, lavender, marigolds, Christmas roses and irises. The garden stays at least half
  flowers, and pumpkins stay the quickest. Each is a `CROPS` row, an item and a seed with a value
  (about 20 a day of growing, as before), art in `sprites/garden.ts` (a new `STRAPS` of strap
  leaves for the bulbs) and `sprites/items.ts`, a place on the Seeds shelf, which now deals six
  of its twenty-two a day, and a seed of each in a new game's bag.
- **A season is a row's `season`** (a `SeasonId`, the Cabinet's months), and a crop planted in
  it ripens a day sooner, read from the 5am day it was planted (`plantedInSeason`,
  `systems/farming.ts`), so nothing new is saved. With `thrives` too it's two days sooner, never
  under one. Out of season it's its usual days: nothing is slower (decision 11). The packet and
  the seed sheet say which season, and planting says so.
- **`thrives` can name her home** (`'home'`): basil grows a day sooner in a planter box, the
  herbs on the windowsill of question 86. Christmas roses love Whisperwood's shade and irises the
  lake's wet feet (question 87).
- **Each food crop feeds a new dish someone loves.** Her spaghetti (tomatoes, garlic, basil) and
  her chips and guacamole (avocado, tomato, sweetcorn for the chips) are known from the start,
  like the first four, so an older save knows them too; roast glow gourd (lures orbs) and
  lavender shortbread (lures moths) are cards. Chips and guacamole is one of the night's snacks
  now and then. Every crop is loved by someone or goes into a dish someone loves
  (`tests/data/crops.test.ts`), and every dish is worth a quarter more than what goes in.

**Rejected:** a season that slows a crop out of it (decision 11); storing the season or a
`seasonal` flag on the planting (lane 2 never changes the save, and the day it went in already
says it); a letter with the new seeds for a town already going (one more piece of mail
machinery; the Seeds shelf has them every day, and the mayor's notes say so); giant pumpkins
(the patch pumpkin is already one) and a seventh food crop (the garden must stay half flowers).

## 177. Personal touches are parked until the game works for her

_2026-10-01, after both overnight lanes landed. The user: "Let's skip all of the personalization
questions for now. Keep track of them, but we want a functional game for her right now, then we
can add more personalized easter eggs."_

- **No questions between phases.** Sessions no longer ask for personal touches before a phase,
  and add no new numbered questions. Where a touch would go, a session picks the warmest
  sensible default and names it in its decision, as the lanes did.
- **The asked questions are kept.** 81–89 and 96–110 stay in `docs/handoff.md` under "Still to
  put to the user", marked parked, until the user takes them up again. Each already has a
  default in the game, so an answer is a row or a line, never a blocker.
- **Answers still land the same way.** Anything the user offers anyway goes into
  `personal_touches.md` and the game as before.

**Rejected:** clearing the questions (they're the easter eggs to come); asking them once more in
a batch (the user said not now).

## 178. A sheet on a phone on its side is two columns, the whole height

_2026-10-01, the shakedown before 0.2.3: everything the lanes landed, played with a lived-in
0.2.2 save, upright and on its side. She plays on its side (decisions 159–160)._

- **What was wrong.** On its side a sheet rose from the bottom stacked as upright: the head (title,
  search, filters) and, once a thing was tapped, its card in the foot left the body about 15
  pixels. The bag's bracelets went out of reach as soon as one was picked, the closet showed the
  top of her head, and the title's Tap to begin sat below the screen.
- **Two columns, the whole height.** In the landscape media query a sheet is a grid: its head and
  foot down the left (the head scrolling if they're crowded, as the shop's Sell tab is), its body
  the whole height on the right. Nothing in `openSheet` or any sheet changed; it's all CSS.
- **The title's picture stands beside the words**, scaled to the height.
- **Smoke's `sideways`** checks a sheet's list keeps most of the height with a card up, and that
  the title fits. Both fail without the fix.
- **The rest held.** The save goes from v27 to v31 with nothing lost; every sheet opens by real
  taps upright and on its side with no console errors; frame times match 0.2.2's (town 52ms
  against 49ms at a quarter CPU, home the same, within run-to-run noise).

**Rejected:** a smaller type or tighter head on its side (still no room once a card is up);
covering the strip with a full-screen sheet stacked as upright (the head and card alone fill
390 pixels).

## 190. The piano plays a tune in turn, and anything that plays is a `plays` on its row

_2026-10-01, session G2 (lane B). Personal touches parked (decision 177): the defaults are named
here._

- **`plays` names an instrument** (`'piano' | 'musicBox'`, `data/instruments.ts`), on a
  furniture row or a fixture row alike. Each tune is a `TUNES` row (its name, its instrument and
  the line she reads), its notes a `Tune` in `audio/pianos.ts`. Walking up to anything that
  `plays` sends a `tune` moment, which plays on the record's bus (the music hushed until it ends)
  and toasts its line. The next thing that plays is a row and some notes.
- **Each instrument plays its tunes in turn**, starting the day on one dealt from the day key
  (`world.instruments`, `Instruments`). Nothing is saved; L2's lessons can add tunes as rows.
- **Four piano tunes, all the game's own notes:** "Hush Up and Dance", in the style of "Shut Up
  and Dance" (her answer to question 32, first in the list), the "Moonbite Sonata", "Fur Elise"
  (a werewolf's waltz) and the "Skeleton Rag". The names are puns in the records' manner.
- **The piano is a piece** (`piano`, two tiles, an upright with a candle at each end), made at
  the workbench from the recipe `piano` (20 wood, 4 stone), whose card is on Cobweb Corner's
  shelf at 450. L1 may give the same recipe as Boothoven's third reward; a recipe she already
  knows is simply known.
- **The castle hall has a grand piano** (the `hallPiano` fixture, three tiles by two), and
  Boothoven's `grandPiano` (L1's, which merged first) plays too, its line giving way to the tune's.
  The hall's music box is folded onto `plays`: it now plays their first dance (the hall's
  Wonderwall-like theme on its tines), its line moved onto the tune's row.

**Rejected:** a playable keyboard (decision 136); picking a tune at random each time (two the
same in a row feels broken); folding the record player onto `plays` (it plays what's in her bag,
and dances, so it's not a list of tunes).

## 179. One sheet frame: a picture, tabs where there are sections, larger type

_2026-10-01, session U2 of 0.2 (lane A). Personal touches are parked (decision 177), so the
defaults below are the warmest sensible ones, named here._

- **The frame owns the head.** `openSheet` (`src/hud/dom.ts`) lays out a picture (optional,
  `picture`, a box of `THEME.picture`, 64px) beside the title and its line, then the tabs, then
  whatever the sheet pins under them. The old `head` option (a sheet's own head) is gone: the
  talk, greeting and pet sheets hand in their portrait as the picture, with the name as the title
  and "The vampire" or the pet's kind as the line.
- **Tabs are the frame's, with a panel each.** `tabs` puts a row of folder tabs (`role="tab"`)
  along the head and a panel per tab in the body (`sheet.panel(id)`); `onTab` hears a change,
  `show` changes it, `memory` remembers it while the game is open. Tabs only where a sheet has
  sections that stand apart: the shop (Buy, Sell), the creator (You, Hair, Face, Tattoos, her doll
  above them all), the closet (Clothes, Wrists, Tattoos, Face), the Cabinet (Cases, Shelves), the
  museum (To donate, On show), walls and floors (Wallpaper, Flooring). A collection's filter chips
  stay filters, not tabs: they narrow one list.
- **Pictures where the game has a drawing of the thing:** a neighbour's or pet's portrait, her
  broom and her rod in their colours. The default for the rest is none, rather than an emoji.
- **Larger type:** titles 25px, body 17px, lines 16px, buttons 17px, a row's note 14px.
- **Item cards:** the picture at 64px in a framed box, the name with the description under it
  beside it, the buttons below. The Cabinet's case card is drawn the same way.
- **Smoke** checks every sheet as its section opens it (`framed`): a title in the larger type,
  the picture when it has one, nothing wider than the phone, and every tab showing its own panel.
- **Decision 178 holds:** on its side a sheet is still two columns, the head (with its tabs) and
  foot on the left, the panels on the right; smoke's `sideways` is unchanged and green.
- Settings, the map and the calendar get the frame's type now and their own redesign in U4.

**Rejected:** tabs drawn by each sheet (the shop's old chip row): every sheet would have its own;
the doll as the closet's picture (64px is too small for her, so she stays above the panels);
tabbing the honesty stall (putting out and taking back read best side by side).

## 191. Boothoven writes soon, is welcomed round the well, and gives a record and a metronome

_2026-10-01, session L1 of 0.2 (lane B, beside G2). The plan's L1, and her answer 27: a letter
first, then the move, then a welcome party._

- **He writes two days after the game first knows of him, whatever the month.** A newcomer row
  may say `soon: n`: the save keeps the day the game first knew of them (`newcomers.heard`, save
  v32; an older save hears of him the day it first loads), and they write `n` days later, taking
  no month's turn from the others and not starting the month to the next over. Two days, so she
  meets him in the first week of the release without it being the very first thing she sees.
  A brand-new save hears of him on its first day too, so he is a new player's first newcomer.
- **Then he moves in, east of the square beside the salon** (a lot at 35,21; one bush was taken
  out of the map for it, the east meadow's spot moved to 37,26 and its lost-things spot to 38,26).
  His house is a tall plum townhouse with a quaver for a weather vane; inside, his parlour, a
  grand piano (a fixture, `grandPiano`: G2 and L2 make the town's pianos play), sheet music, and
  his keepsakes, a music stand and a framed page.
- **Then the welcome party, the evening after he moves in, round the well** (a happening
  `on: { welcome: 'boothoven' }`, 6 to 9pm, everyone at their party spot). Happenings are read off
  the day key alone everywhere else; the welcome party is the one exception, told the letters'
  days by `Newcomers` (`knowWelcomes`) rather than threading the save through every caller of
  `happeningOf`. The moving-in toast says when it is. He is at the holidays' parties round the
  well too.
- **His favours:** a lost page of music (a `LOST` row, `lostNote`; small events now deal lost
  things only among those who live here, so he loses nothing before he arrives), a tune for the
  fountain (stones to drop in, to hear its note), wood for his creaking bench, and a moonflower.
  He loves the moonflower, moonflower tea and the Fleetwood Mac-abre record, and likes records.
- **His rewards are his own shape, like Cody's:** at three hearts his record, the Boonlight
  Sonata (slow rolling triplets in a minor key, the game's own tune), and at six his metronome.
  The third, the piano's recipe at ten, waits for L2, since G2's `piano` hadn't merged when L1
  wrote his rewards. `tests/data/villagers.test.ts` names him beside Cody as the exceptions.
- **His look, from the doll's parts:** ghostly skin, shaggy white hair gone wild with composing,
  a black tailcoat and boots, and two touches of his own: a white cravat and a little lavender
  quaver that floats beside his head. At Halloween he goes as a rock star (week three).
- **Defaults chosen** (personal touches are parked, decision 177): his name, lines and loves are
  Claude's; nothing new was put to the user.

**Rejected:** writing in his month's turn (he'd wait up to a month, and the plan wants him in the
first week); a dated `from` on the row (nobody knows the release day); threading the newcomers'
letters through every happening call (eight call sites for one party); a `piano` furniture piece
of his own (G2's).

## 180. The neighbours sheet: a 👥 in the top bar, a list, and a page each

_2026-10-01, session U3 of 0.2 (lane A). Personal touches are parked (decision 177), so the
defaults below are the warmest sensible ones, named here._

- **A 👥 in the top bar**, between the day and Settings, opens `openNeighbours`
  (`src/hud/NeighboursSheet.ts`, through `NeighboursApi`). On a phone on its side it sits in the
  bottom strip with the rest of the top bar. Upright, to keep the bar inside 390 pixels in a
  festival (the day's chip with its countdown is 174 wide), the bar's gaps and the Candy's and
  day's padding are a little tighter, the day's chip gives way first (an ellipsis) on a narrower
  phone, and the month's trim is hidden below 420 pixels, where it had no room left anyway.
- **The list:** everyone in `VILLAGERS`' order, each a row with their portrait, hearts (a 🎂 on
  their birthday) and where they are now. A tap opens their page.
- **Who she has met** is `world.neighbourhood.knows`: her first six neighbours from the start
  (they're the town she moved into), a newcomer once she has talked to them or they're any
  hearts along. A newcomer who has moved in but isn't met yet is their shape (the portrait filled
  with one colour, `drawShadowPortrait`), "Someone new has moved in. Go and say hello!", and a tap
  finds them; one still to come is the shape and "Someone new is coming.", not a button. A new
  newcomer row (Boothoven) needs nothing here but a birthday.
- **A page each** is the U2 frame: their portrait, name and kind, tabs About and Gifts (remembered
  while the game is open). About: hearts, the band in words (getting to know you, friends, close
  friends, best friends at ten), where they are, their birthday, what they love (a grid of the
  items) and like (the kinds, in words). Gifts: the three rewards, each its picture, its name and
  what sort of thing it is, marked ✓ Sent once she's there, ♥ n before. Who gives what lives
  here, as decision 141 said.
- **Where they are** is `world.neighbourhood.whereIs`: the place they're in now, said as a
  sentence ("at home", "out in town", "at the Muse Hair Salon", "in Whisperwood"), with what for
  when it's more than their day: a happening of theirs (once they're there, not on the way), a
  visit (to a neighbour, or to her), her birthday party, or unpacking on moving day. A place
  outdoors she hasn't found is "somewhere you haven't been yet", so the sheet never spoils the
  hidden clearing.
- **Find walks, never hops.** `world.seek(id)` walks her up to them as a tap on them would (and
  the talk opens on arriving), only if they're where she is; otherwise the sheet says where they
  are and to head over. A hop to a neighbour would make the broom (P1) and the walk pointless.
- **Birthdays** are `src/data/birthdays.ts` (`BIRTHDAYS`, `birthdayOf`, `isBirthday`), a day that
  suits each: Maude All Souls' Day (2 November), Rufus May Day, Wrapunzel the day the boy king's
  tomb was found (4 November), Agatha midsummer (21 June), Barty the first day of spring (20
  March), Ollie World Post Day (9 October), Nessa the day the lake monster's photo was printed (21
  April), Gourdon Pumpkin Day (26 October), Hazel the Perseids (12 August), Boothoven Beethoven's own (16 December). Cody's is his own to
  tell, so he has a line, "He says it's tomorrow. It's always tomorrow.", after his habit with
  hers; the user can give a real date any time. For now a birthday is shown, not kept: no party,
  letter or calendar mark (U4's calendar could add the marks).
- **Smoke's `relations`** checks the 👥 is a thumb wide and clear of the day and Settings, the
  sheet and a page are on the frame, newcomers to come are shapes, Find walks her to someone here
  for a talk, and Find on someone elsewhere says where and leaves her standing. `sideways` checks
  the 👥 is on screen on its side.

**Rejected:** a teleport to a neighbour (the plan: never); one sheet with the list and a page
swapped in its body (the U2 frame's picture and tabs belong to the page); hiding the gifts she
hasn't reached yet (the plan asked to know what neighbours give); putting the birthday on
`VillagerRow` (a required field there would break lane B's Boothoven row mid-flight; the
`Record` in its own file asks the same of it, with a one-line fix).

## 192. Boothoven teaches a tune a day, and plays their duet at the castle on her anniversary

_2026-10-01, session L2 of 0.2 (lane B, after G2 and L1). Personal touches are parked (decision
177): the defaults are named here._

- **A lesson is a 🎹 in his talk, once a day, in his parlour, at friend.** Like baking with
  Wrapunzel (decision 168): `world.instruments.canLearn` wants him living here, three hearts or
  more (`tierOf`'s `friend`), the two of them in `boothovenParlour` (he's there most weekday
  mornings), a tune left to teach and today's lesson not yet had (`lesson:boothoven` in
  `Takings`, once a day). `learn` teaches the next, says his line for it, plays it through (a
  `tune` moment with a `line`) and is worth a little friendship (15 points). "Each visit" is read
  as each day: a lesson every talk would run through them in a minute.
- **Four lessons, in order, all the game's own notes:** the "Lantern Waltz" (F major, three-four),
  the "Cobweb Nocturne" (E minor, rolling eighths), the "Belfry Boogie" (a twelve-bar boogie) and
  the "Phantom Galop" (fast, A minor). Each is a `TUNES` row with `learnt: 'lesson'` and a
  `taught` line, its notes in `PIANO_TUNES`; a fifth lesson is a row and some notes.
- **What she has learnt is saved** (`tunes`, save v33; `Instruments.snapshot`), and every piano
  (hers, the hall's, his) plays it in turn with the four she knew: `tunesOf(instrument, learnt)`.
  A saved tune this build doesn't know, or one known from the start, is let go.
- **The duet is on her wedding anniversary (6 June), at the castle hall, in the evening.** A
  happening, `anniversaryDuet`, on a new kind of day, `{ special: 'anniversary' }` (any of
  `SPECIAL_DAYS`), 6 to 10pm, puts Boothoven at the hall's first stand, now beside the grand
  piano, and Cody by the cake to listen. "Their anniversary" is read as hers and Cody's: it's the
  day the hall was made for. Once she and Boothoven are close (seven hearts), walking up to the
  hall's piano while he's there plays "Forever Orbs" (their name for each other, personal
  touches), a duet: her tune on top, his a ghostly sine a third under. It's learnt then, and her
  pianos play it after. Before they're close the piano plays as it always does and he just
  listens; his line at the happening promises nothing.
- **The piano's recipe is his ten-heart reward,** and still a card at Cobweb Corner: the one
  recipe with both a `teacher` and a `card` (she may have bought it before he came; a recipe she
  knows is simply known). His rewards are a record, a piece and a recipe, so the villagers test
  checks three, six and ten hearts for everyone and his kinds on their own.
- **Defaults chosen** (decision 177): the tunes' names and his lines are Claude's; nothing new
  was put to the user.

**Rejected:** a lesson every talk (all four in a minute); a lesson anywhere he is (a piano lesson
wants a piano); taking the piano's card off the shelf (G2 shipped it, and some may have bought
it); the duet as a talk button (walking up to the piano is how everything that plays is played);
a `Tune` the two of them dance to, like the record player (a duet is sitting at the keys).

## 181. Settings, the map and the calendar on the frame: tabs, a compass of ways out, spans and birthdays

_2026-10-01, session U4 of 0.2 (lane A, its last). Personal touches are parked (decision 177), so
the defaults below are the warmest sensible ones, named here._

- **Settings has three tabs: Sound, News and Backup** (remembered while the game is open). The
  line under the title says whether the town is kept safe, where it's seen every time; Sound is
  the two switches, News the mayor's notes for this version, Backup the code (copy, share) and
  bringing a town back. No picture: the game has no drawing of a gear (decision 179's default).
- **The map opens on Ways out, then World.** Ways out is a compass: the place she's in in the
  middle ("you are here"), each edge's ways on that side of it, named once she has been there,
  "a way nobody takes" for a secret one and "somewhere still to find" otherwise; a way to a place
  she knows and can reach is a button that flies her there, the same `go` as a pin. World is
  the pin map as before. Nothing in the sheet names a place: a new `ZoneId` (lane C's fairground)
  is one more `ZONES` row and shows on both tabs by itself.
- **The calendar has tabs Today, Month and Coming up**, and today's mark as its picture (the
  day's first row, else the festival's, else a neighbour's cake, else a plain page with rings, two
  new 16-pixel marks in `calendarMarks.ts`), so it always has one.
- **A festival is one span.** Its days carry a band along their foot, drawn across the gaps
  between days and rounded where it begins and ends and where a week wraps; a key under the month
  names it and its dates ("1 October to 31 October"); a tap on a day says "Day 5 of 31"; Coming up
  gives its dates beside its name.
- **Birthdays of the neighbours she has met** (`knows === 'met'`, so a newcomer's waits until
  she has talked to them) are a lavender cake on their day (hers stays pink), a row in the day's
  detail and Today ("A gift today would make it."), and in Coming up for the month ahead. Kept as
  marks only: no party or letter, as decision 180 left it.
- **Smoke** checks each sheet on the frame (`framed`), the settings line and Backup tab, the
  ways out laid round where she is (west to the left), flying by a way, Coming up, October's band
  as five rounded runs with its key, Maude's and Wrapunzel's cakes in November, and on its side
  the map's compass on screen. Decision 178 holds: the three are two columns on a phone on its side.

**Rejected:** a tab per section of Settings as it was (five tabs for a sheet of a few buttons);
arrows drawn on the World map for the ways out (they crowd the pins, and a list round the place
reads plainly at a glance); every neighbour's birthday from the start (a newcomer she hasn't met
would be named before she knows them, against decision 162).

## 200. The Hollow Fairground, the place (0.2's M1, 2026-10-01)

Lane C's first session. **Decided:**

- **A place of its own, through a gate at the town's south-east** (`fairground` in `ZONES`, a
  new `MapZoneId`; nothing saved changed shape: the atlas keeps it by id). The road down the
  park's east side runs on to the bottom edge (row 49, columns 34–35) between two gate posts, the
  castle hill's kind of `gate` (decision 103), with a signpost (`FAIR`) beside it. Its `unlock`
  is `{ hearts: 1, with: 'boothoven' }`: meeting him and a first heart. The story is his: he
  hears its calliope from his window, the shut gate's hint names him, and he writes the
  `found:fairground` letter. On the world map at 44,80, below the town.
- **Its map** (`FAIRGROUND`, 30×34, its own legend `FAIR_LEGEND` extending `LEGEND`, since the
  shared legend has no free letters: `D` stage, `I` tent, `3`–`6` stalls, `7` big wheel, `!` a
  light pole): the way in from the gate on the west, a midway avenue all round with an aisle down
  the middle, the stage at the top with a square before it, the fortune tent beside it, a ring of
  four stalls facing in (ring toss, corn dogs for question 33, hook-a-ghost, toffee apples, each
  a prop id and a named spot at its counter for M2), and below, the big wheel and a pumpkin
  field. `FAIRGROUND_SPOTS` names the stage, each stall, the tent's flap, the wheel, the midway
  and the field.
- **String lights hang between poles** (`lightPole`): each pole swags its bulbs half way to the
  next, so poles three tiles apart make one unbroken string. The bulbs are keys `0`–`3`, never
  outlined, lit after dark like the festival's eave lights. Art is all in
  `src/sprites/fairground.ts`, from the building kit; the stalls are one drawing with a sign and
  wares each.
- **The fortune tent is a room** (`INTERIORS.fortuneTent`: a fortune table with a crystal ball
  and star charts, fixtures `fortuneTable` and `starCharts`), and Agatha's on weekend afternoons
  (1 to 3pm, behind the table); she's in town at noon still, as the villagers test asks. M2
  makes the table read fortunes.
- **Critters:** pumpkin bats, pumpkin toads and fireflies live only here (by the pumpkin field,
  and drawn to the string lights); candle moths, velvet and lantern bats, owl-eye, veil and
  mourning-cloak moths, skull and moss beetles and ladybugs come here too. Moving three out of
  town left fewer others there for the fog's orbs to crowd out, so the weather test's bar for
  orbs in the fog is 1.15× rather than 1.2× (it was passing by under 1% before). The rarity
  test's year still fills the Cabinet.
- **A tune of its own:** a calliope waltz (`fairground` in `THEMES`), in the three-four
  Boothoven's letter mentions.
- **Defaults chosen** (personal touches parked, decision 177): the stalls' choice, Agatha as the
  fortune teller, the critters and every line are Claude's; nothing new was put to the user.

**Rejected:** the fairground's gate on the graveyard's side (the graveyard is in the south-west
corner, hedged; the park's east road already ran to the bottom edge); an entrance arch over the
way in (a prop is solid over its footprint, so an arch she walks under needs drawing over tiles,
not worth it for M1); new critters of its own (art, items, museum letters: a session of its own).

## 201. The fairground's activities are rows, and a go is paid as it ends (0.2's M2, 2026-10-01)

**Decided:** what there is to do at the Hollow Fairground is a table, `ACTIVITIES`
(`src/data/activities.ts`), worked out in `src/systems/activities.ts` and done by
`world.activities` (`Activities`). A row is what she walks up to (a stall's prop, or the fortune
tent's `fortuneTable` fixture, which now `opens: { activity }`), what a go costs, its `hours`
(windows, `weekends`, and all day through a `festival`), what it `does`, and its keeper's line.
Arriving at one opens it (`hud.openFair`, `src/hud/FairSheet.ts` through `FairApi`, one small
sheet per kind on U2's frame); shut, it toasts when it opens next. Three kinds, five rows:

- **A game of taps** (`game`: ring toss at the ring toss stall, 3 rings at 5 bottles, afternoons
  and evenings; hook-a-ghost, 3 hooks at 4 ghosts, weekend afternoons and evenings; both all day
  in the Halloween Festival). Each throw one target glints, and a throw at it always lands; at
  another it lands 40 times in 100. The prize is by how many landed, from none (a sweet, "for
  trying") to all three (a keepsake: the ring toss rosette, the plush ghost), so there's always
  something (decision 11). **A go is paid for as it ends, with its prize**: a go left half thrown
  costs nothing, and nothing of it is saved. Every prize sells for less than a go
  (`tests/data/economy.test.ts`), and the top ones are keepsakes worth nothing, so no go makes
  Candy however she throws.
- **The fortune** (`fortune`, at the table): once a day for 10 Candy (`fortune:read` in
  `Takings`, `onceADay`), then free to read again all day. The day's line is dealt from the day
  key (`FORTUNES`), and the lucky critter is one `isAbout` from now until the day turns, one she
  hasn't caught if there is one, with the first hour it's out and one of its places. Agatha reads
  it (her portrait, her opening line) while she's in the tent, weekend afternoons; otherwise the
  ball reads by itself.
- **Snack stalls** (`sells`): the corn dog stall sells corn dogs (her answer 33), fried pickles
  and vinegar fries (answer 80), and tonight's snack by day (`tonight`, `snackOn` in
  `systems/gathering.ts`, the same deal as the night's); the toffee apple stall sells toffee
  apples and popcorn. At twice their value, as a shop sells a thing for her bag. They're `snack`
  items, so eating one is a spring in her step (`effectOf`'s pep), as the night's snacks are.

**No save change:** the fortune is a `Takings` key; a go lives only in memory; prizes and snacks
are in her bag. Six new items with icons (`cornDog`, `friedPickles`, `vinegarFries`,
`toffeeApple`, `ringTossRosette`, `plushGhost`).

**Defaults chosen** (personal touches parked, decision 177): the games, their prizes, prices,
hours and every line are Claude's; the snacks are her answers 33 and 80. Nothing was put to the
user.

**Rejected:** paying for a go as it starts (a sheet closed or a reload mid-go would lose it);
games of pure luck (a glinting target gives her taps a point, and makes the top prize hers to
earn); timing-based games (a real-time tap against a moving marker is fiddly on a phone and in
tests); Candy as prizes (any Candy back makes a loop to guard); a shop row for the snack stalls
(`SHOPS` deals stock by the day and window and pays her for selling, more than a stall of four
things needs).

## 202. The calendar comes to the fairground once its gate is open, and stays in town till then (0.2's M3, 2026-10-01)

Lane C's last session. **Decided:**

- **A happening row may say where it goes at the fairground** (`fair` on a `HAPPENINGS` row: how
  they gather there, an `Outdoors<'fairground'>`; the words the calendar says, "at the
  fairground's stage"; and what's set out there). `venueOf` (`systems/happenings.ts`) says where a
  happening is today, and everything that asked `where` or `place` (placing the neighbours, whether
  one is going on in a place, the neighbours sheet, the calendar, small talk, the moving-in toast,
  what's set out) asks it instead.
- **Moved to the stage:** the costume contest (the town lined up along the front of the stage,
  `lineUp1`–`lineUp10`, facing her, crowned with the 👑 as before, `world.finale` unchanged since it
  only asks whether a neighbour is where she is), the Halloween party after it (its chili table, the
  town's pumpkins and her cat-o'-lantern set out round the stage), Thanksgiving dinner, the New
  Year's countdown and the newcomers' welcome parties, each neighbour at a place of their own before
  the stage (`STAGE_SPOTS`, apart from the line-up so Boothoven, at the party during the contest,
  never shares a tile). **Carols stay round the well**: the town's Christmas tree stands in the
  square, and the carols are sung round it ("Carols by the well" is the name). The everyday ones
  (book club, the egg hunt by the willow, the fireworks picnic by the pond…) stay where they are:
  each belongs to its place.
- **Nothing is lost while the gate is shut** (decision 11): until the fairground opens (a heart with
  Boothoven, decision 200) every event happens in town exactly as before. Which it is comes from the
  atlas, already saved: `Travel` tells `systems/venues.ts` (`knowFairground`) as the world is made
  and the moment the gate opens, the same way `Newcomers` tells the happenings its letters
  (`knowWelcomes`). **Nothing new is saved**; `SAVE_VERSION` stays 33.
- **Market day's table moves to a stall by the stage** (`marketStall`, the stall drawing with
  baskets of apples and gourds and jam jars, `8` in `FAIR_LEGEND` west of the stage; two trees moved
  aside for it): a shelf may `moves` to another shop once the fairground is open, dealt the same,
  so Cobweb Corner's `Market table` becomes the `market` shop's (`SHOPS.market`, no shelves of its
  own). Walking up to it opens it on market day; any other day it says when it's full.
- **Saying where to go:** market day's `about` and morning toast have fairground words (`fair` on
  a `CALENDAR` row, read by `wordsOf`); the calendar's gatherings and a newcomer's moving-in toast
  give the venue's place; and the noticeboard pins up a poster for each of the day's events still
  to come (`postersOn`: market day, all day, and each happening with its hours and where, leaving
  out an everyday one whose host is at a holiday's), above the notes.
- **Smoke:** the finale is at the fairground now (the town's version is held by vitest, since smoke's
  earlier `fair` section opens the gate for good), with the chili at the stage; `holidays` has
  Thanksgiving at the stage with its poster, and market day's stall; `newcomers` Boothoven's
  welcome there.

**Defaults chosen** (personal touches parked, decision 177): which events move, where everyone
stands and the stall's wares are Claude's. **Left for later:** her answer 9, a scavenger hunt on
the calendar (clues round town and a prize, `M2, M3` in "Her touches"): it's a feature of its own
(clues, a trail, a prize and its art), more than M3's size, and nothing in M3 stands in its way; a
hunt could start at the stage as one more `fair` row.

**Rejected:** moving every happening to the fairground (the pond's picnic and the willow's egg hunt
are about their places); storing which events have moved (the atlas already knows); a market only
up on market day as a set piece (a stall that's always there, empty between, tells her where to
come back to); putting the market table at one of M2's stalls (they're games and snacks, with
their own hours).

## 210. The review before 0.2.4: old saves as fixtures, his stand at the duet, the world's options apart

_2026-10-01, session V1, the last of the 0.2 plan: the shakedown, the architecture review and perf
after the three lanes (U2–U4, G2, L1, L2, M1–M3). Personal touches parked (decision 177)._

- **Lived-in saves from her phone are fixtures.** One as 0.2.3 wrote it (v31) and one as 0.2.2
  did (v27), each made by that release's own code (a farm, a decorated home, recipes, friends at
  every band, Cabinet finds, bracelets worn, newcomers written, the broom away from home), live in
  `tests/persistence/fixtures/`, and `tests/persistence/livedIn.test.ts` holds that nothing in them
  is lost on the way to this build's save. A later release adds its own when its save changes
  shape. Loaded in a real browser they lost nothing, nothing was set aside, every sheet opened by
  real taps upright and on its side with no console errors, and everything the lanes added played
  through by real taps.
- **Boothoven sits at the piano's upper end for their duet.** His stand in the castle hall was the
  tile walking up to the hall piano puts her on, so she stood inside him while they played. The
  hall's first stand is now one tile up (`INTERIORS.castleHall.stands[0]`), and the duet's test
  holds them on different tiles.
- **The world's options are a file of their own** (`world/options.ts`: `WorldOptions`,
  `fromSave`, `WorldSave`), and the six reads every neighbour-facing service took (her name,
  where she is, where a neighbour is, their hearts, whether they live here, `thank`) are one
  `TownReads` made at the top of `WorldParts`' constructor. `build.ts` went from 730 lines to 612.
- **The split by area is left for the next session that adds a service**, as it can't be done
  cleanly in one sitting alongside a release: the constructor's reads run forward (the
  neighbourhood is read by services made before it), so each area becomes a function taking the
  shared parts (`ctx`, the keepers, `town`) and returning its services, assigned to the fields in
  the constructor, in this order: the home's (`Decorator`, `RecordPlayer`, `Instruments`), the
  passive Candy's (`CandyTree`, `HonestyStall`, `Visits`), the calendar's and festival's
  (`Calendar`, `Holidays`, `TrickOrTreat`, `PumpkinPatch`, `Finale`), the fairground's
  (`Activities`). Those needing no forward reads go first.
- **Perf walks the fairground too.** No frame doubled against 0.2.3; the numbers are in
  `docs/architecture.md`.

**Rejected:** the split by area now (a release isn't the place for a 400-line move that only
reshuffles); one builder class per area holding back-references to the world (the forward reads
are the reason it's one constructor, and a back-reference is what decision 84 took out); making
walking up to a piano avoid a neighbour's tile in general (the stand is the one place they meet).

## 211. Nothing is gated, and new neighbours come with releases (2026-10-01, for 0.2.5)

**Decided:** the user asked that every villager already made live in town now, that nothing keep
her from anything in the game, and that from here on new neighbours arrive with updates, perhaps
themed to the update, rather than over time in play.

- **Everyone lives here from the first day.** The newcomers' arrivals (phase T, decision 125, and
  0.2's L1) are retired: no letter a month, no moving day, no boxes or "coming soon" signs, no
  welcome party, no silhouettes on the neighbours sheet, no lines held back for someone not yet
  here. `Newcomers` and `systems/newcomers.ts` are gone; what's left of the lots is
  `systems/lots.ts` (`LOTS`, `lotOf`, `lotFor`) and a `Lots` that always has its houses up.
  Visits are dealt among all eleven (`visitsOn(day)`), and a lost thing can be anyone's.
- **Save v34 lets go of `newcomers`.** The letters they wrote stay in her mailbox and still read:
  each villager row keeps its `wrote` for that. The lived-in fixtures hold that nothing else is
  lost (`RETIRED` in `livedIn.test.ts` names what was let go on purpose).
- **Every place is open from the start.** Lantern Shore, the castle hill, the great hall and the
  fairground are `{ open: true }`; their `shut` and `opened` lines are gone. The hidden clearing
  stays a `secret`: it was always open, only off the map until she finds it. The `Unlock` rules
  and gates themselves stay, unused, for a later place that wants one.
- **Her skates are in every bag** (first in `STARTER_BAG`, and topped up in an older bag on load),
  so the ice is hers from the start; Cody's Whisperwood letter no longer sends them. A keepsake is
  never given or sold, so they can't be lost. Sliding back off the ice without them is kept, held
  by tests that take them away.
- **The castle key and the heart key are still buried** and dug up as before, keepsakes now: the
  gates they fit stand open anyway.
- **Agatha's broom comes on her first day** (`BROOM_AFTER_DAYS` 1).
- **Boothoven teaches whenever he's in his parlour**, a tune a day, and plays their duet on her
  anniversary, with no hearts asked for either.
- **With the gate open, the calendar's big evenings are at the fairground's stage from the
  start** (decision 202's `fair` rows), the finale included. Boothoven, who lives here now, takes
  a seat at film night (`filmBackCorner`).
- **What still grows with play is what she collects, not what she can do:** a band's reward and
  a keepsake at their hearts, recipes and pieces bought or made, critters caught, the mayor's
  mystery, and the calendar's days. Shops and stalls keep their hours.

**Rejected:** keeping the newcomer machinery and only writing every letter on the first day (a
day of five letters and five moving days is a muddle, and the machinery would be kept for nothing,
since new neighbours now come with releases); deleting the slide off the ice (it is the creek's
character, and costs nothing once she always has her skates); taking the keys out of the ground
(digging them up is still a nice find).

## 212. 0.3 lands as five lanes on `v0.3-dev`, two running at a time (2026-10-04)

**Decided:** `docs/v0.3_plan.md` is the plan after 0.2.5: the user's third list and what she
plays most (collecting critters, buying things, decorating), as sessions sized to one context
window each in five lanes by the files they own, W1 (the `build.ts` split by area, decision 210)
alone first and V1 alone last. **The user asked for two lanes at a time**: lanes 1 (her and the
view) and 2 (her home) start first, lane 3 (the farm) when lane 1 finishes, lane 5 (shopping) when
lane 2 finishes, and lane 4 (collecting) last, by which time F1 and S2, which two of its sessions
wait on, have merged. `v0.3-dev` is the integration branch, made from `main` at 0.2.5; `main`
gets a release only at the user's word. A session that changes the save bumps in its last commit
after merging `v0.3-dev`, and the coordinator merges those PRs one at a time (decision 163's one
save lane doesn't fit four lanes that need the save). Decision blocks: the forks 212–217, lane 1
from 220, lane 2 from 230, lane 3 from 240, lane 4 from 250, lane 5 from 260.

**Rejected:** five lanes at once (the usage limit goes as fast as there are lanes; the user chose
two); one lane (the chains are independent, and 0.2's three ran cleanly).

## 213. A farm of its own west of town, and her kitchen garden stays (2026-10-04, fork 1)

**Decided:** the user keeps "her personal plantation" and builds the farm too. **Boo Acres** is a
new place down the main road west of town (the town's west edge at rows 14–15, mirroring the way
to Whisperwood), with long rows of beds, a greenhouse, an orchard, a pond, a barn, a farmhouse and
a seed cart (F1, F2). Hosta La Vista Farm beside her house keeps every bed and everything planted
in it, as do the plots by the creek and the lake, since a bed she planted yesterday should be
where she left it (decision 11). `Farm` keys beds by place already (decision 165), so the new
place's beds grow, water, sprinkle and sell like any other.

**Rejected:** moving every bed to the new place and giving the fenced farm to her yard (loses
plantings, and the farm by her house is the game's first picture of her).

## 214. Scarah, a scarecrow, is the neighbour who comes with 0.3 (2026-10-04, fork 2)

**Decided:** decision 211's "a new neighbour comes with a release, themed to it": 0.3's is the
farm, so its neighbour is **Scarah**, a scarecrow who came to life one harvest moon (burlap, a
straw bob, a patched sundress, a crow called Cornelius on her shoulder who says one word), living
in the farmhouse at Boo Acres, there from the moment the release lands, with a schedule, lines in
every band and per window, loves, likes, favours, rewards, two keepsakes, her place in every
happening and a costume for October (F3).

**Rejected:** a critter-keeper at the farm instead (the farm wants a farmer; a bug collector can
come with a later release); no neighbour this release.

## 215. Decorating grows in all three directions (2026-10-04, fork 3)

**Decided:** on tables (H3: surfaces and small pieces), into a second room (H4: rooms as rows,
a doorway in the back wall, built by a recipe) and out into her yard (H5: a `yard` rect of the
town map decorated as her home is, with outdoor pieces), in that order, each a shape the next
builds on, after H1 (the chest takes things) and H2 (display pieces). All five in lane 2.

## 216. Fossils are a new collection, dug up daily (2026-10-04, fork 4)

**Decided:** a mound a day in each place she has found, dealt from the day key, dug by walking up
as the keys were, giving a fossil (a new item kind, by rarity) or now and then a bead or Candy;
fossils fill a Fossils tab in the Cabinet, a seventh case at Wrapunzel's museum and a shelf
milestone with a display piece (C1). The collecting she loves with no new verb to learn.

## 217. The lake's plot moves, and the zones test learns to see a break (2026-10-04, fork 5)

**Decided:** the four beds at Lantern Shore's south-west corner and the lamp beside them cut the
west bank off from the rest of the shore, joined only by the frozen creek. The beds move up the
west bank and the lamp a tile over, a migration moves any plot planted at the old tiles with
them, and `tests/data/zones.test.ts` flood-fills every place without ice and with every lot's
house standing, so it can't happen again (F0).

## 218. The world is made by area, and the honesty stall with the workbench (2026-10-04, W1)

_Session W1 of the 0.3 plan, before the lanes: decision 210's split of `build.ts`, done. Nothing
she sees changes; no save change. Personal touches parked (decision 177)._

- **Each area is a function in `src/world/areas/`** taking `Shared` (`ctx`, every keeper, the
  town's reads, the options, the town's map and the places beyond it, and `movement` read late)
  and the services of earlier areas it needs, and returning its own as an interface; the
  constructor in `build.ts` assigns them to the same fields by destructuring, so TypeScript still
  holds every field assigned. The keepers are made by `keepersOf` (`shared.ts`), `Atlas`,
  `Porch`, `Keepsakes` and `Dug` with them. `build.ts` went from 612 lines to 370, its
  constructor from about 310 to about 100.
- **The order is: keepers, `making`, `passive`, `places`, the garden, gathering, shops and
  mailbox (one line each, left in the constructor), `neighbours`, `mystery`, `festivals`,
  `outdoors`, `fairground`, `catching`, `going` (movement, travel, broom), the `crossed` reset,
  digging, `homeServices`, `petServices`, `her`.** The areas needing no forward reads come first,
  as decision 210 asked, and the rest read what's made later through a function. What a service
  listens for (`crossed`, `opened`, `bag`, `cabinet`) is still heard in the order it was before:
  the world's reset, the record player, decorating, then the pets on `crossed`; the mystery
  before the broom on `opened`; hands, novelty, then milestones on `bag`. Services moved past one
  another read nothing at construction that another of them changes.
- **The honesty stall is made in `making`, before the workbench, not in `passive`.** The
  workbench builds the stall's second shelf, so it's handed the stall; `Belongings` is handed the
  workbench; and `Visits` is handed `Belongings` for a gift of furniture. The passive Candy's area
  can't make both the stall (before the workbench) and the visits (after `Belongings`), so it
  keeps the visits and the candy tree, and the stall goes with what builds onto it.
- **A new service** is a line in its area's function and interface, a field in `WorldParts` and
  its assignment in the constructor. One that listens for a signal another already hears goes in
  an area made after that one, so it hears it after, as everything did before. A new area is a
  file in `areas/` and a call in the constructor, after the areas it reads.

**Rejected:** handing the stall to `Workbench` or `Belongings` to `Visits` through a function
(it changes two services' shapes to keep one grouping); `Object.assign(this, area(...))` with the
fields declared `!` (shorter, but a field an area forgot would go unnoticed until it was read);
an area per service, or the four areas of decision 210 alone (they hold twelve of nearly
sixty parts, which would have left most of the constructor as it was; the fourteen functions keep
each under about 45 lines).

## 220. Her shoes go on under the first hem that hangs over her legs (2026-10-04, A1)

_Session A1 of the 0.3 plan, lane 1: the user's "boots don't go under dresses". No save change.
Personal touches parked (decision 177)._

**Decided:** where her shoes go among her clothes is worked out from what else she has on, in
`layerOf` (`src/sprites/doll.ts`), not fixed in `WORN_ORDER`. A piece **hangs over** her legs
(`hangsOver`) if it is a skirt, a dress with a skirt, or the opera coat's tails (`HEMS`: the
sundresses, the collar dresses, the pleated, skater and tulle skirts, the ball gown, the velvet
dress, the butterfly-wing dress, the opera coat), or the vampire cape seen from behind. With one
on, her shoes go **just under the lowest of them**, so a boot's shaft is hidden by a hem as her
shin is and shows again below it; with none, they keep their own place after the outer piece.
Either way they stay over tights and trousers, which are always on first, so knee-highs still
pull up over jeans. Nothing that paints her legs comes between: the only tops that do (the
spaceman suit, the mummy wraps) are dresses, so no skirt goes under them, and an outer hem puts
the shoes after them anyway.

- **The whole shoe moves, not just its shaft.** The plan allowed for a shoe's foot and sole
  staying on top while its shaft went under. Every hem but the gown's ends above her feet, so
  they are on top already; the gown is to the floor, and its last row over the top of her foot
  is the point of it (the bug list had "every shoe over the gown's last row"). Moving the whole
  layer keeps `pieceRows` a function of the piece alone, so its cache key is unchanged, and
  `dollKey` already names everything she wears.
- **A cape is a hem only from behind.** From the front and side it is drawn only round her, never
  over her legs, so where her shoes go makes no difference there; from behind it falls over her
  to the ankle. Giving it a back and front layer is A2's.
- **Held by `tests/sprites/doll.test.ts`**: every shoe over every hem's first cut, from every
  side, standing and both steps, leaves each pixel of the hem as it is barefoot; the sundress
  with knee-highs matches it with flats at the hem, and over jeans they differ. The gallery's
  `doll:hem:<id>` shows each hem with every shoe, standing, both steps, from behind and from the
  side mid-stride (`npm run sprite -- 'doll:hem:*'`).
- **The neighbours follow the same rule.** Their clothes are drawn in the order each figure's art
  lists them, by hand, and Hazel, Wrapunzel and the rest in a skirt list their Mary Janes after
  it, whose straps came over the hem mid-step. `figureLayers` (`src/sprites/villagers.ts`) draws
  them through `shoesUnderHems`, which moves shoes listed after the first hem to just under it,
  so a skirted neighbour (Scarah, in F3, among them) needs nothing of her own. One changed line in
  a lane 3 file, made while lane 3 hasn't started.

**Rejected:** clearing a shoe's pixels wherever a hem is (a mask, the same picture, but the shoe's
rows would come to depend on the rest of her outfit and need a cache key per outfit); a shaft and
a foot layer per shoe (twice the layers for a difference only the gown would show, and there the
wrong way); a flag per boot (the plan asked for a rule, and the hem, not the boot, is what
decides).

## 221. Capes and wings have a layer behind her and one over her, and her hair tucks in (2026-10-04, A2)

_Session A2 of the 0.3 plan, lane 1: the user's "hair and cape/back costumes interact oddly". No
save change. Personal touches parked (decision 177)._

**Decided:** what she wears on her back (`BACKS` in `src/sprites/doll.ts`: the vampire cape, the
bat wings and the butterfly-wing dress) is drawn in up to three places, not one. `backRows(worn,
view, body, 'behind' | 'over')` gives the part **behind all of her**, drawn before her skin, so
her body, any skirt's flare and her hair cover it with no clearing of its own; and the part
**over all of her but her hat**, drawn straight after her hair, so gloves, bracelets, shoes and
hair are under it. `pieceRows` keeps what lies on her in the piece's own place: the cape's
shoulders, the wing dress's dress, nothing of the bat wings.

- **From the front and side**, wings are behind her, and so is the cape but for its shoulders.
  **From behind**, all of each is over her: the wings reach in to meet down her spine (the
  butterfly's with a dark body where they're sewn on), and the cape covers her from its collar
  to her ankles, wider at the shoulders than before so no style shows past it.
- **Her hair is tucked inside the collar, from every side.** That is the one picture that never
  threads hair through the collar: from the front the collar is behind her head and its points
  stand up beside it, from row 8, wide of every style (the bunches included); from behind the
  collar is a fan over the back of her head, lined along its top; from the side the cape's top
  half, collar and all, is over the hair hanging behind her, and its bottom half, from her hips,
  behind her skirt. The cape falls straight from the collar's back from the side now, so long
  hair doesn't show past it.
- **The plan's "front layer for the collar drawn after the hair" is not what was built.** Drawn
  over her hair from the front, a collar that shows past a bob has to cover the sides of it, and
  long hair's locks would come out from under the collar onto her chest. The collar goes behind,
  with points that rise clear of the hair instead (as Cody's do), and what goes over the hair is
  everything from behind (which the plan put only after gloves, shoes and bracelets, leaving long
  hair over the cape and wings).
- **The neighbours do the same.** `figureLayers` (`src/sprites/villagers.ts`) draws `backRows`
  behind them and over them; the over part comes after their `over` touches, since Wrapunzel's
  wraps are as much her hair as her hair. Wrapunzel's and Cody's butterfly costumes are the two
  that wear one today. Cody's own cape is a touch of his and is unchanged.
- **A1's rule is unchanged.** The cape is still a hem from behind (`hangsOver`), so her shoes are
  under it, and the hem test reads its over part as the hem it is.
- **Held by `tests/sprites/doll.test.ts`**: no cape or wings changes a pixel of any skirt below
  her hips from the front or side, standing or mid-step; nothing worn on her back changes a pixel
  of any hair style from the front, and the collar's points show beside every one; from behind,
  each over part is the same pixels whatever her hair, gloves and bracelets; and from behind the
  cape is the same from its collar down whatever her hair. The gallery's `doll:back:<id>` shows
  each piece over every hair style, from the front, behind (standing and a step) and the side,
  then with gloves, bracelets and a flared skirt (`npm run sprite -- 'doll:back:*'`).

**Rejected:** the collar over her hair from the front (above); her hair over the cape and wings
from behind (long hair hid the bat wings whole, and the cape's collar with them); one layer
cleared by hand wherever her skirts and hair are (the cape's rows would depend on the rest of her
outfit, and the cache key with them).

## 222. A tree goes see-through while it hides her, or something near her she might want (2026-10-04, A3)

_Session A3 of the 0.3 plan, lane 1: the user's "things behind trees are hard to see; see-through
when under them". No save change. Personal touches parked (decision 177)._

**Decided:** after `OutdoorView.draw` sorts what stands in a place, a tree, old tree, willow or
candy tree (a grown one in a sapling's ring too) whose crown hides **her**, or hides something
**within three tiles of her** that she might want (a ready rock, toadstool, flower patch or other
giver, the snack, an undug mound, an Easter egg, a neighbour, a critter, a pet, Fibi's bone), is
drawn at half alpha. Wes is never something she wants found: he's meant to be half hidden.

- **What hides what is pixels, not boxes.** `coveredCrowns` (`src/render/occlusion.ts`) counts
  the pixels a crown draws over a thing drawn before it (its feet higher up), from each sprite's
  mask, read once from its pixels and kept (`maskOf`). It takes twelve of them, or all of a thing
  smaller than that, so a leaf over her hair or the corner of a trunk beside her doesn't fade a
  tree, and her standing behind one does.
- **Near her, not anywhere on screen (`nearHer`, three tiles between their feet).** The plan
  had anything she might want on screen. Tried in Whisperwood, that faded about two dozen trees
  at once (toadstools, flower patches and critters stand behind half of them), and the wood
  turned to glass. Near her, the tree in front of what she's walking up to fades as she comes,
  which is when she wants to see it.
- **Eased by the simulation's steps, like the camera.** `SeeThrough` is view state: each draw
  tells it which crowns hide something, and each fixed step (`follow`) moves a crown's fade
  200ms towards half or back, smoothed at both ends. A crown stays faded 250ms after it's clear,
  so her walk frames and a fluttering moth moving a pixel in and out of its edge never flicker
  it; it only ever goes one way until it's done or turned back. Leaving the place clears it.
- **Copies, never mutation.** `this.props` is kept from frame to frame, so a faded crown is a
  copy with `alpha` in the frame's own list. A tree's drawable carries `crown`, its tile's key,
  a field added to `Drawable`.
- **The glow behind a see-through thing keeps its share.** `drawLight`'s erase pass rubs out
  the glow behind each sprite at that sprite's alpha, so a moth glowing behind a faded tree
  still glows through it. A ghost pet and a fish's shadow, the other see-through things, now
  let the glow behind them through as well, as they should have; their own glow is as it was.
- **Held by** `tests/render/occlusion.test.ts` (the pixel count, in front or behind, the
  threshold, near her, the fade only ever one way, the linger, turning back part way) and
  smoke's `seeThrough` section: a real tap walks her in under the tree at Whisperwood's
  crossroads, that tree is drawn at half (`view.seeThroughCrowns()`, `.smoke/see-through.png`),
  and walked back out it comes back solid, frame by frame at 60fps, never going down again.

**Rejected:** fading for anything she might want anywhere on screen (above); a tree's whole box
rather than its pixels (a tree's box is far wider than its crown, and she'd fade a tree she
stood beside); fading by the real clock in `draw` (the fade would run at the phone's frame rate,
and smoke cranks frames faster than real time).

## 223. Food says what it does, and a chip in the top bar while it's doing it (2026-10-04, A4)

_Session A4 of the 0.3 plan, lane 1: the user's "food buffs don't show; what a food does isn't
clear". No save change. Personal touches parked (decision 177): the words are the warmest plain
ones, worked out from the effect._

**Decided:** what eating something does is a fact of its row (`effectOf`, decision 122), so the
words for it are worked out from the effect in one place, `src/hud/food.ts`, and never written
per dish.

- **Every card for a dish, snack or treat says it, under whatever else it says.** `itemCard`
  keeps a line of its own (`.hud-eats`): "Eat it: a spring in your step till the window turns.",
  "Eat it: the fish bite sooner till the window turns.", "Eat it: a moth comes out to see what
  smells so good." (a lure lasts till it's caught as well, so it says no "till"). It stays put
  when the card says something new (`say`, the bag's "Mmm!"), so the bag, the chest's Items tab
  and the shop's Sell tab all have it. The shop's shelves and the fairground's snacks add it to a
  row's line (`aboutFood`), and so does the stove under each dish.
- **The stove's groups are named as the cards say it:** "Spring in your step", "Fish bite
  sooner", "Lures a critter" (`EFFECT_GROUPS`, `effectGroup`), not Pep, Fishing and Lures. The
  filter row scrolls sideways on a phone, as the bag's does.
- **A chip in the top bar for each thing a meal is doing** (`src/hud/MealChips.ts`, through
  `MealsApi`): the dish's 16-pixel picture at 2×, a thumb high, between the day and the 👥.
  Every effect ends as the window turns (decision 122), so "till evening" is said once, small,
  under the last chip, and a tap on any says what it's doing ("A spring in your step till this
  evening."). The chips go when the window turns, or a lured critter is caught: they follow the
  bag (eating and a catch both change it) and the day (`today`, the window turning), drawn again
  only when what they show changes. `Kitchen.buffs()` says what's on: the effect, what she ate
  for it and the window it lasts till.
- **What she ate is kept while the game is open, not in the save.** The save keeps only when
  she ate for each effect (`Meals`), and lane 1 never touches the save. Opened again mid-window,
  a chip shows the first dish that does the same thing (`dishFor`: pumpkin soup for a spring in
  her step, the chowder for the fish, the moonpetal cake for a moth…), which still says the
  right thing; its tap names no dish. Keeping the item would be one optional field in `kitchen`
  for a later save-changing session.
- **On a narrow phone held upright, the day gives up what's on while a chip is up** (the
  festival's icon and countdown, a happening's icon), so its date stays whole beside the chip;
  the calendar, a tap away, still says it all. On its side, the strip has room for everything.
- **The `ate` moment goes through `moments.ts` like every other:** the bag's Eat plays it
  (`play([ate])`, the munch and the save), and says it on the bag's card; `eventToast` gives it
  no toast, since the sheet is up and a toast behind it would only be half seen (as `made` and
  `cooked` do).
- **Held by** `tests/hud/food.test.ts` (a line for every food, the card's line through `say`
  and not for a seed, the stove's groups and rows, the chips: one each, "till" once, the tap,
  gone), `tests/world/cooking.test.ts` (`buffs` till the window turns, a lure till it's caught,
  the stand-in dish after a reload), and smoke's `cook` section: by real taps the soup's card
  says what it does, no chip before she eats, the chip after, a tap on it says it, after a
  reload and on its side too, each a thumb's size, clear of the day (whole), the 👥 and Settings,
  the bar not spilling over (`.smoke/eat-card.png`, `.smoke/meal-chip-*.png`).

**Rejected:** a chip with "till evening" beside each picture (three of them crowd the day off a
phone held upright, and they all end at the same moment); saving what she ate (lane 1 never
touches the save, and the stand-in dish says the same thing); a toast as she eats as well as the
card (behind the bag's sheet, half seen).

## 230. Her storage chest takes things from her bag, at home (2026-10-04, 0.3's H1)

_Session H1 of the 0.3 plan, lane 2. Personal touches parked (decision 177): no question asked;
the words on the buttons and in the card are the warmest plain ones._

- **The chest keeps a second list, `home.items`**: stacks of things from her bag, in the order
  they went in, beside `home.stored` (her furniture), which keeps its shape. `Home` holds both
  (`keep`, `release`); `world.chest` (`Chest`, made in the home area) moves whole counts between
  the bag and the chest, so nothing is lost on the way, and her bag never fills, so whatever is
  in the chest can always come back out. Save v35: `home.items`, an old save given none.
- **She puts things away at home, where the chest is.** The bag's card offers **Put away 1**, a
  − n + and **Put away all** while she's in, as the shop's Sell tab does (decision 146), and
  nothing outdoors. The chest sheet gains tabs, **Furniture** and **Items**; Items lays her
  things out as her bag does (`BAG_GROUPS`, `collection()`), and its card takes one, some or all
  back out. Walking up to the chest opens it, as it did.
- **What stays in her bag:** what's hers to keep with her (`isKept`: Fibi's bone and the
  keepsakes, her skates, her broom, the keys, the fair's prizes), which the ice, the sky and the
  gates read from her bag, and what's on her wrist (`Bag.spare`). The rule is `stowable` in
  `src/systems/chest.ts`.
- **A record put away still plays** on her record player, being home too. Nothing else reads
  the chest: making, cooking, giving, selling, the stall and the museum take from her bag, so a
  thing is taken out first. H2's shelves that show what she owns should count the chest too.
- **Coming back out isn't new.** The bag's "new" marks count the chest's things as known, so a
  stack taken out isn't marked new; one put away before she'd looked keeps its mark until she
  next opens her bag.

**Rejected:** a chest she can reach from anywhere (it's a thing in her house, and the bag never
fills, so nothing needs putting away while she's out); furniture and things in one `stored` list
(reshapes what every reader of `stored` uses, and the two tabs want them apart anyway); the
workbench and stove reading the chest (a later session can, if she asks).

## 231. Shelves that show what she owns, and display pieces that hold one thing (2026-10-04, 0.3's H2)

_Session H2 of the 0.3 plan, lane 2. Personal touches parked (decision 177): no question asked;
the new pieces' names, prices and what each takes are the warmest plain defaults._

- **Two families, both rows in `src/data/display.ts`.** A **set piece** (`SETS`: the squishy
  shelf, the haunted dollhouse, and three new ones, the record crate, the bead jar and the
  bracelet board) shows one of every thing of its kind she **owns**: in her bag, in her storage
  chest (`home.items`, H1's note) or on show in a display piece. A **display piece** (`SHOWS`:
  bell jar, shadow box, little plinth, terrarium, bud vase) holds one thing from her bag, of the
  kinds its row lists (critters, squishies, dolls, records, flowers, beads, bracelets; never what
  `isKept`). The rules are `src/systems/display.ts` (`onShow`, `takes`), the service
  `world.display` (`Display`, in the home area): `contents(piece)` for drawing, and `visit`,
  `offers`, `show`, `empty` for the sheet.
- **A set fills from its first place, packed, in the set's order.** The set is every item of its
  kind in `ITEMS` order (`setOf`), so a squishy always comes before the ones listed after it and
  there is never a gap where one was sold. A thing added to a set later needs no drawing: it is
  drawn from its own bag icon. `tests/sprites/display.test.ts` fails if a set outgrows its
  piece's slots, which is the prompt to add one.
- **What's shown is its bag icon, laid between the piece's back and front** (`showcaseLayers`
  in `src/sprites/display.ts`: back, each thing in its `Slot`, front, as `bakeLayers` layers, each
  thing in its own palette). A piece for many small things (`mini`) halves each icon, a 2×2
  block taking the key most of it is (`halved`); anything too big for its slot is halved too,
  then trimmed to it, so nothing ever spills past its place. The glass of a jar, the rails of the
  rack and the neck of the vase are in front; the cache key names the contents. The squishy
  shelf and the dollhouse lost their painted-on squishies and dolls: the dollhouse is now open at
  the front, two floors of four little rooms. Their art moved from `sprites/milestones.ts` to
  `sprites/display.ts`, which `MILESTONE_ART` points at.
- **Walking up to a display piece opens its sheet** (`src/hud/DisplaySheet.ts`, `DisplayApi`,
  `hud.openDisplay`, from the `arrived` moment): the piece as it is, what in her bag it takes as
  a `collection()`, and a card in the foot to **Put it in** (or **Swap it in**, the old one back
  in her bag) and **Take it out**. Nothing is lost: what's on show comes back to her bag when
  it's taken out, swapped, or the piece is put away (`Home.putAway` hands it back and
  `Decorator` gives it to the bag); a save whose piece can't hold what it showed, or no longer
  fits the room, keeps the thing in her chest.
- **Save v36: a placed piece may carry `shows`** (`Placed.shows`), kept by `Home`, checked by
  `isSaveState`; the step from v35 changes nothing, since an old save has nothing on show.
- **Sold at Cobweb Corner:** one of the eight new pieces a day on the Furniture shelf
  (`DISPLAY_WARES`), 260–480 Candy. The squishy shelf and the dollhouse stay milestone gifts.

**Rejected:** a hand-drawn place per item on each set piece (prettier for today's eight, but every
squishy or doll a later release adds would need art on two pieces); a crate of sleeves standing
one behind another (only the black discs at their tops showed, so it read as a stack of black;
the record crate is two tiers of sleeves facing out); counting only her bag for the sets (H1's
chest is a store, not a loss); display pieces taking anything at all (a bud vase of wood).

## 232. Small things stand on surfaces, one to a tile, and ride along with them (2026-10-04, 0.3's H3)

_Session H3 of the 0.3 plan, lane 2. Personal touches parked (decision 177): no question asked;
the new pieces, their names, words and prices are the warmest plain defaults._

- **Which pieces are which is two tables in `src/data/tabletop.ts`**, not fields on the rows:
  `SURFACES` (each surface's id to how high its top is, in pixels above the front of its
  footprint) and `SMALL` (a set of ids), as H2's `SETS` and `SHOWS` are, so marking thirty-nine
  existing pieces touched no other lane's rows. A surface is one tile deep, the same footprint
  every way round, and a small piece is one tile that stands (both held by
  `tests/systems/tabletop.test.ts`). The surfaces are five new pieces (a bat-leg side table, a
  lace tea table, a moon dresser, a kitchen counter, a low bookshelf) and the curiosity cabinet;
  the small ones are the lamps, vases, jars and domes (H2's bead jar, bell jar, bud vase and
  terrarium among them), cakes, the teapot, little plants, curios, the record player, the stand
  mixer, and twelve new **trinkets** made for tables (a skull mug, spellbooks, drippy candles, a
  toadstool lamp, potion bottles, a haunted snow globe, an hourglass, a pumpkin pail, a waving
  black cat, a ghost vase, an amethyst geode, a jar of fireflies). The writing desk and the
  hearth stay as they were: things are painted on their tops already.
- **A small piece on a surface is `on`** (`Placed.on`), at the surface's tile it stands on, one
  to a tile; a 2×1 table holds two. `refusal` lets it there when it's small, a surface is under
  it and nothing else stands on that tile, and never asks whether it walls her in (it's up on a
  table); a floor piece never minds what's `on` (`surfaceAt`, `riderAt`, `ridersOf` in
  `systems/decor.ts`). Nothing about the floor changes: the tile was the table's already.
- **What stands on a surface rides with it.** `Home.move` shifts a surface's riders by the same
  step; `Home.putAway` puts them in the chest with it and hands back whatever they had on show
  (H2's note), and `Decorator` gives that to her bag and signals `moved` for each. A save whose
  surface is gone stands the small piece on the floor where it was, or puts it in the chest; it
  is never lost. The surfaces load first, so a rider always finds its table.
- **Decorating by taps:** with a small piece picked up, a tap on a surface with room puts it on
  that tile (a tap on something already there picks that up instead); a tap on the floor puts it
  down there. A tap on the top thing picks it up, a second tap on it picks up the table under it
  (with everything on it), and a third puts the table down. `pieceAt` answers with what's on top.
  `HomeView` maps a tap on a wide piece's picture to the tile under the finger, so a tap on a
  table's right end is the right end.
- **Drawn raised** by `surfaceTop` (`pieceSprite`'s `raised`), just after its surface (its foot
  half a pixel later in the sort) and with no shadow on the floor; it lifts with the table when
  the table is picked up. Its lights and glow come up with it.
- **Cobweb Corner's "Little things" shelf** deals a surface and two trinkets a day, 240–620 Candy.
- **Save v37: a placed piece may be `on`**, checked by `isHomeShape`; the step changes nothing,
  since nothing stood on anything before.

**Rejected:** `surface` and `small` fields on every row (thirty-nine rows across four lanes' consts
for a flag); one thing per surface rather than per tile (a long table with one mug on it); a
small piece choosing a spot anywhere along a table's top (a pixel offset in the save, and taps
too fine for a phone); riders falling to the floor when their table is put away (the floor may
be full; the chest always has room); a stack of surfaces (a table on a table).

## 233. Her home is rooms in one place, and a back room through an arch by the chest (2026-10-05, 0.3's H4)

_Session H4 of the 0.3 plan, lane 2. Personal touches parked (decision 177): no question asked;
the room's name, size, where its arch is, what it costs and the words are the warmest plain
defaults._

- **Rooms are rows, `ROOMS` in `src/data/home.ts`** (`RoomId` in `types/ids.ts`): the front
  room (`main`, its three sizes, the chest) and the back room (`back`, 11 by 8 tiles of floor,
  `through: { from: 'main', tx: 1 }`). A third room is a row, a `RoomId` and a recipe. `roomOf`
  gives a room its shape at a size with a doorway in its back wall for each built room through
  it; `Room` gained `chest` (null but in the front room) and `doorways`.
- **`Home` keeps `rooms`, each with its own pieces, wallpaper, flooring and size; the chest,
  her things in it and the papers and floors she owns are shared.** Everything that read "the
  room" (`room`, `placed`, `pieceAt`, `move`, `takeOut`, `paper`, `lay`, `showIn`…) reads the one
  she's in (`here`), so `Decorator`, the sheets and `HomeView` work in either unchanged. What
  counts across rooms says so: `everyPiece` (what she owns, for the shops and holidays),
  `onShow` (H2's sets), `extensions` (the front room's size, for the workbench, wherever she
  stands at it), `placedIn('main')` (her planters, for the garden).
- **One place, not two zones.** The rooms are all `home`, so the pets, guests, music, visits and
  every `'home'` check stay as they were. Walking onto a doorway (or tapping its arch) crosses as
  doors do: `HomeZone.doorAt` gives a `Crossing` with a `room`, and `Travel.cross` goes `within`,
  onto the back room's mat facing in, or back onto the doorway facing out. The back room's mat
  goes back through; the front room's goes out. Leaving home by any way (the mat, the map)
  puts her back in the front room (`HomeZone.leave`), so the front door always opens onto it.
  Her pets at home and anyone visiting follow her through to the room she's in; Fibi's bone is
  under something in the front room only.
- **The doorway is kept clear like the mat:** nothing stands on it and nothing hangs over its
  arch's column, and the reach check keeps it reachable. Building the room re-stands the front
  room's pieces, and anything in the doorway's way goes in the chest (what it showed with it, a
  planter's crop back to her bag through `moved`). Column 1, beside the chest, is clear on the
  first day and stays put as the front room grows.
- **Planters stay in the front room** (`refusesHere`, refusal `frontRoom`): the garden keys a
  home bed by tile only, and two rooms' tiles would share keys. A saved planter anywhere else
  goes in the chest.
- **Built at the workbench** (`backRoom`, `Made` `{ newRoom }`, known from the start, 80 wood and
  30 stone, between the two extensions), on the Home tab, drawn as the blueprint. It's papered
  and floored like the front room until she changes it. The arch is `src/sprites/doorway.ts`,
  drawn into the room's shell (`roomShell`).
- **Save v39: `home` is `{ rooms: { main, back? }, here, stored, items, wallpapers, floorings }`**;
  the step (`homeInRooms`) moves the one room's pieces, walls, floor and size into `rooms.main`,
  so every piece is where it was (the lived-in fixtures hold it), and she's in the front room.

**Rejected:** the back room as a zone of its own (every `'home'` in pets, visits, music, beds and
the views would need a second name, and a planter's bed a second key); a door she walks up to
rather than onto (the plan asks for doorways crossed as doors are, and walking onto is what the
mat does); a chest in each room (the plan shares it, and the chest is a place, not a list);
moving pieces in the doorway's way somewhere near instead of the chest (the chest always has
room, and she sees where they went).

## 234. Her yard is decorated as her rooms are, and nothing of hers ever cuts the town off (2026-10-05, 0.3's H5)

_Session H5 of the 0.3 plan, lane 2, its last. Personal touches parked (decision 177): no question
asked; the yard's extent, the pieces, their names, words and prices are the warmest plain
defaults._

- **The yard is a box in the town's map** (`yard` in `MapSource`, `TileMap.yard`): tiles 1–8,
  rows 1–13, from the hedge to the farm's fence and the road, her house in the middle. Standing
  anywhere in it (her path included) she may decorate it; the ☰ tray shows a 🪴 **Decorate your
  yard** button while she does (`Decorator.check` emits `inYard` as she steps in or out), and the
  decorating bar is the same as indoors, less Walls & floors.
- **Which tiles take a piece is worked out from the map** (`yardOf`, `src/systems/yard.ts`): open
  grass in the box, less her door step and the spawn, the night's snack, every named spot her
  neighbours keep, Barty's egg spots, the lost things' spots, Wes's lurks, the flower patches, the
  farm's kept rows, and the two rows behind her roof, where a piece would be hidden. That leaves 39
  tiles: the strip down the house's west side, beside it to the east, the front lawn round the
  candy tree and the pots, and behind the house.
- **Nothing of hers may cut the town off** (`yardRefusal`, refusal `inTheWay`): with the piece
  down, every tile reached on foot from her door before is reached still, and every prop or bed
  walked up to from the lawn keeps an open side. The yard is part of the town, so this is the
  town's own walk, not a room's. It found that the only way behind her house, and on to the top
  of the farm, is the strip down its west side (Skelly, the mailbox and the hay bale close the
  east), so that strip always stays open; the plan's "the town's tests keep passing with pieces
  placed" is held by `tests/systems/yard.test.ts` filling every bit of lawn that will take a
  fence and walking the town again.
- **`Yard` (`src/world/Yard.ts`) keeps what stands there; the storage chest stays her home's**:
  taking a piece out in the yard takes it from the chest (`Home.unstore`), putting one away puts
  it back. `Decorator` works on either through `Decorable` (`pieceAt`, `move`, `turn`, `putAway`,
  `takeOut`…), which `Home` already was; `outdoors` says which, and `fits` which chest pieces can
  come out where she is, so the chest sheet in the yard lists only those, on one tab. A small
  piece rides on the picnic table as on any surface (H3's rules, `onSurface` exported).
- **What may go out is `OUTDOOR`** (`src/data/yard.ts`): the ten new pieces (a garden bench to
  sit on, a garden lantern, a toadstool gnome, pots of flowers, a birdbath, a picnic table, a
  pumpkin pile, fairy lights, a little fence, a scarecrow of her own) and six she may have already
  that belong outside as much as in (the bone gnome, the jack- and cat-o'-lanterns, the tombstone,
  the stump and pumpkin stools). Anything else is refused `indoors`; an outdoor piece may still
  come into the house. Rows in `YARD_FURNITURE`, art in `src/sprites/yard.ts` at 32 from
  `furnish.ts`, the picnic table a surface and the lantern and the flowers small (lines added to
  `SURFACES` and `SMALL`). Cobweb Corner's "For the yard" shelf deals two a day, 240–600 Candy;
  Gourdon's book (S2) is to list them too.
- **Drawn and walked as the town's own**: `MapZone.canWalk` is false under a standing piece, so
  she, her neighbours and her pets walk round, and no critter is dealt onto one. `render/yard.ts`
  draws each piece among the props with its shadow, glow and lamplight at night, the lawn dotted
  and the picked-up piece outlined while she decorates; a tap on a piece's picture is the piece.
  Walking up to one arrives with `piece` (her bench sits her down, a piece's line is said).
  What's in her yard counts as hers for "new" marks and for the finale's carving.
- **Save v40: `yard: { placed }`**, checked by `isSaveState`; the step gives an old save an empty
  yard. A saved piece that no longer fits, or stays indoors, waits in the chest.

**Rejected:** a yard rect of only the front lawn (the plan says round her house, and the grass
behind it is the roomiest part); a room-style "everything reachable from the mat" check inside the
box alone (the yard is the way to the top of the farm, which a check of the box would miss);
outdoor pieces kept out of the house (nothing is gated, and a gnome indoors is harmless); a chest
of the yard's own (one chest, as H4 decided for the rooms); moving Skelly, the mailbox or the hay
bale to open the east side (the front yard is the game's first picture of her home).

## 240. The way round the lake is whole, and the test walks every place on foot (2026-10-04, 0.3's F0)

_Session F0 of the 0.3 plan, lane 3: the user's "Lantern Shore's lantern and plot block the way
round the pond", settled by decision 217. **Save v38** (a migration step moves the lake's beds).
Personal touches parked (decision 177)._

**Decided:** Lantern Shore's four beds, which ran along the bottom of the west bank (row 22) with
the lamp at their end beside the reeds, stand **in a two-by-two block up the west bank** (tiles
1–2, rows 19–20), and **the lamp a tile west**, at the block's corner (3, 21). The way from the
south shore up the west bank is two tiles wide between the lamp and the water, and she walks right
round the lake on foot to the top of the wood, where only the creek's ice parts the two banks, as
it always has.

- **A block, not a row.** The bank is three or four tiles wide all the way up, so a row of four
  across it would cut it again, and a column down it would leave a one-tile path. A block of four
  is watered whole by one sprinkler in any of its beds, which a row of four never was; sowing a
  row with a seed in hand plants two at a time there now, not four.
- **Any bed she had there moves with what's in it** (decision 213: a bed planted yesterday is
  where she left it). The migration step maps each old tile to its new one, left to right along
  row 22 to the block's top row, then its bottom row, and a sprinkler in one of them moves with
  it, keeping the day it has watered from (step 37 in `migrations.ts`, held by
  `tests/persistence/migrations.test.ts` and, loaded into a world, `tests/world/plots.test.ts`).
- **`tests/data/zones.test.ts` flood-fills every place on foot**, off the ice, with every lot's
  house standing and every row kept for the farm built (`MapZone.canWalk` with `Lots` and every
  row), and every open tile must be reached from where she arrives. It fails on the old shore, as
  does a second test that she reaches the west bank's spot and can stand beside each of the lake's
  beds. It also found **a pocket by Whisperwood's creek** (tile 19, rows 34–36) that only the ice
  reached, shut in by a log and trees; the log is a tile east now, in place of a tree.
- **Whisperwood's far bank of the creek stays across the ice, on purpose**, named in the test
  (`ACROSS_THE_ICE`, by a tile on it): she skates over to dig up the heart key, as
  `tests/world/holidays.test.ts` has her do, and a third test holds that each bank so named is
  cut off on foot and reached on skates, so the list can't go stale. Anything else cut off is a
  break.
- **Smoke's `edges` walks the ring** (`lakeRing`): at Lantern Shore with no skates, by real taps
  on what's on screen, round the south shore to the beds, up the west bank to the top of the wood
  (`.smoke/lake-ring.png`), then on her skates over the creek back where she came in.
  `nextTapToward` takes `onFoot` to keep to the ground as she can walk it now.

**Rejected:** a footbridge over Whisperwood's creek (the cut-off first attempt at this session
tried one): it turns skating over to the heart key into a walk, and that far bank is the woods'
one bit of skating besides the way down to the shore; the beds moved off the shore altogether
(decision 213 keeps them, and the lake makes a crop a day sooner there); the old tiles left as
they were, with the beds dropped and their seeds given back (the `Farm` would, but she'd lose
what was growing).

## 241. Boo Acres, a farm down the main road west of town (2026-10-05, 0.3's F1)

_Session F1 of the 0.3 plan, lane 3: the place decision 213 settled. No save change (`Farm` keys
beds by place already, decision 165, and the extension rows are still a count). Personal touches
parked (decision 177): the layout, the buildings' colours, the tune and every line are Claude's._

**Decided:**

- **A place of its own, open from the first day** (`booAcres` in `ZONES`, a new `MapZoneId`;
  decision 211). The town's main road runs on west through its edge at rows 14–15, as it runs east
  to Whisperwood, with a signpost (`FARM`) by it; on the world map at 12,54, the empty west. Its
  map (`BOO_ACRES`, 34×32) has a legend of its own (`FARM_LEGEND`, as the fairground has): the road
  comes in from the east past the **seed cart** to the farmyard, where **Scarah's farmhouse**
  (five tiles, a door at its middle, for F3 to people) and **the barn** (six tiles, BOO ACRES over
  its doors) stand round **a well** of its own, with hay and barrels; **the orchard** up to the
  north-east is twelve fruit trees in three rows, three each of **apple, pear, plum and
  persimmon**; south of the road, through a gate in a fence that joins, are **the fields**: four
  rows of six beds in pairs with paths between, a scarecrow, and two rows of grass kept for more;
  **the pond** is to the west with reeds, and **the greenhouse** (five tiles, a glass door at its
  middle, its inside F2's) to the east at the end of a path. `BOO_ACRES_SPOTS` names the fields,
  the orchard, the pond's bank, the cart, the porch, the barn doors, the well and the
  greenhouse's door.
- **Each fruit is a prop of its own** (`appleTree`…), so F2 gives each a `PROP_YIELDS` row and
  nothing more: their art already has a picked look (`spent`). They're lower and rounder than the
  woods' trees, two tiles wide, from `paintCrown` (exported from `nature.ts` with `clumpsOf` and
  `leaves`), and go see-through like any tree (`CROWNS`). The greenhouse is glass, so it glows
  after dark and strings no festival lights (`noEaves`). Art is all in `src/sprites/farm.ts`
  (`FARM_PROP_ART`, spread into `PROP_ART`), from the building kit.
- **The extension rows go on at Boo Acres.** The `{ beds }` recipes were the town's two rows, built
  in order and saved as a count (`farmRows`). Boo Acres keeps rows **3 and 4** (`plot: 3`, `4` in
  its legend), built by **Field row** and **Last field row** at the workbench after the town's two;
  `Farm`'s rows are now `Plot`s with their place (`rowsOf` in `world/areas/shared.ts`), every
  `MapZone` reads how many are built, and the toast and "first" line name the place and the row
  before (`plotPlace` in `data/zones.ts`). Nothing in a save changes: a count of two still means
  the town's two.
- **Barty and Rufus come by**: Barty in the fields on weekday afternoons, Rufus in the orchard on
  weekend afternoons (it was the park). **Critters** for now are town commons that suit its
  habitats (candle moths, velvet bats, skull beetles, ladybugs, lily frogs, mourning cloaks, and
  ghost minnows and pumpkinseeds in the pond), since every place must have a few out at every
  hour; its own are C2's. **A tune of its own:** a little hoedown in G (`booAcres` in `THEMES`).
  Barty writes the `found:booAcres` letter.
- Held by `tests/data/zones.test.ts` (walked on foot with both kept rows built; 24 beds and every
  kept tile tended from beside it; the buildings, the orchard and the pond there; the town's west
  way out), `tests/world/plots.test.ts` (its rows built after the town's, planted and saved), and
  smoke's `booAcres` (down the main road by real taps, its tune, and a bed dug and planted by taps
  on the bed, its card and the seed) and `edges` (its way out and back).

**Rejected:** Boo Acres' extension rows counted on their own (a second count in the save, and a
save change F1 isn't for); its rows built before the town's (a save with one or two rows built
must still mean the town's); one `fruitTree` prop in four colours (F2's yields are by prop, and
apples and plums give different things); a footbridge-and-island pond (every tile on foot, decision
240, and the bank wants to be walked round); its own critters now (C2's, after F1, with art).

## 242. What grows at Boo Acres: fruit by the window, every seed every day, a greenhouse that's always the season, and a barn that sprinkles a field (2026-10-05, 0.3's F2)

_Session F2 of the 0.3 plan, lane 3. No save change: fruit and dishes are items, the greenhouse's
beds are beds keyed by their place as every bed is (decision 165), and the barn's sprinklers are
the garden's own. Personal touches parked (decision 177): the dishes, who loves each, the lines and
the greenhouse's layout are Claude's, each the warmest fit._

**Decided:**

- **The orchard gives fruit as a tree gives wood.** Each kind of fruit tree is a `PROP_YIELDS` row
  (`ORCHARD_YIELDS` in `src/data/orchard.ts`): **apples, pears, plums and persimmons**, two a
  window, worth 5 each, so a pick is about a tree's wood and Boo Acres is no richer a round than
  anywhere (it joins the economy test's places). Fruit is kind `crop`, so it fills the stove's "any
  crop" and goes on the honesty stall. The trees already had their picked look (`spent`, decision
  241), so the view shows a tree picked clean until the next window. The toasts name the tree.
- **Four dishes, one for each fruit**, at the stove from cards: **apple pie** (three apples and
  candy corn; it lures the bats, fruit bats being bats), **plum crumble** (pep), **hot cider**
  (apples and pears; the fish bite sooner, as with the tea) and **persimmon pudding** (with a
  pumpkin; it glows, and lures the moths). Each is worth well over a quarter more than what goes
  in. Loved by **Barty** (the pie: he's at the farm most afternoons), **Maude** (the crumble, with
  her tea), **Rufus** (the cider, by his hearth) and **Gourdon** (the pudding, orange as he is).
  Their cards are sold every day at the seed cart and now and then in Cobweb Corner's cookbook.
- **The seed cart is a shop, `seeds`**: a shelf of every seed there is, every day and in the same
  order (a pick of all of a pool keeps its order, in `systems/shop.ts`, so a seed is found where
  it was yesterday), and the orchard's four cards. Walking up to the cart opens it.
- **The greenhouse is a room under glass** (`greenhouse` in `INTERIORS`, `underGlass`), through a
  glass door at the middle of the building (`doors` in `BOO_ACRES`): twelve **raised beds** in two
  blocks, the potting bench and flower buckets by the door, glass along the back wall. A raised bed
  is a fixture that is one of her beds (`planter` on a `FixtureRow`; `bedsInRoom` hands them to
  `Farm` with the places' beds), tapped, looked at and tended like any bed, its crop drawn standing
  in its soil by `RoomView` as a planter's is at home.
- **Under glass, a crop grows as if in its own season, all year** (`growsQuick` in
  `src/systems/greenhouse.ts`, read where `quick` is set): planted out of its season, or with no
  season at all, it is a day sooner (`Planting.quick`); in its season it is the season's day
  already, and the glass adds nothing more. So a tomato in January is as quick as in July, and the
  lake still beats the glass for an iris in spring.
- **The barn's wall** (`world.barn`, `Barn`; `src/hud/BarnSheet.ts` through `BarnApi`): walking up
  to the barn shows her sprinklers (in her bag, and how many stand where) and the farm's
  **fields**, each a block of beds that touch (`fieldsOf` in `src/systems/barn.ts`: rows 1 and 2,
  3 and 4, and the built rows 5 and 6 as they come). **Sprinkle** stands sprinklers from her bag
  in a field's beds, as few as water it whole (`sprinklersFor`: the bed reaching the most dry beds
  first; two for a pair of rows of six), as far as her sprinklers go; **Bring in** takes them back,
  what they watered staying watered. It is the garden's own `fit` and `unfit`, through
  `Garden.fitAll` and `unfitAll`, so it's as if she had walked up to each bed.
- Held by `tests/world/whatGrows.test.ts` (picking, the dishes and who loves them, the cart's
  every seed, the greenhouse's door, beds and season, the barn's fields, sprinkling and bringing
  in), the economy test, the interiors tests, and smoke's `whatGrows` (by real taps: an apple
  picked, a seed bought at the cart, a field sprinkled at the barn, and a raised bed in the
  greenhouse planted, quick).

**Rejected:** the greenhouse as quick on top of a crop's season (two days sooner in season is more
than "its season", and would make the glass beat the lake); fruit as a kind of its own (every rule
that takes a crop would need telling); the barn sprinkling every field at once (a field at a time
lets her choose where her few sprinklers go); a stand of raised beds two tiles long (a tap on a
fixture lands on its first tile, so a bed is a tile); seeds dealt at the cart like Cobweb Corner's
six a day (the plan's point is that a seed she wants is never a wait).

## 243. Scarah lives at Boo Acres: a scarecrow in a straw hat, with Cornelius, who says "Pumpkin" (2026-10-05, 0.3's F3)

_Session F3 of the 0.3 plan, lane 3, its last. **Save v42**: her `VillagerId` in friendships.
Personal touches parked (decision 177): no question asked; her voice, loves, birthday, Cornelius's
word and every line are Claude's, the warmest fit for decision 214, named here so the user can
change any of them._

**Decided:**

- **Scarah is a plain `VILLAGERS` row** (`SCARAH` in `src/data/scarah.ts`, with her pieces), there
  from the moment the release lands, with no arrival of any kind (decision 211). **A weekday** is
  the fields at first light, her seed cart from nine, the orchard after lunch, the porch at five
  and home in the farmhouse from eight; **a weekend** is by the farm's well at first light, into town by
  Cobweb Corner from ten, back to her cart at three, the porch at six and home at nine. The seed
  cart is hers now: "Scarah's seed cart", its greeting with Cornelius counting the Candy.
- **Her voice** (the defaults picked): sunny, earnest and a little bit country, new to being
  alive and delighted by all of it, hopeless at scaring anything; "Howdy!" She woke in the far
  field one harvest moon and sneezed. **Cornelius's one word is "Pumpkin"** (`CORNELIUS_SAYS`),
  said about everything: hello, thank you, the New Year countdown. Eight lines a band and one a
  window, her own `SMALL_TALK` on every topic, two pieces of news, two puffs (straw settling),
  a line for every holiday and special day, at the door on Halloween, and a crown and a good-sport
  line at the costume contest.
- **Her loves**: sweetcorn, sunflowers, ladybugs, jewel beetles, moss beetles (she loves a
  beetle, decision 214), pears and apple pie, from F2's orchard. **Likes** crops, seeds and
  critters. **Favours**: sweetcorn for supper, wood for the fence by the pond, apples for the pie
  she promised Barty. **Her birthday is 23 September**, the autumn equinox, in the harvest moon's
  season.
- **Her rewards** are the plan's, not the shape every other neighbour's takes (a recipe, then
  something to wear, then a piece; Boothoven's are the other exception): at **three hearts a
  packet of every seed there is**, one each, in one envelope (a `Reward` and a `Letter` may carry
  `also`, more wares opened with the gift, and `called`, what it all is, which the mail and the
  neighbours sheets show); at **six her straw hat's twin** (`scarahHat`, a new `farmHat` cut with a
  patch and a band, in straw only, `fixed`); at **ten the straw friend**, a little scarecrow in a
  sundress with a wooden crow, made at her workbench from wood, sweetcorn and a sunflower, and one
  of the pieces that go out in her yard (`OUTDOOR`).
- **Her farmhouse** (`scarahFarmhouse`, a `ZONES` and an `INTERIORS` row, through the farmhouse's
  door at its middle in `BOO_ACRES`): a wall of seed drawers (a fixture), the stone hearth with a
  pumpkin chair, a tea table, pumpkins and flower pots, and her two keepsakes, **Cornelius's
  perch** (a straw nest and a little bell to ring for breakfast) and **the harvest moon quilt**.
- **Her look** is built from the doll's parts with touches of her own (`src/sprites/villagers.ts`):
  burlap for skin, a straw-coloured shaggy bob with straws picked out (`strawy`), a blue gingham
  sundress with two patches sewn on, stitches at her neck and wrists (`SEAMS`), her straw hat,
  and **Cornelius** on her left shoulder at its outer edge, clear of her face: looking out from the
  front, peeking back from behind her head from the side, his tail down her back from behind.
- **Her place in every happening**: the seed swap with Barty, film night (a seat behind the back
  row, `filmBehind`), the costume contest (**a crow**, in black wings and a beak, with Cornelius
  gone as a scarecrow in a hat, the second week of October; at the fairground the line-up's
  eleventh place is at its left end, where a pumpkin of the party's set stood, moved two tiles
  along), the Halloween party, Thanksgiving, carols and the countdown; at a gathering before the
  stage `crowdBackMiddle`, round the well at her birthday party `wellWestUp`.
- Held by `tests/data/villagers.test.ts` (her rewards checked by name, as Boothoven's are),
  `dialogue.test.ts`, the happenings, venues, film night, birthdays, costumes and holiday-line
  tests as for everyone, `tests/world/scarah.test.ts` (her days, her farmhouse's door, the packet
  of every seed opened once and kept, Cornelius saying only his word) and smoke's `scarah` (to her
  at her cart by real taps, a talk, and in at her door). Two tests leaned on how the town's days
  happened to be dealt, which a twelfth neighbour reshuffles: a visit is now looked for where she
  can see it, and a lost thing's "?" is checked in a window when its owner has no news of their own.
  And smoke, run in the morning, found the meal chip's "till afternoon" cutting the day beside it
  short on a phone held upright; the chip now says "till noon" (`tillShort` in `hud/food.ts`).

**Rejected:** a seed packet as a reward of a kind of its own (a letter carrying more wares is the
smaller change, and opens through `Belongings.receive` as every gift does); Cornelius as a figure
of his own (he's a touch on her, as Rufus's tail is); Cornelius looking in at her face from the
front (drawn there, he sat on her cheek); a twelfth seat at film night beside the end of a row
(the pop-up's lots and an Easter egg's spot are there).

## 250. Fossils: a mound a day in each place, a Fossils tab, a seventh case and two shelves (2026-10-05, 0.3's C1)

_Session C1 of the 0.3 plan, lane 4, its first: decision 216 built. Personal touches parked
(decision 177): the twelve fossils, their words, Wrapunzel's labels and letter, Barty's letter
and the two pieces they send are the warmest plain defaults._

- **Twelve fossils** (`FossilId`, rows in `src/data/fossils.ts`, an item kind `fossil` on the
  bag's Treasures shelf): six common (trilobite, fern in slate, ammonite, stone acorn, bat's
  skull, bonefish in slate), four uncommon (ghost shell, dragon's tooth, fairy loaf, toadstone)
  and two rare (moth in amber, dragon's egg), dealt 12:5:2 as the critters' tiers are. Each has
  the places it's buried in (`where`: the commons almost anywhere, the ghost shell only at
  Lantern Shore, the dragon's tooth only on the castle hill), a value Cobweb Corner pays and **no
  price**, so no shop, catalogue page or book ever sells one. Each is drawn once at 24 in
  `src/sprites/fossils.ts`, as a critter is, and that one picture is its bag icon, its case in
  the Cabinet and its nook at the museum; the ghost shell, the amber and the egg's crack glow
  after dark. Barty, the skeleton, likes fossils.
- **A mound a day in each place**, on one of its map's `digSpots` (`MapSource.digSpots`, four to
  eight a place), picked by the day key (`moundSpot` in `src/systems/fossils.ts`). It is the
  keys' mound (`mound`, `X`), solid as theirs is, standing where `zones/Mounds.ts` says in every
  `MapZone` (`canWalk`, `propAt`), so walking up to it is how it's dug, by the same arrival
  (`World.arriveOn` asks `world.fossils.isToday` before the buried keys). What's in it is the day
  key's too (`findIn`): a fossil most days (12 in 16), or a plain bead or 40 Candy (2 in 16 each); dug once a
  day (`mound:<zone>` in `Takings`, `onceADay`), the hole staying till morning. Every place has
  a mound whether found or not: she can only stand by one where she has been, and the hidden
  clearing's is hers once she finds it. `tests/data/digSpots.test.ts` holds every spot on open
  grass with nothing beside it (so a solid mound cuts nothing off), clear of every habitat (no
  critter dealt under it), every neighbour's spot, way in, door, lot, stall, set piece, egg and
  lost thing, her yard and the farm's kept rows, and out from under every tree's crown, so it
  can be seen.
- **Found is had.** A fossil she has dug up counts as had (`isCollectable` in the milestones
  takes fossils, so `collected` keeps them, save v30's list), which is how the Cabinet knows it,
  however many she sold; so a first is a fuss ("New in your Curiosity Cabinet", the first-catch
  cue) and no new list is saved.
- **The Curiosity Cabinet gains a Fossils tab** (between Cases and Shelves): twelve cases by
  tier, the ones still in the ground as plum shadows with a hint of where to dig. The Shelves tab
  keeps the "Every fossil" shelf as a tally only, the tab being its grid.
- **Wrapunzel's museum gains a seventh case**: Crumbs & Curios is three tiles wider (23), the
  fossils' case at the end of the top row (`shows: 'fossil'`, its twelve nooks the case's
  twelve), with room for C2's eighth below it. Donating is the museum sheet's same Donate,
  fossils after critters, each with its own label (`label` on the row), through
  `world.fossils.donate`. Wrapunzel's counted letters (`museum:<n>`) still count critters only
  (`Cabinet.onShow`), so no old letter moves.
- **Two shelves** in `milestones.ts`: **The fossil case** (`fossilWing`, `{ wing: 'fossil' }`),
  all twelve on show, a letter from Wrapunzel with the **amber moth dome** (the milestones' dome
  over the moth in amber, `sprites/fossilPieces.ts`); and **Every fossil** (`fossils`,
  `{ had: 'fossil' }`), a letter from Barty with his **fossil shelf**, a set piece (`SETS`,
  `src/sprites/display.ts`: two tiles wide, three ledges of four, a bone along its top) that
  shows one of every fossil she owns as the squishy shelf shows her squishies. The bell jar and
  the little plinth take a fossil (`SHOWS`, H2's note).
- **Save v43: `cabinet.donated` takes fossils**, critters first, then fossils; checked by
  `isSaveState`; the step changes nothing, since an old save has none on show.
- Held by `tests/world/fossils.test.ts` (solid, dug once a day, a first and not a second, Candy
  now and then, a donation saved), the rarity test's **fossil year** (every fossil found at two
  mounds a day in about two months on average, never more than five, the commons first, a fossil
  in about three mounds in four), the economy test (no fossil on any shelf or catalogue page, a
  rarer one worth more, a day's mounds short of the dearest piece and a mound short of a round
  of the town), and smoke's `fossils` (a real tap on a mound, the Fossils tab, a donation, the
  seventh case).

**Rejected:** a mound she walks onto rather than up to (the keys' mound is solid and walked up
to, and one arrival rule serves both; the spots test keeps a solid one out of the way);
mounds only in places she has found (she can only be by one where she has been); a saved list
of the day each fossil was first dug (what she has had is saved already); fossils on the
critters' Cases tab (a family that's never out and about, with no hours, reads wrong among
them); a fossil sold anywhere (a mound is once a day, and a price would put it in the
catalogue and Gourdon's book); counting fossils toward Wrapunzel's ten-and-full letters (a
letter she has had would change what it was for).

## 251. Creepy-crawlies, a seventh family, and the Cabinet to sixty (2026-10-05, 0.3's C2)

_Session C2 of the 0.3 plan, lane 4. No save change: a critter is a row, and `collected` and
`donated` take any id. Personal touches parked (decision 177): the critters' names, their words,
Wrapunzel's labels and letters and the two pieces they send are the warmest plain defaults._

**Decided:**

- **Nineteen new critters, 41 to 60** (the test's cap is 64), rows in `src/data/crawlies.ts`
  (`CRAWLIES`, `MORE_CRITTERS`, spread into `CRITTERS`):
  - **The creepy-crawlies** (`crawly`, "Creepy-crawlies" on the Cabinet's shelf), on the
    ground and never in the air: the **pumpkin snail** and **woolly bear** (September to
    November) among the crops, the **boo slug** (a slug under a little ghost sheet) and the
    **glowworm** (it glows) by the logs at night, the **bow spider** on the fences at Boo
    Acres only, the **moon cricket** in the hay, the **fiddle hopper** (a grasshopper) along
    the fences, the **twig knight** (a stick insect in an acorn-cap helmet, rare and wary) in
    the castle's trees, the **roly-poly** under rocks, the **wiggle worm** among the crops in
    the rain, and the legendary **golden snail**, out at Boo Acres only on rainy days.
  - **Boo Acres' own**: a **fruit bat** in the orchard (August to November), a **mud puppy**
    on the pond's bank and a **crawdad** in it (caught on the rod, a fish by the rules). Boo
    Acres keeps the velvet bat and the ladybug (Scarah loves beetles) and gives the town's other
    commons back to the town, so it is a place with critters of its own.
  - **The bats' missing tiers**: the uncommon **long-eared bat** in the woods, the castle and the
    clearing, and the legendary **ghost bat** round the castle on the night of a full moon.
  - **Winter's**, December to February: the **snow moth** at the lanterns, the **frost beetle**
    by the logs and the **snowglobe fish** in Boo Acres' pond and the lake. The plan's "fish
    under the pond's ice" is in the waters that never freeze: the town's pond freezes over
    and nothing swims under it (phase U), and a hole in the ice would be a new verb.
- **Six habitats read from the maps** (`habitatsOf` in `systems/critters.ts`): `crops` (open
  ground beside a bed tile), `hay`, `fences` (fences and posts), `logs` (logs and stumps),
  `rocks` and `orchard` (the four fruit trees). `crops` is the ground by the beds, not what's
  in them, so an empty field never keeps a critter away. None of them touches a dig spot: a
  spot has nothing beside it, so `tests/data/digSpots.test.ts` holds unchanged.
- **Art in each family's shapes at 16 and 24** (`src/sprites/crawlies.ts`, `CRAWLY_ART`, each
  shape drawn for either size from the same numbers): the bats, moth, beetle and fish are the
  families' own grids in new colours, the long-eared bat the bat with tall ears (`longEared`).
  **A crawly wiggles slowly where it is** (its two frames, 900ms each, in `render/critters.ts`),
  never pottering toward her; **the bow spider is drawn to the spider rules** (round, fuzzy,
  big shiny eyes, a pink bow, stubby bent legs four a side, sat in a lacy web) and her two
  frames are the same, so she keeps perfectly still. A first crawly catch toasts with a 🐛.
- **Wrapunzel's museum fills its eighth case** (`museumCase` at `crumbs` (20, 8),
  `shows: 'crawly'`; eleven of its twelve nooks). Her full-museum letter moves to 60 kinds
  (`museum:60`, the curiosity cabinet), and 41 joins `MUSEUM_FORMERLY_FULL`, so a letter had
  at 41 still reads as it did, as 34 did at 0.2's F1.
- **Two shelves**: **Every creepy-crawly** (`crawlies`), a letter from Wrapunzel with a **framed
  golden snail**, and **The creepy-crawly case** (`crawlyWing`), with a **glowworm dome**, a
  `small` piece for her tables (`CrawlyPiece`, rows `CRAWLY_FURNITURE`, art
  `sprites/crawlyPieces.ts` from the milestones' `framed` and `domed`). A family shelf she had
  already finished (the bats, the moths, the beetles, the fish, the frogs) keeps its letter and
  gift and shows its new ones still to catch: a letter is posted once and never taken back.
- **A lure may name the crawlies** (`Kitchen`'s `LURES`, the words in `hud/food.ts` and
  `hud/messages.ts`), though no dish lures them yet.
- Held by `tests/systems/critters.test.ts` (the cap, every critter dealt within a year, at
  least two out in every place at every hour, habitats with room), `tests/systems/rarity.test.ts`
  unchanged (the simulated year still fills the Cabinet in nine to ten and a third months from
  every start, the short seasons last, so the bound stays at eleven), the interiors and museum
  tests, the economy test (values by tier), and smoke's `crawlies` (a crawly netted at Boo
  Acres by a real tap, the eighth case there and the crawly given to it).

**Rejected:** fish under the town pond's ice (a new verb, ice fishing, and against phase U's
"nothing swims under it"); `crops` read from what's planted (a critter that leaves when she
harvests, and a habitat that changes within the hour); the crawlies pottering as beetles do
(a spider walking toward her is what the spider rules forbid); Boo Acres keeping every town
common (it would have been the town again with its own few lost among them); the rarity bound
loosened to twelve months when the year still fills inside eleven.

## 252. Figurines: three of a kind carved at Gourdon's bench, one for everything she collects (2026-10-05, 0.3's C3)

_Session C3 of the 0.3 plan, lane 4, its last. No save change: a figurine is a `FurnitureId`
kept like any piece, and `collected` takes any id. Personal touches parked (decision 177): the
figurines' words, Gourdon's lines over the tab, his letter and the figurine of himself are the
warmest plain defaults, in his voice from `villagers.ts` (short, dry, warm, his candle)._

- **A figurine for every critter, squishy, monster doll and fossil, 88 in all**, made from the
  thing's row rather than typed: `FigurineId` is `` `${Carvable}Figurine` `` (`lunaMothFigurine`),
  `Carvable` the critters, the squishies (a `SquishyId` type, held equal to `ITEMS`' squishies by
  the test), the dolls and the fossils, and `FIGURINE_FURNITURE` (`src/data/figurines.ts`) is a
  row for each from `CARVABLE`: "<its name> figurine", a description and a line by kind. A critter
  or fossil added later has its figurine, row and art, with nothing written for it.
- **Drawn from the thing's own picture** (`src/sprites/figurines.ts`): a critter's
  `CRITTER_ART[id].world[0]` and a fossil's `FOSSIL_ART` at 24, a squishy's or doll's bag icon at
  16 at 1× (never doubled, so every pixel in the piece is the same size), its keys moved clear of
  the kit's (`specimenOf`), trimmed and stood on a little turned plinth with a brass plate: warm
  wood for a critter, rose for a squishy, lavender for a doll, stone for a fossil. What glows on
  the thing glows on its figurine. A figurine is one frame and never moves, so the bow spider
  sits as still as she does in the field.
- **Every figurine is `small`** (spread into H3's `SMALL`), so it stands on the floor or on a
  table's tile; one tile, `mirror`-turning, 32×32.
- **Carving is three of the thing, nothing else, done while she waits**: `world.figurines`
  (`Figurines`, `src/world/services/Figurines.ts`, in the shopping area beside the workshop)
  takes three from her bag and puts the figurine in her storage chest through `Belongings`, as a
  bought piece goes; a `carved` moment (the first of one a fuss, `firstCatch`'s cue, after that
  `made`'s) and a `carved` signal. The rule (`carvingsFrom`, `canCarve`, `carvedFrom`,
  `isFigurine`) is `src/systems/figurines.ts`. No Candy is asked: duplicates are what she pays
  with, and a fee would make the cozy use of a fourth luna moth a sum.
- **The workshop's fourth tab, Figurines** (a `COUNTER_TABS` row and a branch in `ShopSheet`'s
  `render`, S2's note): a `collection()` list by kind of everything she has one of or more that
  he carves, the figurine's picture, "You have 2. One more and he'll carve it." and a Carve
  button that wakes at three; his line over it in place of the greeting.
- **No figurine has a price**, so none is on his bench, in his book, on any shelf or in Ollie's
  catalogue; furniture is never sold back, so a figurine is worth nothing in Candy and the
  economy test holds it at no more than three of what it's carved from.
- **Every figurine** (`figurines`, `{ had: 'figurine' }`): `shelfOf` gives `FIGURINE_IDS`, and
  `Milestones` hears `carved` and keeps each figurine in `collected` with the squishies, dolls and
  fossils, so one had and given away still counts. Finishing it brings Gourdon's letter with
  **the Gourdon figurine**, carved by himself, his grin lit by his candle after dark. The
  Cabinet's Shelves tab shows it as a tally: eighty-eight slots are too many for a grid.
- Held by `tests/systems/figurines.test.ts` (one per thing, made from its row, none priced, all
  small, all a tile), `tests/world/figurines.test.ts` (three in, one out into the chest, nothing
  from two, the first a first, kept in the save, the shelf's letter), the workshop sheet's test,
  the economy test, and smoke's `figurines` (up to his bench by real taps with three luna moths,
  Carve, and the figurine in her chest).

**Rejected:** a carving fee in Candy (friction on the one thing duplicates are for, and the plan
asks only for three); a figurine made overnight and posted, as his book's pieces are (a figurine
is a few minutes' whittling, and seeing it made is the fun); figurines priced into his book
(they'd be a way to buy what she hasn't caught); a squishy or doll drawn doubled to match a
critter's size (two pixel sizes in one piece); typed `FigurineId`s (eighty-eight rows to keep in
step with every critter added); a shelf of a figurine per family rather than of every one (the
plan's `had: 'figurine'` is every one, and a long shelf is something to come back to, never a
thing lost).

## 260. Ollie's catalogue: what she has ever had, ordered again and in her mailbox next morning (2026-10-05, 0.3's S1)

_Session S1 of the 0.3 plan, lane 5, its first. Personal touches parked (decision 177): no
question asked; the counter, Ollie's words and his letters are the warmest plain defaults, in his
voice from `villagers.ts`._

- **`Belongings` keeps `ever`**: every ware she has ever had of the kinds the catalogue lists
  (furniture, wallpaper, flooring, clothes, squishies, dolls, records and pets' accessories), as
  `kind:id` keys (`furniture:pumpkinChair`), in the order she first had each. It notes what comes
  through `receive` (the shops, letters), what's in her bag on every `bag` event (so a squishy
  sold the moment it came is had all the same), and, whenever it's read or saved, whatever else
  she has: her chest's pieces and things, every room's and the yard's pieces and what they show,
  her closet, walls, floors and her pets' things. A key this build doesn't know is let go. The
  rules (`keyOf`, `wareOf`, `groupOf`, `everOf`, `orderPrice`) are `src/systems/catalogue.ts`.
- **The catalogue lists what she could have again.** A page is something she has had that a shop
  sells (`orderPrice` is `priceOf`, the shelf's full price, never a special's, so the catalogue
  never undercuts a shop: the economy test holds it). A gift, a keepsake or a made piece has no
  page: a gift is one of a kind, and what she makes she makes again at the workbench. Clothes,
  walls, floors and pets' things are hers for good once had, so they have a page only once they
  aren't, which nothing does yet; furniture and her squishies, dolls and records are what comes
  twice. "Two chairs, at last."
- **Ollie's post counter** (`postCounter`, a fixture in his cottage at the front of the room, by
  his sorting table, art in `src/sprites/postCounter.ts`) `opens: { sheet: 'catalogue' }`:
  `src/hud/CatalogueSheet.ts` through `CatalogueApi`, on the frame with two tabs, **Catalogue**
  (`collection()` by kind, searchable from twelve pages, a price button each) and **On its way**.
  The row's picture, name and words are shared with the shop's shelves (`src/hud/wares.ts`,
  `drawWare` and `faceOf`, lifted out of `ShopSheet`).
- **An order is paid as it's placed and comes the next morning** (`world.catalogue.order`, then
  `world.deliveries.send`): `Deliveries` keeps the orders on its way with the day key each was
  placed on, and from 5am on any later day posts each as its own letter from Ollie,
  `order:<kind>:<id>:<n>` (`n` counting the orders that came before, so two chairs are two
  letters), with the thing in it; a `delivered` moment says so ("Ollie has been round with your
  Pumpkin armchair!"). `letterOf` reads the ware back out of the id, so any build can open it, and
  opening it puts the thing where it belongs, as every letter's gift does. S2's book (Gourdon's
  made-to-order pieces) sends through `Deliveries` the same way.
- **Save v41: `ever` and `orders`**, checked by `isSaveState`; the step (`everOwned` in
  `migrations.ts`, through `everOf`) seeds `ever` from what she owns and wears now, her
  squishies and dolls had (`collected`) among it, and gives an old save no orders.

**Rejected:** clothes, walls and floors listed as "Yours" rows (a lived-in closet would fill the
catalogue with buttons that do nothing); a gift's or made piece's page at a price made up for it
(a gift is one of a kind, and making is the way to a second); one letter a morning with every
order in it (a letter carries one gift, and a parcel each is more like Ollie); the order put
straight in her chest with a toast (the plan asks for the mailbox, and a letter from Ollie is half
the fun); orders that come at the next window rather than the next morning (Ollie's round is
mornings).

## 261. Gourdon's workshop: three fresh off the bench a day, and his book of every piece, made overnight (2026-10-05, 0.3's S2)

_Session S2 of the 0.3 plan, lane 5. Personal touches parked (decision 177): no question asked;
Gourdon's greeting, his word on the book, the tabs' names and the line she reads on ordering are
the warmest plain defaults, in his voice from `villagers.ts` (short sentences, dry, warm, his
candle)._

- **His carpenter's bench opens a shop** (`carpentersBench` `opens: { shop: 'workshop' }`, its
  old line given up, as every fixture that opens something has none): `workshop` is a `ShopId`
  and a row in `SHOPS`, `WORKSHOP` in `src/data/workshop.ts`, open every day, whoever is home.
- **Fresh from the bench is a shelf** (`WORKSHOP_SHELVES`, a row per shelf): three pieces a day
  from every piece he makes, at the shelf's price, dealt from the day key as any shelf is, bought
  through `world.shops.buy` into her chest.
- **His book is every piece with a price** (`WORKSHOP_PIECES`, worked out from `FURNITURE`), so
  the priced furniture, H5's yard pieces and S3's and S4's sets are in it the moment they have a
  price, and a gift, keepsake or made piece never is. The plan's "every piece he makes" taken
  whole: he makes the plants and the record player too ("if a chair wants to be a table…"),
  because a piece she wants should be a day away whatever it is. Its pages are grouped for the
  floor, the walls, little things (`SMALL`) and the yard (`OUTDOOR`) (`bookGroupOf`).
- **Made to order at a quarter over the shelf price, rounded up** (`BOOK_MARKUP`, `bookPrice` in
  `src/systems/workshop.ts`, on S1's `orderPrice`), paid as it's ordered, and sent with
  `world.deliveries.send`, so it comes from 5am the next morning as S1's orders do: an
  `order:furniture:<id>:<n>` letter from Ollie with the piece in it, into her chest when opened.
  `world.workshop` (`Workshop`, `src/world/services/Workshop.ts`, in the shopping area) has
  `book()` and `order(piece)`, which emits S1's `ordered` moment and signal. The economy test
  holds every page at a quarter over the shelf price at least, and above whatever any shelf asks
  over four weeks.
- **A tab on `ShopSheet`**: the tabs a counter has besides its shelves are rows in
  `COUNTER_TABS` (Cobweb Corner's Buy and Sell, the workshop's **The bench** and **His book**), so
  C3's figurines are a row there and a branch in `render`. The book is a `collection()` list,
  searchable, an Order button each, "One on its way." on a piece ordered, his line in place of the
  greeting while she reads it.

**Rejected:** a letter from Gourdon rather than Ollie (an order keeps only its ware and day, so a
letter of his own would need the save, and Ollie is the one who carries everything); the book as
an explicit list (it would fall behind every new priced piece, S3's and S4's sets first); leaving
out what a carpenter wouldn't make (plants, the record player: the point is that nothing she wants
is more than a day away); the book at the shelf price (it would make the shelves' dealing
pointless; a quarter is the price of not waiting); the workshop shut while Gourdon is out (nothing
is gated, decision 211).

## 262. Four furniture sets, a set a week dealt whole, and a kitchen whose worktops meet (2026-10-05, 0.3's S3)

_Session S3 of the 0.3 plan, lane 5. Personal touches parked (decision 177): no question asked;
the sets' pieces, their names, words, colours and prices are the warmest plain defaults._

- **Four sets of seven pieces, 28 in all**, rows in `src/data/sets.ts` (a const per set, spread
  into `FURNITURE` as `SET_FURNITURE`), art in `src/sprites/sets.ts`. In code a set is a
  **suite** (`SuiteId`, `SUITES`, `SuitePiece`), because H2's `SetPiece` already names a piece
  that shows the set of something she owns. The plan's five pieces each, and two more to make
  a room of it:
  - **Cosy kitchen** (sage cupboards, oak tops, copper): a cauldron stove, a bat-magnet icebox,
    a counter with hearts cut in its doors, a farmhouse sink with a gingham curtain, a kettle
    shelf, and a copper kettle and a ghost cookie jar for the counter.
  - **Bedroom** (rose, lavender, cream wood, gold): a canopy bed, a moonlit wardrobe, a vanity
    with a ringed mirror, a nightstand, a tasselled lamp, a heart rug and a DREAM hoop.
  - **Library** (dark oak, teal, brass): a bookcase to stand in a row, a buttoned reading chair
    (a seat), a brass globe, a rolling ladder, a desk with a leather top, a green glass lamp and
    a map of McFrancisVille.
  - **Witch's corner** (plum, moss, glowing green): a potion rack, a seeing stone on a brass
    bat, a hat stand, a broom on a hook, a spellbook lectern, drying herbs and a moon phase rug.
- **The kitchen's worktops meet.** The counter, the sink and the stove share one worktop height
  counted up from the floor (`WORKTOP_FROM`), so side by side they are one run of cupboards;
  `tests/data/sets.test.ts` holds it.
- **Surfaces and small pieces are marked in H3's tables**, as decision 232 asks: the counter,
  the vanity, the nightstand and the desk are `SURFACES`; the kettle, the cookie jar, both lamps,
  the globe and the seeing stone are `SMALL`. The sink and the stove are not surfaces (a basin
  and a cauldron are in the way).
- **Cobweb Corner sells them two ways:** a piece a day from any set on its Furniture shelf, and
  **This week's set**, a shelf dealt `everyWeek` with the boutique's `sets` pick, so one whole set
  is there Monday to Sunday and the four come round in turn, every piece at its full price. Each
  priced piece is in Gourdon's book and on his bench by decision 261, with nothing added.
- **Two colours in the palette**, `sage` and `copper`, for the kitchen.
- **Prices** 280–900 Candy, within the economy test's bounds: a bed or a wardrobe dear, a trinket
  about what H3's are.
- No save change.

**Rejected:** a set sold whole for one price (a set is a way to find pieces, and she may want
only the bed); a discount for a whole set (the shelves never discount but the special); a fifth
shelf of every set every day (the shop would be all furniture; Gourdon's book is where any piece
is a day away); the kitchen's pieces as one wide counter (a run of one-tile pieces can be laid
out to fit any wall); a crystal ball on a tall stand (the plan's word, but H3 asked for the
crystal ball to be small, so it sits on a little brass bat and goes on a table).

## 263. Four more sets, windows that show the sky at the hour, and four floors (2026-10-05, 0.3's S4)

_Session S4 of the 0.3 plan, lane 5. Personal touches parked (decision 177): no question asked;
the pieces, papers, floors, their names, words, colours and prices are the warmest plain
defaults._

- **Four more sets of six pieces, 24 in all**, rows in `src/data/sets.ts` beside S3's (a const per
  set, joined to `SET_FURNITURE` and `SUITES`, so the weekly shelf deals eight sets in turn), art
  in `src/sprites/setsTwo.ts` (`SET_TWO_ART`; S3's `SET_ART` keeps its own `FirstSuitePiece`s):
  - **Bathroom** (white enamel, mint, marble, brass): a clawfoot tub heaped with bubbles, a marble
    washstand, a scalloped mirror, a towel rail, a rubber duck in a witch hat, a bath mat.
  - **Garden room** (wicker, terracotta, green): a potting bench, hanging plants, a little
    watering can, a wicker peacock chair (a seat), a fern on a stand, a little lemon tree.
  - **Music corner** (black, cherry red, chrome): a big amp, a record crate, an old microphone, a
    pumpkin bass drum with its cymbal, a guitar on a stand, a gig poster.
  - **Haunted lounge** (dark wood, crimson velvet, old silver): a coffin sofa (a seat), a silver
    candelabra, a suit of armour holding a feather duster, a watchful portrait, a grandfather
    clock with a ghost for a pendulum, a claw-foot side table.
- **The portrait's eyes follow her.** A piece in `WATCHERS` has its art drawn three ways (looking
  left, ahead, right), and `pieceSprite` takes her x and picks the one that looks at her: ahead
  while she's within a tile of its middle, else toward her side. Nothing is saved.
- **Surfaces and small pieces in H3's tables:** the washstand, the potting bench and the claw-foot
  table are `SURFACES`; the duck, the watering can, the microphone and the candelabra `SMALL`.
  The washstand is two tiles, its basin in the left one, so the duck can sit in the sink.
- **Six wallpapers with windows** (`WindowPaperId`, rows in `src/data/wallsAndFloors.ts` spread
  into `WALLPAPERS`, 560–640 Candy): arched windows on cream stripes, round brass portholes on
  teal, leaded cottage windows with gingham curtains on sage, gothic windows on plum stone, a
  lace-curtained sash on rose hearts, and an ivy-grown window of small panes on whitewashed brick.
  A window wallpaper is an ordinary paper tile (so the walls-and-floors test holds) and a window
  hung on it **every four tiles, balanced on the middle** (`windowsAlong` in
  `src/systems/windowSky.ts`), never in a corner, beside an arch, or **behind anything hung on
  the wall** (a picture is never half over a window). `roomShell` draws them, cached by the sky.
- **The sky through a window is a look per hour and weather** (`windowSky`: dawn, day, the golden
  hour, dusk, night, rain, fog and a rainy night), read off the same `Daylight` the room is lit by
  (so `?hour=` shows any hour) and the day's weather (`?weather=` at home too). Each look is the
  window drawn again with what's in its sky (`windowArt` in `src/sprites/wallsAndFloors.ts`): three
  bands stepping into each other over a dithered row, hills with a cottage whose window is lit
  after dark, clouds by day, the moon at dawn and night, stars at dusk and night, rain in streaks
  one across for four down. The room's light is multiplied over it as over everything; the
  night's sky is painted dark, nothing else. The sheets show a window paper as two tiles each way
  with a window by day; the gallery shows every window under every sky (`window:<id>:<sky>`).
- **Four floorings** (`SetFlooringId`, 380–460 Candy), one a set: mint penny tiles, terracotta
  tiles, a starry carpet and chevron parquet (the plan's herringbone, drawn as a chevron, which
  repeats cleanly in a 32-pixel tile).
- **Cobweb Corner's Walls & floors shelf** puts out a window wallpaper and one of the new floors a
  day as well as its wallpaper and flooring. Ollie's catalogue orders any of them again by
  decision 260, with nothing added.
- **`tile` and `halfDrop`** moved from `surfaces.ts` to `src/sprites/tiling.ts`, unchanged, so the
  new papers fold their motifs the same way without a cycle between the two files.
- **Two colours in the palette**, `mint` and `terracotta`.
- **Smoke's `windows`** hangs the arched windows by taps and reads the night sky's deep blue off
  the canvas at `?hour=22`, and a light blue at noon.
- No save change.

**Rejected:** a window as a wall piece of furniture (the plan's "wallpapers with windows", and a
piece would cover the wall it hangs on rather than look out of it); a window in every tile of
the paper (a wall all glass); the sky as a palette swap of one grid (rain and stars cross the
bands, so each look is drawn as its own grid, still keys and a palette); the windows lit after
dark like the town's (they look out, so they show the night; the room's lamps are what glow);
eyes that follow her pixel by pixel (three looks read at once at 1×); a window that shifts over
to dodge a picture (a window stays where the wall has it, or isn't there).

## 264. The review before 0.3's release: lived-in 0.2.5 and 0.3 saves, where it hurts now, perf (2026-10-05, 0.3's V1)

_Session V1 of the 0.3 plan, alone after its five lanes (W1, A1–A4, H1–H5, F0–F3, C1–C3,
S1–S4), the model being 0.2's V1 (decision 210). No save change. Personal touches parked
(decision 177): the mayor's five notes are the warmest plain words, and nothing was asked._

- **Lived-in saves for 0.2.5 and 0.3 are fixtures.** `lived-in-v34.json` is 0.2.3's fixture
  opened and saved by 0.2.5's own code (`main`'s migrations and world, in a copy of `main`), the
  shape of the save on her phone as 0.3 lands; `lived-in-v43.json` was played over three days by
  0.3's own code in a real browser (a scratch Playwright driver of `window.world` under
  `?loop=manual&day=`): Boo Acres and the greenhouse planted and the barn's field sprinkled, the
  orchard picked, the back room built and papered with windows and furnished from two sets, things
  on tables and in a bell jar, the yard with four pieces out, things in the chest, friends at every
  band with Scarah at three hearts and her packet opened, fossils dug in six places and crawlies
  caught, both given to the museum, a figurine carved and stood on a table, the week's set bought,
  Ollie's and Gourdon's orders delivered and one more on its way. Both are in `LIVED_IN`, so every
  later migration holds them. A dev build's `?day=` moves the game's clock but `main.ts` stamps a
  save from the real one, so the 0.3 fixture's three timestamps were set to the days it was played.
  Loaded in a real browser on 0.3, both came up with nothing set aside and no console errors, and
  the top bar's sheets opened upright and on its side.
- **`livedIn.test.ts` opens a save no sooner than it was put down** (its clock is the later of 1
  October and the save's `lastPlayedAt`), so what she took that window is still taken, as on her
  phone; and her home is put back in its one-room shape only for a save from before her rooms
  (`RESHAPED` asks `was`).
- **Smoke sends off a toast in her way only if it's still there** (`tapToastAway`): `edges`,
  `tapAlong` and the lake ring tapped a toast that could have gone by itself, and waited on
  nothing until they timed out, the known flake.
- **The architecture review**: `tests/architecture.test.ts` holds the layers unchanged (no lane
  needed a new import across them). `docs/architecture.md` names the services, keepers and zones
  the lanes added, and "where it hurts" is rewritten for now. Nothing bigger was moved in a
  release: making `World.arriveOn` a table keyed by prop id, `MapZone`'s seven overlays a list,
  the home bed key carrying its room (a save change), `Home`'s rooms a keeper of their own and
  `wiring/apis.ts` split by area are written down there for the session that next touches each.
- **Perf against 0.2.5** (`npm run perf`, now walking Whisperwood's trees, Boo Acres, her yard with
  every outdoor piece out and her back room full of set pieces under a window paper too, each
  skipped on a build without it), measured beside a copy of `main` on the same machine,
  alternating, two runs each: no frame doubled. Every draw is within a few milliseconds of 0.2.5's
  (town 59.4–59.7 ms against 57.3–58.1, home 31.4–32.3 against 29.2–30.1, Whisperwood with its
  see-through crowns 52.3–54.8 against 54.1), Boo Acres draws like the fairground (43–47), the yard
  like the town, and a back room of 52 set pieces under windows about 5 ms over her front room;
  each update is about a tenth of a millisecond dearer; the heap is 3.5 MB higher (20.8 against
  17.3 MB), 0.3's art and rows, each baked once. The table is in `docs/architecture.md`.
- **The mayor's 0.3 notes are five lines written fresh** from every lane's decision, the details
  the lanes' folding lost among them (a neighbour's boots under hems, tall boots over jeans,
  collars past any hairdo, wings over gloves).
- **0.3 goes to her phone as one release**, `v0.3-dev` into `main`, opened ready by V1 and merged
  only by the user.

**Rejected:** making the arrivals a table and the overlays a list now (a release isn't the place
to move how every arrival and step runs; 0.2's V1 left the `build.ts` split the same way, and W1
did it cleanly); a v34 fixture played fresh on 0.2.5 (the 0.2.3 save carried forward is the road
her phone actually took); keeping the real clock's timestamps in the 0.3 fixture (the test would
open it the day after it was played, and what she took that afternoon would read as gone).

## 265. `v0.3-dev` makes no Vercel previews, as the other dev branches don't (2026-10-05, 0.3's V1)

_Found by V1 after its merge: the release PR's checks showed a Vercel deployment. No save change._

**Decided:** `vercel.json`'s `git.deploymentEnabled` turns previews off for `claude/**`,
`v0.1-dev` and `v0.2-dev`, as `CLAUDE.md` says of every dev branch (the user's call, since Vercel
deployments are limited), but `v0.3-dev` was never added when it was made (decision 212), so each
merge into it during 0.3 made a preview deployment (36 of its commits since 4 October, by
GitHub's deployments list). It is added beside the others. A later plan's integration branch
should be added the day it is made. `main` still deploys, which is the release.

**Rejected:** a pattern such as `v*-dev` (the file names each branch so far, and a glob that
misfired would turn off something the user wanted on).

## 266. V1 is a feel, people, rhythm and presentation release, shipped as patches (2026-10-06)

**Decided:** after 0.3 shipped she still finds the game flat, and `docs/v1_analysis.md` says
why: wide, not deep. V1 (`docs/v1_plan.md`) adds almost no content; it makes the world react,
the neighbours know her, the weeks differ and the game look and sound finished. **It ships as
small patches (0.4, 0.5…) to her phone as the pieces make sense**, each a `NOTES` row, with the
whole plan done being 1.0. `v1-dev` is the integration branch (made from `main` at 0.3,
decision 265's no-preview list), five lanes by the files they own, **two at a time**, save bumps
in a session's last commit after merging `v1-dev` and merged one at a time, as 0.3 ran. Decision
blocks: the interview 266–275, lane 1 from 280, lane 2 from 290, lane 3 from 300, lane 4 from 310,
lane 5 from 320.

**Rejected:** one big V1 release (she checks in every day; a patch she notices beats a release she
waits for); a seventh place or more sets (a seventh place would be as flat as the sixth).

## 267. How she plays, and what it means (2026-10-06, interview 1–2)

**Decided from the user's answers:** she plays mostly at night, flips between upright and on
its side by what she's doing, checks in every day, and has sound on about half the time. She
never goes to the fairground; she loves collecting creatures and things; she has said nothing
about the menus, and has said some creatures and scenery look funny. So: **the night's light
comes first among the presentation sessions** (she sees the night more than the day), evening
happenings are fine but the day needs beats too, both orientations are checked in every session
that touches the view, sound is worth doing but after feel and people, the fairground gets its
games reworked rather than more stalls, and a session renders every creature and the scenery at
phone size and fixes what reads wrong before any art is added.

## 268. The camera comes closer, and she can toggle it (2026-10-06, interview 3)

**Decided:** the user asked for the closer camera as a toggle. **Close is the default** (about
12 tiles across: scale 3 on an iPhone, she about 8 mm tall, faces that read, tap targets near
Apple's 44 pt), **Far is the view she has now**, switched in Settings and kept per phone like
the sound switches; rooms fit the width in a drawn surround instead of a black void at either.
On its side the view keeps whichever she chose.

**Rejected:** close with no way back (she may like the overview for farming), pinch-to-zoom
(continuous scales break whole pixels, decision 85).

## 269. Cody keeps his manor; no kids in the game (2026-10-06, interview 4)

**Decided:** she likes Cody having his own house, so he keeps the manor and his schedule; what
changes is that he is **married to her from the start** (a band of his own above "best friends",
no hearts to earn, the sheet never calling her husband "getting to know you"), spends his
evenings at her house more often than chance, and gets a daily exchange she answers. **The
kids stay out of the game** for now: small talk may mention the school run as it does, but no
one is named and no one appears.

## 270. The mayor is Rob Boo, and the mystery finishes in V1 (2026-10-06, interview 5)

**Decided:** the mayor nobody has met is **Rob Boo, a new ghost**, and V1 builds the rest of the
mystery to his unmasking: the remaining clues and letters a week apart in play (time-released,
never locked), Wes someone she can finally talk to, the neighbours theorising in small talk, and
a reveal she has been working toward, after which **Rob Boo is a neighbour like the others**
(a row, a home, lines, loves, favours, rewards, his place in the happenings), the neighbour who
comes with this release (decision 211). The shape of the reveal and his character are the plan's
P3 sessions' to write, warm and silly, never scary; the user may add touches later (decision 177
holds).

## 271. Things may arrive on a schedule; no critter is ever more than a month away (2026-10-06, interview 6)

**Decided:** time-released beats are fine (a visitor for a week, a chapter a week, a project
finishing), as long as nothing is locked (decision 211). But **she dislikes a creature she can't
get for a year**, so the seasons of 0.2's F1 (decision 150) are softened: a critter keeps its
season as the time it's _common_, and **every critter can be found some day in every month**
(out of season it visits for a few days a month, round the full moon, as a rule in `isAbout`;
the rarity test holds that no critter waits more than 31 days), and the Cabinet's hint says so.
**Holiday creatures are added, not time-limited**: a holiday brings new critters out for the
first time, and they stay in the game after it (common on the holiday, about now and then the
rest of the year). "Open for discussion" on the exact rule: the plan's R5 session may tune it.

**Rejected:** dropping seasons altogether (the hunt is what she loves; the wait is what she
hates).

## 272. A little skill, never frustrating; the fair games reworked (2026-10-06, interview 7)

**Decided:** fishing, bug catching and the fair games may ask something of her as long as it is
never frustrating and there is always a floor: a shorter bite window for a rarer fish, a rare
critter that drifts off as she nears, a fair game won by timing, every go winning something and
nothing ever lost. **The fair games "definitely need a rework"**: they are a win button today.

## 273. The UI keeps its style and is polished; the town turns with the seasons (2026-10-06, interview 8)

**Decided:** no pixel-frame restyle of the HUD; **the current rounded style stays and is
polished**: drawn icons where emoji sit in the chrome, sheets that slide, hearts and Candy that
move, a title with a night sky, an app icon drawn properly, portraits that read. And **the town
changes with the seasons**: grass, leaves and hedges by month, snow that settles in winter,
blossom in spring, drifts in autumn, with October still the heart of it.

**Rejected:** nine-slice wood-and-parchment frames and a pixel font (a big change from the look
she knows and hasn't complained about).

## 274. Long-term goals: something to build (2026-10-06, interview 9)

**Decided:** no real-life project to nod to, but **long-term goals like building something are
wanted**: town projects funded over weeks in Candy and materials, with progress visible in the
world and a finished thing to use. The economy test's "nothing dearer than a day" is relaxed for
that category only, and Whisperwood's gathering is capped per place so a project is a goal, not
nine minutes of tapping.

## 275. Her callouts: jumping spiders, the greenhouse planters, red bat wings, cloud save, selling faster (2026-10-06, interview 10 and after)

**Decided, each a session or part of one in the plan:**

- **Jumping spiders to collect** (R5): a few, cute, among the crawlies, kept gentle as the art
  style asks.
- **The greenhouse's planters don't show the seed planted** (S4): a bug in how a raised bed's
  planting is drawn in the room; fixed and held by a test.
- **Not everything in blue; bat wings in red** (S4): the rule that every recolourable piece comes
  in a blue (`outfits.ts`, held by a test) becomes "comes in the colours that suit it", the bat
  wings in red first, and a pass over the fabrics of every piece so each list is the piece's own.
- **Cloud save** (S2): the first thing that isn't a static site. The save syncs to a store behind
  a Vercel serverless function keyed by a secret the phone makes once, restored on a new phone
  by that key as a short code or a QR; the backup code stays. The user provisions the store in
  Vercel (the only step a session can't do) and the session writes the rest and the steps.
- **Hold − and + to sell more** (S4): a held button repeats and speeds up, on every − n + in the
  game (selling, putting away, ordering).

## 280. The effects layer: pops, particles and emotes from every moment, and the world never names one (2026-10-07, V1's E1)

_Session E1 of the V1 plan, lane 1, answering `docs/v1_analysis.md`'s finding 1 ("Nothing
reacts": about thirty moments were cue and toast and nothing in the world). No save change.
Personal touches parked (decision 177)._

**Decided:** one world-space effects queue, `Effects` in `src/render/effects.ts`, made once in
`main.ts` and shared by every view, stepped by the simulation's fixed step (so smoke cranks it
with the world, as the camera and the see-through crowns are) and drawn by `OutdoorView`,
`HomeView` and `RoomView` last, after the light and the bubbles, each drawing only its own
place's (an effect carries the `ZoneId` it was pushed in). Three families:

- **Pops:** what she got, its own 16-pixel icon baked at 2× by `bakeIcon` (an item's from
  `ITEM_ART`; Candy as a wrapped sweet, `CANDY_POP`; anything that isn't an item, a chair or a
  frock or a recipe, as a parcel, `PARCEL_POP`), arcing from where it came from (`popAt`: 360 ms,
  lifted 22 px at the middle) to over her head, then floating up 14 px with "+n" in a 3×5 pixel
  font outlined in ink (`countArt`) and fading. From her hands (a sheet's purchase, a bake) it
  rises from below her head with no arc. Pops that come together go 200 ms apart, so a bead found
  with the stone is seen as a second thing. As it lands, the HUD's bag or Candy chip bumps
  (`hud.bump`, a `hud-bump` keyframe added to `styles.ts`, starting 300 ms in).
- **Particles:** a pool of 96, reused oldest-first, in seven kinds (`PARTICLE_ART` in
  `src/sprites/effects.ts`: leaf, dust, splash, sparkle, heart, confetti, coin), each a tiny grid
  at 2× in a few palettes, moving by its own `MOTION` row (velocity ranges, gravity, sway, life,
  a twinkle or tumble frame). A burst is a kind, an anchor, a count and a spread. A footfall
  outdoors kicks up one faint puff of dust a step (`Effects.walking`).
- **Emotes:** ♥ ♪ … ! ? over her or a neighbour, following them as they move. **`NEIGHBOUR_BUBBLES`
  is grown** to all five (`Emote` in `sprites/villagers.ts`, the three new grids `EMOTE_BUBBLES`
  in `sprites/effects.ts`), so there is one set of bubbles: the "!" and "?" of a neighbour's news
  and lost things and the effects layer's emotes are the same art. One emote over a head at a
  time, the newest; over a neighbour who already has a "!" or "?" it sits above it.
  `overHead` (`render/villagers.ts`) is where any bubble over a neighbour goes, tall hats and
  Maude's float included.

**The world never names an effect.** A moment says what happened and where; what it looks like
is `effectsOf` in `src/wiring/effectsOf.ts`, which `playMoments` calls for every moment and pushes
from, with `bumpsOf` for the HUD. Where is read from the world as the moment plays (her, her
float) and from two things moments now carry: **`arrived.toward`**, the tiles of what she walked
up to (a prop's footprint, a bed, a critter, a fish, a piece, a fixture; `TileBox` in
`world/events.ts`), set in `World`'s arrivals, which the moments after it in the same batch come
from; and two new moments, **`gave`** (a gift and how it was taken, from
`Neighbourhood.give`) and **`shelved`** (a shelf finished, from `Milestones.check` beside its
letter). Neither has a cue or a toast: the talk sheet already says the first, the letter the
second. `effectsOf`'s switch has no default, so a moment added later doesn't compile until it
says how it looks (or that it has a look elsewhere).

**The mapping, every moment kind:**

| Moment                                                        | Seen in the world                                                                                                                                                                                         |
| ------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `gathered`                                                    | from a tree, leaves from its crown (the top third of its art); from a rock, dust; flowers, leaves at her feet; the snack and Fibi's bone, sparkles; and the thing popped from where it was, a bead second |
| `resting`, `letGo`, `reeled`, `shut`, `refused`               | … over her                                                                                                                                                                                                |
| `tilled`, `bare`                                              | dust on the bed                                                                                                                                                                                           |
| `planted`                                                     | dust and two leaves on the bed                                                                                                                                                                            |
| `sowedRow`                                                    | dust at her feet, ♪                                                                                                                                                                                       |
| `fitted` / `unfitted`                                         | sparkles at the bed / dust and the sprinkler popped back                                                                                                                                                  |
| `watered`                                                     | a splash on the bed                                                                                                                                                                                       |
| `growing`                                                     | a few sparkles on the bed                                                                                                                                                                                 |
| `harvested`                                                   | leaves and the crop popped from the bed; the first ever, sparkles and !                                                                                                                                   |
| `bought`, `snackBought`                                       | the ware popped from her hands (a parcel if it isn't an item)                                                                                                                                             |
| `ordered`                                                     | ♪                                                                                                                                                                                                         |
| `sold`, `answered`                                            | coins, and Candy "+n"                                                                                                                                                                                     |
| `stallSold`                                                   | coins and Candy from the stall                                                                                                                                                                            |
| `made`                                                        | sparkles and what she made (a parcel for furniture); a room or a shelf, confetti                                                                                                                          |
| `cooked`                                                      | sparkles and the dish                                                                                                                                                                                     |
| `baked`                                                       | sparkles, the bake and its Candy                                                                                                                                                                          |
| `ate`                                                         | ♥                                                                                                                                                                                                         |
| `caught`                                                      | the critter popped from where it was (a fish from the float); a first, sparkles and !                                                                                                                     |
| `fled`                                                        | dust where it was, …                                                                                                                                                                                      |
| `cast` / `nibble` / `bite`                                    | a splash where the float lands, a cast later (600 ms) / a little one / a splash and !                                                                                                                     |
| `potted`                                                      | leaves at the pots, ♪                                                                                                                                                                                     |
| `dug`, `unearthed`                                            | dust and the find popped from the mound (Candy if that's what it was); a first fossil, sparkles and !                                                                                                     |
| `visit`                                                       | the gift popped, ♥                                                                                                                                                                                        |
| `shook`                                                       | leaves from the candy tree's crown, its Candy, the sweet and the sapling popped from it; nothing yet, a few leaves and …                                                                                  |
| `sapling`                                                     | planted, dust and leaves; growing, sparkles; waiting for one, ?                                                                                                                                           |
| `patch`                                                       | a pumpkin picked, leaves and the pumpkin; otherwise …                                                                                                                                                     |
| `tossed`                                                      | landed, sparkles; missed, …                                                                                                                                                                               |
| `won`                                                         | the prize popped; the top prize, confetti                                                                                                                                                                 |
| `readFortune`                                                 | sparkles, ♪                                                                                                                                                                                               |
| `foundLost`                                                   | sparkles at her feet, !                                                                                                                                                                                   |
| `foundEgg`                                                    | sparkles and the egg; the last one, confetti                                                                                                                                                              |
| `trickOrTreat`                                                | the sweet popped from the door, ♥                                                                                                                                                                         |
| `keepsake`                                                    | sparkles at the piece, ♥                                                                                                                                                                                  |
| `decorated` / `frozen` / `dressedUp`                          | confetti and ♪ / sparkles and ♪ / ♪                                                                                                                                                                       |
| `mail`, `delivered`, `wesDropped`                             | ! over her                                                                                                                                                                                                |
| `shelved`                                                     | confetti and sparkles over her                                                                                                                                                                            |
| `clue` / `wesGone`                                            | sparkles and ? / ?                                                                                                                                                                                        |
| `crowned`                                                     | confetti and ♥ over the one crowned                                                                                                                                                                       |
| `gave`                                                        | loved, hearts and ♥ over them; liked, ♥; otherwise ♪                                                                                                                                                      |
| `flew`                                                        | dust at her feet and sparkles as she lands                                                                                                                                                                |
| `found` / `opened`                                            | sparkles and ! / sparkles                                                                                                                                                                                 |
| `slipped`                                                     | dust and !                                                                                                                                                                                                |
| `played`, `tune`                                              | ♪                                                                                                                                                                                                         |
| `arrived`, `entered`, `photo`, `window`, `weather`, `thunder` | none here: the walk, the fade, the flash card, the window's tint (E4) and the weather layer are theirs                                                                                                    |

- **Reduced motion:** with `prefers-reduced-motion` asked for, nothing flies (no bursts, no
  footfall dust), a pop shows still over her head for 800 ms and an emote still for 1 s, and the
  HUD doesn't bump. Smoke runs reduced, so its checks see the still ones.
- **No new full-frame pass.** The layer draws a few small baked sprites where something
  happened; nothing is drawn when nothing is happening. Measured with `scripts/perf.mjs` against
  `v1-dev` on the same machine (the numbers are in the PR and `docs/architecture.md`).
- **Held by** `tests/render/effects.test.ts` (the arc and float on whole pixels, the queue's
  lives and delays, pops spaced, one emote a head, bursts and the pool, footfalls, reduced
  motion), `tests/wiring/effectsOf.test.ts` (every moment that was cue and toast only is seen;
  the tree, the bead, the loved gift, the float; the bumps) and smoke's `effects` section: a real
  tap on a rock pops the stone over her, upright and on its side, and a LOVE bracelet given
  through the talk sheet puts a ♥ over the neighbour (`view.effects()`, `.smoke/effects-*.png`).

**Rejected:** effects named by the world (a `pop` on a `gathered` event: the world would know it
is drawn, decision 9); positions worked out in `moments.ts` by searching round her for the prop
she meant (a guess; `toward` says it); a `letter` on `mail` to find a finished shelf (it would
reshape every test that expects `{ kind: 'mail', from }`; `shelved` is a line added); a canvas
`fillText` "+n" (soft, not whole pixels); a second bubble system for emotes (the plan's word:
grow `NEIGHBOUR_BUBBLES`); particles stepped by the frame's own clock (they'd run at the phone's
frame rate and smoke couldn't crank them).

## 290. Close and Far: the camera at 12 tiles across by default, and rooms fitted in a house (2026-10-07, V1's L1)

_Session L1 of the V1 plan, lane 2's first, for decision 268. No save change. Personal touches
parked (decision 177): nothing was asked._

- **Close is about 12 tiles across, Far is the old 16.** `TILES_ACROSS` in
  `render/pixelScale.ts` is a row per closeness (`close: 12, far: 16`), and `fitPixelScale` takes
  the one she chose; the scale is still the whole number of device pixels nearest that many tiles
  across the short side of the room between the bars, judged as a ratio (decision 86). On an
  iPhone 15 that is scale 3 at Close (393 game pixels across, 12.3 tiles, her 144 device pixels,
  8 mm) and 2 at Far (18.4 tiles, as before). On its side the short side is the strip's height
  (about 990 device pixels), which gives the same 3 and 2, so the view keeps whichever she chose.
- **Kept by the phone, beside the sound switches.** `src/settings.ts` (`readCloseness`,
  `writeCloseness`, the key `mcfrancisville:view`), read once in `main.ts`; the type is
  `Closeness` in `types/view.ts` so the HUD and the drawing share it. Settings has a **View** tab
  first, two chips, Close and Far, a line under them saying what each is like; a tap refits the
  canvas at once (`ViewApi`). Not in the save: it's how this phone shows the town, like the
  rod's colour (decision 171), and a backup code doesn't carry it.
- **A room is fitted to show it whole, within a step of the town.** `fitRoom` picks the whole
  scale nearest to showing the whole room both ways, but never farther out than the town at her
  closeness and never more than one step closer, so a small shop (9 tiles) fills the width at
  scale 4 on an iPhone, her first room (13) is scale 3 at either closeness and scrolls by the
  little it's over, and the big home rooms (17, 21) stay at the town's scale and scroll as
  before. `main.ts` refits when the room she's in changes size (going in, out, or through the
  arch) as well as on a resize. Upright the room fills the width; on its side it fills the
  height.
- **What a room stands in is a house, not a void.** `drawRoomFrame` (`render/room.ts`) fills the
  canvas with dark wood panelling moving with the camera, then the house round the room: a plum
  shingled roof with a chimney on its top, timber posts at its sides, a stone footing under its
  front with a step out below the mat, and its soft shadow on the panelling, a dollhouse on a
  shelf. The art is `sprites/roomSurround.ts`, built from the town's building kit
  (`slopedRoof`, `chimney`, `footing`, `buildingPalette`), each piece baked once per size, the
  panel a pattern; four rows in the catalogue (`surround:*`).
- **Everything else reads the scale through the canvas.** The camera, taps (`screenToWorld`),
  the bed card (`tileToClient`), the occlusion pass and `drawTarget` all work in world pixels
  against the canvas's backing size, so nothing changed in them; smoke's `closer` section runs
  `smooth`'s walks again at Far. The title's picture is drawn at 1× into its own canvas and the
  party photo is cut from the canvas pixel for pixel, so neither depends on the closeness.
- **The perf baseline is at Close** (`docs/architecture.md`), with Far beside it; `npm run perf
-- --view=far` measures Far.

**Rejected:** a closeness per place (one switch is what she asked for); fitting a room by its width
alone (on its side a room would be drawn at scale 8, her a hand tall); fitting a room however close
it takes (a seven-tile room at scale 5, her two-thirds again her size outdoors); flooring the room's
fit rather than taking the nearest (her first room, 13 tiles, would float at 71% of the width at
Far for want of the 0.7 tile it's over at scale 3); drawing the sky or the town outside round a
room (a room isn't anywhere in the town's map, and the night outside would fight the room's cosy
light); a soft frame alone (the panelling, roof and footing say "a house" where a frame says "a
picture"); pinch-to-zoom (decision 268).

## 281. Her verbs have a body: she faces what she walks up to, and five action poses (2026-10-07, V1's E2)

_Session E2 of the V1 plan, lane 1, answering `docs/v1_analysis.md`'s finding 1 ("Her verbs have
no body"). No save change. Personal touches parked (decision 177): nothing was asked._

- **She faces what she walks up to.** `facingToward` (`systems/facing.ts`) turns her to the
  nearest tile of the box she arrived at (`arrived.toward`): across or along whichever is
  further, **up or down on a tie** (a bed at her corner is in front of her or behind, as one
  reached over is), and her own way when she stands on it (flowers, a mat). `World.face` calls
  it in the prop, bed, thing and piece arrivals, before a seat (which turns her its way) or a
  door (whose crossing stands her in the next place facing in) has its say; a critter, fish,
  pet or neighbour keeps turning her by pixels as before. So she tends a bed, chips a rock,
  opens the chest and knocks at a neighbour's door facing it.
- **Five action poses, facing her way** (`ActionPose`: `crouch`, `pour`, `swing`, `holdUp`,
  `wave`), where the five old poses face the front. Each is a body per view (front, back, side)
  and frame in `sprites/doll.ts` (`ACTION_BODY`): her standing body with the arms that move drawn
  over it as limbs in region keys and outlined against whatever they cross, so every cut,
  sleeve, glove, tattoo and bracelet follows them (decision 27), and those arms again as an
  `over` part, in front of her hair, a skirt or a bib. From the front her right arm (the
  viewer's left) does the one-handed things, as it holds her net and can; from behind, the
  viewer's right; from the side her near arm. **A crouch is a fold**, like sitting: `folded`
  takes `CROUCH_DROP` (5) rows out of her legs and lets everything above come down, her feet
  where they stood, so every hem, boot and cape rule (decisions 220–221) holds on it unchanged;
  `seated` is now a fold too. Tall hats lift with `raised` (decision 131).
- **Which verb, how long, from which moment.** `systems/poses.ts` has the verbs and their beats
  (`VERBS`): **pick**, a crouch (320 ms); **water**, the can tipped (480 ms, long enough for the
  splash to land); **find**, a crouch then the find **held up** over her head (720 ms, as long as
  E1's pop takes to float up off her hands); **show**, held up alone; **greet**, a wave (600 ms, the
  hand one way and the other every 150 ms). `verbOf` (`world/services/Poses.ts`) maps moments:
  gathered, tilled, bare, planted, sowedRow, fitted, unfitted, potted, foundLost, a candy-tree
  shake that dropped something, a sapling planted, a pumpkin picked and a later harvest are
  pick; watered is water; dug, foundEgg, a fossil unearthed and **a first harvest** are find; a
  catch (once the net has come down, `NET_MS`; a fish as soon as it's reeled), a fair prize and a
  trick-or-treat sweet are show; walking up to a neighbour is greet, and to a pet, a crouch to pat
  it. `World.update` hands each batch to `poses.saw`, the last moment with a verb wins, the
  clock times it, and a tap (`stir`) stops it. **The net's swing moves her arm**: two frames by
  how far through `netSwing` it is (`swingFrame`), and `drawNet` sweeps from her hand
  (`SWING_HAND`). An action wins over busy (talking, petting) and over a rock-out, which a
  thrill now holds back until the action is done, so a first catch is swung, held up, then
  rocked out.
- **Hold-it-up carries the thing through the effects layer.** E1's pop already lands over her
  head and floats up from there; her hands go up under it as it lands, so what she found rises
  off her hands. Nothing is drawn in her hands twice, and the world still never names an effect.
- **The can is drawn tipped** (`TIPPED_CAN`, `sprites/actions.ts`): the can's columns let down a
  row every three across, the 1:3 stair pixel art draws a slope in, with three drops from its
  rose, held in the pouring hand (`POUR_HAND`) and turned away from her.
- **A breath and a blink while she stands** (before the phone, and talking too): every 3.2 s
  she breathes out, everything above her hips down a pixel (`folded` at `BREATH_FROM`, one row),
  and every 4.3 s she blinks for 130 ms, every third time twice (`blinking`, the `blink` mood: her
  lids down, `EYE_BLINK`). What she holds comes down with her hands. `poses.rest()` says which;
  `bakeDoll` takes it as `Rest`, a picture of its own in the cache (`:out`, `:blink`).
  Neighbours' breath is left to E3, who does the rest of them: `folded(figureLayers(…), BREATH_FROM,
1)` behind a key in `bakeFigure` is their breath, but Gourdon's lit pumpkin would want its glow
  folded too, which is more than a line.
- **Held by** `tests/sprites/doll.test.ts` (every action, view and frame painted in regions;
  every piece, hairstyle, tattoo and bracelet drawn in every action, facing and frame; each
  facing a picture of its own; a witch hat lifted and her feet where they stand; the crouch's
  fold; no shoe over any hem and a cape behind every skirt in every action; ink and bracelets
  moving with her arms; the breath's fold and the blink), `tests/systems/facing.test.ts`,
  `tests/world/poses.test.ts` (a first harvest crouched, held up, then rocked; the bed faced and
  the can tipped; a rock turned to and crouched at; breathing; `verbOf`), and smoke's `verbs`
  section (a real tap on a rock: crouched and turned to it, upright and on its side; a bed tapped
  twice: faced and crouched at). The gallery's `doll:act:*` rows are every action and facing,
  and `doll:acts:dressed` four looks (witch hat, cape, skirt, boots, gloves and bracelets;
  overalls and a hoodie with long hair; the ball gown and tiara; a jacket, bat wings and the
  helmet) through all of them.
- **No new pass.** The poses are baked pictures like her walk; the can is one more drawable.
  Measured with `npm run perf` beside L3's session on the same machine, within the Close and Far
  baseline's spread (the numbers are in the PR).

**Rejected:** a sixth pose to shake a tree (she crouches for the wood that fell, as for anything
on the ground); the find drawn in her hands as well as popped (two of it); moving E1's pop onto
her hands while she holds it up (it would jump as the pose begins and ends); the pose timed by
stepped time, as stillness is (the net's swing and the rock-out are on the clock, and an action
is a moment, not a wait); a crouch drawn with knees out (every hem, boot and cape would need
drawing again; the fold keeps them right for nothing); turning to a thing at her corner sideways
(the side view hides her far arm, and up or down shows both hands at work); a whole-sprite bob
for the breath (her feet would leave the ground).

## 291. Light: a grade by hour, dithered lamp pools, bloom, a night vignette, moonlight, cloud shadows and wet ground (2026-10-07, V1's L3)

_Session L3 of the V1 plan, lane 2, for `docs/v1_analysis.md`'s finding 4 ("Night is one
multiply") and decision 267 (she plays mostly at night). No save change. Personal touches parked
(decision 177): nothing was asked._

- **The grade is a row per sky** (`GRADE` in `src/render/grade.ts`), blended as the light is
  (`gradeOf(daylight)`; `grade(hour)` for a clear day outdoors, tested). Each row has a `light`
  (a palette colour the frame is multiplied by, which tells most on its highlights), `shadows`
  (a signed offset a channel: positive lifts the darks toward it, negative presses them down), a
  `vignette` strength and how strongly the `clouds` show. Midday is a touch of warm sun
  (`lightDay`) and the clouds; dawn is pink with its shadows lifted; the golden hour is warm with
  its shadows deepened, for contrast; dusk is rose highlights over shadows lifted blue; night is
  the old blue with its shadows lifted toward a grey-blue, which desaturates it a little; a full
  moon's night is brighter and silver. Rain and fog multiply their `tint` in and hide the clouds;
  indoors `soften` lifts the light toward plain, halves the vignette and the shadows, and there
  are no clouds. The old sky colours (`skyDusk`…) stay in the palette for the art that mixes them.
- **One pass added, and only where the shadows move.** The light map is still the one multiply
  over the frame; the grade's shadows are one more fill over it, a `screen` in their colour to
  lift or a `color-burn` in a colour just under white to deepen (`passOf`), and none at all when
  they're zero, as at midday. Between a sky that lifts and one that deepens the offsets pass
  through nothing, and a channel leaning against the rest is left alone, so it is always one pass
  and never jumps. Midday, which drew nothing before, now draws one pass: with nothing lit and
  no vignette there is no map at all, and the day's light with the clouds in it is one 512-pixel
  tile (cached until its colour changes, so by day never) multiplied straight over the frame.
- **The vignette and the clouds are folded into the light map.** The map's base (the grade's
  light with the vignette multiplied in) is cached on the `Lighting` and made again only when its
  colour or the vignette's strength changes (a step every minute or two of real time); a frame
  copies it. The vignette is measured in world pixels from the middle of the frame (from 4 tiles
  out to its darkest at 11, `vignetteShade`), as L1's note asked, so Far, showing more of the
  town, sees more of it darkened; it darkens toward a plum-blue (`PALETTE.vignette`), never
  black, in sixteen dithered steps. The clouds are a 512-pixel tile of low-frequency value noise
  (`src/render/clouds.ts`), their edges four dithered steps, multiplied into the map outdoors by
  day as it drifts (`Lighting.outdoors(cam, nowMs)`, which a view without clouds never calls).
- **Lamp pools fall off smoothly in dithered steps.** `poolFalloff` is 1 − d² of the radius,
  stepped into eight levels with a 4×4 Bayer dither (`src/render/dither.ts`) in the pool's own
  pixels; a lamp stands on a whole world pixel, so the pattern keeps to the ground as the camera
  moves. Brighter at the middle than the old rings and gone at the edge.
- **Bloom is cached per glowing sprite, not per place and hour band.** Each sprite's `glow` gets a
  halo the first time it's drawn (`bloomOf`, a `WeakMap` beside the glow it came from): every lit
  pixel spreads its own colour five pixels round, capped at 0.42 and stepped in four dithered
  levels. It's drawn into `drawLight`'s glow layer just under the glow itself (one line added to
  `render/scene.ts`), so whatever stands in front rubs it out as it does the glow, and it fades
  with the lamps. A frame pays a copy per glowing thing on screen and no pass over the frame. A
  cache per place and hour band was the plan's other suggestion; per sprite needs no band (the
  lamps' strength is the layer's alpha) and survives every place.
- **Sparkles glint after dark.** The effects layer's sparkles and coins (`Effects.glints`, a
  method added to lane 1's `render/effects.ts`) get a small warm dithered halo added under them
  as the lamps are lit (`drawGlints`, one baked halo copied per sparkle), in every view.
- **A full moon rims what stands outdoors.** On a night that's more moonlit than not (`rimLit`,
  from the light's own blend) each drawable is drawn as its rimmed copy (`rimmedOf`, made once
  per sprite): solid pixels with air above go 55% to `PALETTE.moonRim`, with air to their left
  30%, light from the top left as the art style says. Drawn in the sprite's place, so it's hidden
  by what's in front, and costs nothing over the frame.
- **Rain bakes the ground wet** (`Ground.wet`): when the day's weather turns to rain or from it
  every chunk is let go and baked again as it's drawn, never per frame: everything a shade darker
  (`PALETTE.wetGround` multiplied in under the shadows) and puddles holding the grey sky on about
  one open path tile in six (`puddlesOf`, `src/render/puddles.ts`, the same tiles every rainy
  day; three shapes in `src/sprites/puddles.ts`, each inside its tile so the chunks' seams hold).
  The rain's splashes and ripples still fall over them each frame as before.
- **Measured** with `npm run perf` and `npm run perf -- --view=far` beside a copy of `v1-dev` on
  the same machine, alternating, two runs each (the table is in `docs/architecture.md`): at
  21:30 the town draws in 29.1–31.6 ms at Close against 23–29.6, and 47–60.2 at Far against
  46–48.2, so about 2–4 ms dearer at Close, inside the runs' own spread, and no frame doubled; at
  noon 13.4 ms against 10.6 (medians 8.3 and 8.5). A first version laid the day through the map
  as the night is and cost noon 14 ms; the day's tile took it back. `scripts/perf.mjs` takes
  `--hour=` and `--day=` now, to measure the clouds at noon and the rims on a full moon.
- **Held by** `tests/render/grade.test.ts` (each sky's look as the canvas would blend it: dusk's
  cool shadows and warm highlights, the golden hour's contrast, the night's desaturation and blue,
  midday not plain, the moon's silver, rain and indoors, one pass at most and smooth at every six
  minutes of the day) and `tests/render/light.test.ts` (the dither, the pools, the vignette in
  world pixels, the bloom's reach and colour, the rim, the clouds' cover, the puddles).

**Rejected:** a self-blend (`soft-light` of the frame over itself) for contrast (a copy and a
pass, where a `color-burn` in a near-white is an affine curve in one); a `color` or `saturation`
blend for the night's desaturation (a non-separable blend, dearer, and a mode that can't blend
with the hours either side); a pass each for the grade, vignette and clouds (three passes where
the plan allows one); a smooth gradient vignette (it would band and soften the pixels); bloom
from a blurred copy of the whole frame (a pass and a blur, and not crisp); bloom drawn after the
light over everything (a window's halo would shine through her when she stood in front of it);
rim light drawn as a pass of edges over the frame (the same occlusion problem); puddles as
decals every day (they'd be dry on a sunny one) or drawn each frame (decision 138's bake).

## 320. Her fixes: a held − or + repeats, the greenhouse's seeds sit in the soil, and each piece comes in its own colours (2026-10-07, V1's S4)

_Session S4 of the V1 plan, lane 5, answering three of her callouts (decision 275). No save
change. Personal touches parked (decision 177): nothing was asked._

- **A held button** (`held` in `src/hud/dom.ts`, its timing `HELD` and `heldGap`): a step as
  it's pressed (pointer events, mouse and finger alike), the next 400 ms on, then a step every
  120 ms easing evenly down to every 50 ms by two seconds held; it stops on release, when the
  pointer slides off or is cancelled (a scroll), and when the button is disabled, which is the
  − n + at one or at all she has. The click a browser sends after a press is swallowed, so a tap
  is one step; a click with no press before it (a keyboard, a script) is one step too. A long
  press is never the phone's own: no text picked, no callout, no menu. `howMany`
  (`hud/itemCard.ts`) is the only − n + in the game and uses it, so the shop's Sell card, the
  bag's put away at home and the chest's take out all repeat; held a second and a half it passes
  ten (smoke's `held` section, upright and on its side, then sells that many). **Ordering** (the
  catalogue, Gourdon's book) is one piece at an Order button and has no − n +, so nothing was
  added there: a count to order is a feature for a later session, not a fix. **Rejected:** a
  constant 120 ms after the wait (twenty takes three seconds, and a stack of sixty forever); the
  jump from 120 to 50 ms at two seconds the brief sketched (it lurches under the thumb, where an
  even ramp just feels quicker); pointer capture (it would keep a slid-off finger counting).
- **The greenhouse's beds** didn't lose the seed: they drew it in the wrong place. A planter's
  crop (a raised bed in the greenhouse, a planter box at home) is lifted `PLANTER_SOIL` pixels to
  its soil, which is right for a growing or ripe crop, whose art has its mound at its foot. A
  seed's and a sprout's art have their mound in the middle of a bed's soil (`BED_MIDDLE`, as an
  outdoor bed's tile is all soil), so lifted the same they floated 8 pixels over the bed's back
  edge, a brown speck on the cobbles behind it that didn't read as planted. `cropTop`
  (`render/garden.ts`) now sets those two stages down by `EARLY_MOUND_RISE`
  (`sprites/garden.ts`) in a planter, so every stage's mound stands where the grown crop's will,
  on the bed's soil; outdoor beds are untouched. Fixed where it's worked out, not in
  `RoomView.ts`, so her planter boxes at home are mended too. Held by
  `tests/render/planter.test.ts` (each crop's every stage on the raised bed's soil, read from the
  art) and smoke's `greenhouseBeds` (the strip over the bed unchanged by planting and the soil
  strip changed, a sprout a day on, `.smoke/greenhouse-seed.png` and `greenhouse-sprout.png`).
- **The colours:** "every piece that recolours comes in a blue" (decision 141) is replaced by
  **each piece comes in the colours that suit it**: blues where they suit (Scream Dion still
  starts in blue, her first look is untouched, denim stays denim), and reds, blacks, creams,
  golds and greens where a piece wants them. **The bat wings come in scarlet first**, then black,
  plum and maroon. The pass changed 56 of the 89 pieces' lists, using only the fabrics already
  drawable (`FABRICS`, `FABRIC_TONES`; no new fabric was needed, scarlet and maroon being the
  palette's reds): the ruby slippers' red glitter heels, oxblood stompy boots, red gingham and
  polka dots, yellow rain boots, black pearls, rose-gold lockets, khaki bug-catching kit, a green
  witch hat, a ginger cat-ears band, orange space suits, the monarch dress without its blue. The
  blue flag on `FabricRow` is gone. `tests/data/outfits.test.ts` holds the new rule: every
  piece's fabrics non-empty, each drawable, none twice; the bat wings red first; her first look
  in its own colours; and fewer than a quarter of recolouring pieces blue first. A saved look
  wearing a piece in a colour it no longer comes in is put in its first by `repairLook`, as
  decision 141 does for a fixed piece: no save change, nothing she owns lost, only a colour.
  **Rejected:** adding a `red` fabric beside scarlet (the palette's scarlet is red, and two reds
  a shade apart would crowd the swatches); dropping blue from everything (it's her favourite; it
  stays where it suits); a rule like "at least one warm colour" (it would fill lists for a test,
  as the blue rule did).

## 282. Neighbours come alive: a stroll round the stop, a breath and a blink, a wave, chatter, sitting and their jobs (2026-10-07, V1's E3)

_Session E3 of the V1 plan, lane 1, answering `docs/v1_analysis.md`'s finding 1 ("Neighbours are
statues"). No save change. Personal touches parked (decision 177): nothing was asked, and the
jobs are the warmest defaults the rows suggested._

- **The rules are `systems/neighbourLife.ts`; the neighbour keeps where it's up to; the view
  draws it** (decision 9). `Neighbour` (`world/Neighbour.ts`) gains `roam`, `notice`, `rest`, a
  `seat` and what it's `working` at; `Neighbourhood.step` hands them their stop and what she's
  near, and `stanceOf` says how each is drawn this instant (`Stance`, `types/stance.ts`: a wave
  or a job and its frame, sitting, breathing out, blinking), read by `render/villagers.ts`.
- **Only at their own stop.** `stopNow` is the schedule's stop when that is where they are: not
  on her birthday, at a happening or on a visit, where everyone keeps their place, their lines
  and their facing as before. Away from where she is, nothing of it runs (`Neighbour.rest`).
- **A stroll goes a tile or two, a short walk, and comes back.** After 20–40 s standing at the
  stop (`strollAfter`, hashed by neighbour and how many strolls they've had, timed in stepped
  time so tests and smoke crank it), they walk to one of the open tiles within two of the stop
  that's at most three steps away (`strollTiles`), stand 3–6 s (`lingerFor`) and walk back. Never
  a tile she needs: a way out or a mat (`doorAt` with no prop), a building's door step, or the way
  up to a seat; never another neighbour's stop. Worked out once a stop (`strollsAround`) and kept
  to what's still open today (a mound may stand on one). None starts while she's within two
  tiles. Neighbours aren't solid (phase S), so a stroll never blocks her way; it keeps off where
  she taps. Held by `tests/world/neighbourLife.test.ts`: every stop in every place, and ninety
  seconds of town.
- **A breath and a blink for everyone**, her own rules (`breathingOut`, `blinking`, decision 281)
  at a phase of their own (`restOf`, hashed by id) so a crowd doesn't breathe as one. The breath is
  `folded(…, BREATH_FROM, 1)` of the whole figure (`stanceFolded`), and Gourdon's lit face and
  Maude's glow are folded alike so they stay on what lights them; the blink is the `blink` mood.
  A pumpkin and a skull have no lids, so Gourdon and Barty only breathe.
- **They wave as she comes within two tiles** (`NEAR_TILES`), once per approach: the next wave
  waits until she has been beyond three (`GONE_TILES`), so hovering at the edge doesn't set them
  off again. A wave is E2's `wave` body (`ACTION_BODY.wave`) on theirs, 1.2 s, the hand one way and
  the other every 200 ms (`waveFrame`); Maude, a sheet, raises a hand of sheet. A pose, not an
  emote: the `!` already means news (phase S2).
- **Chatter is the world's, its bubbles the effects layer's.** Two standing still a tile apart
  (a guest and their host, or any two side by side) pair up; each 2.6 s beat of stepped time one of
  them, taking turns, says … (most), ♪ or ♥, or neither for a beat (`chatOn`).
  `Neighbourhood.chatter(zone)` names each beat; `wiring/chatter.ts` pushes each once as an
  `emote` from `main.ts`'s tick, since it isn't a moment. Reduced motion keeps them still, as the
  layer does.
- **Sitting is a seat beside the stop**, automatically: a `PROP_SEATS` bench, log or stump
  outdoors, or a furniture piece with a `seat` in a room, on the tile above, either side or below
  (`seatBeside`, found once a stop). `sits: false` on a `Stop` keeps them standing. They're folded
  with `seated` and drawn on it as she is (decision 174), facing the way it faces, and a tap on the
  seat is a tap on them. Today that sits Maude in the library's wingback, Cody on his manor's
  settee and Nessa on the bench by the lake; a stop moved beside a bench sits whoever keeps it.
- **A working pose is data plus art.** `doing: WorkId` on a `Stop` (`data/villagers.ts`,
  `scarah.ts`; the only fields this session added there) names a `WORKS` row (`data/work.ts`):
  which way they face to do it, each frame's length, and whether they kneel (folded as her crouch
  is). The art is `sprites/working.ts`: per job, two frames of `ActionArms` over a standing body
  (`armsBody`, E2's action body for any arms) and what's in their hands (`Held`, drawn behind
  their hands or `front`, with what glows `lit`). Drawn only for the way the job faces; while she's
  within two tiles they stop and look at her instead, so one view each is enough. Twelve: Rufus's
  bucket of flowers, Gourdon sawing across a trestle, Barty on his knees with a trowel, Wrapunzel's
  tray of cakes, Nessa lighting a lantern at dusk (its flame glows), Ollie's satchel open with a
  letter out, Scarah's little can, Hazel at her telescope, Boothoven conducting, Agatha stirring
  her cauldron, Cody's coffee, and Maude reading (her own sheet, the book open, a page turning).
- **Maude has walk frames**: her sheet's lower half trails behind her as she drifts, the hem
  swinging two pixels each way (`HEM_SWAY`), and a hand, a blink and an open book are drawn into
  her sheet (`MaudeLook`).
- **Seen**: the gallery's `figure:*:wave:*`, `figure:*:blink`, `figure:*:sit` and
  `figure:*:work:*:*`; smoke's `alive` section (everyone standing in town is drawn more than one
  way within four seconds, upright and on its side, and two standing together chatter);
  `view.figures()` in a dev build says how each is drawn.
- **No pass added.** Every stance is a baked picture like a walk frame; a stroll is a walk. Seats
  and strolls are found once a stop, since asking each step cost the town's update about a
  millisecond (`MapZone.propAt` round every neighbour). Measured in `docs/architecture.md`.

**Rejected:** a stroll timed by the clock (a test's stopped clock would have them forever on a
stroll or never); strolls anywhere in a place (a neighbour who wanders off can't be found);
an emote `!` as the greeting (it means news); a wave every time she's within two tiles
(hovering would set it off every step); working poses drawn for every facing (four times the art
for a pose they leave the moment she's near enough to see them side on); a `sits` needed on every
stop by a seat (a bench is for sitting on); chatter as a moment (it would reach the sound and the
HUD, and a moment is something that happened to her).

## 283. Taps are felt and places pass through an iris: a ring, brackets, a shrug, held presses, the broom seen flying, sheets that slide (2026-10-07, V1's E4)

_Session E4 of the V1 plan, lane 1, answering `docs/v1_analysis.md`'s finding 1 ("Taps are dead",
"Transitions are a cut and a 320 ms fade"). No save change. Personal touches parked (decision
177): nothing was asked._

- **What a tap shows** (`wiring/taps.ts`, `feelTap`, called by `main.ts` with what the view's
  `tap` now returns, `Tapped`: whether she set off and where it landed): a **ring** of whole
  pixels where her finger came down (a new `ring` effect in E1's layer, 3 to 12 pixels across in
  360 ms in the candle's bright, every view), **candle brackets** round what she set off toward
  for a beat (a new `outline` effect, 640 ms, closing in from 8 pixels out to 2 in 140 ms and
  fading, drawn at any size like the bed's look), and a soft `CUES.tap`. What she set off toward
  is the world's to say, `World.aim`, read from the walk she's on: a prop's, bed's, piece's or
  thing's tiles, a pet's or critter's tile, or a neighbour, whose brackets follow them as they
  move and onto a seat (`Resolve.figure`, from `overHead`, as E3's note asked). Open ground
  gets only the ring; a bed's first tap already has its own brackets.
- **Where she can't go, she shrugs.** `World.tapTile` is the old tap (now `tapOn`) with one
  rule after it: false (nowhere to stand within reach of it) and not decorating, `poses.shrug()`
  (a new `shrug` verb, 640 ms, and a new `shrug` action pose in `sprites/doll.ts`: elbows in,
  hands out either side palm up, a body per view like E2's, so every outfit is held by the doll
  tests); the view adds a ? over her and `CUES.refused`, the soft pluck down a shut place makes.
  Never a toast. While she's still walking somewhere a shrug is hidden by the walk; the ? still
  shows. A hedge beside open ground is walked up to, as before.
- **A held press is a tap.** The 500 ms limit is gone; the 8-pixel slop stays, so a drag is
  still not a tap. The canvas takes no callout, selection or menu on a long press.
- **The iris.** `render/transition.ts` (`Transitions`, made once in `main.ts`) is the view's,
  started by the moments that say she went somewhere (`entered`, `flew`) or the day turned
  (`window`), three lines added to `wiring/moments.ts`; the world never knows. A place's moment
  plays before the next frame is drawn, so the canvas still holds the place she left: it's
  copied once (and, when something moves her outside the step and a frame is drawn before the
  moment, kept by `leaving` from the frame before), stretched if going in refits the canvas, and
  an iris of whole-pixel rows (`irisRows`, a staircase edge like the art's) closes on her middle
  over it in 180 ms, easing in, then opens on her at the new place in 220 ms, easing out, in
  `PALETTE.ink`. Doors, doorways between her rooms and the mat alike. With reduced motion it's a
  fade through the same dark over the same time, nothing moving; smoke runs that way, so its
  pixel checks wait for it (`view.transition()`, which the woods' and greenhouse's checks read).
- **The broom seen flying.** On `flew` (her broom home and back, the map's flights), before the
  iris: a puff of lavender smoke where she stood, big enough to hide her and a tall hat
  (`POOF_FRAMES`, three frames), and her sat on her broom side on in its own colours
  (`RIDING_BROOM` in a new `sprites/broomFlight.ts`, under her `sit` doll) swooping out of it,
  a hop and then up and away faster and faster toward whichever side of the frame has more room,
  with a short trail of candle pixels, 560 ms; then the iris closes on the puff and opens where
  she lands, and E1's landing dust and sparkles wait for it (`LANDING_MS`).
- **A window turning** washes the frame in the window's colour (morning `skyDawn`, afternoon
  `skyGolden`, evening `skyDusk`) up to 22% in 260 ms and away over the rest of 1.1 s, with the
  chime and toast it had. Not motion, so reduced motion keeps it.
- **Sheets slide** (`styles.ts`, a block added): up in 180 ms on an ease-out over a backdrop
  fading in, and away in 160 ms as they close (`leave` in `hud/dom.ts`): from the moment it
  starts going a sheet isn't open (`sheetOpen`), takes no taps (`inert`), and isn't a dialog;
  one opened over another cuts the first, so two never stack. **The title fades** into the town
  in 420 ms, out of reach of a second tap, and his dedication fades in. With reduced motion all
  of it is a cut, as before, which is what smoke and the HUD tests see unless they ask.
- **No pass in play.** The ring and brackets are a handful of 2-pixel rects for a fraction of a
  second; the iris, the flight and the wash are drawn only while one is under way, and the copy
  of the frame she left is let go when it ends. Measured in `docs/architecture.md`.
- **Held by** `tests/render/transition.test.ts` (the iris's rows, its timing, the swoop, the
  wash, a passage started and finished, a frame kept for its moment), `tests/world/taps.test.ts`
  (a shrug at an unreachable hedge, not at a reachable one, `aim`), `tests/wiring/taps.test.ts`,
  the ring and brackets in `tests/render/effects.test.ts`, the slide in `tests/hud/sheet.test.ts`,
  the title's fade in `tests/hud/titleScreen.test.ts`, the shrug in every outfit in
  `tests/sprites/doll.test.ts`, and smoke's `taps` section (a real tap on a hedge in the clear:
  a shrug, a ? and a ring, upright and on its side; a press held 900 ms sets her off; flying
  home fades, flying back with motion shows the broom then the iris; a sheet slides up and away,
  both ways; `.smoke/taps-*.png`).

**Rejected:** the iris in the HUD's overlay with a CSS `clip-path` circle (a soft edge over a
world of whole pixels, and the frame she left isn't the HUD's to show); a canvas `arc` for the
iris (antialiased in world pixels, soft when scaled up); only opening the iris at the new place
(the old place would cut to dark); holding the world back until the iris closes (the world
would wait on the view, decision 9); the broom flight drawn over the new place (she'd be drawn
twice, landing and standing) or her vanishing from the old frame (the frame is a picture: the
puff is what hides her); a toast on an unreachable tap (the plan's word: never); keeping the
500 ms limit with a long-press action (there's nothing a long press should do but tap); the
closing slide on every close, including one sheet replacing another (two would stack for
160 ms); a closing sheet left a `.hud-sheet` that counts as open (a tap during its slide would
reach it).

## 321. Heard: the silent switch, a mixer with a room in it, a B and a night for every tune, and ambience by place (2026-10-07, V1's S1)

_Session S1 of the V1 plan, lane 5, answering finding 5 of `docs/v1_analysis.md` (a mute phone on
silent, a dry music box looping one melody, no ambience). She has sound on about half the time
and plays mostly at night (decision 267), so the night is what was tuned. No save change.
Personal touches parked (decision 177): nothing was asked._

- **The silent switch** (`src/audio/session.ts`, `SilentSwitch`). iOS plays Web Audio in the
  "ambient" category, which the ring/silent switch mutes. Where the phone has
  `navigator.audioSession` (iOS 17 and later) its `type` is set to `playback`; otherwise a looping
  `<audio>` element plays a second of silence, which moves the page's whole audio session to
  playback, Web Audio with it. The silence is an 8-bit WAV made in code (`silentWav`, a data
  URI), not a file. Both happen first thing in her touch, **before** the context is made or
  resumed (`SoundBoard.unlock`), which is the order the technique needs; the element is kept off
  AirPlay and the remote controls and paused when the page is hidden, and restarted by the next
  touch. Only the order can be tested off a phone (`tests/audio/heard.test.ts`, with a stand-in
  context); that the switch no longer mutes it is for her iPhone. **A hint** in Settings' Sound
  tab, "Sound off? Check the silent switch on the side of your phone.", the first time that tab
  is shown on a phone (`silentHint`, kept beside the sound switches, never in the save).
  **Rejected:** the silent element on every phone (on iOS 17 it would put a silent track in
  Control Center for nothing); a file of silence in `public/` (decision 2's spirit: made, not
  loaded); muting the hint once she turns sound on (we can't tell the switch's position, so it
  would tell her nothing she needed).
- **The bus layout** (`src/audio/graph.ts`, `Mixer`, built once on the context, so an
  `OfflineAudioContext` gets the same graph to measure): four buses, effects (0.7), music (0.45),
  records (0.7) and a new ambience bus (0.5), each going dry into one master
  `DynamicsCompressor` (−20 dB, knee 18, 3:1) and sending into one `ConvolverNode` whose impulse
  is generated (2.2 s of stereo noise, a different stream each side, 18 ms in, dying away and
  darkening as it dies). The sends: music 0.34 and ambience 0.4 (they sit back in the room),
  records 0.2, cues 0.12 (a tap still sounds like a tap). Every triangle, square and sawtooth
  voice goes through a lowpass a few times its pitch (6×, 3.5×, 3×, kept within 700–7000 Hz),
  the buzz off a phone's speaker; a part may carry a `pan`, made once per position per
  destination (`Mixer.into`), the melody and bass always in the middle, chords left, the shimmer
  and counter-melody right, a footstep a little to its foot's side. **Loudness**, rendered offline
  in Chromium through the real graph: the compressor's make-up gain and the reverb made
  everything about 1.5× louder, so the master came down from 0.8 to 0.55, which puts each sound
  back where it was (records 0.048–0.089 RMS, peaks under 0.41; the music 0.019–0.022 RMS, the
  night's peaks a little lower than the afternoon's; the cues as before). **Rejected:** a reverb
  per bus (four convolvers for one room); a send per voice (a node per note for what a bus does
  once); stereo by detuning (a phone's two speakers are close, and detune already makes the
  chorus); keeping the master at 0.8 (records peaked at 0.59).
- **A B section** is a second run of 8 bars in each `THEMES` row (`b`: its own chords, in the
  same metre and feel, ending on a chord that leads back to A's first), played on every odd pass:
  so a place's tune goes A, B, A, B. The town's waltz is still note for note on its first time
  round. **A night arrangement** is a fourth `Time`, `night`, from 10pm until 5am inside the
  evening window (the evening's now covers 6pm–10pm; `isNight`, `NIGHT_FROM`): 0.74 of the
  tempo (the evening's 0.85), the melody softer with a longer ring, and under it only the bass on
  each bar's first beat and one bell of the chord's top note a beat later, over the evening's
  held pad: whatever the feel, the night has room in it. `musicFor` takes `night` in its
  `Occasion` rather than a new window, so nothing else in the game learns a fourth window; the
  fountain's music box is the same by night. **Variation pass to pass** (`variationOf`): the
  first A and the first B are as written; after that each round of an A and a B brings, in turn,
  a counter-melody (each chord's middle note held, stepping to its top, a soft triangle off to
  the right), the answer up an octave (the second half, or the first if the second won't fit
  under C7), a counter-melody with a bar left out, then a bar left out (never the first or the
  last bar: the tune always starts and lands; the chords play on under it). The bar left out
  moves each time round, so ten passes in a row are all different and the whole comes back only
  after many minutes. `SoundBoard` writes each pass as it comes round (`tuneOf(key, pass)`, once
  a pass, with the first kept); `musicBeat` reads the pass playing, so the fountain's lamps still
  pulse true. The music box takes the B and the bars left out, never the octave or the counter
  (it stays bright and plucked). **Rejected:** a tune written out per place and time (twenty-four
  scores, decision 172's reasoning); one long cycle of passes written into a single `Tune`
  (minutes of notes held in memory for every place visited); a random variation (the same pass
  should sound the same, as every other sound in the game does); a fourth `DayWindow` (the
  noticeboard, gathering and the calendar are three windows a day; only the music needed the
  night).
- **How ambience is chosen** (`src/audio/ambience.ts`, `ambienceFor`): from what the music reads
  (the place, the hour, the weather) plus the month and how near water she stands, a `Bed` of
  levels. Outdoors: crickets from 8pm to 4am, April to October, never in rain, louder in the
  woods, the clearing, the farm and by the lake, faint at the fair; rain on a wet day, more in a
  storm; wind in Whisperwood (0.45) and on the castle hill (0.7), a breath of it on a foggy day
  and more in a storm anywhere; water from `waterNear` (open water within five tiles, the nearer
  the louder; the creek under its ice and the pond frozen over at half), with Lantern Shore's
  lake heard all over the shore; the fairground's murmur while it's open. Indoors: a soft hum,
  and rain on the roof, low and muffled. `src/wiring/hearing.ts` reads it only when she steps
  onto another tile or into another place, or once a minute, and `SoundBoard.setAmbience` fades
  each layer in, out or to its new level over two seconds. A layer is generated: noise (a 4 s
  stereo buffer) through filters, swelling and moving on slow oscillators of its own, so nothing
  is touched per frame (perf's update times are unchanged); the crickets are three `Tune`s of
  narrow bursts of noise, each looping at its own length (23, 29 and 31 beats) so they never
  fall into step. All of it measures under the music (a wet night's rain 0.015 RMS, the shore's
  water about 0.011, crickets 0.005 with peaks near the music's). It follows the **Sounds**
  switch, not Music. **Footsteps** (`FOOTSTEPS`, a left and a right per ground: grass, path,
  boards, ice, floor, from `groundOf` on the tile under her) fall on her walk cycle every 280 ms
  of walking (`Footfalls`, as E1's dust does), cues on the effects bus. **The UI tick** is one
  delegated listener (`tickOnPress` in `hud/dom.ts`) on the HUD's root, so every `<button>`,
  `button()`'s or not, ticks once as it's clicked, a disabled one never, a held − or + once, not
  each step. A new `brush` wave (noise through a band at the note's pitch, its width `q`) makes
  the footsteps, the tick and the crickets. **Rejected:** daytime birdsong (not in the brief, and
  it would sound the same every morning); ambience on the music's switch (she may want the town
  without its tunes, and the ambience is the town); reading the ambience every step (a `Date` and
  a scan of tiles 120 times a second for something that changes a few times a minute); a tick in
  `button()` only (two buttons in three are made another way).
- **A question lifts** (`voiceOf`, `asks`): a line ending in "?" (whatever quotes or faces follow
  it) rises a tone and then a fourth on its last two blips and holds the last a touch longer. A
  word is hashed without the stop or question after it, so "tonight?" and "tonight" are the same
  blip and only the lift tells them apart.

## 310. Critters for all: a visit the day after each full moon, holiday critters that stay, three jumping spiders, and a Cabinet that says when (2026-10-07, V1's R5)

_Session R5 of the V1 plan, lane 4, from decisions 271 and 275. No save change: the Cabinet keeps
critters by id. Personal touches parked (decision 177): the critters' names, words and colours
are the warmest plain defaults._

**Decided:**

- **No critter is more than a month away.** A season (or a holiday's days) is when a critter is
  _common_; out of it, or out of its weather, it **visits the day after each full moon**
  (`isVisitDay`, `isVisiting`, `comesOut` in `systems/critters.ts`, read by `isAbout`, so the
  deal, the lure and the Cabinet's ✦ all agree). The longest wait for any critter from any day of
  two years is **29 days**, held by `tests/systems/rarity.test.ts` ("never more than 31"). A
  moon-bound critter (the blue moonfish, the ghost bat) has its night already and doesn't visit;
  a weather-bound one (the axolotl, the veil moth, the golden snail) does, in any weather, since
  the longest run of day keys without rain is 41 days and without fog 38.
- **The numbers, tuned against the simulated year:** `RARITY_WEIGHT` is 12:5:2:1 doubled
  (24:10:4:2) so a **visitor is dealt at weight 1, half a legendary** (`VISIT_WEIGHT`), and a
  holiday's critter off its days at **5** (`HOLIDAY_VISIT_WEIGHT`, its own days being only a week
  or so); `MOON_BOUND_WEIGHT` became 24, so a moon-bound legendary comes up twice as readily as a
  common on its night (it fell behind among seventy). The fireflies light Boo Acres' fields as
  well as the fairground's, and the peacock jumper's season is April to June. **Result: from the
  first of every month, October 2026 to September 2027, the Cabinet fills in 9.1 to 10.2 months**
  (the bounds, 8.5 to 11, unchanged), with 38 to 51 of the 70 found in the first month.
- **Holiday critters that stay** (`HOLIDAY_CRITTERS` in `data/crawlies.ts`, a `holiday` on the
  row naming a `DecorId` from `data/holidays.ts`): common while that holiday's decorations are up
  (`decorOn`), and visiting the rest of the year, never gone. Seven, one for each big holiday but
  Halloween (which has plenty), each in a family whose museum case had room: the **confetti moth**
  (New Year), the **love bug** (Valentine's, pink with red hearts), the **lucky frog** (St
  Patrick's, a four-leaf clover on its back), the **bunny bat** (Easter, the long-eared bat's
  shape in white with pink ears), the **sparkler orb** (the Fourth, fizzing sparks), the
  **turkey-tail moth** (Thanksgiving, banded wings) and the **bauble beetle** (Christmas, red and
  shiny with a gold cap). Art: their families' shapes with a touch each (`HOLIDAY_ART` in
  `sprites/critters.ts`). Holiday critters are kept off Cobweb Corner's wanted list.
- **Three jumping spiders** (`JUMPING_SPIDERS`, art in `sprites/jumpers.ts`): the **zebra jumper**
  (common, on the fences in town and at Boo Acres), the **bold jumper** (uncommon, by the logs in
  the woods, the farm and the clearing) and the **peacock jumper** (rare, wary, in spring, **in her
  own yard**: a new `yard` habitat, the open grass in the town map's `yard` box). Drawn to the
  spider rules: face on, round and fuzzy, two great big shiny eyes, rosy cheeks, short bent legs
  four a side, no fangs or pincers; their second frame is a little hop on the spot, never toward
  her, and the peacock's lifts its fan.
- **The museum's ninth case**: the crawlies outgrew their twelve nooks, so Crumbs & Curios is
  three tiles wider again and a second crawly case stands beside the first; `RoomView.onShow`
  carries a family on into the next case showing it. Wrapunzel's full-museum letter moves to 70
  (`museum:70`), and 60 joins `MUSEUM_FORMERLY_FULL`.
- **The Cabinet says when** (`whenAndWhere(id, now)` and `nextOf` in `hud/CabinetSheet.ts`, from
  `nextChance` and the new `CabinetApi.now`): "…in October and November, and the day after each
  full moon; next on the 25th", "…for Valentine's Day, and the day after each full moon",
  "…; visiting today", "…; next tomorrow", or nothing more when it could be out later today. The
  weather to come is the day key's, so the date it names is right.

**Rejected:** visits round the full moon's own night (visitors crowding it kept the ghost bat
from being found within a year, since the simulated player goes where the most is about); three
visit days a month, or visitors a tier rarer than their own (the Cabinet filled in six or seven
months from some starts); a holiday critter out only from its first holiday after she starts
(a year's wait for one missed, which decision 271 forbids); a spider that hops toward her (the
art style's "never a surprise"); a family of their own for the spiders (they are crawlies).

## 284. Props and furniture animate: frames on the art, doors that open, crows and bats over the town, leaves in autumn (2026-10-07, V1's E5)

_Session E5 of the V1 plan, lane 1, answering `docs/v1_analysis.md`'s finding that the town is a
still picture. No save change. Personal touches parked (decision 177): nothing was asked._

- **`frames` on the art.** `PropArt`, `FurnitureArt` and `FixtureArt` take an optional `Frames`
  (`sprites/frames.ts`): whole-size `sources` in the art's place (a list, or a function for art
  dear to draw, called the first time it's drawn), or `glows` alone for a flicker of lit keys; a
  `period`; and an `order` for something mostly steady with a dip now and then (`flicker`).
  Each frame is baked once through `bake`, under the art's key and `:f<i>`, so L3's bloom is
  cached per frame. The view picks the frame from the clock and a phase of its own from the tile
  it stands on (`phaseAt`, `render/frames.ts`), so a row of lamps never flickers in step. It is
  never world state: what moves, moves whatever she's doing, and the world knows nothing of it.
  Drawn by the views' existing passes (`OutdoorView`'s `moving`, `RoomView`'s `animated`,
  `HomeView` through `animatePiece`); a piece turned side on or away is still, since its frames
  are drawn facing her. The rejected way was a `phase` stored per prop or a tick in `update()`:
  it would have put drawing in the world (decision 9) for nothing a rule reads.
- **What moves.** Outdoors: the fountain's jet; the big wheel (an eighth of a turn in rim frames,
  its cars hung on whole pixels by `render/wheel.ts`); the stalls' awnings lifting in the breeze;
  the pop-up's banner and the castle's; every building's candlelit windows after dark
  (`candlelit`, a dip a long round); the lamps', pumpkins', floating lanterns' and fair bulbs'
  flames (`flame`). Indoors: the hearth, the stove, the cauldrons, the clock's pendulum, the
  bubble tank's fish, the kettle and teapot's steam, the candles and jack-o'-lanterns, the
  bakery's oven and the great cauldron (art helpers in `sprites/motion.ts`).
- **Doors open as she walks up** (`render/doors.ts`, art `sprites/doorsOpen.ts`): ajar within
  56 pixels of the step when she set off for that building (`World.aim`), wide within 24, so the
  frame E4's iris copies when she goes in has it open; coming out she stands with it open behind
  her and it shuts as she walks off. A patch over the building, lit inside after dark, read from
  where she is, never stored.
- **The sky's crossers** (`render/sky.ts`, rows `SKY` and `FLYER_HOURS` in `data/sky.ts`, art
  `sprites/sky.ts`), with `render/butterflies.ts` as the pattern: crows by day (6:30 to 18:30) and
  bats from dusk till eleven, a few to each place, each crossing the view now and then in its
  own round, across its top or bottom fifth and never through the middle where she is, and not
  drawn where it would cross her. A crow comes down to each scarecrow's arm now and then by day,
  sits a while pecking, and flies off. Only to be seen.
- **Leaves fall under the trees September to November** (`render/leaves.ts`, `FALLING_LEAVES` in
  `data/leaves.ts`, art `sprites/leaves.ts`): two at a time from each tree that sheds, from its
  crown to the grass round its trunk, rocking, in four autumn colours. L4 hadn't landed, so this
  is the simple way; L4's seasons can turn the crowns and keep these falling, or take the months
  from its own season rule.
- **Held by tests and smoke.** `tests/sprites/frames.test.ts`: every framed prop, piece and
  fixture's frames are the size of its picture and each differs, and the catalogue has a row for
  each (`<name>:f<i>`, `:lit:f<i>`), which the catalogue test draws; `tests/render/sky.test.ts`
  the crossings and leaves. Smoke's `moves` reads `view.motion()` (each moving prop's frame, and
  how many flyers and leaves were drawn): the fountain plays through its frames, a crow crosses
  the town by day, leaves fall in October and not in July, upright and on its side.
- **Perf**: no pass added; a frame is another baked sprite, and the flyers and leaves a few
  small drawables. Measured beside `v1-dev` in `docs/architecture.md`.

## 292. The art pass: banks that meander, beds that are beds, frogs that read, and the art notes cleared (2026-10-07, V1's L6)

_Session L6 of the V1 plan, lane 2, for decision 267 ("some creatures and scenery look funny")
and `docs/v1_analysis.md`'s finding 4. No save change. Personal touches parked (decision 177):
the user named nothing, so what reads wrong is this session's judgement, shown before and after
in `docs/review/l6/` and the PR._

Every critter was rendered at 16 and 24, every place whole (`npm run sprite -- 'place:*'`), the
scale sheet, and the town, the wilds and the farm at Close by day and at night; what read wrong
at phone size was fixed, and the handoff's art notes were each fixed, found already fixed, or
judged and handed on, so the list is empty.

- **Water has organic banks** (`src/sprites/banks.ts`). The pond was an octagon and the creek a
  right-angled L because a bank was drawn from its own tile's shape: rounded corners and 45° cuts
  (`slopes`). Now a tile of water or ice by a bank is drawn from the water round it: the share of
  a tent two tiles wide round each pixel that is wet (`REACH` 36 pixels, from the 5×5 tiles round
  it, `wetAround`), inverted to how far in from a straight bank that would be (`depthOf`), and
  moved in and out up to 4 pixels by a slow wobble on the world's pixels (`wobble`, knots 56
  apart), so a staircase of tiles is one curve and a straight run meanders. The bank's painting
  (`water`, `ice` in `terrain.ts`) is unchanged; they take the field instead of the tile's. Grass
  beside water takes the bit of it that rounds out over its corner (`spillOf`), so an inside
  corner curves too; the middle of a pond is the plain cached piece. The hedge round a place's
  edge counts as beyond it, so the creek runs on under it rather than stopping short. Pieces by a
  bank are keyed by their tile and the wet tiles round it (a few hundred small canvases across
  every place, baked once with the chunks), so the pond freezing over at Christmas bakes afresh.
  Where she can walk is still the tiles; the bank only moves a few pixels either side of them.
  Lily pads and lanterns afloat keep to water with water on all four sides (`onOpenWater` in
  `render/clutter.ts`), off the bank. The tile shapes changed where an octagon or an L was in the
  tiles themselves: the park pond lost its symmetry (a lobe at the top left, a notch on the west),
  the creek bends round in a curve from the east and wiggles west a tile on its way south, and the
  clearing's pool is wider in the middle than at either end; every spot, dig spot and way round
  held (`tests/data`).
- **Flower patches side by side are beds** (`src/sprites/flowerBeds.ts`). The castle garden's
  milkweed and the graveyard's ghost daisies were the same scatter of blooms on bare lawn in every
  tile, a dot grid. A patch with more of its kind beside it is now a bed: low leaves lit as one
  mass in a 32-pixel repeat, cut back with a bobbing edge and rounded corners where the bed ends,
  its front in shade, and heads of blooms in one of three layouts by the tile (`formOf`), the
  picked look its leaves with buds. A patch alone keeps its scatter. `patchLook` is read by
  `OutdoorView` and the overview alike; a moonpetal bed glows as a patch does.
- **The critters that read wrong** (`src/sprites/critterLooks.ts`): the frog was a box with dots
  for eyes, and is now a squat frog with folded back legs, little hands, a smile and shiny eyes (a
  glint `E` on every frog's palette), which every frog and toad shares; the mist newt was a frog
  in lavender, and is a newt, side on and low, its spots aglow; the firefly was a grey bar over a
  bulb, and is a beetle from above with feelers, a rosy shield, dark wing cases and its tail lit,
  its wings open on its second frame; the Hercules beetle's horn stood like a bottle's neck, and
  is now a pincer, the long horn hooked right over the short one; the fog eel was a grey stick,
  and is a swaying ribbon with a fin and a face; the ghost pike's flicked tail hung down as a
  spike, and fans now; the catfish's whiskers drooped below it like legs, and sweep out from its
  lip. Of F1's palettes on their family's shapes, the mourning cloak has its cream border and blue
  dots (`cloaked`), the tombstone toad a pale cross on its brow and warts (`tombstoned`), the reed
  frog its pale flank stripes (`striped`); the ladybug, a beetle with spots, was judged right as
  it is, as were the axolotl and the glowing jellyfish.
- **The scale sheet's tree is the town's tree** (`TREE`, `TREE_LEAVES[0]`): the first draft's
  three dithered puffs read as a lollipop, as `docs/art_style.md` warns.
- **The rest of the art notes.** The rowboat is a good two tiles long and near a tile deep, big
  enough for two, reaching off its footprint to the right and never over the pier it's tied to.
  The festival banner's lettering is the signs' doubled (2×2 pixels a pixel), so it reads hung
  eleven tiles across. A garland's bulb has a socket and a glint, so it reads as glass by day.
  A seed is a 2×2 pale grain shaded under, and a sprout's leaves bigger, so both show on watered
  soil after dark. Found already fixed: the signposts' words (0.2's C1), the fog's uneven clumps,
  the little tree's plum bat and the creek's lip at the lake (0.2's K1), Nessa's boathouse by the
  water and its jetty (0.2's K1), the small homes filling the width (decision 290). Judged fine:
  the well, a third of the view across at Close, and the square's leaves round it, with the
  gatherings, the film night and the pop-up's corner needing the rest of it clear. Handed on: the
  grass tufts and the old trees' crowns to L2 (its own list says so), the noticeboard showing the
  window's notes to lane 4 (R2's Today or R4's sheet at the board), and others skating on the
  frozen pond to L4's winter.
- **Held by** `tests/sprites/banks.test.ts` (the wobble smooth and the same every time, a
  straight bank within a few pixels of the tiles, a corner rounded, the middle plain, a staircase
  reaching over the grass in its inner corner, a creek a tile wide still running and running on
  off the map, the field meeting itself across a seam), the terrain test (grass beside water may
  carry a bank piece; away from it, not), the maps' and dig spots' tests as before, and the
  catalogue drawing every critter. Framed art untouched, so `tests/sprites/frames.test.ts` holds
  as it was.

**Rejected:** a bank from the tile's own shape with more cuts (still a polygon, and the octagon is
in the tiles); a box blur for the field (its corners come out as hyperbolas, still faceted; the
tent's are round); a reach of a tile or less (a staircase stays a staircase); drawing water past
the grass's own tile only where the tile is water (an inside corner would stay a point); new tile
kinds for banks (L2's ground; the water needed none); redrawing every critter (most read; only
those that didn't were redrawn); a new noticeboard art per window (it wants to know what's pinned,
which is lane 4's); standing clutter in the square (it's where everyone gathers).

## 300. Talks with memory: what she wore, gave, grew and put out, three lines a topic, and a day's first line that varies (2026-10-07, V1's P1)

_Session P1 of the V1 plan, lane 3, answering `docs/v1_analysis.md`'s finding 2 ("The neighbours
don't know her"). Bumps the save to v44. Personal touches parked (decision 177): every line is
the warmest default in each neighbour's voice as their rows show it; nothing was asked._

**Decided:**

- **The scene carries what she has done and worn** (`TalkScene` in `systems/dialogue.ts`, now
  `Around & Between`). `Around`, from the world (`build.ts`'s `talkScene`): the weather, what she
  holds, today's catch and her pet as before, and now the pieces she has on, the last piece she
  put out at home or in her yard, the last crop she picked, the last thing she gave the museum
  (each with its day), and how many days she has come to town (`Visits.count`, which is how long
  she has lived here). `Between`, from the friendship as it was before this talk
  (`Neighbourhood.between`): the last gift she gave _this_ neighbour and its day, the day she
  last talked to them before today, a band reached since they last spoke to her (`bandOf`:
  `friend` from 3 hearts, `close` from 7, `best` at 10), and the bracelet of hers they wear.
- **What's saved, only what can't be worked out.** On each `Friendship` (optional, so an old
  save reads as "they don't remember yet"): `gave` (the item; `gifted` was already its day),
  `spoke` (their hearts when they last spoke to her, so a band reached is said once, on the next
  talk through `lineFor`, and only marked said when it is), and `opened` (the keys of the last
  seven lines they opened a day with). Beside `Friends`, a `Lately` keeper (`world/Lately.ts`,
  save field `lately`): the last piece placed, crop picked and thing donated, each with its day,
  told by three new signals (`placed` from `Decorator.takeOut`, `harvested` from `Garden.tend`,
  `donated` from both museums' `donate`), wired in `areas/neighbours.ts`. What's caught today
  stays unsaved, as before. An id a later build drops is forgotten, never a save refused. The
  migration 43 → 44 gives an old save `lately` with nothing in it: nothing was remembered then,
  so nothing is brought up that didn't happen while they were listening.
- **Ten new topics** (`data/memoryTalk.ts`, `MEMORY_TALK`, merged into `SMALL_TALK`): `band`,
  `away` (three days or more since they talked: "three days", "a whole week", "weeks", "ages"),
  `gift` (one to fourteen days after: "yesterday", "the other day"…), `harvest` and `donated`
  (today's), `placed` (within three days), `costume` (a piece from the pop-up's costume shelves,
  `COSTUME_PIECES`) or else `outfit` (one piece she has on, another each day), `bracelet`, and
  `here` (from her third day: "a few days", "a month", "two months", "a year"). How each thing is
  said mid-sentence is `systems/remembering.ts` (`spokenName`, `aThing`, `agoOf`, `awayOf`,
  `hereOf`); no placeholder starts a sentence or comes straight before her name, and none has a
  verb or count leaning on it, since "your rain boots" and "your new fairy lights" are plural.
- **Three lines a topic a neighbour**, the old topics too (`SMALL_TALK`: 23 topics, twelve
  neighbours, 828 lines), one a day in turn (`topicsNow` rotates each topic's lines by the day),
  and a topic is brought up once a day, whichever of its lines.
- **How a day's first line is chosen** (`openerOf` in `systems/remembering.ts`, through
  `talkLine` in `systems/friendship.ts`): a special day's or holiday's line first, as before;
  then anything that can't wait (a band reached, a long time away); otherwise the topics that fit
  and the neighbour's own lines (counted twice) in an order the day deals, so the window's line
  leads only about one morning in four or five. Whichever it is, it's the first of its lines not
  among the seven they last opened with. After the first talk, nothing changed: something
  topical every other talk at most, their own lines between.
- **Lines that promised what nothing gives** (the analysis's list): Barty's "plant something
  with me" now asks her to the Sunday seed swap at the farm gate (a happening of his); Nessa's
  "do you want to watch?" now sends her down to the pier, where she lights a lantern at dusk
  (E3's working pose); Maude's saved bookmark, Gourdon's little box and Ollie's "write to
  someone, I'll take it" are rewritten so they promise nothing, and so are the small-talk lines
  that did (Ollie's letter for her pet, his carrying her can, his sign on her door, Gourdon's
  board "next week", Hazel checking the moon for her).
- **Cody** is on the same machinery, three lines a topic like everyone (P5 gives him his band);
  "babe" stays about one line in four.
- **Held by tests.** `tests/data/dialogue.test.ts` reads every line of every topic from every
  neighbour with each thing it leaves to fill said every way the rows can say it (every outfit,
  piece, crop, critter, fossil, item and bracelet, every "ago", "away" and "here") and three
  sample names; reads every topic from every neighbour in six scenes at three hours; and plays
  28 days of daily first talks for every neighbour at four heart levels in a plain, a busy and a
  changing scene, holding that no seven days running open the same way, and that the window's
  line leads some mornings and not most. `tests/world/remembering.test.ts` gives a gift and
  hears it the next day, stays away five days, crosses a band, picks, donates and places, and
  keeps it all through a save; `tests/persistence/migrations.test.ts` the step to 44.

**Rejected:** saving the day's first lines as text (a reworded line would never match again;
the key is a hash of the line as written, and a rewritten line simply counts as new); a rotation
by the day number alone with no memory (any change in what fits from one day to the next, rain
or a gift, can bring a line round again inside the week); a fourth line per topic (three already
outlast a week with the openers remembered, and the rest of the lane needs the words for heart
moments).

## 301. Her voice: chips she answers with, questions they keep, five heart moments each, and best friends (2026-10-07, V1's P2)

_Session P2 of the V1 plan, lane 3, answering `docs/v1_analysis.md`'s finding 2 ("A talk is one
line and three buttons"; "after 10 hearts, nothing"). Bumps the save to v45. Personal touches
parked (decision 177): every story, question and answer is the warmest default in each
neighbour's voice as their rows already tell it (Maude's "after", Nessa's name, Wrapunzel's
pharaoh father, Boothoven's ninth, Barty's Mabel, Hazel's Pip are inventions); nothing was asked._

**Decided:**

- **A reply is a `Reply`** (`data/replies.ts`): `say`, her words on a chip, and `back`, theirs.
  Her chips on a topic are hers, the same whoever she talks to (`TopicReplies.say`), and each
  neighbour answers each in their own words (`back`), on four topics to start: `outfit`, `gift`,
  `away` and `rain`. `Neighbourhood.talk` puts them on the `Chat` (`replies`) when the line said is
  on such a topic and keeps them pending; `Neighbourhood.reply(id, k)` answers the `k`th, once.
  The sheet shows them as `.hud-reply` chips beside Chat, Give and Bye; a question's or a
  moment's (`Chat.asked`) stand alone with Bye until she answers. A reply gives no points: talking
  already does once a day, and answering is for its own sake.
- **Questions** (`data/questions.ts`, `QUESTIONS`): one per neighbour, Cody's a husband's
  ("perfect night in?"), each with three `Answer`s (a `Reply` with an `id` kept in the save and a
  `called`, how it's said later mid-sentence). Asked from three hearts on a talk after their
  hello, once a day until she answers; walking away just means another day. The answer comes up
  again about one day in three as the `answer` topic (`ANSWER_TALK`, three lines each, `{answer}`
  filled from `called`, through `Between.answer` and `memoryTopics`).
- **Heart moments** (`data/heartMoments.ts`, `HEART_MOMENTS`): five for every neighbour but Cody,
  at 2, 4, 5, 8 and 10 hearts (`MOMENT_HEARTS`), three to six lines told one after another (the
  sheet's "Go on…"), the five telling one story; the ten-heart ones end on her replies, and two
  hand her something (Barty a hosta division of Mabel's, Gourdon a pumpkin seed). The next one due
  is told on a talk after their hello (`momentDue` in `systems/voice.ts`: lowest unseen first),
  **one a day per neighbour**, so an old save at ten hearts hears all five over five days rather
  than at once, and before a puff, a happening's line or a drop-by. The hello says "{Name} has
  something to tell you." and Chat is lit when one waits (`Chat.waiting`).
- **Best friends** (ten hearts; `data/bestFriends.ts`): `missed` replaces `away` (urgent, so it
  leads the day) and `invite` replaces `happening` for a best friend (`Between.band`); about one
  day in six each calls at her house by choice for a window's visiting hours when nothing of
  theirs is on then (`callOn` in `systems/calls.ts`, read only by `Neighbourhood` once it knows
  they're best friends, so the town's schedules stay worked out from the day key alone), says
  `BEST_CALLS` on arrival and shows as visiting her on the neighbours sheet; and about one day in
  twelve each writes (`writesOn`, `dear:<villager>:<day>`, one of three letters dealt by the id,
  posted by `Neighbourhood.check` once a day). Cody has `missed` and `invite` lines but no
  moments, calls or letters here: P5 gives him his own as her husband.
- **The birthday letter is signed by all twelve**, each their own way, Cody last.
- **What's saved, on each `Friendship`** (optional, so an old save reads as "nothing told or
  asked yet"): `answered` (the answer's id) and `moments` (the hearts of those told). An id or
  number this build doesn't know is forgotten and asked or told again, never a save refused. The
  migration 44 → 45 changes nothing: no one had asked or told anything before, and every moment
  she has passed the hearts for is still to come. What she says back to a topic isn't saved.

**Rejected:** a moment the moment a band is reached, even mid-gift (the hello first reads better,
and kept P1's band line as the day's opener); every moment due played back to back (a lived-in
save would sit through twenty-five scenes); chips that replace Chat and Give on every topical line
(a casual "Thank you!" shouldn't hold the talk up); a call by choice decided in `schedules.ts`
(which would need her friendships, and every reader of it would have to be handed them);
replies that move hearts (it would make the right answer a thing to learn).

## 293. The ground: a lawn in tones, dirt and gravel tracks, meadow and long grass, ten decals, three more trees and bigger old ones (2026-10-10, V1's L2)

_Session L2 of the V1 plan, lane 2, for decision 273 and `docs/v1_analysis.md`'s finding that the
ground was one flat green. No save change. Personal touches parked (decision 177). Before and
after in `docs/review/l2/` (before is `v1-dev` at `5e31920`) and the PR._

The plan's test was the town's single commonest colour under a quarter of its pixels. It was the
lawn's moss at **42.0%**; it is now **15.4%**, and every place outdoors is under a quarter too
(Whisperwood 26.0 → 10.4%, Lantern Shore 33.1 → 17.5%, the castle hill 36.8 → 14.5%, the clearing
36.3 → 11.9%, the fairground 49.5 → 23.5%, Boo Acres 53.1 → 18.1%), held for each by
`tests/render/lawn.test.ts` over the place's overview.

- **The lawn is in tones** (`src/sprites/lawn.ts`, `src/render/lawn.ts`). Every corner of the
  tiles carries one of five greens (shade, dark, mid, light, worn: `GRASS_TONES`, a fill and a
  tuft's colours each), and a tile of grass is drawn from its four corners, blended across it and
  stepped to the nearest tone with a dithered seam, so tones lie in soft blobs and no tile edge
  shows. Which tone a corner takes is worked out once from the map when its ground is made
  (`lawnOf`): two octaves of value noise over the world's tiles (knots 6 and 2.5 tiles apart) for
  dark, mid and light, about a third each; the shade of each tree's crown round its foot, by tree
  (`SHADE`: the old trees and the willow widest); and grass worn thin before every door's step, at
  a gate and round a well. A tile's piece is keyed by its corners and its look, so pieces are
  shared across the map and baked once each. Off the map a corner is the plain mid green.
- **Four new ground kinds** (`TileId`s `dirt`, `gravel`, `meadow`, `longGrass`, drawn in
  `src/sprites/tracks.ts`, wired in `TERRAIN_ART`). The cobbles stay the town's; Whisperwood's,
  the clearing's and Lantern Shore's ways are dirt (`WILD_LEGEND`, `'='`), the castle hill's
  gravel (`CASTLE_LEGEND`), Boo Acres' dirt (`FARM_LEGEND`'s `'='`), so the maps' rows for ways
  didn't change, only their legend. Meadow (`'`, a lighter green with clover and tiny flowers) and
  long grass (`/`, deep green thick with blades) are patches laid on open lawn in every place but
  the fairground, the only rows of the maps that changed. Steps carry on a dirt or gravel track as
  they do the cobbles (`continues`). Each kind is drawn from how far each pixel is in from its
  edge, the edge waving along the world four tiles to a wave (`wavy`), and each thins into the
  lawn in an ordered dither rather than stopping at a kerb (`holds`): dirt over 3 pixels, gravel
  3, long grass 6, meadow 9, so a patch fades rather than reading as a rug. **The cobbles lost
  their dark kerb** the same way: the mortar gives way to the lawn between the last stones.
  Puddles lie on dirt as on cobbles (gravel drains, `HOLDS_WATER` in `render/puddles.ts`); her
  footsteps sound as on a path on dirt and gravel (`groundOf` in `audio/ambience.ts`); the swaying
  tufts are one tile in two on meadow and every tile on long grass, a second on half of those
  (`TUFT_ONE_IN` in `render/life.ts`).
- **Ten more decals** (`DecalId`, art in `src/sprites/clutter.ts`, rules in `src/data/clutter.ts`):
  clover, a mushroom ring, a leaf drift, a puddle, acorns, pinecones, daisies, a molehill,
  dandelions and a fairy ring, each place its own mix (acorns and pinecones near trees, a fairy
  ring in long grass, puddles on dirt), after the rules before them so those keep their tiles.
- **Water, banks and reeds:** L6's banks (decision 292) were already organic; the reeds are the
  existing `reeds` prop, now also at the edge of the hidden clearing's pond. No new water tile.
- **Three more trees** (`src/sprites/treeForms.ts`): a conifer in tiers of drooping boughs, a dead
  spooky tree of curling bare branches with a few last leaves, and a birch, slim and pale with
  dark marks under an airy crown, after the town tree's three round forms in
  `PROP_ART.tree.forms`, picked by where a tree stands, so a wood isn't a wall of one tree. Each is
  the tree's size and in its keys, so it takes `TREE_LEAVES` by tile; a birch's bark is `i`–`J`
  and a hollow `k`, coloured by `leaves()` for every tree. **Whisperwood's old trees are a third
  bigger** (192×214, the crown 180 across, against 144×176 and 136), their crowns over 1.8 times
  the town tree's width, footprint unchanged. **The lawn's tufts read**: three blades over a
  shaded root, the swaying ones brighter with a root of their own (the art notes' "subtle").
- **Measured** (`docs/architecture.md`, "L2's ground"): drawing costs what it did. The ground is
  still baked into chunks; what costs more is the bake, a place having more distinct pieces (the
  town 195 → 696), paid once as a chunk comes into view, and perf's yard, which comes back to town
  after Boo Acres and bakes its ground afresh, is a millisecond or two dearer for it. A route
  walked twice, the second pass over baked ground, drew the same on both builds. The heap is 1–2
  MB higher.
- **Held by** `tests/render/lawn.test.ts` (every place's commonest colour under a quarter; the
  noise's tones about a third each and low in frequency; shade under every town tree and wear at
  every door; a tile blending into the next with no seam), `tests/sprites/terrain.test.ts` (steps
  up from dirt and gravel, a track's edge waving and meeting at a seam, no kerb but a thinning), `tests/sprites/treeForms.test.ts` (six forms the
  tree's size, every one its own in every leaf colour; the old tree over 1.8 times as wide), and
  the maps', zones' and dig spots' tests as they were.
- **Two things outside the ground, found by CI.** With a meal's chip up, the day chip's date was
  cut to an ellipsis in CI's fonts on a two-digit day (it fit on the 8th): the window's icon now
  hides with what's on (`hud-today-window`), since the meal's chip says till when. And the
  catalogue's draw-everything test, about 4 s on a 2-core container on `v1-dev` as here, has a
  20 s timeout. Smoke's walk south fails "her, on the screen never shimmers" at frame 241 at some
  times of day on `v1-dev` too: her path turns a corner about 20 frames before she stops, so the
  lagging camera turns her screen x round twice inside its 30-frame window; it depends on who
  stands near the path, and passed from the morning window on.

**Rejected:** a tone per tile (its edges show as a grid; corners blend); per-pixel noise baked
into one canvas per place (no sharing, and a season's swap would have nothing to key on); drawing
the tones over the ground each frame (a pass, and the grade multiplies over it anyway); new
characters in every map for dirt and gravel (the ways are the same tiles in another material, so
the legend says it); dirt for the town's ways (the cobbles are the town's); a bank or reed tile
kind (L6's banks needed none, and the reeds prop already stands in water); bigger old trees on a
bigger footprint (the woods' layout and the dig spots would all move); a meadow fading over 4
pixels (it read as a rug laid on the lawn).

## 302. The mystery, chapter by chapter: a step a week from the reading, the town theorising, Wes who stays, and one pin left (2026-10-10, V1's P3a)

_Session P3a of the V1 plan, lane 3, answering `docs/v1_analysis.md`'s finding 2 ("The story
stops in week one") under decisions 270 and 271. Bumps the save to v46. Personal touches parked
(decision 177): the clues, the mayor's letters, the neighbours' theories and Wes's story are the
warmest default (a shy ghost mayor whose initials are R.B., a sash, a rubber stamp in Skelly's
hand, typing by the well; Wes the mayor's nervous assistant); nothing was asked._

**Decided:**

- **The chain** (`data/mysteryChain.ts`, `CHAIN`): seven steps after the mayor's second letter
  (`CHAIN_AFTER`, the `typewriter` clue), alternating letters and clues to find: the mayor's
  wobbly letter (shy, not mysterious), a sash on the noticeboard, a letter clearing the Moon Pie
  Man, a rubber stamp in Skelly's hand (APPROVED, R.B., MAYOR), a letter clearing Wes as the
  mayor's assistant, typing by the well with nobody there, and the mayor's promise to say hello
  in person. A letter step is a `mayor:n` letter (`MAYOR_LETTERS` grows from the chain, `mayor:2`
  to `mayor:5`) pinning its clue as she reads it; a clue step pins as she walks up to its prop
  in town (`Mystery.visit`, from `World.arrival`). Its rows are `CHAIN_CLUES`, spread into `CLUES`.
- **The cadence** (`systems/mysteryChain.ts`, `nextStep`/`dueStep`): each step comes
  `CHAIN_DAYS` (seven) days after the day she read or found the one before, by the day key, so
  nothing is locked and a week away just means it's waiting when she's back. An old town that
  already has its second letter starts the chain the morning after this build first sees it
  (`began`, set on the first `check`), never the moment the patch opens. A fresh town reaches the
  last clue about 56 days in. The corkboard says when the next one comes ("Coming in about n
  days"), and the chain's later steps "after the clue before it".
- **Suspects cleared:** a clue may `clears` a suspect (`clearedOf`); the board shows them with
  their `cleared` line. Both end cleared; Wes and the Moon Pie Man stay red herrings.
- **The neighbours theorise** (`data/mysteryTalk.ts`, the `mystery` topic, three lines each):
  it fits for `THEORY_DAYS` (three) after any clue is pinned (`Around.clue`, the casebook's
  newest, filled in `talkScene`), ordered after `placed`. Agatha moves strings on her corkboard,
  Hazel is sure it's a ghost nobody's met, Barty and Rufus deny being R.B., Cody couldn't be less
  bothered.
- **Wes stays after the third glimpse** (`data/wes.ts`): each time she gets near and he runs
  counts (`glimpses`); the third says he'll stay next time (`wesStays`), and from then on he
  lurks as before but a tap walks her up beside him (a `wes` visit; he holds his spot until she
  gets there, `approach`) and opens his own sheet (`hud/WesSheet.ts`, `wesChat`): the first time
  a five-line confession (the mayor's assistant, checking the town is ready), after that a line a
  talk in turn by band, `hello`, `friend` from three days of chats, `close` from eight, with
  `WES_READY` leading once the mayor has promised. No schedule, no house, no hearts. In the
  festival's last week he hands over the story's last chapter in the chat rather than dropping it.
- **One pin left:** the board ends with a `???` pin (`LAST_PIN`), waiting until the promise and
  then saying the mayor will say hello soon. `Mystery.ready()` is the day the promise was pinned
  (`readyOn`, `CHAIN_LAST`): **P3b's flag**, from which the unmasking can come.
- **What's saved** (`mystery`, save v46): beside the clues' days (which are the days each letter
  was read and each clue found), `began` and `wes` (`glimpses`, `chats`, `talked`). The migration
  45 → 46 gives `began: null` (set on the first look, so the chain starts the next morning) and
  `wes` with one glimpse if his button is on the board (that was a glimpse) and no chats.

**Rejected:** starting the chain from every clue so far (the visitor book, the Moon Pie Man and
October's last chapter would lock it behind catching, a peddler's day or a month); counting
glimpses once a day (he's out a minute in four, so three are soon had anyway); making Wes a
`VillagerId` (every neighbour table in the game would need his row, and he'd get hearts,
birthdays and a schedule, which he hasn't); the chain's clues hidden at night or far afield (she
plays when she can, and a clue she can't reach at her hours would be a lock); a separate saved
`ready` flag (it's the promise's day, already kept).

## 303. The mayor says hello: Rob Boo under a dust sheet at the castle, and a neighbour like the rest after (2026-10-11, V1's P3b)

_Session P3b of the V1 plan, lane 3, finishing decision 270's mystery and giving 0.6 its new
neighbour (decision 211). Bumps the save to v47. Personal touches parked (decision 177): Rob Boo,
his town hall, his lines and the scene are the warmest default (a shy ghost mayor who goes pink,
says "Ahem" and stamps APPROVED on what he likes); nothing was asked._

**Decided:**

- **Who he is** (`data/robBoo.ts`, art `sprites/robBoo.ts`): Rob Boo, the town clerk who caught
  a chill one winter, went see-through and kept working; put his own name in the ballot box as a
  joke when the old mayor retired, and won unopposed because nobody dared vote in a haunted town
  hall; mayor for a hundred and twelve years, running the town by letter because his knees went
  wobbly at every door. Wes found him thirty years ago and stayed. He is the doll in pale ghost
  tones (art style: a ghost is pale, not see-through), floating a few pixels like Maude, in a plum
  frock coat with a gold MAYOR sash across it, the top hat a size too big and the pink of his
  cheeks; in October he goes as a magician. His five heart moments tell how he became mayor and
  end with ringing the town hall bell together at New Year. His question is what the town should
  have more of; his gifts are the sticky typewriter's recipe, the mayor's top hat and the key to
  the town.
- **His town hall** stands on a lot of its own at the square's south-east corner, beside the
  bakery (`lots` in `TOWN`, 3×3, the rock there taken up): cream stone under a slate pediment
  with a clock, a bell tower and a plum flag, columns by an arched door, TOWN HALL over it. Inside
  is the mayor's office (`mayorsOffice`): his desk fixture and two keepsakes, the ballot box with
  his one vote in it and his top-hat stand. His day runs between the office, the town hall steps
  and the square's south-east corner (new `TOWN_SPOTS`); he has a place in every party and film
  night, the fireworks picnic, his birthday on Groundhog Day, lines on every holiday and special
  day, every topic, memory topic, reply and best-friend row.
- **Before he's met he isn't about** (`systems/mayor.ts`: `knowMayor`, told from the corkboard by
  `tellTheMayor` before the town is made and by `Mystery.pin`/`unmask` after; `inTown`,
  `townsfolk`): his row exists, but he isn't among `Neighbourhood.neighbours`, calls on nobody
  (`visitsOn`), dresses up for nobody, has no cake on the calendar, his door gives no sweets and
  his keepsakes give no hint, and the neighbours sheet shows the mayor as a shape only
  (`drawShadowPortrait`, back from 0.2's U3). The town hall stands from the first day: the mayor
  always had an office. The birthday letter is signed "The Mayor".
- **The reveal** is the `unmasking` happening (`on: { unmasking: true }`), in the castle's great
  hall every evening from six till two from the day the mayor promised (`Mystery.ready`) until the
  evening she's there, and on for the rest of that evening, ahead of anything else on. The whole
  town stands in rows before the cake (ten more `stands` in `castleHall`). Walking in while it's on,
  `Mystery.unmask` pins the `unmasked` clue quietly (no clue toast to spoil it) and the reveal
  sheet (`hud/RevealSheet.ts`) plays seven lines: the dust sheet trembling, Wes's announcement,
  the sheet sliding off on `REVEAL_AT` (the picture goes from his shape to him, the title to "Rob
  Boo, the mayor"), his hello, the hall erupting; "Hello, Rob!" closes it. He's settled straight
  at the front (`Neighbourhood.settle`), and talking to him there is his hello. The corkboard's
  `???` gives way to his clue and says the case is closed; the `mystery` topic stops, and for three
  days the town talks of nothing but meeting him (`mayorMet`, `MAYOR_MET_TALK`); Wes's day's first
  chat is `WES_MET` for those days.
- **What's saved** (v47): only the `unmasked` clue's day in `mystery.clues`, which is the day she
  met him; his friendship goes in `friends` as anyone's. A save from before has neither, so the
  migration 46 → 47 changes nothing, and an older build would drop the clue it doesn't know.

**Rejected:** a separate `met` flag beside the clue (the clue's day is the meeting); the reveal at a
fixed hour on the promise's day only (she plays at night, at her hours, so it waits every evening
until she comes); a toast for his clue (it would name him before the sheet comes off); see-through
art (the art style keeps that for the ghost pets); the town hall appearing only once he's met (an
office was always there; only its keepsakes and its door's sweets wait); a lot west of the square
(the Moon Pie Man's spot and Cobweb Corner's side) or south of it (film night's screen).

## 294. The seasons: palettes by the month, snow that settles all winter, blossom, drifts that build, and Nessa on the ice (2026-10-11, V1's L4)

_Session L4 of the V1 plan, lane 2, for decision 273. No save change. Personal touches parked
(decision 177): who skates was Claude's pick (Nessa, as L6 suggested). Overviews in
`docs/review/l4/` and the PR._

- **The season is the month of the day key** (`seasonOf` in `src/systems/seasons.ts`), by the
  months the Cabinet's shelves and the crops already go by (`SEASON_MONTHS`): winter December to
  February, spring March to May, summer June to August, autumn September to November. **October
  is still the heart of it: autumn is the town exactly as it was**, its palettes, decals and light
  untouched, so every test and overview of October held without a change. Nothing is saved.
- **What lies on the ground goes by month** (`GROUND_LOOKS`, `MONTH_LOOKS` in `src/data/seasons.ts`):
  a look per stretch of the year, the decals it hides and the rules it adds after each place's own
  (so the place's own keep their tiles). Spring hides last autumn's leaves and adds daisies and
  dandelions; summer adds clover; snow hides everything on the lawn but pinecones and twigs, and
  the lily pads. **The drifts build through autumn**: September has the leaves under the trees but
  no drifts out on the lawn, October is the town as it was, November adds drifts on one tile in
  eight and leaves on one in eleven. Falling leaves (E5) take their months from `seasonOf`
  (`FALLING_LEAVES.season`).
- **Every change is a palette swap** of art already drawn (`src/sprites/seasons.ts`), baked under
  a key with `@<season>` on it so the cache never hands back last season's canvas. On the ground:
  the lawn's five tones (`SEASON_TONES`, through a new `lawnPalette` in `sprites/lawn.ts`: spring
  fresher, summer deeper, winter in snow), meadow, long grass and hedges, and in winter the grass
  lip of a cliff and the top of a bank (`seasonPiece`, which reads the piece's kind from its key
  and shifts its own palette). On what stands (`seasonLook`, `lookOf` with the season's palette):
  every leafy crown by the colouring it wears (`CROWNS`): **in spring the teal trees in pink
  blossom flecked white, the plum ones in white blossom, the orange ones in fresh leaf, apples and
  plums pink and pears and persimmons white**; in summer the teal and orange trees green, the plum
  ones plum; in winter snow along the top of every crown over its own dark leaves, the orchard bare
  twigs. A conifer keeps its needles in spring and summer. **Snow on the roofs** is the kit's roof
  keys (`ROOF`'s shade, fill and light) in snow on every building with a door and the wells, but
  not Gourdon's pumpkin (`noEaves`), whose roof keys are its body. The swaying tufts go greener,
  or straw out of the snow (`tuftColours`).
- **Snow settles all winter, not on two days.** The lawn's tones in snow (a lavender shade under
  the crowns, slush where it's trodden), each kind in a snow of its own so no one white passes a
  quarter of a place (`tests/sprites/seasons.test.ts`, as `tests/render/lawn.test.ts` holds
  October); a track gets snow drifted in along the edges that open onto the lawn, thinning in a
  dither, and a few flecks on it (`snowDust`, a piece per shape over the cobbles, dirt, gravel and
  the pier), baked into the chunks with everything else. **No puddles stand on snow**
  (`Ground.bakeChunk`), and **in winter a rainy day's rain falls as snow** (`drawSnow` instead of
  the streaks and splashes, view only: the world's weather is still rain, so the beds are watered).
  The pond freezes as it did (`FROZEN`, round the new year).
- **The ground re-bakes on a change and never a frame.** `Ground.look(id)` keeps the look its
  chunks were baked in and lets them all go when it changes (as `wet` does), recomputing the
  decals; `OutdoorView.turn()` asks it each frame (a comparison of two strings) and, when the
  season turns while she plays, bakes the trees, bushes and roofs again in place (their drawables,
  givers, doors and frames), so the change shows the next frame. A view made on a day bakes that
  day's look from the start. Held by `tests/render/ground.test.ts` (a stand-in canvas: the same
  look keeps the chunks, a new one lets them go, drawing again bakes each once).
- **A season's light is a tint into the grade** (`SEASON_LIGHT` in `render/grade.ts`, a `season`
  argument to `gradeOf`, `Lighting.apply` and `drawLight`): a cool white in winter, a touch of pink
  in spring, a warm one in summer, none in autumn. It's multiplied into the light the light map
  already lays, so it costs no pass, and unlike rain's tint it leaves the clouds' shadows be.
- **Nessa skates on the frozen pond** (`SKATING` in `src/data/skating.ts`, `withSkating` in
  `src/systems/skating.ts`, slipped in by `scheduleOn` on a frozen day): at the weekend from 11
  to 3 instead of watching the fountain, and on weekdays from 1 to 3, at `pondIce` (a town spot out
  on the water west of the fountain), her day going on as it was after. Her stop's `doing` is the
  new `skating` work (`WORKS`, two frames in `sprites/working.ts`: arms out for balance, white
  skates on silver blades), so E3's life gives her the glide round the stop and the wave. The
  gallery shows it (`figure:nessa:work:skating:*`); `tests/systems/skating.test.ts` holds the
  spot on the water, her stop, the day around it and her out on the ice in a world.
- **Smoke's `seasons`** opens the town on 15 January, April, July and October at noon in clear
  weather (`view.season()`: the season, the look, the lawn's baked colour): snow in January, green
  the rest, all four different; screenshots `.smoke/season-*.png`, and winter on its side.
  `npm run sprite -- 'season:*:<place>'` draws each place in winter, spring, summer and November.
- **Measured**: no pass added. `npm run perf` on the same machine, comparing a clear day in autumn (16 September, as the town always was) with a clear one in winter (24 February) and a rainy day in each (15 September; 16 February, its rain falling as snow); draw means in ms (p50), town at 21:30 and at noon: clear autumn 25.9–26.2 (16.7–17) and 10.4–11.1 (5.3–5.8), clear winter 25.2–26.3 (18.2–18.6) and 8.9–12.4 (4.2–5.9); rainy autumn 29.5–30.4 (20.5–20.8) and 25.6–26.5 (17.3–18.2), snowy winter 29.1 (18.7) and 27.2 (17.2); every other place within the runs' spread, the heap the same (24.5–26 MB in town). A season's swap costs one bake a chunk when it turns (the pieces it touches baked again under their season's keys), never a frame. (October itself measures dearer, 30–39 ms, for the Halloween Festival's decorations, as before L4.)

**Rejected:** a season per week or a blend across the months (a re-bake each week, and a lawn
between green and snow reads as dirty); snow drawn over the ground each frame (a pass, and it would
fight the lamps' pools); a separate snow canvas per chunk (twice the memory for a quarter of the
year); a glow-like overlay for the roofs' snow (a second sprite per building where its own keys
already say which pixels are roof); freezing the pond all winter (when it's walked on and not fished is the world's
rule, and its weeks round the new year were chosen for their first date); bare trees with no leaves at all in winter (a palette
can't take pixels away, and snow on a crown reads warmer than twigs against snow); a skater drawn by
the view alone (who is where is the world's, decision 9); a new `on: { frozen }` happening for the
skater (a happening stops E3's life, so she'd stand still on the ice).

## 304. Jobs seen, a verb at every happening that the host remembers, birthdays as days, and the talk's actions a list (2026-10-17, V1's P4)

_Session P4 of the V1 plan, lane 3, answering `docs/v1_analysis.md`'s finding 2 ("Jobs are words";
"Happenings are watched"; "Birthdays are a cake icon"). Bumps the save to v48. Personal touches
parked (decision 177): the books, films, stars, wishes, carols, pieces, who comes to whose party and
every line are the warmest default each neighbour's rows suggest; nothing was asked._

**Decided:**

- **The talk sheet's actions are a list** ("where it hurts" 11). `TalkApi` loses its four
  `canX`/`X` pairs for `actions(id): TalkAction[]` (`hud/TalkSheet.ts`): a label, whether it's lit,
  and `run()`, whose `TalkOutcome` is lines said one after another ("Go on…" between them), an
  aside, a `beat(k)` called as each line shows (a scene's step, which may say something under it),
  picks offered after the last line as chips with "Never mind", or `close` (their photo). The list
  is built in `wiring/talkActions.ts` from the services' own `canX`/`X`, asked afresh each time the
  buttons are drawn; the crown, the bake, the lesson, the photo and every happening's verb are
  rows of it. A new action is a block there, never a field on `TalkApi`.
- **Jobs seen.** Every neighbour has a job (`doing`) at a stop on a weekday and at the weekend,
  and every `WorkId` is someone's (held by `tests/world/jobsSeen.test.ts`): Wrapunzel's mixing bowl
  by the oven (`baking`, new stops at 8 and 15 on weekdays, 8 and 21 at weekends), the mayor's
  APPROVED stamp at his desk (`stamping`), Agatha home to stir at 23 of a weekend, and Scarah's can
  at Boo Acres' well of a weekend morning; art in `sprites/working.ts` as E3's are.
- **Rufus's flower buckets are a shop** (`SHOPS.flowers`, `data/flowerShop.ts`): `flowerBuckets`
  `opens: { shop: 'flowers' }`, in his cabin and the greenhouse alike, an honesty jar's greeting
  that reads in either. **It sells flowers to grow, never cut**: a rose to grow every day, four
  bulbs or packets of the rest, two of his morning's wildflowers, and a vase for a bouquet. What she
  grows is on Cobweb Corner's wanted list at double (decision 168), so selling a crop would be a
  loop; the economy test holds it. "I sold every rose by nine! Then I bought one back! It's for
  you!" is made true by his Valentine's line handing her a rose (`HOLIDAY_GIFTS`, beside
  `HOLIDAY_TREATS` in `Neighbourhood.treat`).
- **Baking together is a scene**: the 🧁 tells the day's bake in three steps and its line
  (`Bake.steps`, each `pour` or `crouch`), a `bakeStep` moment a step starting E2's pour or crouch
  on her (`verbOf`) with a puff of sparkle, and the Candy and the bakes come on the last line
  (`Baking.scene`, `step`, then `bake` as before). Closing the sheet halfway bakes nothing, and
  she can start again.
- **Ollie walks her post over** (`world.postRound`, `PostRound`, rules `systems/postRound.ts`): a
  letter posted to her (`Mailbox.post`'s new `posted` signal, and Deliveries' morning round) while
  she's in town and not talking to him sends him to her path before her mailbox (an `Errand` the
  neighbourhood plans him to, ahead of his stop), where he stands sorting it in (`post`) for 1.6 s
  of stepped time, and her mailbox's flag stays down until he leaves (`OutdoorView` reads
  `carrying`). If she leaves town, or 90 s pass, it's simply there. The toast and the badge come
  at once as before, so every test and the mail sheet are unchanged. Nothing is saved.
- **A happening a week for those without one** (`WEEKLY_HAPPENINGS`, `data/weeklyHappenings.ts`):
  Nessa lighting the lanterns on the pier every dusk (18–19, a daily row, kept out of the
  `happening` small-talk topic since it isn't news) and lantern night at the pier's end on Mondays;
  Boothoven's recital in his parlour on Tuesdays; parcel day at Ollie's on Thursday mornings;
  stargazing at the lookout on Thursday nights, only when the day is clear (`clear` on a row, by
  `weatherOn`); Gourdon's open day on Saturday afternoons. A row may now be outdoors beyond the town
  (`where: { zone, at }`, `Away`) and name the host's job there (`doing`), which the neighbourhood
  draws once they're standing at their place (`jobAt`).
- **Birthdays are days** (`data/birthdayParties.ts`): each neighbour's own line first that day
  (`BIRTHDAY_LINES`, through `dayLine`, after her special days and before a holiday's); a gift that
  day counts double (`BIRTHDAY_GIFT_TIMES`, and the sheet says so); and a party at theirs from five
  till eight, two friends round, a slice of moonpetal cake from the host (`BIRTHDAY_PARTIES`, a
  `PartyId` each, `on: { birthday }`, before any everyday happening). The mayor's only once she
  has met him (`inTown`). Cody's birthday is always tomorrow, so he has none.
- **Every happening has a verb** (`data/happeningVerbs.ts`, `VERBS`): a button in the host's talk
  while it's on and she's there, once a day (`world.joining`, `Joining`; rules `systems/joining.ts`).
  Some pick from three (next week's book, the icing, next week's film, film night's reel, a seed
  at the swap, what she's thankful for, the next carol, a resolution, a wish on a lantern, the
  parcel's pile, a star's name, Gourdon's next piece), dealt a week at a time from up to six
  (`deal`, by `weekOf`); the recital takes requests from the piano tunes she knows, the latest
  learnt first, and plays it (a `tune` moment); the rest are one press (howl, sing along with the
  well, the dip, a heart cake, the jig, a firework wish, a dance with Cody, a lantern at dusk,
  Happy Birthday at every party). The seed swap hands her the packet and takes the plainest seed she
  has to spare, or none. Four kept the verb they had (`own`): the crown, the eggs, the duet and
  the mayor's hello. Joining in is a little friendship (`JOIN_POINTS`, 5) and a `joined` moment (a
  sparkle and a ♥ over the host).
- **The outcome is remembered** (save v48, `happenings`: by happening, the day and the pick's id).
  The next time it's on, on a later day, the host's first word there is `remembers` with her pick
  as it's `called` ("Everyone read "Wuthering Frights", the one you picked"), through the
  neighbourhood's new `recall` read, in place of their welcome. A happening or a pick this build
  doesn't know is forgotten, never a save refused. The migration 47 → 48 gives an empty record:
  nothing was joined in before.

**Rejected:** a `canX`/`X` pair per verb on `TalkApi` (twenty-five more); the 🧁 paying on the first
press with the scene after (the scene would be decoration); Ollie's walk holding back the mail
toast until the letter is in (every mail test and the badge would wait on a neighbour's path, and a
letter she's been told of can still be in the box a moment later); cut flowers in Rufus's buckets
(a loop with the wanted list); a lantern lit for her along a walk between spots (a happening stands
at a place, and her stop's lantern pose already moved, so the row at the pier is the watchable one);
a birthday party at the square for everyone (twelve parties a year would empty the town; two friends
at theirs is a party she can find); the next week's line in every guest's mouth (only the host
remembers, which keeps the lines few and the memory honest); a verb at every happening for every
neighbour there (one each, the host's, so the talk's buttons stay few).

## 305. Cody, married: a band of his own, his evenings at hers, "how was your day?", what only he notices, their story, and nights in (2026-10-17, V1's P5)

_Session P5 of the V1 plan, lane 3's last, for decision 269 and `docs/v1_analysis.md`'s finding 2
("Cody is a greeter"). Bumps the save to v49. Personal touches parked (decision 177): every line is
the warmest default in his voice as his rows have it, sarcastic but loving, "babe" about one line in
four among mi amor, booby and honey bunny; their story uses only what `personal_touches.md` already
holds (the first date on the ice, the monarchs at the castle, "to the moon and back", forever orbs,
her catchphrase); the Big Ladle and the star called Orb are inventions; nothing was asked._

**Decided:**

- **Married from the first day** (`data/cody.ts`, `HUSBAND`). `Friends.hearts('cody')` is always
  ten, so everything that reads hearts sees him as close as can be (his manor's keepsakes are hers
  to take, the talk sheet's and his page's hearts are full, his question is asked); his points are
  kept as they were and still only grow, so nothing is lost. His band is `married`, above `best`
  (`bandOf(hearts, villager)` in `systems/remembering.ts`), so no band is ever "reached" with him,
  and `isBest` gives him the best friends' `missed` and `invite` lines. His line pool is `married`
  (`tierOf(hearts, villager)`): his `friend` and `close` lines and eight a husband says
  (`MARRIED_LINES`), never his `hello` ones again. The neighbours sheet calls him "Married, 6 years"
  (from `yearsMarried`), never "getting to know you", and his gifts "has sent you".
- **His letters** (the record, the maroon tee, the portrait) are all posted, quietly, the first time
  a day is stepped once her first visit is counted (`Marriage.check`): a new town's first day, an old
  save's first day of this version. One already sent is never sent again (`Letters.send`), and the
  heart rewards that would post them later find them there. None in a town without neighbours.
- **The manor kept, his evenings at hers** (`systems/cody.ts`: `eveningAtHers`, `atHers`): six
  nights in seven by the day key, from seven until ten on a weeknight and eleven at the weekend
  (his schedule's walk on her path after), never on her birthday or while a happening of his is on.
  His schedule is unchanged; `Neighbourhood` reads the rule as it reads a best friend's call: he
  settles in front of a seat in the room she's in (the widest facing out first; her first day's
  pumpkin chair), sits on it, potters round it as at a stop of his own, and every third stroll goes
  to one of her pets (`besidePet`), where a heart rises over it (`patting`, shown by
  `wiring/codyHome.ts`). With nowhere to sit he stands by the mat like a guest. The neighbours
  sheet says he's visiting her. Her home is not made a `Stop` place: its rooms change shape as she
  decorates, so his place there is worked out each step from what stands in it, as the guests' are.
- **"How was your day?"** (`Marriage.tell`, through `Neighbourhood.talk` before anything else of
  his): of an evening (from six), on any talk until she answers, unless a happening of his is on or
  it's her birthday, and after a special day's line. He asks about the first thing she did today
  that he knows of (a catch, a pick, a museum gift, a piece put out: `askOf`, two ways each) or else
  the day's way of asking (seven, one a day). Her three chips stand alone with Bye: "It was good!",
  "Long day…", "Tell you later", and his answer to each is one of seven, a day's in turn, so none
  comes round inside a week. Her answer and its day are kept (`Lately.herDay`), and **the next day
  the first thing he says** is about it (`yesterdayOf`, three an answer), before a small event or a
  puff.
- **What only he notices** (`husbandTopics`, three lines each, jumping the queue of `topicsNow`):
  two pieces of her look together, her newest piece (put out within a fortnight) and her pets by
  name when they're at hers, and a piece in her yard. They're Cody's alone, so `SMALL_TALK`'s shape
  wasn't loosened; `tests/data/dialogue.test.ts` leaves them to `tests/systems/cody.test.ts`.
- **Their story instead of heart moments** (`OUR_STORY`): three scenes, the first date on the ice
  from her third day here, the castle from her seventh and "to the moon and back" from her
  fourteenth (by `Visits.count`), told one a day on a talk after his hello, Chat lit when one waits;
  the last ends on her chips, one of them her catchphrase. `HEART_MOMENTS.cody` stays empty. Kept
  in `Lately.told`.
- **Nights in** (talk actions, `TOGETHER`, each once a night through `Takings`' `together:` keys):
  at hers of an evening, 🍫 a snack run after dark while tonight's snack is still out (he fetches it
  for her, and it's gone from town), 🔭 stargazing on a clear night, and 💃 their song any evening
  (`RecordPlayer.ourSong`: he brought his copy, so she needn't own it, and they dance). Each is a
  short scene, a `together` moment as the last line shows (her `show` or `greet`, a heart over him).
- **What's saved** (v49, on `lately`): `herDay` (the day and the answer's id, never changed once
  out) and `told` (the scenes' ids). The migration 48 → 49 adds nothing told and no answer; an id
  this build doesn't know is forgotten, never a save refused. Where he is, what they did tonight
  (already in `Takings`) and the pats aren't saved.
- **Held by** `tests/systems/cody.test.ts` (the band and pool, six nights in seven, the ask about
  what she did, a week without a repeat, the day after, the topics, the story, every line whole and
  "babe" between one in ten and three), `tests/world/married.test.ts` (his letters once, quietly;
  the ask, the answer kept through a save, the next day; walking round and sitting on her chair; the
  manor by day; the story a day at a time; nights in once a night), the migration's test, and
  smoke's `married` (at eight at hers, a real tap, his three chips, "Long day…" answered and kept,
  the nights in beside Chat, his page married; upright and on its side).

**Rejected:** a saved `married` flag or a points top-up (hearts read full needs no save and loses
nothing); his letters as toasts on her first day (three in a row over the creator; they're quietly
there, the flag up); an evening stop `inside: home` in his schedule (her home isn't an interior
with fixed stands; the call's way in already walks a neighbour there); asking only once a day
(a tap on Bye would lose the day's exchange; the chips stand alone until she answers, as a
question's do); the day-after line as an urgent topic (a small event or a puff came first); his
moments by hearts (he has none to earn); a fourth night in (three keep the talk's buttons few).

## 295. The UI polished: the game's own pictures where every emoji sat, hearts that pop, Candy that counts, busts, a night-sky title, an icon and a splash (2026-10-17, V1's L5)

_Session L5 of the V1 plan, lane 2, answering `docs/v1_analysis.md`'s finding 4 ("The HUD is a
generic iOS web app": 120 emoji, sheets that pop, nothing moving, a gradient title). Decision 273
kept the rounded style, so it's polished, not replaced: no pixel frames, no pixel font. No save
change. Personal touches parked (decision 177): nothing was asked._

- **Drawn glyphs, no emoji** (`src/sprites/ui.ts`, `GLYPHS`): 62 glyphs at 16 pixels, 59 drawn as
  the calendar's marks are (decision 181), a few palette keys outlined in ink and lit from the top
  left: the bars' buttons (two friends, the gear, the wing chair, her satchel, the frock on its
  hanger, the Cabinet's book with its moth, the folded map, the potted plant, three lines), the
  hearts full and empty, the sunrise, sun and moon of the day's windows, and for toasts, sheets
  and places Skelly, the castle, a signpost, her house, the town, a door, a sparkle, a happy face,
  drops, the piano, letters, a pin, a looking glass, a scroll, storm, rain and fog, a question
  mark, four arrows, a map pin, footprints, a camera, a crown, the sort arrows, a tree, a paper
  lantern, the big wheel, waves, a top hat, a telescope, a hammer, a bottle, a star, the ring-toss
  tally, and the months' trims (snowflake, blossom, watermelon, shell, leaf). A **`Glyph`**
  (`src/data/glyphs.ts`) is one of those or **anything that already has a picture**: `{ item }`
  (a toast about a catch shows that critter, a fossil that fossil, a record that record, a sweet
  that sweet), `{ mark }` (the calendar's own marks: the day chip, a decorated holiday, the
  calendar's rows) or `{ tool }`. So a toast says what it's about in the thing's own pixels, and
  only 59 things needed drawing for the ~120 emoji (the sweet, the parcel and the lavender cake were
  there already). Data rows name theirs (`ZONES`, `HAPPENINGS`,
  `BAR_TRIMS`, a verb's `glyph`); `CALENDAR` rows lost their `icon`, their mark being their picture.
- **Shown as an SVG of whole squares** (`svgOf` in `src/sprites/svg.ts`: a path per colour, a
  rectangle per run, `crispEdges`), an `<img>` from `glyph()` (`src/hud/glyph.ts`) at 16 CSS
  pixels in a line or 32 on a button, so each pixel is a whole block at any pixel ratio, needs no
  canvas (the HUD's tests run in jsdom) and is made once per glyph. A price on a button is
  `price()`, the drawn sweet and the number; `candy()` now says "12 Candy" in a sentence.
- **Held by `tests/hud/noEmoji.test.ts`**: no `\p{Extended_Pictographic}` in `src/hud/`, `src/data/`
  (but `greetings.ts`, Cody's lines) or the wiring the chrome reads; every place, happening, verb
  and month marked with a drawing; every glyph within 16 pixels in its palette's keys. The
  world's emote bubbles stay keyed by the symbols they draw (♥ ♪ …), never shown as text.
- **What moves** (reduced motion cuts all of it): a heart won while they talk **pops** in after the
  last (`heartsRow(now, was)` in `hud/hearts.ts`, scaled up past full and settling, 110 ms apart);
  **Candy counts** to what she has in 640 ms, easing out, its figures one width
  (`hud/countUp.ts`); a **"new" mark drops in and settles**, and the dot on a button with new
  things behind it; **sheets** rise in 260 ms on a long ease-out over a backdrop easing in a beat
  behind (E4's `hud-sheet-up`/`-down` and backdrop names kept, `SHEET_LEAVE_MS` still 160); the
  **title fades up** out of the dark, and **bats cross its sky** flapping (`BAT_FLYING`, E5's bats).
- **The day chip reads as a button**: every button is now lit from the top left as the art is, a
  lit edge over a lip, and sinks as it's pressed; her purse, which is only to read, sits in a
  well, so the chip beside it is the raised one.
- **Busts** (`drawBust` in `render/villagers.ts`): head and shoulders framed from wherever the
  head starts in the sprite (the first row with anything in it, so a mummy's sheet or a hat sits
  right), 25 rows over the shoulders' line and 7 under, **drawn at 64 by Scale2x**
  (`render/scale2x.ts`: a diagonal step becomes a half-step, a straight edge stays crisp) in an
  oval of evening like a cameo; `mood` defaults to `'neutral'` (`BustMood`) for L7's faces, and
  `shadow` fills the figure for someone she hasn't met (the mayor). The talk sheet, the greeting,
  the neighbours sheet, the corkboard's suspects and the fortune teller use it; the noticeboard's
  48-pixel faces keep `drawPortrait`. `drawShadowPortrait` went.
- **The title** (`render/title.ts`): a night sky 56 pixels deep over the town crop (bands of ink,
  night, dusk and plum dithered into each other, stars, the woods dark along the horizon) with
  **the moon at tonight's phase** (`moonAge` in `systems/calendar.ts`, from the full moons' own
  count), the town under the dusk's multiply with its windows, lamps and pumpkins lit over it; the
  crop is a row shorter so the whole fits a phone on its side at 1×. Season-free.
- **The app icon** (`src/sprites/appIcon.ts`, `npm run icons` through Vite's module runner as
  `npm run sprite` is): her plum house at night on its lawn, windows and attic lit, a lit
  jack-o'-lantern, the moon, drawn at 64 so it's 8 to a pixel at 512, 3 at 192 and the middle 60
  at 3 for the 180 apple-touch icon, what matters inside a maskable icon's circle. **Launch
  screens** (`apple-touch-startup-image`, ten, every iPhone since the X and the SE, in
  `index.html` by media query) are the night, the icon at the biggest whole scale that fits and
  "MCFRANCISVILLE" in the signs' lettering; `tests/pwa/manifest.test.ts` holds each linked one
  there at its phone's size.
- **Perf unchanged**: nothing in a frame's drawing changed (the HUD is DOM; the title is one
  picture drawn once, its bats a few DOM sprites while it's up).

**Rejected:** emoji fonts or an icon font (a phone's look again, not the town's); a canvas per
glyph (jsdom has none, and a stylesheet can't take one); drawing a picture for every emoji (a
thing with art of its own is its own best picture); 24-pixel glyphs in text (one and a half to a
pixel, uneven on a phone at 3×); a bust at 1× in a 64 square (a face too small to read), or the
figure's pixels just doubled (the same as before); hand-drawn 64-pixel portraits for thirteen
neighbours (a session of its own, and L7's moods would double it); a taller sky (the title must
fit a phone on its side at a whole scale); a pixel font for the HUD (decision 273).

## 311. The first day: Cody's little list, four seeds to start, and the chip and the tray shown once (2026-10-18, V1's R1)

_Session R1 of the V1 plan, lane 4, for `docs/v1_analysis.md`'s finding 3 ("No first day": title,
dedication, creator, Cody's card, three letter toasts, then nothing; 22 seeds on the quick bar).
Bumps the save to v50. Personal touches parked (decision 177): his lines are the warmest default
in his voice, married to her from the start ("babe" in two of the thirteen, mi amor, booby and
honey bunny for the rest); the sampler is an invention; nothing was asked._

**Decided:**

- **A thread, not a tutorial** (`data/firstDay.ts`, `FIRST_DAY_STEPS`): six steps, shake the candy
  tree, plant a seed, put something on the honesty stall, answer a note on the board, meet three
  neighbours (Cody aside, already hers), eat something from the bag. Each has a title, a glyph,
  his line before (how) and after (well done), and a small gift (a moon pie, two sunflower seeds,
  50 and 40 Candy, a heart bead, two ghost mallows). With the last, whichever it is, **his
  keepsake**: a welcome-home sampler he stitched (a wall piece, `welcomeSampler`, art in
  `sprites/firstDay.ts`), in her storage chest, and his closing line.
- **Worked out from what the town already keeps** (`systems/firstDay.ts`, `FirstDayFacts`): the
  tree's `shakenAt`, any bed growing or a crop ever picked, the stall's stock, sales or tin, a
  `notice:n` key in the day's takings, friendships' `talked` (her husband aside), any meal's time.
  So no step is a lock, any order works, and something done before she looked counts as soon as
  the thread begins. `world.firstDay` (`FirstDay`, made by `areas/firstDay.ts`) re-reads them only
  when something happened (a moment, or the bag, Candy, friends or stall changing), keeps each step
  done, gives its gift and returns a `firstDay` moment from `World.update`; E1's effects (the gift
  popping from her a beat after what she did, sparkles, a heart), the purse or bag bumping, a
  `treat` cue, and a toast with his line after and the gift; the last adds his closing toast.
- **Begun by his hello**: the thread is open once her look is made and her first visit counted
  (`begun`), until every step is done. Nothing expires: a step can wait for another day (the
  stall usually does, wanting a crop or something made) and still counts.
- **The card** (`hud/FirstDayCard.ts` through `FirstDayApi`): his bust, "Your first day", his
  intro, a row a step (a full heart when done, his after-line and "Done! You got…"; an empty one
  with his how-line and "For you:…", meeting counting "1 of 3"), Got it. It opens after his very
  first hello (`GreetingCard.then`, the greeting's `first` kind only, so a reload never brings it
  back) and from the tray behind "more", first in it, while a step is open (`hud-first-day-button`).
  It never blocks: it's a sheet like any other, closed with a tap.
- **The date chip and the tray shown once** (`hud/hints.ts`): each glows (`data-hint`, an outline
  pulse, still with reduced motion) until first pressed, only while the thread is open, so an old
  town never sees it. Kept per phone beside the dedication (`mcfrancisville:hintsSeen`), never in
  the save.
- **Four starter seed kinds, not 22** (`STARTER_BAG`: pumpkin, rose, moonflower, candy corn); the
  rest are on Scarah's cart every day, which `tests/data/crops.test.ts` now holds. An old bag keeps
  whatever seeds it has.
- **What's saved** (v50, `firstDay`): the steps done and `over`. The migration 49 → 50 makes every
  old town's thread over with nothing done: she knows her way round, so nothing new appears, no
  gifts come and no glow lights. A step this build doesn't know is forgotten.
- **Held by** `tests/world/firstDay.test.ts` (waits for the hello; kept, gifted and told once, in any
  order; three neighbours, not Cody; counted when done before it began; the keepsake and over; a
  step left for days later; kept through a save; nothing for an old town), the migration's test,
  and smoke's `firstDay`, played in a town of its own (a second browser context) so the shared
  town's sections are left as they were: the card after his hello, both glows and their going,
  the card from the tray, on its side, each step done by a tap or the world's own calls with his
  line in the toast, and the keepsake in the chest with the tray's button gone.

**Rejected:** a step-by-step tutorial that waits on each step (a lock, and decision 11); counting
the steps' own events in the save (the town already keeps what they read); the card after every
hello on day one (smoke and she would see it on every reload); a skip button (Got it closes it,
and it asks nothing of her); the hints in the save (a phone's, like the dedication); fewer seeds in
an old bag (nothing is lost).

## 296. Faces: a feeling for every line, one face on the bust and in the world, and hers for a moment (2026-10-18, V1's L7)

_Session L7 of the V1 plan, lane 2, the lane's last, answering `docs/v1_analysis.md`'s finding 4
("One body, one face": five moods used only by idle poses, a talk never changing a face). No save
change. Personal touches parked (decision 177): nothing was asked, and every feeling is the
warmest default the lines suggested._

- **Six feelings** (`Feeling`, `types/mood.ts`): happy, surprised, sad, a laugh, shy and cross (the
  fond kind); no feeling is the face as it always was. A doll `Mood` is now any of the old five,
  the blink or a feeling, so a feeling goes through `faceRows` like the rest.
- **Drawn into the doll's face** (`sprites/faces.ts`, lines added to `drawFace`): an eye grid per
  feeling (a smile's lower lid, a laugh's two arcs, a surprise a row taller, a sad droop at the
  outer corner, shy looking down, cross low at the inner corner), brows by pixel, a deeper blush
  for happy, laugh and shy, and a mouth per feeling in lip keys with `m` for inside an open one
  (`facePalette`), from the front and side on. **A blink over a feeling** shuts its eyes and keeps
  its brows and mouth (`faceRows`' `blink`), so a laughing neighbour still blinks; a laugh's eyes
  are shut already. Freckles go under a feeling's mouth. **The faces of their own** are
  `sprites/moodFaces.ts`: Gourdon's carving cut to each feeling (and his candlelit glow with it,
  `pumpkinHead(…, feel)`), Barty's sockets and grin, the Moon Pie Man's mouth under his shades,
  Maude's eyes behind her glasses and her mouth over her chain; Wes's moustache keeps his mouth
  and his eyes say it. **Scarah's smile is stitched** (`FaceTouches.stitched`, `stitchMouth`): a
  stitch at each end of her mouth in whatever shape it's in, her seams' thread. A `Touch` takes the
  feeling as a fourth argument, which the faces of their own read and the rest ignore.
- **One face, the world's and the bust's.** The feeling is `Stance.feel`, so `figureLayers` and
  `bakeFigure` (keyed by it) draw it, and `drawBust`'s `mood` (`BustMood`, now `'neutral' |
Feeling`) bakes the figure with that stance before the frame is cut and scaled, as L5 preferred:
  no stamp after Scale2x, no second drawing.
- **Chosen by the line** (`systems/moods.ts`, rows in `data/moods.ts`): a row's own feeling first
  (a heart moment's `moods`, a reply's `mood`, null meaning "as usual"), then its topic's
  (`TOPIC_MOODS`: a storm surprises, a costume makes them laugh, a bracelet makes them shy…), then
  the line's own words (`FEELING_CUES`: "Ha!", "Hmph", "sorry", "Um", "Oh!", a line ending glad),
  then the kind of line (`KIND_MOODS`: a puff is bashful, a happening and a drop-by glad), then
  how close they are (`BAND_MOODS`: close and best friends and her husband smile). A gift is
  `GIFT_MOODS`: **a loved one makes them laugh for joy**, a liked one smile, a second in a day is
  turned down shyly. `Neighbourhood` puts it on every `Chat` (`feels`, and `moreFeels` for a
  moment's other lines), `GiftResult`, a reply and a favour's thanks; topic lines with their topic
  give a feeling about half the time, so faces change often but not on every line (held by
  `tests/systems/moods.test.ts`). Four heart moments carry moods of their own (Maude's eight and
  ten, Rufus's eight) and the four topics' chips a feeling each (`feels`); the rest are worked out.
- **The sheet says which line is showing.** The talk sheet draws the bust with each line's
  feeling as it shows it ("Go on…" included, a talk action's lines worked out from their words)
  and tells the world (`TalkApi.feel` → `Neighbourhood.feel`), so the face on them in the world is
  the one on their bust; it holds while she talks and `FEEL_AFTER_MS` (2.4 s) after Bye
  (`Neighbourhood.feelingOf`, read by `neighbourDrawables` into the stance). The bust's canvas
  carries `data-feel`.
- **Her face for a moment, as E2's verbs are** (`feelOf` beside `verbOf` in
  `world/services/Poses.ts`, `FEEL_MS` in `systems/poses.ts`): glad at a catch and surprised at a
  first one, laughing at a gift they loved and glad at one they liked, surprised by Wes darting
  off or dropping his clue (the fright, gentle) and by a clue pinned, laughing at a shelf finished,
  glad at a first harvest, a fair prize or an egg. It shows once what she's doing is done (the
  find held up, the rock-out) and for `FEEL_MS` (2.4 s) after, walking or still, crouching or
  waving, but never over a pose's own face (her phone, the rock-out, the find held up). **A chip
  that's a feeling** ("Thank you!", "I love the rain!", a row's `feels`; "I picked it just for
  today." isn't) shows on her face as she says it (`herFeeling`, the `felt` signal). It's `Rest`'s
  `feel` to `bakeDoll`, keyed.
- **Blinks**: E3 had already made the neighbours' blink the `blink` mood, so it shares the
  machinery; what's new is blinking through a feeling. A pumpkin, a skull and dark glasses still
  don't blink.
- **Held by** `tests/sprites/doll.test.ts` (every feeling facing us and side on a face of its own,
  nothing below her chin changed, the blink over each, her crouch feeling and her find held up
  not, every piece and hairstyle in every feeling) and `tests/sprites/villagers.test.ts` (every
  neighbour, the Moon Pie Man and Wes in every feeling, facing her, side on and in costume, each a
  face of its own and nothing from behind; blinking through each; Gourdon's glow carved with
  him), `tests/world/faces.test.ts`, `tests/hud/talkFaces.test.ts`, and smoke's `faces` section (a
  loved gift changes the bust's canvas and the same face is on the neighbour and on her through
  `view.faces()`, upright and on its side). The gallery's `figure:<id>:mood:<feeling>` and
  `doll:feel:<feeling>` rows show them all, each a strip (facing her, side on, in costume,
  blinking) so the gallery grows by 96 pictures, not 400: it had grown past what CI's Chromium will
  capture in one full-page screenshot, which smoke's `gallery` now falls back from to its top.
- **No new bodies.** The plan's "two or three body builds" (`docs/v1_analysis.md`: "below the neck
  every neighbour is the same silhouette") is out of scope for one session: every piece of
  clothing, every action pose and every work pose is painted onto the one body's regions
  (decision 27), so a second build is a pass over all of them. It's left for V1's review to weigh.
- Two purses said "Candy Candy" since L5's `candy()` started saying the word itself (the shop's
  and the catalogue's); fixed in passing.

**Rejected:** a feeling stamped over the bust after the crop (a second face to keep in step with
the world's, at the wrong density after Scale2x); a mood field on every small-talk line (thousands
of lines to tag by hand, where the topic and the line's own words say it); a feeling on every line
(a face that never rests reads as noise); her face reacting to every line she reads (only a chip
she picks is hers to feel); a sad face when a critter flees or a fish gets away (nothing
punishes, decision 11); a new face drawn per neighbour per feeling (thirteen times six faces to
keep, where the doll's face and a few faces of their own cover everyone).

## 322. Safe: the shell kept for the first launch with no signal, a backup nudge, the photo kept, notes of what went wrong, and a way to time her phone (2026-10-18, V1's S3)

_Session S3 of the V1 plan, lane 5, answering finding 5 of `docs/v1_analysis.md` (no splash, a
service worker with no precache so the first offline launch can fail and old bundles never
pruned, no backup nudge, the party photo can't be saved, no error reporting, 60 fps on a real
iPhone never measured). No save change: everything new is the phone's, beside the save, as the
sound switches are. Personal touches parked (decision 177): Cody's two nudge lines are the warmest
sensible default, nothing was asked._

- **The splash was already done** by L5 (decision 295: ten launch screens, the night, the icon and
  the name, drawn by `npm run icons`, held by `tests/pwa/manifest.test.ts`), so S3 drew none; the
  worker now precaches them with the rest.
- **The worker precaches the shell** (`public/sw.js`). `vite build` runs a plugin in the new
  `vite.config.ts` that, once everything (public files too) is written, lists `dist/` into the
  worker (`precacheList` in `src/precache.ts`: the page as `/`, the hashed chunk, the manifest,
  the icons and the launch screens; never `sw.js`, a map or anything hidden) and names its cache
  by a hash of every file and the worker's own code, so the same build makes the same worker and
  any change makes a new one. Installing adds each file on its own (one that fails can't stop the
  rest, or the worker); activating deletes every `mcfrancisville-*` cache but its own, so last
  month's bundles go (the old worker's single runtime cache, `mcfrancisville-v1`, held every
  bundle ever fetched). **Navigation stays network first** (decision 13's reason: a new deploy is
  seen at once), kept under `/` and served from there with no signal; `/assets/` is cache first
  (a hashed name never changes); anything else network first with the cache behind it. Lookups
  ignore `Vary` (Vite's preview says `Vary: Origin`, which a module script's request carries and
  the precache's didn't, and the first offline reload failed on it). **`/api/` is never touched**,
  for S2's function. `npm run smoke:offline` (`scripts/smoke-offline.mjs`, a CI step against `npm
run preview` on the build just made) visits once with signal, checks every listed file kept and
  an older version's cache gone, then with the context offline reloads and opens a new page: both
  reach the title, and the new one goes on through the dedication to the creator. The old worker
  failed this: the first visit's page isn't controlled, so nothing was cached until a second.
- **"Last backed up"**: the Backup tab says "No backup code saved from this phone yet", "today",
  "yesterday" or "N days ago" (`backedUpLine` in `src/systems/backupNudge.ts`, by 5am days), from
  `mcfrancisville:backedUpAt` (`src/safekeeping.ts`), stamped when a code is copied to the
  clipboard or the share sheet takes it (not when the copy falls back to selecting the text: we
  can't know she copied it). A restored code doesn't stamp it: that phone hasn't backed up.
- **The nudge** is a line under Cody's hello (`GreetingCard.nudge`, `SAFE_KEEPING` in
  `src/data/greetings.ts`), at most once a week (`nudgeFor`, `mcfrancisville:nudgedAt`): while the
  game is in a browser tab, to put it on the Home Screen (installed is what keeps the save from
  Safari's wipe, decision 5); once installed, a fresh code when the last is a fortnight old, or
  there never was one and the town (`createdAt`) is. Never on his first hello. A line under the
  greeting rather than a greeting of its own, so it never takes the place of his welcome, a
  holiday's or the red Tesla's.
- **The photo is kept as a print** (`printOf` in `src/render/photo.ts`): her pixels at the whole
  scale nearest 1080 wide, on the polaroid's white with the caption under it, as a PNG. The photo
  card's "Keep it" (`src/hud/PhotoCard.ts`, `keepPhoto` in `src/hud/keepPhoto.ts`) hands it to
  `navigator.share` with a file where `canShare` says it can (an iPhone's sheet has Save Image),
  else downloads it; closing the sheet is her choice and downloads nothing. Named for its day.
- **Notes of what went wrong** (`src/errorNotes.ts`): `catchErrors(window)` first thing in
  `main.ts` notes every uncaught error and unhandled rejection (message, file and line, stack cut
  to 1,200 characters), the last five kept in `mcfrancisville:errors`, the same error again
  counted rather than added (an error every frame stays one note). It never prevents the console
  seeing it and nothing in it can throw. Settings' **Sound tab**, beside the silent switch's hint,
  says "Something went a bit wobbly on 18 October" for a month after the last one, with **Copy
  note** (every note, the version and the phone's user agent) for Cody.
- **`?perf`** (`src/wiring/perf.ts`, `perfRequested` in `config/flags.ts`): from her first tap on
  the town it times 30 s of frames, the gap between frames and the step and draw inside each, and
  shows each's p50 and p95 and the fps in a corner that takes no taps, then stops with the result
  up. **In production too**, against the prompt's "dev build": the build on her phone is the one
  worth measuring (a dev build is unbundled modules, no minifying, Vite's client), opening a
  dev server to her phone means a LAN and a laptop, and `?gallery` is production's already
  (decision 21). Without the query nothing is measured or shown. The method and a place for her
  number are in `docs/architecture.md`'s performance baseline: **nobody has read it yet**.

**Rejected:** `vite-plugin-pwa`/Workbox (a dependency, a generated worker nobody here reads, for a
list of sixteen files); precaching from `index.html`'s references at runtime (the worker would
parse HTML, and the icons and launch screens aren't referenced from the page the same way);
cache-first navigation (stale until a second launch, decision 13); the nudge as its own card or a
toast (one more thing in her way as she opens the game); stamping a backup on opening the Backup
tab (seeing a code isn't keeping it); the nudge or the stamps in the save (a restore would carry
another phone's); an error reporter that sends anything anywhere (no backend, and her phone's
notes are hers to pass on); catching and swallowing errors in the loop (a hidden fault is worse
than a noted one, and changing the loop's shape wasn't asked); `?perf` sampling `world.update`
and the draw apart (perf.mjs does that on the container; on her phone what matters is the frame);
splitting the 1.66 MB chunk (precached once a version, it costs her a download per deploy, not a
launch; worth it only if a launch is ever slow on her phone).

## 312. Today: what's waiting, each line read off the world, a tap away; a parcel over a favour; a dot on the chip (2026-10-18, V1's R2)

_Session R2 of the V1 plan, lane 4, for `docs/v1_analysis.md`'s finding 3 ("No today": goals live
only inside sheets, favours are invisible until she talks, nothing says "three notes are up,
Barty's asking for a rose, the tree is full, two beds are ripe"). No save change. Personal touches
parked (decision 177): nothing was asked; the words are the warmest default._

- **A line each for what's up now, at the top of the calendar's Today tab** (above the day's own
  rows, which stay): Cody's list while it's open ("2 of 6 done"), the candy tree's Candy, the
  honesty stall's tin and what sold, ripe beds by place, the notes still up on the board and who
  pinned them, each neighbour asking a favour today (what, and where they are now), the day's
  mounds not yet dug, who's coming round to hers today and when (the visit dealt to hers, a best
  friend's call, Cody's evening), tonight's happening (or whichever is on or next, with where and
  who), the critters visiting out of their time on R5's visit day (and the ones new to her by
  name), or "critters come visiting in two days" when one is near, and Cobweb Corner's wanted list.
- **Worked out each time it's asked, never kept** (`systems/today.ts`, `todayLines` from
  `TodayFacts`): `world.upNow` (`UpNow`, made by `areas/upNow.ts`) reads the facts off the services
  as they are (`candyTree.candy()`, `stall.view()`, `garden.ripe()`, `noticeboard.notices()`,
  `neighbourhood.favour`/`whereIs`, `fossils.mound`/`isDug`, `shops.wanted()`, the calendar's
  gatherings, `callersOn`, `isVisiting`, `firstDay`), so a line is there only while it's true. The
  words are the HUD's (`hud/todayWords.ts`); the system's lines are data, so the test can ask the
  world about each.
- **A tap takes her there** where that makes sense (`wiring/todayGo.ts`): up to a neighbour where
  she is (`world.seek`), into a building by walking to its door when it's in the place she's in
  (`MapZone.buildingOf`), and otherwise by broom (`Travel.fly`: as the map's `go`, or out of a
  building or her house onto its doorstep into the place it stands in, `canFly`), then up to the
  tree, stall, board, mound or ripe bed (`tendBed`), so arriving does the thing. A line that can't
  take her anywhere as things are (a place not yet found, a neighbour indoors elsewhere) isn't a
  button. The calendar closes as she sets off.
- **A favour bubble**: a little parcel (`+`, `NEIGHBOUR_BUBBLES`, pumpkin with a plum ribbon)
  over a neighbour asking a favour today, beside the `!` or `?` if there is one (`bubblesOver`),
  until it's done. The gallery has it as `bubble:favour`.
- **A dot on the date chip** while Today has a line she hasn't seen since she last opened the
  calendar: each line has a `key` that changes when it's news again (the tree and the notes each
  window, a favour or mound each day, the wanted list each week, a ripe count when it changes), and
  the keys seen are kept per phone (`mcfrancisville:todaySeen`, `hud/todaySeen.ts`), never in the
  save. Asked again as the world says the day, bag, Candy, friends, stall, first day or scene
  changed (`TODAY_TOLD_BY`).
- **Held by** `tests/world/today.test.ts` (every line true of the world it was built from, asked of
  the services and rules themselves, through a new town and a week of windows; lines going once
  done; ripe beds, mounds and the stall counted; news only for a key unseen; the tree reached from
  town and from her house; a favour's neighbour reached), `tests/systems/today.test.ts`, and
  smoke's `calendar` (the dot and its going, the tree's line with what it holds, every line the
  world's and on screen upright and on its side, a tap on the tree's line setting her off to it).

**Rejected:** a pip on the HUD with its own sheet (the calendar's Today was already the place, and
the chip already opens it); lines kept in the save (they'd go stale; everything is a read); the
dot in the save (a phone's, like R1's hints); a favour bubble showing the thing they want (a
16-pixel icon in an 18-pixel bubble doesn't read; the line in Today says what); hopping her to a
neighbour indoors in another building (the neighbours sheet's Find never hops either; she's flown
to the place, or walked to the door).

## 323. The cloud save: a tiny function, a key the phone makes once, the town sealed with it, and the newest kept (2026-10-18, V1's S2)

_Session S2 of the V1 plan, lane 5, the lane's last, carrying out decision 275's "cloud save".
No save change: the key and everything the cloud keeps track of are the phone's, beside the save,
as the backup stamps are (decision 322). Personal touches parked (decision 177): every line she
reads is the warmest sensible default, nothing was asked._

- **The function** is `api/save.ts`, the first thing in the game that isn't a static site: Web
  `GET` and `PUT` handlers on Vercel's Node runtime, no framework and no package, over an Upstash
  Redis store (what Vercel's KV now is) through its REST API with plain `fetch`
  (`KV_REST_API_URL`/`KV_REST_API_TOKEN`, or Upstash's own `UPSTASH_REDIS_REST_*`). `GET
/api/save?id=` answers `{ save: { savedAt, data } | null }`; `PUT` with `{ savedAt, data }`
  keeps it unless what's kept is newer (409, `{ kept: false, savedAt }`). It refuses anything but
  an id of 64 lowercase hex digits (400, before the store is asked), a body that isn't a sealed
  save, and 256 KB or more by its `Content-Length` or its size (413); it never logs, and a store
  failure is a 502 that doesn't repeat what was sent. With the env vars missing it answers 503
  `{ error: 'not-set-up' }` with a line pointing at the README. It has its own
  `api/tsconfig.json`, since Vercel compiles a function with the nearest one and the app's never
  emits; `npm run typecheck` checks it under both. `vercel.json` is unchanged: no `functions`
  block was needed.
- **The key** (`src/persistence/cloudKey.ts`, `mcfrancisville:cloudKey`): 128 random bits made the
  first time the game opens on a phone, shown as 28 symbols of Crockford's base 32 (no I, L, O or
  U; an O typed is a zero and an I or L a one) in fours, `AH67-6CM8-…`: 26 for the bits and two
  check symbols, a weighted sum mod 1021, so any one symbol mistyped or two side by side swapped
  is caught before the cloud is asked. A key replaced by restoring another is put aside under
  `mcfrancisville:cloudKey:previous:<time>`, never thrown away.
- **Nothing of hers is readable without the key**: the function never sees it. It's told an id,
  SHA-256 of the key with a salt, and keeps what's sealed with AES-GCM under SHA-256 of the key
  with another salt (`cloudSeal.ts`, WebCrypto; no stretching, the key being 128 random bits).
  What's sealed is her backup code (`encodeBackup`), so a town brought down goes through the same
  migrations as a pasted code, and an old one still opens.
- **The client** (`src/persistence/cloud.ts`, `CloudSave`): each local write is handed to it by
  the `AutoSaver`'s write; five seconds after the last, the newest goes up, stamped with the
  save's `updatedAt` (her save's "savedAt"). With no signal (`navigator.onLine`), a failed send
  or a 5xx it waits, and goes on the next write, the game coming back to the front, or the
  `online` event; as the page hides it goes at once with `keepalive` (a town is a few KB sealed).
  Every expected failure is caught where it happens, so none reaches S3's error notes (held by a
  test that fails on any unhandled rejection). A 503 marks it not set up, and anything that isn't
  JSON (Vite's preview, a dev server, which serves the function's source) out of reach: either
  stops the uploads for the session until Settings asks again. After a PUT is kept,
  `markBackedUp(now)`, so the Backup tab's "last backed up" and Cody's nudge count it. A request
  that fails with no signal still gets the browser's own "Failed to load resource" line in the
  console (CI's run showed two, from the pages opened offline, which the `navigator.onLine`
  guard didn't stop there though it did in the container), which `smoke:offline` excuses for
  `/api/save` alone; any other error still fails it.
- **Last write wins, but she's asked first.** On opening, the cloud is asked once what it has
  for this key, and **nothing goes up until it has answered**, even for a key just made (that
  GET is also how a server without the function is found out before it's sent a town). If its
  town is newer than the one the phone opened with, the uploads hold and a card asks, after the
  title and the notes and before Cody's hello (the title waits up to 2.5 s for the answer; a
  later answer is offered when it comes): **Take the cloud's** (brought down, stored, reloaded)
  or **Keep this phone's** (which then goes up as the newest). Never swapped silently. A phone
  that opened offline asks before its first upload once there's signal. The function keeps
  whichever is newest by the stamp, so a phone that's behind and writing anyway can't put an
  older town over a newer one. Restoring a backup code stamps the restored town now, so the
  town she chose is the newest and the cloud's isn't offered over it.
- **Restore on a new phone**: Settings → Backup gains **Kept in the cloud**, under the backup
  code (which stays): how it's going ("goes up as you play, last kept at…", "isn't set up yet",
  "can't be reached just now"), the phone's cloud code in fours and as a **QR** (`src/hud/qr.ts`,
  our own encoder, about 300 lines: ISO 18004 level M, versions 1–6, alphanumeric or bytes, the
  mask of least penalty; held against `segno` and python-qrcode's codes in
  `tests/hud/fixtures/qr-reference.json`, drawn as whole squares in an SVG, dark on white), Copy,
  and a field to type a code into. **Bring it back** reads the code, asks the cloud, opens the
  town and, once she's confirmed, stores it, takes that code as this phone's own (so both phones
  keep the one town from then on) and reloads. The QR holds the code as text: the iPhone's camera
  shows it to copy, since an installed web app can't scan and a link would open Safari, whose
  storage isn't the app's.
- **The user provisions the store** (the only step a session can't do): README's "Cloud save"
  has the steps (Vercel → Storage → Create Database → Upstash for Redis, free plan, connect to
  the project with the `KV` prefix, check the two env vars, redeploy). Until then the game is as
  it was, and Settings says the cloud isn't set up yet. **Nobody has run it against a real store
  yet**: the function's handler is tested with a faked store, a save round-trips through it from
  `CloudSave` in a test, and smoke's `cloud` section restores a town by key on a second phone
  against a Playwright route that answers as the function does.

**Rejected:** Vercel Blob (a file per save, public by URL unless signed, and its SDK);
`@vercel/kv` (deprecated for Upstash's own SDK, and a dependency for two REST calls); the key in
the URL path as the store's name (the store, its dashboard and any log would hold the key to the
town); keeping the save readable in the store (the user, or anyone with the dashboard, could
read her town); a QR library (a dependency for a few hundred lines that are tested); a QR holding
a link (Safari isn't the installed app); a passphrase or an account (one more thing to forget;
the code is the account); silently taking a newer cloud town, or merging two (a town isn't
mergeable, and decision 11 says nothing is lost: she chooses); last write wins without the check
on opening (Cody's greeting writes within a second of opening, which would put a stale phone's
town over the newer one before she'd done anything); the cloud as the save rather than beside it
(she plays offline; `localStorage` stays the save, decision 5); a dev-server middleware faking
the function (smoke's route covers it, and a dev build showing "can't be reached" is honest).

## 313. Weeks that differ: daytime beats, a festival week a season, rare events, passers-by, and arrivals told (2026-10-18, V1's R3)

_Session R3 of the V1 plan, lane 4, for `docs/v1_analysis.md` finding 3 ("Every weekday is the
same", "Decision 211 removed the pacing", "Surprises are thin"). No save change. Personal touches
parked (decision 177): who hosts, the critters' names, Moira, the wayfarer and every line are the
warmest default the rows suggest; nothing was asked._

- **Something on in the daytime on Monday, Tuesday and Thursday** (`RHYTHM_HAPPENINGS`,
  `data/rhythmHappenings.ts`, spread into `HAPPENINGS`; `RhythmId`): Scarah's market round at her
  seed cart at Boo Acres (Monday 8–11, with Rufus; pick the week's star crop for the sign), Hazel's
  cloud watching at the lookout (Tuesday 14–17, with Nessa; name a cloud) and Agatha's herb walk in
  Whisperwood (Thursday 13–16, with Barty; choose the herb for the week's brew). Each has a verb as
  P4's do (`RHYTHM_VERBS`, `data/rhythmVerbs.ts`), dealt three at a time by the week and remembered
  by the host. Gourdon keeps his open day's pick (the plan's example for Thursday was his bench day,
  but "pick the week's piece" is already his Saturday's verb; two of one verb a week would blur).
- **A festival week a season beyond October** (`FestivalId`: `blossomWeek` 18–24 April,
  `fireworksWeek` 28 June–4 July counting down to the Fourth, `lightsWeek` 18–24 December counting
  down to Christmas Eve), rows within `calendar.ts`'s span rules, so `festivalsOn`, the calendar's
  band, the banner across the square (`BLOSSOM WEEK`, `FIREWORKS WEEK`, `WINTER LIGHTS`) and the
  countdown work as October's do. Each has a shelf `on` it at Cobweb Corner (`Blossom week`,
  `Fireworks week`, `Winter lights`, from wares already priced), one beat on its Saturday (the
  blossom picnic under the willow, sparklers at the shore, the lights walk from the well; none when
  the Saturday is the finale, whose holiday has its own), a calendar mark, Cody's hello on its first
  day (`RHYTHM_GREETINGS`) and a first line from six neighbours each on its first day and its
  Saturday (`FESTIVAL_LINES`, through `dayLine` after a holiday's). **They play the town's tune**
  (`TunedFestival` in `audio/music.ts`: only October's has a theme of its own); a theme each was
  more than this session.
- **Rare events** (`data/rareEvents.ts`, `systems/rareEvents.ts`): a meteor shower (a clear night,
  shooting stars after eight anywhere outdoors, `render/meteors.ts`), the wandering stall (a whole
  week, Monday to Sunday, never two running and never in a festival's week, at `WANDERING_STALL_AT`
  by the bakery: market day's stall redrawn in plum and gold, `CURIOS`, through `Decorations`, a
  shop of its own, `wandering`, whose week's curios are dealt `everyWeek`), a wayfarer passing
  through town for the day, a snow day in December to February (snow falling all day by the
  world's `rareEvents.sky()`, over whatever the weather is) and a critter gone astray (a
  neighbour's own, bobbing on a dig spot of its place clear of the day's mound until she walks onto
  it, then carried home by a talk action, "Give back Sir Hops", for 40 Candy and a little
  friendship). **Dealt from the day key alone**: one week in 15 the stall, and one day in 11 of the
  rest a day's event that fits (its months, a clear sky), a snow day first half the time in
  winter; never on a holiday, one of her days or a festival's; never two at once. About one day in
  8.7 in all (`tests/systems/rareEvents.test.ts` holds 1/11 to 1/7.5 over six years, each in two
  years, a snow day every winter).
- **Told, and a keepsake the first time**: the first time she's out on the day (in town for the
  Moon Pie Man and the pop-up), a `heralded` toast (`Herald`: a rare event, a visitor's first day,
  or a peddler arrived), and a line in Today; the first time each rare event comes, a letter with a
  keepsake (`rare:<id>`: Hazel's star shard, Ollie with the stall's pennant and the wayfarer's
  postcard after the hello, Cody's snowflake charm, Maude's finder's rosette once the stray is
  home; five `RareKeepsakeId` items, unsellable). **No save bump**: what she was told, met, found
  and carried is `Takings` for the day (`rare:` is once a day in `onceADay`), and "the first time"
  is the mailbox's, which never sends a letter twice.
- **Passers-by** (`PASSERS`, figures from the doll's parts in `sprites/villagers.ts`, a voice each):
  the wayfarer on a stranger's day, and **Moira**, Nessa's aunt, who keeps a lighthouse and stays at
  Lantern Shore every 12–18 July, an arrival on a schedule as decision 271 allows, a span of the
  year (`when`), not a villager row. Tapping one walks her up (`Visit` `passer`); the first hello
  of the day is a line and a little treat (`metPasser`), after that a line.
- **The Moon Pie Man and the pop-up told when they arrive**: a toast the first time she's in town
  on a day they're there and weren't the day before, and a Today line with a tap to the cart or the
  pop-up while they're in town (the calendar's plain "is in town today" row gives way to it).
- **Today** grows `rare`, `passer`, `stray` and `peddler` lines (`TodayFacts.rare`, `passers`,
  `stray`, `peddlers`, read in `areas/upNow.ts`), each held by `tests/world/today.test.ts`'s `holds`.
- **Done**: `tests/world/weeksDiffer.test.ts` holds every month for two years with no two days
  alike (the calendar's rows and festivals, the happenings, the rare event, who's passing through
  and visiting, the peddlers and the weather together), and every Monday, Tuesday and Thursday with
  a daytime beat; smoke's `rare` opens 29 November 2026 at ten at night (`?day=`) and sees the
  shower, its toast and its line, and 18 November's stall opened as a shop.

**Rejected:** a rare event per day by a weighted table with "none" in it (a week's stall can't be
dealt a day at a time without being a week's state); keeping what she has seen in the save (a
letter already is the record, and `Takings` holds the day); a snow day that changes the weather
(the world's rain waters the beds; snow over a clear or foggy day reads as a snow day all the
same); the visitor as a villager row (decision 271: arrivals that aren't locks, and a thirteenth
neighbour with hearts and favours for one week a year would be a neighbour she can't keep up
with); a theme of music per festival week (three tunes is a session of its own); new ware art for
the festival shelves (what's already drawn and priced fits each week).

## 315. The fair games reworked: taps in time with a floor, prizes by how well, a duck pond and a bell, and a free go a day (2026-10-18, V1's R6b)

_Session R6b of the V1 plan, lane 4, beside R4, for decision 272 ("the fair games definitely need
a rework") and `docs/v1_analysis.md` finding 3's "Almost no activity is fun in itself" (the glint
showed before the throw and always landed: a win button). No save change: the free go is a
`Takings` key. Personal touches parked (decision 177): the games, the prize, the words and the
stalls' look are the warmest default; nothing was asked._

- **A throw is a tap in time.** Each throw is a moving thing on a little stage in the game's sheet
  (`src/hud/FairSheet.ts`, drawn every frame by `render/fairGames.ts` from `sprites/fairGames.ts`,
  the stall's own inside in its own palette at whole pixels): at **ring toss** a ring swings along
  a rail over five bottles and she taps to drop it as it passes over the one that winks; at
  **hook-a-ghost** four ghosts bob along the tub and she taps as one is under the hook. Where it is
  is worked out, never ticked: `patternOf(game, seed, throw, slow)` deals a sweep's length, where it
  starts and the bottle to aim for from the day and the go (`${day}:${id}:${n}`), and
  `score(pattern, tapAt, startedAt, at)` (`systems/activities.ts`) grades the tap by how far the
  thing was from the mark: **2 near perfect, 1 good, 0 wide**, and wide still counts. The stage
  draws with the very same reads (`ringAt`, `ghostsAt`, `ducksAt`, `puckAt`), so what she sees is
  what's scored. Windows, tuned to a phone: the ring's perfect is within 6% of the track and good
  16% (about ±80 ms and ±210 ms), the hook's 2.5% and 7% of a quarter-tub gap, the bell's top 7%
  and 30% of its height on an eased sweep; the test holds at least 120 ms perfect and 300 ms good
  for every timed game.
- **Prizes by how well the go went**, never a loss: a go's points (two a perfect throw, one a good
  one) pick a prize along the row, `prizeRank` rounding points × prizes ÷ most, so the floor is
  every go's, three good rings are the third prize, and the rosette wants five of six points. A go
  is still paid as it ends (decision 201); a go left half thrown costs nothing.
- **Reduced motion is slower, never still** (`SLOW_SWEEP`, 1.6×): the sheet starts a go with
  `slow` when the phone asks for less motion, and the same go is dealt, only gentler; the windows
  along the track stay, so they're wider in time.
- **Two stalls, from the one stall drawing** (`drawStall` with wares of their own, `9` and `0` in
  `FAIR_LEGEND` on the ring's south row either side of the aisle, counters `duckPond` and
  `strengthBell` in `FAIRGROUND_SPOTS`; two dig spots and a hay bale and barrel moved aside): the
  **duck pond** (morning to night, every day), where ducks drift round and she taps one to pick it,
  every duck a prize and what's under it dealt with the go (plain half the time, a star three in
  ten, a crown two in ten): the one game of luck, as the plan asked; and the **strength bell**
  (afternoons and evenings, all day in the festival), where she holds to wind up and lets go as
  the puck reaches the top (`hold`, then `toss`; the puck eases up and down from her hold).
- **A reason to go:** the **first go of the day is free at one stall** (`freeGoOn(day)`, dealt
  among the games open of an evening, when she plays; `fortune:freeGo` in `Takings`, once a day by
  its prefix), said on its Have a go ("Free go!") and at every other game ("Your first go at the
  duck pond is free today"); **a prize only won there**, the **lucky duck squish** (`FAIR_PRIZES`
  in `data/fairPrizes.ts`, a ghost duckling in a gold paper crown, art `sprites/fairPrizes.ts`), the
  best at the duck pond and the bell: a squishy, so it joins her squishy shelf, the "every squishy"
  shelf and Gourdon's figurines, worth 12 (less than a go), on no shelf, and never in Ollie's
  catalogue (`orderPrice` turns it away); and **Agatha's fortune points there** one day in three
  while the free go is still to be had (`fairTipOn`, `FAIR_TIPS`, `Reading.fair`).
- **What she sees and hears:** each throw says how it went (`THROWN_LINES`), its mark in the tally
  (a star for perfect), a burst where it landed on the stage, and in the world a `tossed` moment
  with its `grade`: a perfect one sparkles more and she hums (`effectsOf`), and chimes `found`.
- **Held by** `tests/systems/activities.test.ts` (the same go dealt the same; a tap at the best
  moment perfect and some tap wide for 60 goes of each timed game; the windows' widths in ms;
  reduced motion slower and aimed the same; every duck a prize and all three marks dealt; the free
  go always at a game open of an evening, several over two months; the fortune's word by name, now
  and then), `tests/world/activities.test.ts` (three perfect rings win the rosette and pay as it
  ends; three late throws at each win the floor and are paid; the bell rung from a hold and the
  floor for letting go at once; the duck picked is the prize; the free go free with an empty purse
  and paid after; the fortune's word only while the go is to be had), `tests/data/economy.test.ts`
  (the fair's prize worth less than a go, won at a game, on no shelf and never ordered) and smoke's
  `fair` (a go of three real taps timed to the swinging ring, a prize better than the floor, the
  stage at a whole scale and on screen upright and on its side).

**Rejected:** keeping the glint and the 40-in-100 chance (a win button, decision 272); a miss
that wins nothing or costs the go (decision 11: always something); Candy back as a prize (a loop to
guard, decision 201); scoring on the HUD's clock (`performance.now()`) rather than the world's
injected one (untestable with the fake clock, and the stage and the score would drift apart); a
skill duck pond with the marks shown (the plan's "pick a duck, every duck wins" is a lucky dip,
and one game of luck among three of timing is a change of pace); a tall strength tower as a prop
of its own (a new footprint and art for one game; the stall's pole reads); a Today line for the
free go (Today's lines are R4's to grow beside this session; the fortune and the sheets say it,
and a later session can add it as a `TodayLine`); a fairground-only small piece of furniture
instead of a squishy (she loves collecting, and a squishy joins three collections at once).

## 314. Something to build: four town projects funded at the noticeboard, going up in three stages, and the woods capped per window (2026-10-18, V1's R4)

_Session R4 of the V1 plan, lane 4, carrying out decision 274 for `docs/v1_analysis.md` finding 3
("Nothing to save for"). A save bump (`projects`). Personal touches parked (decision 177): which
four projects, where each stands, the prices and every line are the warmest default the plan's
paragraph suggests; nothing was asked, and no real-life project is nodded to (decision 274)._

- **Four projects** (`src/data/projects.ts`, `PROJECTS`, `ProjectId`), one funded at a time:
  **the bandstand** on the square beside the noticeboard (3×2 at 26,19; 5,000 Candy, 80 wood, 40
  stone, 6 pumpkins), **the castle garden** restored on the castle hill's west lawn (two raised
  flower beds and a stone-and-wood bench, 6,24 for six tiles; 3,600 Candy, 60 stone, 30 wood, 6
  roses, 6 marigolds), **the footbridge** over Whisperwood's creek from the woods to the far bank
  (2×2 on the ice at 21,25; 4,200 Candy, 120 wood, 30 stone) and **her greenhouse** at the top of
  her yard behind the house (a glasshouse 3×1 at 5,1 with three planters before it; 6,000 Candy, 60
  wood, 40 stone, 4 sunflowers). Each asks only what she gathers or grows, never what a shop sells.
- **Funded at the noticeboard**: its sheet has two tabs now, Notes (as it was) and **Projects**
  (`hud/ProjectsPanel.ts` through `NoticeApi`): with none under way, every project not built with
  its picture, what it asks and Start; with one, its picture, a bar, how it stands, and a row for
  Candy and each thing with S4's held − n + and a Give. Candy goes in lots of 100 (`CANDY_LOT`),
  never more than it still wants or she has. Starting the greenhouse puts anything of hers standing
  on its site in the storage chest, and says so (`Yard.makeRoom`, the doorway's precedent); from
  then the site is kept off her lawn (`Kept` in `systems/yard.ts`). Before she starts it her yard
  is all hers, so 0.3's lived-in yard (a lantern at 5,1) is untouched.
- **Seen in the world in three stages** (`systems/projects.ts`: `stageOf`, `piecesAt`): nothing
  before anything's given, **a post at each corner** of the site from the first thing given
  (`sitePost`, a stake with a pumpkin ribbon), **its frame** from half its worth (Candy at face
  value, things at what the shops pay: `progressOf`, `FRAMES_FROM`), and **the thing** the moment
  the last of it is in. They stand as `Decorations` stands a holiday's pieces: `Sites`
  (`world/zones/`) per place, read off `Works` (the keeper, `world/Works.ts`), solid, walked up to,
  drawn by `OutdoorView` among the lots' and the square's pieces; art at 32 in
  `src/sprites/projects.ts`, the bandstand's bunting blowing (`frames`), its lantern and the
  greenhouse's glass lit after dark. `npm run sprite -- 'stage:*'` draws each place with its
  projects at each stage, `'project:*'` the noticeboard's pictures; in a dev build
  `world.projects.preview(id, stage)` shows a stage without funding it (smoke's `projects` reads
  all three).
- **Built, each is used**: the bandstand plays a tune as she walks up (the piano's, Boothoven's
  lessons among them), plays the fountain's music box within three tiles after dark (`byBandstand`,
  read by `Fountain`), and **Boothoven's Tuesday recital moves out under its roof**
  (`bandstand` on a `HappeningRow`, `knowBandstand` in `systems/venues.ts` as the fairground's
  gate moves the calendar's events); the castle garden's bench seats her (`PROP_SEATS.gardenSeat`);
  the footbridge's deck is walked without skates (`MapZone.slippery` false on it, the bridge drawn
  from its top edge under anyone on it, the creek's ice and banks unbroken beneath); and the
  greenhouse's three planters are **beds** through the farm (`FarmLand.projects`, as the extension
  rows are kept grass until built), tended as any bed and **under glass**: anything sown there grows
  as if in season (`growsQuick`'s `glass`). Not a `planter` piece: the yard's pieces aren't beds
  (decision 234), and a fixed site was the way to show it going up.
- **The mayor writes** when one's built (`project:<id>`, `letterOf`), signed as the Mayor until
  she has met Rob Boo and as him after, and a `built` moment toasts it with confetti; a gift that
  raises the posts or the frame toasts where (`pitchedIn`'s `raised`).
- **Today** has a line while one's under way ("The bandstand is 40% of the way there", a tap to
  the noticeboard; `TodayFacts.project`, keyed by its stage and the week).
- **The economy**: a project is the one thing dearer than a day (decision 128's test still holds
  every shop price within a day); `economy.test.ts` holds each project's worth above three of a
  thorough day's income (three windows' rounds of the town and the candy tree, about 1,340) and at
  most fourteen (so 3.2 to 4.9 thorough days each, two to three weeks at her pace). **Gathering is
  capped per place per window** (`GATHERS_PER_WINDOW` = 48 in `systems/gathering.ts`, counted from
  `Takings` by `gatheredIn`): past it, everything there rests till the next window (a `resting`
  moment with `plenty`, "Whisperwood has shared plenty for now"). The town (46 things), Boo Acres and
  the clearing never reach it; a window's best round of Whisperwood falls from about 1,405 Candy to
  412 (the town's is 426), the castle hill's from 1,728 to 660, Lantern Shore's from 714 to 373,
  held by the test at most 1.6 of the town's.
- **Saved** as `projects: { current, given, built }` (save v51, migration gives an old town none
  begun). The sites are kept clear of every spot, door, lot, stall, set piece, egg and dig spot and
  cut nothing off at any stage (`tests/data/projectSites.test.ts`); the town's dig spot at 27,19
  moved to 21,16 for the bandstand, and `tests/data/digSpots.test.ts` keeps every site and its ring
  clear.

**Rejected:** a project that grows over time once funded (decision 271 allows it, but a thing that
finishes the moment she gives the last of it is the reward); funding several at once (one at a time
keeps the goal in view, as the plan says); the deck as `boards` ground (it cut the creek's ice in
two, banks and all); her greenhouse anywhere in the yard she likes (a site she watches go up has to
be somewhere); a daily cap on gathering (a window's is the same rhythm the trees already keep);
capping by Candy rather than things (a count she can feel, "the woods have shared plenty", reads
better than a sum).

## 316. Fishing and catching with a floor: bites by rarity, a reel for the rare ones, a size and a best per fish, and shy critters that drift (2026-10-18, V1's R6a)

_Session R6a of the V1 plan, lane 4, beside R6c, for decision 272 ("a shorter bite window for a
rarer fish, a rare critter that drifts off as she nears… nothing ever lost") and
`docs/v1_analysis.md` finding 3's "Almost no activity is fun in itself" (a 1.5 s bite that can't be
failed; netting a statue; `wary` only ever 1). Save v52 (`cabinet.best`). Personal touches parked
(decision 177): the sizes, words and the bar's look are the warmest plain defaults; nothing was
asked._

- **A bite by rarity.** `BITE_MS` is a row by `Rarity` (`systems/fishing.ts`): 1.5 s common, 1.1 s
  uncommon, 0.9 s rare, 0.7 s legendary. A bite let go still comes round again, forever, as
  decision 121 had it.
- **A reel for the rare and legendary fish** (`REELS`, `reelOf`, `needleAt`, `reelGrade`, R6b's
  shape): a tap on the bite hooks it (`hooked`), and a tension bar over her head sweeps a needle
  there and back across a glowing window dealt from the cast (its middle 0.3 to 0.7 along). A tap in
  the window lands it (grade 1, or 2 near the middle, which sparkles more); a tap out of it, or
  three sweeps untapped (`REEL_SWEEPS`), lets the line go `slack`: the fish comes round to bite
  again from then, as if newly cast to, told once a cast. Nothing is lost. Windows: rare a 1.8 s
  sweep, ±0.15 of the bar (270 ms a pass, twice a sweep), legendary 1.5 s, ±0.12 (180 ms); the test
  holds at least 150 ms a pass. Common and uncommon fish land on the bite as before, with one tap.
  The bar is drawn by `render/fishing.ts` from `world.fishing.line.reeling`, read off the world's
  clock as the score is. `world.fishing.bestTapAt()` says when a tap does best, bite or bar, for the
  tests and smoke.
- **A size per catch** (`sizeOf` in `systems/catchSize.ts`): each fish has a range in quarters of
  a hand (`FISH_SIZES` in `data/fishSizes.ts`, inside its shadow's band, `SHADOW_SIZES`), and a
  catch is two rolls of the cast's hash averaged into it, so middling sizes are likeliest; the top
  fifth of a range is a **whopper** (about one catch in twelve). Said in her hands ("half a hand",
  "a hand and a half", "two and a half hands", `handsOf`) on the catch's toast. The `caught` moment
  carries `size`, `best`, `whopper`, `grade` and the `water` it came from: the splash there is as
  big as the fish (`effectsOf`), a whopper gets confetti and a "!", a new best a sparkle and a "♪",
  and a whopper thrills her as a rare catch does.
- **A personal best per fish** on the `Cabinet` by `CritterId` (`measure`, `bestOf`; `best` in the
  snapshot, save v52, whose step gives an old town none measured: a fish caught before was never
  sized, so the Cabinet's card says "Land another to see how big it is"). A new best says "your
  biggest yet!" on its toast; the Cabinet's card says "Your biggest: two hands long."
- **Shy critters drift** (`systems/drift.ts`): the rare and legendary ones and the moths finer than
  common (never a fish, a creepy-crawly, which keeps to its spot, or a common one). As she comes
  within two tiles (`NOTICE_TILES`) having walked more than three since she last stood still
  (`CREEP_TILES`, read off `walkMs` by `walkedTiles`), it hops a tile directly away from her
  (`driftTo`, onto open ground no other critter is on) and settles there; her walk ends beside where
  it was without a swing (`Collecting.shiedFrom`), so a second tap from where she stopped creeps up
  and nets it. Once a walk, at most twice in its hour (`DRIFTS_AN_HOUR`), then it's used to her;
  `notice` in `Collecting`, called by `World.update`. **From behind:** every flier is drawn face on,
  looking out of the screen, so its back is to the north; coming at a flier from any tile north of
  it, it never notices her. The hop is drawn by `render/critters.ts` from `Critter.hop` (where from,
  how far through `HOP_MS`, 320 ms): an eased slide with an 8-pixel arc and its shadow sliding
  under it, never a jump cut. The first drift since the game opened is told ("It's shy: stop a few
  steps away, then creep up on it slowly"); the Cabinet's hint says "It's shy: creep up on it
  slowly, or from behind" for every drifting one, found or not.
- **Legendaries `wary` 2–3** on the net (the orbs, the Hercules beetle, the axolotl and the golden
  snail 2, the wishing moth and the ghost bat 3); the legendary fish stay at 1, since on a rod
  wariness is more nibbles, and their bite and reel are their test. Commons stay 0 and never drift.
- **The rarity test is untouched by it** (it catches everything dealt): from the first of every
  month the Cabinet still fills in 9.1 to 10.2 months, and no critter waits more than 30 days.
- **Held by** `tests/systems/fishing.test.ts` (each tier's bite length; the reel only for rare and
  legendary, the same for the same cast, a tap on the middle perfect and the bar's ends slack,
  each pass's window in ms, the next best moment from any time), `tests/systems/catchSize.test.ts`
  (every fish a range in its shadow's, sizes the same per cast and different across, whoppers now
  and then, the words), `tests/systems/drift.test.ts` (who is shy, legendaries wary 2–3, rushing
  noticed and creeping or behind a flier not, a tile away or none), `tests/world/reel.test.ts` (a
  common landed with one timed tap; a rare hooked and a perfect reel landed; a late tap slack,
  nothing kept, the bite again and landed; untapped, slack by itself; bites shorter by tier),
  `tests/world/fishing.test.ts` (a session of 24 catches over three days in more than three sizes,
  a best said and every best kept in the save), `tests/world/drift.test.ts` (rushed, a hop of one
  tile and no catch, then crept up and netted; drawn hopping then settled; stopped four off and
  netted unnoticed; twice at most) and smoke's `fishing` (a common landed with one tap timed by
  `bestTapAt`, measured) and `drifter` (rushed from six tiles, a one-tile hop drawn from where it
  was, then netted).

**Rejected:** a bar for every fish (commons stay a tap, as the plan says, and the reel is the rare
ones' moment); a miss on the bar losing the fish, or the bait (decision 11 and 272); a tug of war
(holding is hard on a phone, and decision 121 turned it down); sizes in inches or centimetres (her
hands are the unit she'd smile at); a size for the net's critters (a moth isn't held up to be
measured, and the plan asked it of fish); a critter that drifts more than a tile or for ever (that
is a chase, and frustrating); fliers that turn to face left and right (they're drawn face on, so a
back view per flier would be new art, and "facing away" couldn't be seen); a slower bar under
reduced motion (the world doesn't know the phone's setting, unlike the fair's sheet; a tap out of
time costs nothing, so it's left for V1's review); a hint that names the creep distance in tiles
(the toast says "stop a few steps away", which is the whole of it).

## 317. Pets that grow: fondness from pats, walks and treats, a job on walks and a trick, rest spots at home, and a sit from behind (2026-10-18, V1's R6c)

_Session R6c of the V1 plan, lane 4, beside R6a, for `docs/v1_analysis.md`'s depth audit ("lovingly
written decoration": three pat lines round and round, no affection, no job). Personal touches
parked (decision 177): the lines, tricks, jobs and favourite spots are the warmest default from
each pet's character as `data/pets.ts` has it; nothing was asked. A save bump (`pets.affection`)._

- **Fondness, per pet, never lost.** A pat is a point (three a day count), a walk a point every
  `WALK_TILES` (24) tiles she walks outdoors with it beside her (four a day), a treat three (one a
  day: the plainest snack or sweet in her bag, never a kept thing, from a Treat button that shows
  only while one would count). Each kind counts per pet per day by the day key (`fonder` in
  `systems/affection.ts`); points only go up and a day away is just a day (decision 11). The pat as
  the sheet opens counts, so walking up to a pet is the whole of the habit.
- **Two levels**, at 20 and 60 points (`LEVEL_AT`): two days of everything for the first, six for
  the second; a pat a day alone gets there in about three weeks. Each brings three more pat lines
  in the pet's own voice (`GROWN_PATS`), said newest first so the level is heard at once, and a
  toast in candlelight (`GREW_LINES`). The sheet shows two drawn hearts, a bar to the next level
  and what it learns next.
- **A job on walks at one**, decided by the pet (`Pet.update` returns a `PetDeed`) from what
  `PetSurroundings.finds` reads off the world's own services (`areas/pets.ts`: `Fossils.mound`,
  `Collecting.critters`, `SmallEvents.lying`), rules in `systems/pets.ts`, made so by
  `PetCare.deed`: **Fibi** leads on the trail of today's undug mound and sits by it within five
  tiles ("What a good nose!", once a day a place); **Dolly** barks a shy critter (wary, or one of
  R6a's that drift, decision 316) out within four tiles and it settles for the hour
  (`Collecting.settle`): it never drifts or flutters off, and her net has it first time; **Elvira**
  draws an orb within six tiles one tile nearer (`Collecting.draw`, a hop like a drift's);
  `PetCare.calmed` and `drawnTo` say which; **Wybie**
  zooms to something a neighbour dropped within ten tiles and brings it back, picked up as though
  she'd walked onto it; **Florence and Gary nap**, which is their job (Gary in his shell, Florence
  dreaming hearts through her Zs).
- **A trick at two** (`TRICKS`; `TRICK_STEPS` beat by beat in `sprites/pets.ts`, one to three
  frames of its own each): Florence rolls over, blanket and all; Fibi sits up and begs; Dolly spins
  through her four views; Gary does a trick… eventually (a long wait in his shell, then ta-da);
  Wybie loops the loop (his side frame turned a quarter at a time, lifted round a circle); Elvira
  fades to a wisp and back. On the sheet's Trick button, and once in a while on its own (one 40 s
  stretch in three) when she has stood still two seconds.
- **Rest spots at home** (`systems/petRest.ts`): each pet's favourite kind in the room she's in by
  `REST_LIKES` (Florence the fire, the ghosts the bed, Fibi a rug, Dolly the sofa), a spot each, one
  pet to a tile, from `PET_RESTS` rows (the hearth, both beds, both sofas, the rugs); half its
  stretches (Gary a third, Florence whenever she's asleep) it goes there, hops up onto a bed or a
  sofa (`Pet.perch`, drawn lifted and in front of the piece) or sits with its back to her facing the
  fire.
- **A front and a back sit** (`sitFront`, `sitBack` per pet; Gary has a real front at last): a pet
  sitting by her faces her, its back to us when she's further up the screen.
- **Effects** (E1's layer): hearts over a patted pet (more for a treat), hearts and sparkles at a
  level, sparkles for a trick, a "!" over a barked-out critter, sparkles where Fibi sits and an orb
  lands; cues `trick` and `woof`.

**Rejected:** fondness that fades (decision 11); a needs bar or hunger (decision 68); a level per
pet shown as a number (two hearts and a bar read better); several pets walking at once (decision
67); jobs that hand her Candy or things outright (the economy test, and a job that helps her do
what she was doing is gentler); a bark that catches the critter for her (the net is still hers to
swing).

## 324. 1.0: the review after the lanes, one card for her, the 0.5 card kept as shipped, and the cloud left out of her notes (2026-10-18, V1's review)

_Session V1 of the V1 plan, the last: the architecture review, perf against L1's Close baseline,
the art notes, a lived-in fixture, `CLAUDE.md` and the handoff for after 1.0, and the release PR
from `v1-dev` to `main`, left for the user to merge. No save change (still v53). Personal touches
parked (decision 177): the notes card's words are the warmest default; nothing was asked._

- **One card for her, `1.0`.** Her phone has 0.4 (PR #175), which carried 0.5's notes too, so it
  last showed the mayor's 0.5 card. The four rows after it (0.6–0.9), which no phone saw, are
  folded into one 1.0 row of five lines, so `notesToShow('0.5', …)` gives exactly one card
  (`tests/systems/patchNotes.test.ts` holds it).
- **The 0.5 row is put back as it shipped.** L6, L2 and L4 had written their news into the 0.5
  row after 0.5 was on her phone, so the ground and the seasons would never have reached her: the
  row is main's again, word for word, and the ground and the seasons are 1.0's first line. A row
  she has seen is never changed, but for L5's emoji put in words (decision 295), which the Settings
  copy shows.
- **The cloud save is left out of her notes.** It does nothing until the user links an Upstash
  Redis store in Vercel (README's "Cloud save"); a line promising her town is in the cloud could
  be untrue the day she reads it. Settings → Backup says what it is once it's on, and the handoff
  and the release PR tell the user the steps.
- **The shakedown** played a new town by real taps over four days and kept it as
  `tests/persistence/fixtures/lived-in-v53.json` (held by `livedIn.test.ts`, which now opens each
  save at its own `lastPlayedAt`), and opened the 0.3 lived-in town as her phone will (notes last
  seen 0.5) at Close, Far and sideways: one 1.0 card, Cody's hello, the first day already over,
  no errors. It fixed three small things: a toast took half the room's width, so a three-line
  toast ran to ten; the quick bar's line ran off the left edge; and the hooked moment's "!" sat
  over the tension bar's right end. The rest (the reel, a trick, Rob Boo's reveal, winter, Far,
  sideways) is smoke's, whose screenshots were looked at; what's left is "Where it hurts" in
  `docs/architecture.md` and the art notes in the handoff.
- **Perf** at Close is 2–4 ms of a night's mean dearer than L1's baseline after all 29 sessions,
  Far a little more, no frame doubled, updates a few tenths up, the heap 28.5–32 MB; the table is
  in `docs/architecture.md`, beside the empty one for her iPhone's `?perf`.
- **`v1-dev` ends with 1.0.** A later plan makes its integration branch from `main` once the
  release has merged, and adds it to `vercel.json`'s no-preview list that day (decision 265).

**Rejected:** a card for each of 0.6–0.9 (four cards at one opening, of a release she gets at
once); leaving the 0.5 row as the lanes left it (the ground and the seasons never told); a cloud
line worded as something Cody can switch on (it asks her to ask, and the switch is the user's
job, not hers); fixing the larger rough edges the shakedown confirmed (body builds, the reel
under reduced motion, rare events in October) in the review rather than in 1.1.

## 325. 1.0.1, the rules and the HUD: October's ordinary days open to a rare event, tools by the door, a card before the greenhouse, a gentler reel, the trick seen, the free go in Today, and the dish kept (2026-10-18, 1.0.1's X1)

_Session X1 of the fixes after 1.0, asked for by the user the evening 1.0 shipped ("fix whatever
callouts you have or are logged right now"), beside X2 (the art, decisions from 327). Save v54
(`kitchen.ate`). Personal touches parked (decision 177): every word is the warmest default;
nothing was asked._

- **A day's rare event may come on a festival's ordinary days** ("Where it hurts" 9). Decision
  313 kept them out of every festival, and the Halloween Festival is all of October, the month she
  plays most, so a phone taking 1.0 in October saw nothing rare until November. Now only a
  festival's own days are kept clear (`isFestivals` in `systems/rareEvents.ts`): its first day,
  its finale, and any day with one of its beats on (a `HappeningRow` `on: { festival }`: film
  night's Saturdays, a week's picnic, sparklers or lights walk); holidays and her days stay clear as
  before, and the wandering stall's week still never touches a festival. **The roll is unchanged**
  (`RARE_ONE_IN` 11), so every day dealt outside a festival is the very day it was in 1.0, and
  nothing the calendar or Today told her changes; the rate goes from about one day in 8.7 to one in
  8.2 over six years (the test's 1/11 to 1/7.5 holds), and an October has about two (14 in six,
  `tests/systems/rareEvents.test.ts`).
- **Her net, can and rod wait by the door** (the art notes): `Hands.held` is her hands while she's
  indoors (home or any building) and what she carries is a tool, and the tool again on the way
  out; the save keeps what she carries. A seed or a sprinkler stays in her hand, for the planters
  inside. Decided in the world from where she is, so the renderer's read (`playerDrawable`'s
  `world.hands.held`) needed no change.
- **A card before a project puts her things in the chest** ("Where it hurts" 7): Start on the
  Projects tab asks `Projects.inTheWay(id)` (`Yard.wouldMove`, which moves nothing) and, only when
  something of hers stands on the site, swaps Start for a little card naming it ("Your greenhouse
  goes up right where your garden bench stands. It'll tuck into your storage chest for now…") with
  **Not yet** and **Go ahead**. Asked at Start, because that's when `Yard.makeRoom` moves things.
- **The reel sweeps gentler under reduced motion** ("Where it hurts" 8): `WorldOptions.slow`, the
  phone's `prefers-reduced-motion`, one read in `main.ts` shared with the effects and the iris,
  read by `Fishing` at the hook; `reelOf`'s `slow` stretches the sweep by the fair's `SLOW_SWEEP`
  (1.6×), the window the same along the bar and so wider in time.
- **A trick asked for on the pet sheet is seen**: Trick closes the sheet first, as Find and the
  broom's flights do, and the trick's line comes as a toast off the `petTrick` moment's `line`.
- **The quick bar's strip fades at an end with more beyond it** (`scrollMore` in `QuickBar.ts`, a
  mask in `styles.ts`), so a seed cut off at the bag reads as "this way", not clipped.
- **Today says which stall's first go is free** (R6b's note): a `freeGo` line from
  `TodayFacts.freeGo` (`Activities.freeGo`, `freeToday`) until she has had it, a tap flying her up
  to the stall.
- **What she ate is kept** ("Where it hurts" 16, decision 223): `kitchen.ate`, the dish for each
  course (save v54). A town saved before has none kept, so its chip shows the first dish of the
  effect until she next eats, as it did.
- **The mayor's notes** have a `1.0.1` card (four lines here; X2 adds one).

**Rejected:** a bigger `RARE_ONE_IN` to hold the rate at 8.7 (it would re-deal every rare day of
the year, and the calendar may already have told her one); letting the wandering stall into
festivals (its shelf and the festival's would crowd each other, decision 313); counting trick or
treat's evenings as the festival's own (every October evening has it, so October would stay
empty); putting everything she holds down at the door (a seed in hand is how she plants a
planter); hiding a held tool in the renderer (a rule, decision 9); asking only when the first stage
stands (things move at Start); a right padding on the quick bar's strip (it moves the end, not the
cut at rest); leaving the pet sheet up with the trick behind it.

## 327. 1.0.1, the art: snow lanterns in winter, a tension bar that reads at night, feelings on the sheets' busts, Florence and Gary redrawn, and a noticeboard that shows what's up (2026-10-18, 1.0.1's X2)

_Session X2 of the fixes after 1.0, beside X1 (decision 325), from "Where it hurts" 4 and 8 and
the art notes. No save change (still v54). Personal touches parked (decision 177): every look and
word is the warmest default; nothing was asked._

- **The jack-o'-lanterns are snow lanterns in winter, and carved pumpkins the rest of the year.**
  They're map props, so in January they sat in the snow. L4's `seasonLook` takes another shape for
  a prop through a season now, form for form (`RESHAPED` in `sprites/seasons.ts`): in winter each
  is a snow lantern (`SNOW_LANTERN_FORMS` in `sprites/townProps.ts`), snowballs packed into a
  pumpkin's three lobes, a snowball for a stem and a sprig of holly, carved with the same face it
  wears the rest of the year, its face in the same keys so it's candlelit and flickers after dark
  as before. Autumn is the town as it always was (decision 294), so October's carved faces are
  untouched; spring and summer keep them too, because McFrancisVille is a Halloween town all year
  (the brief's Nightmare Before Christmas) and a pumpkin on a green lawn doesn't look out of place
  the way one in the snow does. It's all drawing, chosen by the view from the day as the other
  seasonal looks are: the props, the critters that live by the pumpkins, the lamplight pools and
  the flicker stay as they were. `OutdoorView.turn` hands the new shape to the flicker too.
- **The tension bar is two tiles wide and lit at its rim.** 64 world pixels by 12 (was 44 by 10),
  so it reads at Close; a light rim (`ghost`) outside its ink frame, so its edge holds over the
  night's water as over the day's; a dusky track; the window a light green with a dark edge at each
  end and its middle brighter still (was a dark green on a near-black track). It's drawn over the
  night as before. `reelBarAt` (`render/fishing.ts`) puts it over her head, or under her feet when
  her float is up there (she fishes facing up the screen), never over her or the float, and inside
  the view at its edge; `tests/render/fishing.test.ts` holds it for a cast each way.
- **The sheets' busts have a feeling**, each from a rule in `systems/moods.ts` with the faces the
  world already has (decision 296): a neighbour's page by how close they are
  (`closenessFeeling`, `BAND_MOODS`: as usual to a friend, glad from close, Cody always); Cody's
  greeting by his line's own words, or else a married man's warmth (`greetingFeeling`, a `feel` on
  the `GreetingCard`); and a note's face on the noticeboard by its words ("…for a bouquet!!!"),
  glad once she has answered it (`noteFeeling`; `drawPortrait` takes a mood as `drawBust` does).
  The corkboard's suspects, the fortune teller at her table and Cody on the first day's list stay
  as they are: nothing they show says how they feel.
- **Florence on her back and Gary's front, redrawn.** Florence halfway through rolling over is
  flat on her back, her pale tummy up, her front paws flopped over at the wrist with their pink
  beans showing, a back paw poking out of her blanket, her head upside down with her ears to the
  floor (were four straight legs like fingers and a head that didn't read). Gary facing her has his
  round face in front of his shell, a smile and pink cheeks, coils wound round the shell, and his
  stalks leaning out past it with an eye on each (his eyes sat on the shell and his stalks were lost
  in it; the frame is 22×24 now, drawn from its foot as before).
- **The noticeboard shows what's pinned on it** (`noticeboardLook` in `sprites/clutter.ts`):
  Cobweb Corner's wanted list always, a note in each of three slots for the window's notes she
  hasn't answered, a pin and a torn corner where one has come down, and an orange poster with a
  pale star while the day has an event posted (`postersOn`). The view reads `notices()` and
  `posters()` off the world a second at a time of its clock and picks the look, as it does the
  mailbox's flag; the world names no art. In October the festival's evenings are posted every
  day, so the poster is nearly always up then: that's the board telling the truth.

**Rejected:** `DECOR` for the jack-o'-lanterns, October only (it takes them off the map, and the
pumpkins' critters, lamplight and flicker with them, for a change that's only a look); plain
pumpkins in September and November (L4 keeps autumn as the town always was, and the month's faces
are the festival's run-up and its afterglow); snowmen (a new shape with no face of hers to keep,
and nothing to light); a smaller rim or a darker window over a lighter track (the window must be
the brightest thing in the bar, as the target is); moving the bar into the HUD (it's the world's
moment, over her, as the "!" is); a feeling for every bust in the HUD (only where something says
how they feel); a poster for each event (one bright sheet says "something's on", the sheet says
what); counting answered notes on the board (a note she's answered is taken down, as the sheet
says).

## 328. The plan for 1.1: the silent switch silences the game, the crickets tamed, then the refactors and the art redesigns, in four lanes (2026-10-19)

**Context:** 1.0 and 1.0.1 are on her phone (PRs #198 and #201). The user asked, the next
morning, for everything still logged to be reviewed and planned ("besides the leftover cloud save
steps"): "Where it hurts" in `docs/architecture.md` and the art notes in the handoff, and two
things from her phone folded in: a sound "like a cricket chirping" that is "almost non-stop and
annoying" in one of the places, and that sound can't be turned off with the silent switch on the
side of her phone.

**Decision:** `docs/v1.1_plan.md`: four lanes (H heard, T tooling, W the world's shape, A the
art), thirteen sessions and a review, two lanes at a time from `v1.1-dev`, H and T first, then W
and A; 1.1 is the sound patch (H1, H2), 1.2 the rest. Three settled here, at the user's word:

- **The silent switch silences the game** (H1), reversing decision 321's choice to play through
  it. She turns sound off with the switch; a game that plays on regardless is the wrong default
  for a phone she picks up in bed. `SilentSwitch` stays as the one place the audio session is
  touched, so "play on silent" can come back as a Settings switch if ever asked; it isn't added.
- **The crickets were the bed that became the sound** (H2): three songs looping at about four
  chirps a second from eight at night to four in the morning, April to October, everywhere
  outdoors, and she plays at night. They become a chorus that swells and rests (one near, one
  far, runs of chirps then twenty to sixty seconds of none, softer), held by a test on the
  schedule to at most a chirp a second over a minute with a rest in every two; every other
  layer is listened to for the same fault; and an **Ambience** switch beside Sounds and Music is
  hers if any place is still too much.
- **Refactors change nothing she sees and are measured** (lanes T, W, A4): the fixtures and
  smoke's screenshots the same before and after, the numbers in the PR. The body builds (A5a,
  A5b) are the one art session pair that is a redesign of her neighbours' shapes, not of a place.

**Rejected:** a "play on silent" switch now, default off (nobody asked for it; the switch is
the phone's way and she knows it); turning the crickets off outright (a night outdoors with no
sound at all is the flatness V1 was for; a chorus that rests is the real sound); shipping the
refactors as their own patch (a patch she can't notice costs a deployment for nothing; they go
with 1.2's art); the chunk split ("Where it hurts" 14: one chunk precached once a version is the
right shape for an installed app); a new neighbour (a release with no theme gets none, decision
270).

## 329. A "Play on silent" switch in Settings, off by default (2026-10-19, amending 328)

**Context:** Decision 328 had the game respect the silent switch with no way to play through
it. Asked, the user wanted the switch in Settings.

**Decision:** Settings' Sound tab gets **Play on silent**, off by default, kept per phone beside
Sounds, Music and the new Ambience (`settings.ts`). Off, `SilentSwitch` (`src/audio/session.ts`)
does nothing and the phone's switch mutes the game; on, it does what S1 built (the `playback`
hint, or the looping silent element), so the game is heard with the switch down. The silent
hint on the Sound tab says which way it's set. The bodies (A5a, A5b) get no named shapes from
the user: the sessions pick.

**Rejected:** on by default (she turns sound off with the switch; the default must be the
phone's way); removing S1's work (it's the only way to hear the game on silent, and one switch
keeps it).

## 330. The silent switch obeyed: Play on silent off by default and undone at once, an Ambience switch that hushes the bed, and a line that says which way it's set (2026-10-19, 1.1's H1)

_Session H1 of the 1.1 plan, lane H, at the user's word (decisions 328 and 329). No save change.
Personal touches parked (decision 177): nothing was asked._

- **Play on silent, off by default** (`src/audio/settings.ts`, beside Sounds and Music, per
  phone and never in the save or a backup code). `SilentSwitch` (`src/audio/session.ts`) takes
  it in its constructor and `unlock()` does nothing while it's off: no `audioSession` hint, no
  silent element made, so Web Audio stays in the category the switch on the side of the phone
  mutes. On, it does exactly what S1 built (decision 321). A phone that kept its switches before
  1.1 reads with Play on silent off and Ambience on, so her phone, which played through the
  switch since 1.0, obeys it from 1.1 on: the change she asked for.
- **Flipped, it takes hold in that tap** (`SilentSwitch.set`, from `SoundBoard.setPlayOnSilent`).
  Off undoes it at once: the session's `type` is put back to **what the switch found there
  before its hint** (normally `auto`, Safari's own default, under which a page with only Web
  Audio plays in the ambient category and the switch mutes it), and only if this switch was the
  one that changed it; the silent element is paused. On calls `unlock()` there and then, since
  the tap on the switch is itself a touch. **Rejected:** setting `ambient` outright (it is what
  `auto` comes to for this page, but it's a value the page never had before S1; putting back
  what was found is the exact reverse and leaves anyone else's choice alone); waiting for the
  next touch's `unlock()` (a touch's `pointerdown` unlocks before its `click` flips the switch,
  so it would always be one touch behind); asking for a reload. **For her phone, not the
  container:** on an iPhone older than iOS 17 (the silent element's way), whether Web Audio falls
  back to ambient the moment the element pauses, or only when the page is next opened, can't be
  heard here; either way the next open obeys the switch.
- **The Ambience switch** (`SoundBoard.setAmbienceOn`) hushes the bed the way the Sounds switch
  already did: each layer fades out over its two seconds and its sources are stopped, the
  ambience bus left as it is; cues, the music and records play on. The Sounds switch still
  hushes the ambience too, so a phone that had Sounds off before 1.1 doesn't start hearing
  crickets. **Rejected:** the ambience bus's gain at zero (the noise sources and the crickets'
  loops would run on unheard, which costs her battery for nothing); Ambience independent of
  Sounds (Sounds off has always meant no sound but the music).
- **The line under Play on silent says which way it's set, always, and again as it's flipped**
  (`silentLine`, `SILENT_HINT.off` and `.on` in `src/hud/SettingsSheet.ts`, the class
  `hud-sound-hint` kept), as the View tab's line under Close and Far does. Off: "The switch on the
  side of your phone turns the game's sound off. Want it to play anyway? Turn on Play on
  silent." On: "Playing through the silent switch: the town keeps humming even with your phone
  on silent." **Rejected:** told once per phone as S1's tip was (a line about a switch's setting
  is wanted whenever she looks at the switch); so the once-key (`mcfrancisville:sound:hinted`),
  `SoundBoard.silentHint` and `SoundApi.silentHint` are gone, the key left harmless on a phone
  that has it.
- **Settings' Sound tab:** Sounds, Music and Ambience in one row, Play on silent on a row of its
  own with its line under it (it's a different kind of switch: not what plays, but whether the
  phone's own switch is heeded). `SoundApi` grows `ambience`, `playOnSilent` and their setters,
  wired in `main.ts`.
- **Her notes:** a `1.1` `NOTES` row with three lines (the switch, Play on silent, the Ambience
  switch) and a P.S.; H2 adds the crickets as a fourth line. Smoke's sound section reads the
  four switches (its one check changed in place); `smoke:offline` never read the Sound tab.

## 331. The crickets tamed: a chorus of two that sings in runs and rests, and every other layer given an ebb (2026-10-19, 1.1's H2)

_Session H2 of the 1.1 plan, lane H, answering her phone ("it sounds like maybe a cricket
chirping but it is almost non-stop and annoying"; decision 328). No save change. Personal
touches parked (decision 177): nothing was asked._

- **The cause.** `CRICKET_SONGS` was three cricket `Tune`s at 240 bpm looping together (12, 12
  and 6 chirps over 23, 29 and 31 beats): about 270 chirps a minute, the longest silence 0.8 s,
  from 20:00 to 04:00, April to October, in every place outdoors, and she plays at night. It
  measured quiet (0.0022 RMS in town at night) but peaked at 0.074, near the music's 0.117: a
  thin, high, never-ending tick on top of everything.
- **The chorus** (`chorus(seed)` in `src/audio/ambience.ts`, the shape in `CHORUS`): two
  crickets (`CRICKETS`), one near (B7, gain 0.25, `q` 4, a little left) and one farther off and
  softer (G7, gain 0.13, `q` 3, right); the third, the C8 one, is gone (it was the one in the
  ear). The chorus is phrases: one cricket's run of 4–8 chirps, a chirp every 0.45–0.65 s (each
  wobbling up to 0.05 s, so 0.4–0.7), swelling to the middle of the run and fading at its ends
  (a chirp's level 0.55–1); answered by the other cricket 60% of the time, 1 s over the end of
  the run to 4 s after it (the only time they sing together); then **both rest 20–60 s**. The
  first phrase comes 1–4 s after she steps out. Dealt by a seeded generator (mulberry32), from
  the clock's milliseconds each time the crickets start, so no two nights are alike and nothing
  repeats; the same seed is always the same chorus (the tests read it). `SoundBoard` sets each
  chirp going (`chirpInto`, three pulses of 17.5 ms, 30 ms apart, the old chirp's shape) as its
  time comes inside the lookahead, so nothing is generated ahead but the next chirp.
- **The numbers**, over 200 seeds and every minute of ten: at most 34 chirps a minute (0.57 a
  second), 12.7 on average (from 270), as few as 1; every two minutes holds a silence of at least
  22.4 s; the two crickets sing together 1.5% of the time they're singing. **The test**
  (`tests/audio/ambience.test.ts`, 80 seeds, small ones and clock-sized): no more than one chirp
  a second over any minute of ten, at least 20 s with no chirp in every two minutes, the two
  together under a quarter of the time, runs of 4–8 chirps 0.4–0.7 s apart swelling in the
  middle, the same seed the same chorus and no phrase twice in ten minutes; and `heard.test.ts`
  holds `SoundBoard` singing the chirps as their time comes and none once the layer has gone.
- **Lower in the bed** (`CRICKETS_IN`, about halved; the levels stay at a tenth, as `ambienceFor`
  rounds them): Whisperwood, the hidden clearing and Boo Acres 0.9 → 0.4, Lantern Shore 0.8 →
  0.4, the town (and anywhere else, `CRICKETS_ELSEWHERE`) 0.6 → 0.3, the castle hill 0.5 → 0.2,
  the fairground 0.35 (heard as 0.4) → 0.1. **Heard**, rendered through the real `Mixer` on an
  `OfflineAudioContext` in Chromium (three minutes at 22,050 Hz, the second minute measured): the
  town at night 0.0022 → 0.0001 RMS over the minute, its peak 0.074 → 0.016, chirps in its three
  minutes 274, 270, 271 → 14, 6, 13, its longest silence 0.8 → 57.1 s.
- **Every other layer listened to for the same fault.** Each second's level over three minutes,
  against the loudest second (a layer whose quietest tenth is above 60% of its loudest is
  constant to the ear): before, the rain 0.95, a storm 0.89, the hum indoors 0.87, the roof 0.94,
  the fair's murmur 0.46 (two quick flutters, steady over a minute), the shore's water (with
  crickets) 0.42, the wind 0.15 (it gusted already). So **every layer of noise now ebbs** (`EBB`,
  `ebbOf`): the whole layer rides between a `floor` and its full level on two slow sines, a long
  one of 67–113 s carrying four fifths of the swing and a shorter one of 26–47 s, out of step,
  the fifth; each long trough is under 60% whatever the short one does (held by the test). The
  floors: rain and roof 0.4, water 0.4, murmur 0.35, wind and hum 0.5 (the wind only for a
  calmer minute now and then). After: rain 0.49, a storm 0.51, the hum 0.53, the hum with rain on
  the roof 0.61 (two layers ebbing apart fill each other in; each alone dips), the murmur 0.30,
  the shore 0.22, the castle's wind 0.12.
- **Levels trimmed** where a layer sat loudest under the music (the town's night tune is 0.0204
  RMS): the fair's murmur 0.55 (heard as 0.6) → 0.5, the castle hill's wind 0.7 → 0.6,
  Whisperwood's 0.45 (heard as 0.5) → 0.4, the shore's water 0.45 (0.5) → 0.4, the hum indoors
  0.4 → 0.3, the rain 0.7 → 0.6 and in a storm 0.9 → 0.8, the roof 0.45 (0.5) → 0.4 and in a
  storm 0.6 → 0.5. Over a minute, with the ebb: the rain 0.0080 → 0.0052 RMS, a storm 0.0106 →
  0.0071, the castle's wind 0.0052 → 0.0031, the fair by day 0.0059 → 0.0035, the shore at night
  0.0067 → 0.0036, the woods at night 0.0049 → 0.0021, indoors 0.0031 → 0.0015, indoors in rain
  0.0057 → 0.0032. All of it a fifth of the music or less.
- **Her notes**: the `1.1` card's fourth line, "And the crickets have learnt to take a breath: a
  little song each, then a good long rest, so the night gets its quiet back." H1's P.S. kept.
- **Rejected:** a long fixed schedule written into a `Tune` and looped (it would come round again
  within minutes, and hold minutes of notes for a sound that is mostly silence); a scheduler of
  timeouts starting a short run tune each time (timers drift and stop in a hidden tab; the
  lookahead on the context's clock is how every other note is played); the two crickets dealt
  independently, each with its own rests (their rests would interleave into gaps of ten seconds
  or less, so the night would never be quiet for twenty; one rest shared between phrases is what
  holds the test); a random seed per chirp or `Math.random` (the tests need a seed to read);
  seeding from the day (the same chorus every time she stepped out that night); dropping the
  crickets after midnight or in town (a night outdoors with no sound is the flatness V1 was for,
  decision 328, and the Ambience switch is hers); an ebb on the crickets' layer (their rests are
  the ebb); ebbing the bus instead of each layer (every layer would swell and fall together, the
  bed breathing as one); a random phase per ebb (an `OscillatorNode` starts at zero; a layer
  starts at its middle and rises, which is as good as any).

## 335. Smoke split by area, run whole in its old order, and the gallery paged (2026-10-19, 1.1's T1)

_Session T1 of the 1.1 plan, lane T (decision 328). No save change; nothing she sees changes but
the gallery's foot. Personal touches parked (decision 177): nothing was asked._

- **`scripts/smoke.mjs` (7,800 lines) is `scripts/smoke/`**: `run.mjs` (the browser launch with
  `CHROMIUM_PATH`, the arguments, the whole run's order, the summary and exit code), `lib.mjs`
  (the constants, `check` and its results, the shared page, the cranked waits, the real taps,
  the sheet frame, the faked cloud) and a file per area exporting its `sections`: `boot`,
  `firstDay`, `town`, `look`, `hud`, `feel`, `sound`, `cloud`, `projects`, `farm`, `shops`,
  `home`, `neighbours`, `critters`, `pets`, `fair`, `places`, `seasons`, `gallery`. **Every
  top-level declaration was moved whole**, checked word for word (whitespace aside) by a script
  in the session, the only edits `export`, `setPage(p)` for `page = p` (an imported binding
  can't be assigned; `firstDay` and `cloud` swap in another phone's page) and one more `../` on
  the type imports. Section names are unchanged, so `.smoke/*.png` are too, but the gallery's.
  622 checks before and after, all passing.
- **The grouping is by what a section tests, not by where it sat in the file**: the old order
  interleaves areas (a farm section after the fair, a home section after the shops). A helper
  used by one area lives in that area's file (`tapCard` in `farm.mjs`, `toTheFair` in
  `seasons.mjs`), one used by two or more in `lib.mjs`. `look` (the closet and salon) and `feel`
  (V1's lane E: effects, verbs, what moves, taps) are areas of their own because they fit none
  of the others; `notes` is in `boot` (it's part of opening the game), `safe` in `cloud`.
- **A whole run keeps the old order** (`ORDER` in `run.mjs`, the old `SECTIONS` list's): the
  sections share one page and one town, and a section may lean on what one before it left (her
  Candy, what's in her chest, the day). **Rejected:** running area by area in file order (it
  would change what each section starts from, so the 622 would no longer be the same checks);
  the order in each area file alone (a whole run needs one order across files). So a new section
  goes in its area's list and in `ORDER`; `run.mjs` refuses to start if the two disagree.
- **`npm run smoke -- town fair`** runs those areas' sections in `ORDER`, after `boot` as always;
  a name that is no area's but a section's runs that section (`-- edges`); `--section=a,b` still
  names sections only (so `--section=home` is the one section where `home` is the area);
  `-- --list` lists the areas and their sections without starting a browser. Each section is
  announced (`--- farm: plots`) so a log says where a check came from. **The old path is gone**,
  not a shim: `package.json` is how it's run, and every live mention is updated.
- **Every area passes run alone**, which three didn't at first: a section can lean on one in
  another area before it (the bag's first slot is `gather`'s wood; Scarah is walked up to once
  `booAcres` has been; Agatha's letter's toast stands in front of the woods' in `zones` until a
  reload, `save`'s, sends it off). `NEEDS` in `run.mjs` names each, and a run that picks the one
  without the other brings it along, with a note. **Rejected:** changing the sections to stand
  alone (it changes what the 622 do, which T1 doesn't); moving `bag` into `town` beside `gather`
  (it's the HUD's bag, and the other two have no such neighbour). Alone in the container, an
  area takes 12 s (`look`) to 78 s (`seasons`), most under a minute; `gallery` four and a half
  minutes, picturing its 66 pages.
- **`smoke:offline` stays its own** (`scripts/smoke-offline.mjs`): it drives a production
  preview with a service worker and no signal, against another URL, and shares only `check` and
  the phone's size, a few lines each, its failures annotated as its own; CI runs it before the
  dev server is up. CI is unchanged: `npm run smoke` with no names runs every area
  in the one job.
- **The gallery is paged** (`?gallery&page=n`): a page is `GALLERY_PAGE_ROWS` (50) of the
  catalogue's rows (`pageOf` in `src/sprites/catalogue.ts`; `galleryPage` in
  `src/config/flags.ts` reads the page, a whole number from 1), with "Page n of m" and a Next
  link at its foot; `?gallery` alone is still the whole catalogue. The 3,284 sprites are 66
  pages, the tallest about 18,000 CSS pixels against the whole's 438,914, which CI's Chromium
  wouldn't picture in one (decision 296's note). **Rejected:** 100 rows a page (pages ran to
  36,000 pixels, as uneven as the art is: the buildings and the doll's rows are tall); pages by
  height rather than rows (the plan asked for a fixed number, and a page then moves when a
  sprite above it is redrawn); `?gallery=n` (the plan's `&page=` reads as what it is). Smoke's
  `gallery` counts the whole, then follows the Next links from page 1, picturing each whole as
  `.smoke/gallery-<n>.png` (the fallback to the whole's top is gone); its one check now also
  holds the pages' sprites to the whole's count and every page pictured.
- Rob Boo's section's comment, which had stood above `jobs` since P4 put that one in, is above
  `robBoo` again.

## 340. Arriving at a prop is a table by prop id, `MapZone`'s overlays a list, and pets walk pulled paths (2026-10-19, 1.1's W1)

_Session W1 of the 1.1 plan, lane W (decision 328), "Where it hurts" 5, 6 and 17. No save
change; nothing she sees changes but the pets' walk. Personal touches parked (decision 177):
nothing was asked._

- **The tests came first, from the old code.** `tests/world/arrivingAtProps.test.ts` walks her
  up to every kind of prop (two of each) in every place outdoors, on 26 September at noon and on
  a festival evening (30 October, 7pm) with every project built in town, the castle hill and
  Whisperwood, and snapshots every moment each arrival gave; `tests/world/overlays.test.ts`
  hashes `canWalk` and `propAt` over every tile of every place (and a ring outside) for a new
  town, one with every project built and each of the five lived-in saves, on four days (an
  ordinary Saturday, a film night, Christmas Eve with the square's tree and the pond frozen, a
  day in May). Both snapshots were written on `v1.1-dev`'s code and committed before the
  refactor; neither changed after. **Rejected:** computing old and new side by side in one test
  (it means keeping the old code alive in the tree until the end); a hand-written table of
  expected moments (it would hold what the session believed, not what the code did).
- **Arriving at a prop is `PropArrivals`** (`src/world/arrivals.ts`): a partial record by
  `PropId` of `OnArrival` rows, each `({ prop, here, arrived, place }) => WorldEvent[] | null`,
  the moments after her arrival, or null to let the prop go on (a goose or a mound indoors, as
  the chain's `&& outdoors` did). **Each row is given by the area that makes the service doing
  it**, returned as `arrivals` beside its services: `making` the honesty stall's tin, `passive`
  the porch pots (the `Porch` keeper, from `Shared`), the candy tree and a sapling, `festivals`
  the pumpkin patch and the geese (who's whose read from `place.map`), `catching` the mound,
  `homeServices` the built bandstand; the constructor joins them with `arrivalsOf`, which throws
  on a prop two areas both claim. **Keyed by id, not by predicate**: every row of the chain
  asked one prop's id, so no predicate was needed; a kind of prop that wants one can be a row
  per id. **The order kept is the chain's shape, not the rows'**: no two rows ever share a prop,
  so the order among them was never observable; what is ordered (her facing, a seat, a
  signpost's place, then the table, then a door or way out with the knock first, then gathering
  and, on open ground, what lies there and the stray) stays in `World.arriveOn`. **Rejected:** a
  list of `{ matches, handle }` in the chain's order (it keeps an order that means nothing and
  costs a scan per arrival); rows registered on `WorldContext` as services are made (a mutable
  registry any service could add to at any time, where a returned table is seen whole in the
  constructor); moving the door and gathering into the table (they aren't keyed by prop: a way
  out is open ground, and gathering reads the place's yields for any prop or none).
- **The mound's two owners are one row**, in `catching`: today's fossil mound (`Fossils.isToday`)
  first, else the buried keys' `Digging`. So **`Digging` is made in `catching` now**, not in the
  constructor after `going`; it listens for nothing and reads nothing at construction, so moving
  it earlier changes no order anything is heard in (decision 218's rule). **Rejected:** a row in
  the constructor reaching both (the one row with no area); `Fossils` taking `Digging` (it would
  make one service the other's front).
- **`MapZone`'s overlays are one list of `Overlay`s** (`src/world/zones/Overlay.ts`: an optional
  `propAt(tx, ty)` and `blocks(tx, ty)`), held in `propAt`'s order: the lots, the decorations,
  the sites, the stalls (the pop-up, then the cart), a shut gate, today's mound, the farm's built
  rows and her yard. `Lots`, `Decorations`, `Sites`, `Stalls`, `Mounds` and `Yard` implement it
  (`Sites.blocks` is its props or a built planter); the gates and the farm's rows, which were
  `MapZone`'s own fields, are classes of their own (`zones/Gates.ts`, `zones/Plots.ts`), and
  `MapZone.shutGates`, `isBuiltPlot` and `doorAt` ask them. `canWalk` is the map (or the frozen
  pond) and no overlay blocking; `propAt` the first overlay's prop, else the map's. **The list is
  `propAt`'s order** because only `propAt`'s answers depend on order (where two overlap, the
  first wins); `canWalk` is an and of pure checks, so its old order, which differed, never showed.
  **`propAt` optional**: the yard and the farm's rows only stand in the way (a yard piece is
  walked up to through `Yard.pieceAt`, as before), and a stub returning undefined would say they
  had props. **`MapZone`'s constructor keeps its arguments** (the zone test builds one), and an
  overlay that a place doesn't have (no lots, no sites, no gates, no kept rows) is left out of its
  list, as the `?.` chain skipped it. **Rejected:** overlays passed in as a list by `places`
  (render reads `zone.lots`, `zone.stalls`, `zone.sites` and the rest by name, so `MapZone` would
  keep both); one `Overlay` per prop (a list of hundreds to scan, where each overlay finds its own).
- **Measured** (architecture.md's "1.1's W1"): 400 A\* paths across town, 722,889 `canWalk`
  calls, three runs each alternating: 958–1,023 ms on `v1.1-dev`, 984–1,072 ms on W1; `canWalk`
  alone about 1 µs a call both ways. `npm run perf`'s seven scenes within each other's spread.
  Found on the way and left alone (a refactor changes nothing): most of that microsecond is
  `Decorations` and `Mounds` working out the day key on every call, and the pond's ice asking the
  decorations again; keeping the day by the minute, as `Stalls` does, is the first thing to try
  if paths ever show in `?perf` ("Where it hurts" 6's note).
- **Pets walk a path pulled taut** (`Pet.walk`): the A\* path, from where the pet is with its
  own tile's middle first, through `stringPull` against her `BODY_RADIUS` (7/16 of a tile,
  exported from `Movement.ts`), so it heads straight for the farthest point it can reach in a
  clear line and turns only at corners, as she and her neighbours do. Its path is world points;
  settling onto its tile is the tile's middle, and Wybie's zoomies lap stays the ring of tiles
  round her, unpulled (a lap is the point of it). The first point is kept even when it is where
  the pet stands, so a walk to its own tile ends exactly as before (a zero step, then `stand`).
  Where a pet goes (`systems/pets.ts`) is untouched. `tests/world/petPaths.test.ts`: a pet's walk
  across an open room lies on the straight line from its tile's middle to the goal's (it fails
  on the old code), and it still goes round a pillar. **Rejected:** a smaller radius for the
  pets (they're smaller, but the plan asked for her walk, and the same body never brushes a
  corner); pulling the zoomies.
- **Smoke's screenshots:** 622/622 on `v1.1-dev` and on W1. Smoke's pictures aren't reproducible
  run to run (the real clock deals the light, clouds, critters and walks), so `v1.1-dev` and W1
  were each run twice, the second runs side by side: 196 of 298 pictures differed between
  `v1.1-dev`'s own two runs and 218 between W1's; of the 79 that came out the same in both runs
  of both, every one is byte-for-byte the same on W1 as on `v1.1-dev`. None differs between the
  branches that doesn't differ between two runs of the same code. The pets' screenshots are among
  the unsteady ones, so their new walk can't be told from a picture; the test says it.
- **The lived-in fixtures pass unchanged**; the suite is 2,640 tests in 223 files, W1's three
  new files 18 of them; `smoke:offline` 10/10.

## 336. The suite made quick: plain tests in Node sharing their modules, the HUD's in jsdom (2026-10-19, 1.1's T2)

_Session T2 of the 1.1 plan, lane T (decision 328). No save change; nothing she sees changes,
and nothing in `src/` does. Personal touches parked (decision 177): nothing was asked._

- **Measured first.** In a quiet container (two CPUs, so vitest's default of one worker, CPUs
  less one) the suite was **346 s** wall and 442 s of CPU, 2,622 tests (2,621 passing, one
  skipped) in 220 files. Summed over the files: setting up jsdom 147 s (0.67 s a file, every
  file), importing the game 52 s (each file afresh), the setup file 10 s, and the tests
  themselves 104 s; the rest is vitest's own. **Two thirds was per file, not per test.** Under
  another session's smoke the same suite took 490 s to 1,079 s, and one of petsGrow's cases
  timed out at vitest's 5 s.
- **The plan's suspects weren't the cost.** The simulated years already run once a file at
  module level (`rarity`'s `YEARS` and `DIGS`, 2.5 s with its import), `weeksDiffer` and
  `rareEvents` are pure deals under a second, and `livedIn` opens each fixture once. Building a
  world through `harness()` is about 50 ms (the eight maps parsed, habitats found, the rooms'
  reachability; honest work, nothing a test seam could skip, and `src/render/` is never
  touched), some 540 times. **A world test is slow by the step**: 0.5 ms a step quiet and up to
  1.8 ms loaded, most of it `happeningsAt` (`systems/happenings.ts`) filtering every happening
  row for every neighbour on every step, through `whereabouts` (`systems/schedules.ts`). That's
  the game's code, not the tests', so it's logged in "Where it hurts" 2 for a session that may
  change `src/systems/`.
- **Two vitest projects** (`vitest.config.ts`): **`dom`**, `tests/hud/**` and five named files
  that make elements, fire DOM events or spy on a canvas (`audio/heard`, `errorNotes`,
  `render/ground`, `render/transition`, `wiring/perf`), each file in a fresh jsdom as before;
  and **`node`**, the other 193 files, in plain Node (decision 9: nothing but `render/` knows
  it's drawing) with **`isolate: false`**, so a worker imports the game once and its files share
  the modules. The list was found by running the whole suite in Node: the 22 files that failed
  did so on `document`, `window` or `HTMLCanvasElement` being undefined (and three slow world
  cases on the 5 s, the machine being loaded). All of `tests/hud/` stays in jsdom, six of its
  files that would pass in Node too, so the rule is a directory and a short list. Nothing in
  `src/` outside the HUD and the view branches on whether there's a DOM (the one `typeof` guard
  is `crypto` in `cloudSeal.ts`, which Node has).
- **What a file must find as a fresh one did is put back in `tests/setup.ts`**, which runs
  before every file: the three things a world tells the rules from outside as it's made
  (`knowFairground`, `knowBandstand`, `knowMayor`), every module-level `let` in `src/` set from
  outside. Without it two files failed (`systems/holidays`' party round the well and
  `systems/venues`, both finding the fairground open from a file before); with it the node
  project passes with its files shuffled under three seeds (`--sequence.shuffle.files`, seeds
  11, 222 and 3333). The other module-level state is caches keyed by everything they read
  (`happensOn`'s day, `visitsOn`'s day and mayor, `decorOn`'s day, the sprite caches), and no
  test changes a data row or mocks a module.
- **`finale.test.ts`'s flaky timeout**: settling the town on Halloween is thousands of steps
  (until nobody at the fairground has moved for 1,500), each paying for `happeningsAt` as above,
  1 to 3 s a case in the container. The cause is in `src/systems/`, so its three describes that
  settle the town take a stated `SETTLING` timeout of 30 s with a comment saying why.
- **After**: **121 s** wall in the same quiet container (35% of before) and 141 s of CPU (32%):
  jsdom 17 s (27 files), imports 16 s, the tests 81 s. The same 2,622 tests, the same
  assertions, none removed. With W1 merged in (PR #206: 2,640 tests in 223 files) it's 125 s.
  CI before (four runs on 2026-10-19, the last W1's merge): Node 25's `npm run test` 84 s, 86 s,
  153 s and 161 s; Node 22's `npm run coverage` 168 s, 209 s, 253 s and 258 s. After (PR #207's run): Node 25's
  test step 37 s, Node 22's coverage 164 s, most of which is now Istanbul instrumenting the game
  (its transform alone is over a minute), which the projects don't change.
- **The slowest files, before → after** (seconds, file total): `sprites/doll` 10.3 → 10.0,
  `world/finale` 7.2 → 7.4, `world/petsGrow` 7.0 → 3.8, `audio/audio` 6.0 → 4.8,
  `sprites/catalogue` 5.9 → 4.7, `world/travel` 5.6 → 3.6, `world/fishing` 4.7 → 2.6,
  `world/villagers` 4.1 → 2.9, `sprites/seasons` 4.1 → 1.2, `render/lawn` 3.7 → 2.1,
  `systems/critters` 3.5 → 2.7, `world/interiors` 3.5 → 2.2, `data/dialogue` 3.5 → 2.5,
  `sprites/villagers` 3.3 → 2.0, `world/holidays` 3.1 → 1.9, `world/neighbourLife` 3.1 → 1.7,
  `world/mysteryChain` 2.7 → 1.1, `world/pets` 2.7 → 1.2, `systems/rarity` 2.5 → 1.8,
  `sprites/frames` 2.4 → 0.3. What's left is the tests' own work: the doll drawn in every piece,
  facing and frame, and the town stepped.
- **Tried and dropped**: the `threads` pool (119 s against forks' 121 s, no gain; forks, the
  default, kept); more workers in the container (two lanes run in it at once, so a second
  worker races the other session's suite, and CI's four CPUs already get three); a world shared
  across a describe's cases (nearly every world case steps or changes the town, building one is
  50 ms, and the one pair that could share in `finale` has a case that crowns; a rule that saves
  nothing wasn't added to CLAUDE.md); `isolate: false` for the `dom` project too (the HUD keeps
  module state: the open sheets' count, remembered tabs and filters, the injected styles);
  `@vitest-environment` comments file by file (one list in the config reads better, and
  `tests/hud/` is the rule); happy-dom (a different DOM is a different test); memoising
  `happeningsAt` (it's `src/`, and W1's lane is in `src/systems/` as T2 runs).

## 341. Her rooms a keeper of their own, `Rooms`, and a planter's bed that knows its room (2026-10-19, 1.1's W2)

_Session W2 of the 1.1 plan, lane W (decision 328), "Where it hurts" 10 and 11. **Save v55.**
Nothing she sees changes but that a planter may now stand in the back room, its bed its own.
Personal touches parked (decision 177): nothing was asked._

- **`Rooms` (`src/world/Rooms.ts`) keeps her rooms**: each room's pieces, its paper, floor and
  size, `here` (the one she's in, which every read of "the room" reads), building a room and
  growing the front one, and the decorating moves (`pieceAt`, `move`, `turn`, `takeOut`,
  `putAway`, `showIn`…). **What's on show and what stands on what stay with the pieces**: both
  are fields of a `Placed` (`shows`, `on`), so they are the room's, not a fifth thing beside it;
  `onShow` and `everyPiece` count across rooms there. **`Home` keeps what the rooms share**: the
  storage chest's two lists (pieces and her things, H1) and the papers and floors she owns, with
  its rooms as `home.rooms`. `Rooms` takes the chest as `Yard` does (`RoomsChest`: `store`,
  `unstore`, `keep`; and `Owned`, the papers and floors), so neither owns one and nothing is ever
  lost. `Rooms` is `Decorable`, as `Yard` is, and `Decorator` works on `home.rooms` or the yard;
  `HomeZone` reads `home.rooms`; `Yard` still `implements Overlay` (W1) and is untouched.
  **`Home` still answers every read of the room she's in** (`home.placed`, `home.room`,
  `home.pieceAt`, `home.move`…, twenty-seven one-liners forwarding to `Rooms`), because
  `src/render/` (lane A's while W2 ran), the sheets, `wiring/apis.ts` and the tests read them,
  and the plan asked for the tests unchanged. **The save's shape for rooms is unchanged**
  (`home.rooms`, `here` and the chest as v39–v54 wrote them): only the keeper moved.
  **Rejected:** naming the keeper `Room` (that's the room's shape in `data/home.ts`, imported by
  the views and sprites; renaming it is lane A's files); a `Room` class per room with `Rooms`
  holding them (one room's state is four fields and every rule needs the room she's in, so a
  class per room would be a second set of forwarders); `Home extends Rooms` (the chest isn't a
  kind of room); pointing every reader at `home.rooms` now and dropping the forwarders (it moves
  `src/render/` and a few hundred calls in the tests for no change she sees; noted for later in
  "Where it hurts" 11).
- **A planter's bed knows its room.** A `Plot` at home has a `room` (`Plot.room`, saved on its
  `SavedBed` and `SavedSprinkler` from v55), and the farm keeps a bed at home by place, room and
  tile (`slotOf`: `bed:home:<room>:<tx>,<ty>`), so a planter on the same tile of each room is a
  bed of its own; `FarmLand.planters` is asked by room, and `FarmLand.here` says which room she's
  in. **A plot at home with no room is in the room she's in**, as everything that reads "the
  room" is: that's how `HomeView` asks after the crop in each planter it draws, and how a tap
  makes a bed, so `src/render/` didn't change; `bedsIn('home')` is the room she's in, and the bed
  her card is about is pinned to its room (`Farm.pin`) so it can't drift. **A saved bed at home
  with no room is the front room's**, where every planter stood before (and is what step 54
  writes). **The bed's own name, `bedKey`, is unchanged** (`bed:home:<tx>,<ty>` in every room):
  it deals the harvest (`plantingSeed`) and the rare look (`plantingIsRare`), so a front-room
  planter's pumpkin is the size it was going to be, as decision 165 kept the town's keys; two
  rooms' planters on the same tile share a deal, which nobody could tell. A sprinkler waters only
  its own room's beds; the decorator's `moved` signal says the room (`moved.room`: the room she
  decorates, or for a new room's doorway the room it's built through), so `Garden` moves or
  uproots the right bed. `World.tendBed` won't walk to a bed in another room. The greenhouse's
  raised beds (`INTERIORS.greenhouse`, decision 242) were keyed by their room's zone already and
  are untouched, as are `rowsOf` and `plotPlace` (outdoor rows, no rooms).
  **Rejected:** `home:<room>` as the place (a `ZoneId` that isn't a zone, in every `'home'` check
  of the pets, guests, music and views); the room in `bedKey` itself (every front-room planter's
  crop would be dealt afresh, a change she could see at harvest); every plot at home needing a
  room (the view's one line in `HomeView.ts` would have to change, in lane A's files, for what
  the room she's in already says); requiring `room` on a v55 bed at home in `isSaveState` (a save
  set aside over a missing field the farm can read as the front room's is too dear; a `room`
  that's there must be a string).
- **The front room's refusal is lifted**: `refusesHere` on `Rooms` is always null (it stays on
  `Decorable` for the yard's `indoors`), `Refusal` loses `frontRoom` and its line in
  `hud/messages.ts`, and a saved planter in the back room stands where it was rather than going
  in the chest. `tests/world/rooms.test.ts`'s "keeps her planters in the front room" became
  "lets a planter stand in the back room too", the one test that changed what it holds; two new
  ones play a planter on the same tile of each room through a save, a move and putting away.
- **Save v55** (the last commit, after merging `v1.1-dev`): step 54 writes `room: 'main'` on
  every bed and sprinkler at home, and nothing else; `isSaveState` checks a bed's and a
  sprinkler's `room` is a string where there is one. No fixture was added: the shape changed
  only by the key, and no lived-in fixture has a planter out, so `livedIn.test.ts` gains a case
  built from 1.0's fixture by code (a planter in its front room, a crop growing and a sprinkler
  in it, saved as v54 wrote them), which comes through in the front room with its crop, its
  watering and nothing given back.
- **Measured** (architecture.md's "1.1's W2"): `npm run perf` at Close, 21:30, four runs each
  alternating with `v1.1-dev`, each served from its own copy: every scene's draw and update
  within the other's spread (Home's update 0.83–1.44 ms on W2 against 0.87–1.47, the back room's
  1.12–1.76 against 1.34–1.79), the spread the container's, shared with lane A's session.
- **Checked**: the suite unchanged but for the one test above and the new ones (W1's `overlays`
  and `arrivingAtProps` snapshots pass without `-u`, the lived-in fixtures unchanged); smoke
  622/622 after each commit (its cloud check's known chance match once, passing on the rerun);
  `smoke:offline` 10/10.

## 350. The square in flagstones round the well's setts, a tile narrower, two benches on it, and the cobbles worn down the middle (2026-10-19, 1.1's A1)

_Session A1 of the 1.1 plan, lane A (decision 328), for V1's review's art note "The lavender
cobble still carries the town". No save change. Personal touches parked (decision 177): the
stone, the benches' places and the worn middle are the warmest default; nothing was asked._

- **The square is flagstones** (a new ground, `flagstones`, `_` in the town's map): random slabs
  two to four eight-pixel units a side, fitted together across a 256-pixel repeat (the first of a
  shuffle of shapes that fits each gap), each a joint along its foot and right, lit along its top
  and left, its face one of three close stones with a pit or a hairline crack here and there, in
  a warm sandstone grey (`stone` a third of the way to `creamShade`) apart from the cobbles'
  lavender. They're **laid on the world's grid**: a piece is drawn for where its tile sits in an
  eight-tile repeat (`laid` on its `TERRAIN_ART` row), so slabs run over the seams and the square
  is one floor, not a grid of tiles. Wherever the square stops, at the lawn or the cobbles, it
  stops at a kerb: a dark lip, kerbstones sixteen pixels long lit along their top, a joint inside
  (the town's one built edge; the cobbles and tracks keep L2's thinning).
- **The well stands on setts** (`setts`, the well's `W` is on them), and **the flagstones lay a
  ring of setts a tile out round it themselves**, from which of their neighbours are setts
  (`ownMask`'s upper byte), so the ring rounds off at its corners and is a ring, not a frame of
  tiles: courses six pixels deep that run round the footprint, setts eight long, each course set
  half a sett on, inside their own kerb, in a darker plum stone so the well sits in it. Under the
  well the courses run on inward. The leaves blown up against the well lie on the ring.
- **The square is a tile narrower each side**: cols 15–24, rows 18–26, a plain 10×9 rectangle (it
  was 12 wide with notched corners where the lanterns stood); the four lanterns stay where they
  were, now on the lawn at its corners, so the garlands hang as before. Every spot, set piece,
  lot, snack and dig spot, the bandstand's site and the town hall's lot are where they were; the
  ones on the two columns given back to the lawn (`squareCorner`, two of the Halloween party's
  pumpkins, the heart arch's end) stand on grass now.
- **Two benches on its north edge** (`[`, a bench on flagstones; `j` is a bench on grass), at
  17–18 and 21–22 on row 18, either side of the way in from the high street, facing the well. A
  bench beside a neighbour's stop sits them (`seatBeside`, V1's E3): the east one is above
  `squareNorth`, Rufus's flower stop, and his two stops there say `sits: false`, so he stands at
  his buckets as before (`tests/world/neighbourLife.test.ts` unchanged). Nowhere else on the
  square was clear: the finale's pumpkins and chili, the decorations, the pop-up's lot and the
  spots fill its edges, a south bench at 16–17 stood in the line from the high street to the
  avenue (smoke's walk south turned round it), and the east half's free tiles are all beside a
  spot. With the bench by the noticeboard, three benches look onto the square from the north.
- **The cobbles are worn smooth down the middle** (`path` in `sprites/terrain.ts`), from the same
  field that thins them into the lawn: from 11 pixels in to 21 a cobble is worn by chance, past
  21 always, **a whole stone at a time** (by where its middle is; the mortar by pixel, dust in the
  joints), paler, warmer and barely shaded. A road two tiles wide has a worn line down its middle,
  a narrow path a little, a crossing all over. **The fairground's paths keep their cobbles and
  get the worn middle too**: its avenues read as trodden, and the square before the stage, where
  the crowds stand, worn all over.
- **Paving runs on into itself**: cobbles, flagstones and setts continue each other (`PAVED` in
  `continues`), so neither the cobbles' thinning nor a drift of snow comes between them.
- **The seasons**: moss in the paving's joints in spring and summer and frost in winter (palette
  swaps in `GROUND_SHIFTS`), and snow drifted onto the square from the lawn and flecked across it
  in winter, as on the tracks (`DUSTED`). Puddles lie on the flagstones in the rain; her
  footsteps on them sound as on the cobbles (one line in `audio/ambience.ts`'s `groundOf`).
- **Measured, the commonest colour (L2's measure)**: the town's is still the lawn's mid green,
  15.7% → 15.8% (the lawn grew by the two columns); the cobble's lavender, third at 10.3%, is
  6.2% and fourth, and the cobble's five colours together 20.5% → 11.4%. The fairground 22.5%
  (the lawn) unchanged, its cobble 9.9% → 5.4%. Every season the same way (winter's commonest is
  the snow, 15.4% → 15.6%).
- **Measured, the bake**: the town has 769 distinct ground pieces against 696 (the flagstones'
  64 places in their repeat). `edges`, which every ground piece asks for, made a closure and
  three tables a pixel, which made the square's pieces dear; it hoists the tables and hands
  every whole tile one shared field now, and every place, its winter and every ground piece draw
  pixel for pixel as before. The town's ground baked whole in Node: 805–887 ms of CPU before,
  777–863 after. `npm run perf` within the spread everywhere, the heap half a megabyte up
  (`docs/architecture.md`).
- **Looked at**: `npm run sprite -- 'place:town' 'place:fairground' 'season:*:town'`, the
  ground sample (which shows flagstones round setts meeting the cobbles now), and the square at
  phone size at Close and Far, upright and on its side, at noon and 21:30, in October, January,
  April and July. Smoke's `town`, `seasons` and `neighbours` pass alone and the whole run before
  each push.
- **Held by** `tests/data/maps.test.ts` (the square flagstones round the well's setts and nothing
  else in town, benches on it that seat her), `tests/sprites/terrain.test.ts` (paving runs on
  into itself and nothing else; the kerb by the cobbles and none by the setts; the ring a tile
  out and round at a corner; slabs over the seams; the cobbles worn in the middle and never at
  the edge), `tests/render/light.test.ts` (puddles on the cobbles or the flagstones), and W1's
  snapshots, re-taken for exactly the benches' four tiles (`overlays`: those tiles now solid and
  a bench, compared tile by tile against the old map; `arrivingAtProps`: the bench on the square
  is the second bench its sample meets).

**Rejected:** the setts as a ground of their own in a ring of tiles round the well (a frame of
tiles reads as a frame; the ring is laid from the well's footprint, and costs no character) or a
decal (decals are a tile each, and a ring needs its corners); flagstones in running courses (they
read as a brick wall); a stone paler than the cobbles (it made the square the brightest thing in
town, which is the note's complaint); flagstones in a tile's own pattern (the grid of tiles shows
in the joints); worn pixels dithered across the stones (a checker on every stone at the band's
edge); keeping every field (6–10 MB of heap); a bench above `squareNorth` sitting Rufus down at
his flowers (his stop is his stall); benches on the square's south edge or its east half (each
in a walking line, a set piece's tile or beside a spot); new planter props (the benches and
the shrink were enough, and a new prop wants seasons of its own); the square left 12 wide (the
notched corners where the lanterns stood read as a cross, not a square).

## 351. The woods' edges stepping in and out, three more trees, the lawns, the castle garden's four beds, and a snowball at the noticeboard (2026-10-19, 1.1's A2)

_Session A2 of the 1.1 plan, lane A (decision 328), for V1's review's art notes "Woods are walls
of one crown", "Big empty lawns" and "The castle garden's beds are the same rectangle", and 1.0.1's
pumpkin left orange in winter (decision 327). No save change. Personal touches parked (decision
177): every shape and place is the warmest default; nothing was asked._

- **Three more trees** (`sprites/treeForms.ts`, after L2's conifer, dead tree and birch): a **tall
  thin poplar** (a column of leafy clumps from a rounded point, widest a little below the middle),
  a **leaning tree** (its trunk bowed over to the left from its foot, a lopsided crown out over
  the grass and one bough back to the right under a little crown of its own) and an **old broken
  tree** (a stout trunk snapped off in splinters, its break pale heartwood with a ring, a round
  hollow, two shelves of fungus, and one bough still in leaf). Each is the tree's 96×120, in its
  keys and lit as one mass by `paintCrown`, so each takes the three leaf colours and every
  season's swap as the others do; the heartwood (`x`, `X` in `leaves()`, with the fungus `f`,
  `F`) is capped with snow in winter (`BREAK_SNOW` in `sprites/seasons.ts`). **The tree's forms
  are dealt from nine** by `formOf`, so every tree in every place is dealt again: round crowns go
  from half of the trees to a third, and the town's trees change shape too (their colours, which
  `variantOf` deals, don't).
- **The woods' edges step in and out.** Whisperwood, Lantern Shore and the castle hill had a
  hedge all round with the lawn running up to it and trees in rows behind. Now trees stand in
  the hedge itself (30 tiles across the three places), a few step in a tile onto the lawn, and a
  rock or a stump sits in a gap here and there (7), so no side runs eight tiles without something
  standing in its edge or the line inside it. A tree in the edge shows its crown half off the
  map, so the wood reads as going on past it. The hidden clearing's two dirt tiles at its top
  edge, a dead-end path she could walk onto the edge by, are two trees now.
- **The lawns.** The clearing's middle: a meadow patch east of the toadstool ring (rows 9–10),
  long grass in its south-west corner, a log and a rock. The fairground's south-east: a meadow by
  the pumpkin field's east end, a log, a rock, a clump of toadstools and a bush. None is on a
  spot, a dig spot, a set piece or a project's site; no bench or log stands beside a stop, so no
  one is newly sat down (`seatBeside`); the clearing and the fairground's south-east have no
  stops there.
- **The castle garden's four beds** are the milkweed in the map, so their shapes are the map's:
  **a cross** (west, by the castle), **a corner** (east, hugging the path to the wedding arch),
  **a long ribbon** (west, below the cross-path) and **a horseshoe** round a little nook of lawn
  above the east bench (`sprites/flowerBeds.ts` rounds a bed wherever it ends, so a shape is just
  where its tiles are). The roses, benches and hedges stay where they were. The R4 project's
  castle garden (its posts, frames and two raised beds either side of the seat) is a different
  corner and is left as it was: a matched pair flanking a seat is meant to match.
- **The noticeboard's little pumpkin is a snowball in winter**, packed into a pumpkin's shape as
  the jack-o'-lanterns are snow lanterns, its lobes creased in shade, a holly sprig and a berry
  for a stem. It's in `RESHAPED` for winter beside the jack-o'-lanterns (`NOTICEBOARD_WINTER`),
  and since the board's art changes with what's pinned up, `noticeboardLook(open, poster, winter)`
  draws it for every look, with the snow's own tones in `NOTICEBOARD_WINTER_PALETTE` (the
  pumpkin's keys are the poster's too, so a palette swap would have whitened the poster).
  `OutdoorView`'s board passes the season it's drawing.
- **Measured.** The props baked per place (distinct looks over each map, any season): the town
  67 → 68 (its trees 8 → 9 looks), Whisperwood 33 → 42 (trees 18 → 27), Lantern Shore 29 → 35
  (18 → 24), the castle hill 31 → 40 (17 → 26), the clearing 27 → 34 (18 → 24), the fairground 32
  → 37, Boo Acres 42 → 43: each baked once, as before. `npm run perf` twice each way (draw mean
  in ms, at 21:30, 4× throttled): town 43.5, 37.5 before and 33.9, 40.2 after; Whisperwood 29.4,
  29.9 and 29.4, 29.6; the fairground 25.0, 22.7 and 21.6, 26.5; every other scene within the
  same spread; the heap 29.5–32.6 MB before and 29.6–32.4 MB after.
- **Looked at**: `npm run sprite -- 'place:*'` and `'season:*:<place>'` for the five places, the
  tree forms at 4×, the noticeboard in autumn and winter, and the woods and the castle garden at
  phone size, Close and Far, upright and on its side, at noon and 21:30. Smoke whole (622 checks)
  and `smoke:offline` pass.
- **Held by** `tests/data/maps.test.ts` ("the places' edges": every place outdoors closed in but
  for its ways out, which only the town was held to; Whisperwood's, the shore's and the castle
  hill's sides never eight tiles without something standing in their edge or the line inside it,
  and some of it in the edge itself, the castle hill's top being its castle), `tests/sprites/
treeForms.test.ts` (nine shapes, each its own in every colour), `tests/sprites/seasons.test.ts`
  (the break snowed in winter only; the board's pumpkin a snowball in winter whatever is pinned
  up, the board above it unchanged), and W1's snapshots, re-taken for exactly the tiles changed:
  every tile's answer in every place, for a new town, every project built and 1.0's lived-in
  save on the four days, compared against the old code's, differed only on the 106 tiles this
  session put a prop on (`overlays`), and `arrivingAtProps` meets the new props first in its
  sample of two of each kind (a tree in the edge, the stumps and rocks in gaps, the lawns' log,
  rock and toadstools), each doing what its kind does.

**Rejected:** a prop of its own for an edge tree (it would be shaken for nothing, belong to no
critter's habitat and need a row in every system that knows trees; the tree's forms are dealt by
tile, so the edge's are among them); picking the edge's forms by where the edge is (`lookOf` knows
a tile, not a map, and `parseMap` is the world's); keeping the old six forms where they stood and
dealing the new three only to some trees (a third of the woods' trees still came out round and
teal; dealing all nine is simpler and the town gains from it too); a fourth leaf colour to dilute
the teal (a new colouring wants a palette in every season, and the shapes were the note); trees on
the very top row of every place (in Whisperwood and the castle hill the second row shows the crown
over the hedge, where the top row shows a trunk with its crown off the map); rounding the cross
bed's inner corners (a concave fillet needs the diagonal neighbours in `flowerBeds.ts` and the
town's beds have none; the cross reads as a formal bed); a different picture for the project's
two raised beds; a palette swap for the board's pumpkin; a small snowman (a new shape with no
pumpkin to keep, where the lanterns kept theirs).

## 342. `Talk` out of `Neighbourhood`, the Apis by area, `main.ts` slimmed, the areas' order named once, and the legend's note (2026-10-19, 1.1's W3)

_Session W3 of the 1.1 plan, lane W's last (decision 328), "Where it hurts" 12, 13 and 15. **No
save change**; nothing she sees changes. Personal touches parked (decision 177): nothing was
asked._

- **`Talk` (`src/world/services/Talk.ts`) is the talk**: the hello and what they bring up, a
  heart moment or a question and her reply, the faces they say them with, the first lines of a
  call or a visit, gifts, favours, friendship growing (`thank`, `befriend`) and best friends'
  letters. It is made in the `neighbours` area just before `Neighbourhood`, which keeps who's
  where and the walking (`Neighbourhood.ts` 1,102 lines to 652; `Talk.ts` 534) and reads who
  she's talking to from `Talk`, so they wait for her. The wiring, `World` and the areas call
  `world.talk`; **`Neighbourhood` still answers the talk's ten reads** (`talk`, `reply`, `give`,
  `favour`, `doFavour`, `feel`, `feelingOf`, `startTalk`, `endTalk`, `talkingTo`), a line each,
  so `src/render/` (lane A's while W3 ran) and the tests didn't move, as W2 kept `Home`'s. A best
  friend's call now is `callNow` in `systems/calls.ts` (the hearts handed in), read by both
  services, the same rule as before. **Talk actions stay in `wiring/talkActions.ts`**: they are
  the sheet's buttons, worded from `hud/messages.ts`, and the plan's "the talk actions move" read
  as their rules, which are `Talk`'s now. **Rejected:** `Talk` in an area of its own (it reads
  friends, the bag, the wallet and the mailbox as its neighbours do, and the neighbourhood reads
  it, so the same area in that order); `Neighbourhood` making its `Talk` (a service inside a
  service, not in `build.ts`'s list); dropping the ten one-liners now (a few hundred test calls
  and the view, for no change she sees; noted in "Where it hurts" 12).
- **`wiring/apis.ts` by area, a pure move**: each sheet's Api is built in
  `src/wiring/apis/<area>.ts` (`her`, `travel`, `making`, `garden`, `shopping`, `home`,
  `neighbours`, `collecting`, `pets`, `mystery`, `fairground`, `calendar`, `welcome`, matching
  `world/areas/` where they fit), each block moved verbatim; what they share (`ApiWiring`,
  `Waiting`, `seedsIn`, `holdablesIn`, `SheetApis`) is `apis/shared.ts`, and `apis.ts` (766 lines
  to 38) composes them in `sheetApis` as before, so `main.ts` and `moments.ts` import as they
  did. `tests/hud/noEmoji.test.ts` reads the folder too. They still read `home.*` through W2's
  forwarders. **Rejected:** a builder per sheet (forty files of a dozen lines); one `buildApis`
  per area returning an object spread together without the `SheetApis` type (a missing Api would
  surface only in the HUD).
- **`main.ts` is the boot, the loop and the views** (546 lines to 278). Moved as they were, each
  into a function made where it was: the save and the cloud (`keepTown`, `wiring/keeping.ts`: the
  autosave, the page-hide flushes, the cloud's check and its newer town offered past the title),
  Settings' Backup and Sound Apis (`wiring/apis/settings.ts`), going in (`enterer`,
  `wiring/greeting.ts`: the creator, Cody's hello, the backup nudge), touch (`listenForTaps`,
  `wiring/touch.ts`), the music and the fountain's beat (`Music`, `wiring/music.ts`) and the dev
  handles (`exposeForDebugging`, `wiring/debug.ts`). Everything is made in the order it was.
- **The areas' order is named once**: `AREAS` in `src/world/areas/order.ts`, a row a step (the
  constructor's own `everyday` and `forget` too), each with what its services listen for on each
  bus (`signals`, `state`) in the order they start to and why it stands there. `WorldParts` tells
  `options.areaMade` after each step, and `tests/world/areaOrder.test.ts` holds, for the town and
  a bare map, the steps made in `AREAS`' order, each listening for exactly its row in that order
  (spying on both buses' `on`), and nothing sent on either while the world is made, so a service
  made later never misses one; and it reads off the table who hears her cross, a letter opened
  and the bag first, as decision 218 kept them. `firstDay` was never last (it is made third,
  after the passive Candy it reads); only `upNow` is. **Rejected:** each area function declaring
  its own listeners (the plan's first way: the listeners are in the services' constructors, so a
  declaration beside them would be a second list to keep, and the spy reads the real one); a
  test that no area listens for a signal an earlier area sends during construction (nothing is
  sent then at all, which is the stronger thing to hold); sorting the areas from the table
  (`build.ts` hands each area what earlier ones made, so the order is the code's, and the table
  names it).
- **The legend's note**: a comment at `LEGEND` in `src/data/maps.ts` says about a dozen
  characters are left and gives the rule, a prop that stands in one place goes in that place's
  own legend (`FAIR_LEGEND`, `FARM_LEGEND`), never a new shared character. No tile changed.
- **Measured** (architecture.md's "1.1's W3"): `npm run perf` at Close, 21:30, three runs each
  alternating with `v1.1-dev`, each served from its own copy: every scene's draw and update within
  the other's spread (the town's draw 29.2–42.3 ms on W3 against 29.1–42.8, its update 0.96–1.44
  against 0.89–1.46). A talk opened and its buttons worked out (`neighbourhood.talk` and
  `talkActions`, 312 a run) and the step that turns a window (20 a run), timed in Node, 24 runs
  against 27 alternating: a talk's median 0.089 ms (quartiles 0.079–0.098) against 0.085
  (0.077–0.095), a window's turn 3.3 ms (2.86–4.19) against 2.93 (2.59–3.57), an ordinary step
  0.19 against 0.18; within the runs' spread.
- **Checked**: the suite unchanged but for the new order test (W1's snapshots and the lived-in
  fixtures pass without `-u`); smoke 622/622 on W3 and on `v1.1-dev`; `smoke:offline` 10/10.

## 352. The ice drawn on the world's pixels: patches, frost, stones, cracks, a sheen, banks that bend, a melt at the lake, and snow in winter (2026-10-19, 1.1's A3)

_Session A3 of the 1.1 plan, lane A (decision 328), for V1's review's art note "Ice and the creeks
are flat paint". No save change, no map change. Personal touches parked (decision 177): every look
is the warmest default; nothing was asked._

- **The ice is drawn for where it lies** (`src/sprites/ice.ts`, `drawIce`). Every tile of ice is a
  piece of its own, keyed by its place (as L6's bank pieces were), and everything on it is worked
  out on the world's pixels, so it runs on over the seams and never repeats: soft patches of
  frosted, plain and clear ice from a slow noise (two of the bank's wobble turned across each
  other, so its shapes are blobs, not the boxes of one wobble's grid), darker down the middle where
  it's thick over deep water, each tone stepping into the next over a two-pixel band of dither; a
  frost along the bank from none to four pixels wide, coming and going; and a few hairline cracks
  with a lit pixel below and to the right of each, and the odd skate mark, each grown from a seed
  on two tiles in five within two tiles round (a crack wanders, a knot every five to eight pixels
  turning it up to 30°, and sometimes forks), so a crack running out of one tile runs on into the
  next. The town's pond frozen over at the new year is drawn the same way.
- **The banks' soft edge**: L6's field still says where the bank is (where she can skate is still
  the tiles), and on ice it bends further, up to six pixels more either way in long slow bends
  (`meander`), so Lantern Shore's creek, a straight run of tiles, widens and narrows like a creek.
  The bank's face of earth rises smoothly as it turns to the far side rather than switching from a
  sliver to a face; the low banks are a lip of earth with a dark wet line only here and there, not
  a dark line and a white rim all the way round; stones are set in the lip (a pebble in two cells
  of five along it, lit from the top left), reaching onto the grass beside, which takes a piece of
  the ice's own where they do (`LIP`). No clutter rule was needed: the stones are the bank's.
- **The melt where the creek meets the lake** (`meltNear`, `floeAt`): how far each world pixel is
  from open water, from the tiles three round, on a ragged line; within 26 pixels the ice darkens
  as it thins, the sheet cracks along some of its plates' seams (plates nine pixels across on the
  world's grid), and nearer still each plate lets go at its own distance, so the last stretch is
  plates with a dark wet rim along their foot, open water between them in the lake's own depth and
  dither, and a few floes drifting off on the lake's first tiles (the water beside ice draws them
  too). It's a look on the ice tiles that were there. The fountain in the frozen town pond stands
  in tiles that stay water, so it stands in a little hole of open water ringed with plates, which
  was kept.
- **Snow on the ice in winter** (`iceSnow`, laid by `seasonPieces` through `snowOnIce`): drifted
  in over the low banks and a few pixels out onto the ice, at the foot of a face of earth (not
  down it), wind-blown streaks out on it, a few flecks, the near side of each drift in shade;
  never over the stones, the melt, or the lawn past the bank, which has its own snow.
- **The sheen** (`render/life.ts`, `drawSheen` in `drawShimmer`, which `OutdoorView` already
  calls): bands of light every 352 pixels along the diagonal, gliding down to the right at eight
  pixels a second, lighting dashes on every fourth row of the ice's open face (`sheenOf`, worked
  out once per tile in `lifeOf` as `Life.sheen`), a white core in an ice-light band, a pixel at a
  time, so nothing goes back and forth. Not in the rain. The ice's little star glints stay.
- **Measured.** `npm run perf` at Close, 21:30, 4× throttled, two runs each way alternating (draw
  mean in ms): the town 47.6 and 38.4 on `v1.1-dev` against 35.1 and 35.6 on A3, home 19.4, 18.2
  against 17.9, 15.1, the fairground 26.7, 27.5 against 23.4, 28.9, Whisperwood 27.9, 27.3 against
  27.1, 29.2, Boo Acres 21.4, 24.0 against 18.8, 20.4, the yard 36.9, 36.4 against 36.2, 40.8, the
  back room 18.9, 21.2 against 21.7, 17.5; the heap 29.9–33.0 MB both. With the creeks in view
  (walking each one up and down, 600 frames): Lantern Shore 17.5, 22.0 against 21.7, 22.2, 19.6
  at 21:30 and 7.4, 9.1 against 8.7, 9.3, 8.8 at noon, Whisperwood's creek 26.0, 27.3 against
  22.9, 27.7, 25.1 and 9.6, 13.2 against 11.8, 14.2, 12.0: within the spread. Drawing every ground
  piece of the wilds in Node (unthrottled, three runs): Lantern Shore 190–320 ms against 370–560,
  Whisperwood 560–630 against 670–750, baked once a place and a look; the melting tiles are the
  dearest (8–19 ms each), so the melt is kept a pixel at a time as the pixels round it ask again.
- **Looked at**: `npm run sprite -- 'place:whisperwood' 'place:lanternShore'
'season:*:whisperwood' 'season:winter:lanternShore'` before and after, and both creeks and the
  frozen town pond at phone size, Close and Far, upright and on its side, at noon and 21:30, in
  October, January, April and July. Smoke whole (622 checks) and `smoke:offline` pass.
- **Held by** `tests/sprites/ice.test.ts` (no two tiles of the creek alike and each the same every
  time; patches of three tones, none the whole creek, cracks, frost and stones; a crack leaving a
  tile carries on into the next; the mouth melted, with floes on the lake and none of it three
  tiles up; snow on the ice in winter only, a share of it; the sheen only on the open face, a whole
  pixel at a time, under a dozen a second), the terrain test's thaw renamed for the melt, and W1's
  snapshots unchanged (no tile changed).

**Rejected:** a `frames` glow on the ice for the sheen (frames are a prop's, piece's or fixture's,
and the ground is baked into chunks; a frame per ice tile would rebake the chunk or draw every tile
twice); a decal or clutter rule for stones and roots at the creek's edge (a decal is a tile each
and doesn't know where the wobbling bank runs; roots would need to know where the trees stand); the
ice's cracks and patches in the tile's own pattern with two looks, as the scratches were (the
pattern shows down a creek); a texture laid in an eight-tile repeat as the flagstones are (seeds on
the world cost no more and never repeat); the snow as more keys on the ice's palette, swapped in
winter (it would show as frost the rest of the year, or need the ice drawn per season); a map
change at the mouth (W1's snapshots hold walkability, and the plan asked for a look); melting the
pond round the fountain shut (the hole of open water where the fountain runs reads as a reason).

## 353. `OutdoorView` drawn in passes, each layer's order named once (2026-10-19, 1.1's A4)

_Session A4 of the 1.1 plan, lane A (decision 328), "Where it hurts" 12. **No save change**;
nothing she sees changes. Run beside A3, which owned the sprites, `render/life.ts`,
`render/frames.ts` and the maps. Personal touches parked (decision 177): nothing was asked._

- **A `Pass`** (`src/render/passes/pass.ts`) is a name and a part in any of a frame's six layers:
  `ground(ctx, frame)` on the ground; `stand(frame)`, its drawables, sorted by their feet with
  everyone else's; `wanted()`, of what it stood this frame, what she might be looking for behind
  a crown; `over(ctx, frame)`, over everything standing; `lights(frame)`, its pools of light; and
  `lit(ctx, frame)`, over the light. The `Frame` is what every pass shares: the clock's `nowMs`,
  the camera, the canvas, the weather, whether it's snowing, the season the props are baked in,
  the ground's life and her drawable; a `LitFrame` adds the `Daylight`. **Rejected:** the plan's
  one `draw(ctx, frame)` and a sort list per pass (the fishing line is drawn before the light and
  its bite after it, the fountain's lamps are lights and its notes over the light, the yard is a
  dot on the lawn, pieces standing and an outline over them: one `draw` would have split each into
  three passes sharing state); a pass per layer of a fixed order, each pass's parts in its own
  order (the layers interleave: the holidays' garlands come before the beds' spray, their bulbs
  before the fountain's notes, the weather's flash after them).
- **The order is named once**, `OUTDOOR_LAYERS` in `OutdoorView.ts`, a list of names per layer,
  written out from the view's own `draw` before the split and held by
  `tests/render/outdoorPasses.test.ts`. `stand`'s order matters: the sort by feet is stable, so
  where two things stand level the one listed first is drawn first, as it was. `composeLayers`
  turns it into the passes once as the view is made, and refuses a name with no pass, a name whose
  pass has no part in that layer, a pass's part that no layer names (it would never draw) and two
  passes of one name; a view that can't compose fails as it's made, which every smoke area does.
  **Rejected:** each pass saying where it goes (an order relative to others, or a number), since
  the order is one picture of the frame and reads as one list.
- **What stayed in `OutdoorView`** (1,269 lines to 494, about seventy of them the order): the
  frame's setup (the camera, the ground retiled and turned, the props baked again as the season
  turns, now `turnProps`), the one sort, the crowns faded (`Crowns`, `passes/crowns.ts`, eased by
  `follow` and cleared by `rest`), the moon's rims, the light, and the surface `main.ts`, the dev
  handles and smoke reach (`tap`, `tileToClient`, `follow`, `draw`, `daylight`, `weather`,
  `motion`, `seeThroughCrowns`, `seasonNow`, `rest`, `groundMemory`, `groundSeams`), held by
  `tests/render/outdoorView.test.ts`, written first. `motion()` asks the moving pass for each
  prop's frame and the flyers' and leaves' passes how many they drew.
- **Where the passes are**: in `src/render/passes/` (`props.ts` bakes the place's props once,
  as the constructor did, and hands each pass its share as `BakedProps`; `moving.ts`, the frames
  and the lanterns; `givers.ts`; `sites.ts`, the lots, decorations and projects; `filmNight.ts`;
  `stalls.ts`, the pop-up and the cart; `mounds.ts`; `dressed.ts`, the mailbox, noticeboards,
  pots, geese, candy tree and gates; `aloft.ts`, the monarchs, flyers and leaves; `folk.ts`, the
  passers, the stray, neighbours, Wes, critters, pets, the bone and her; `snack.ts`; `life.ts`;
  `weather.ts`, with the fireworks and meteors; `standing.ts`, what they share), or beside what
  they draw where a file already did (`yardPass`, `bedsPass` in `garden.ts`, `fishingPass`,
  `fountainPass`, `holidaysPass`, `doorsPass`, `effectsPass`). **Film night is a file, not a
  pass**: its screen is one of the decorations, so the sites' pass asks `filmNight.ts` for the
  film and draws it in its place among them; a pass of its own would have moved it in the list.
  Each method went over as it was, its `this.` a closure; a pass that's read twice in a frame
  (the yard's lights, the fountain's beat, what was stood for `wanted`) keeps what it worked out
  from its first part, so each is read once a frame as before.
- **Checked as W1 did (decision 340)**: smoke 622/622 twice on `v1.1-dev` and twice on A4,
  alternating. Of 297 pictures, 188 differed between `v1.1-dev`'s two runs and 216 between A4's;
  of the 80 the same in all four, 79 are byte for byte the same on both. The one,
  `sideways-bag.png`, differs in a 26×23-pixel patch of the world at the top of the screen behind
  the sheet; the next picture, `sideways-map.png`, has the same patch, and there A4's second run
  is byte for byte `v1.1-dev`'s and its first isn't: the patch is one of three looks the world
  behind the sheet is caught in by the real clock. Nothing differs between the branches that
  doesn't differ run to run. `smoke:offline` 10/10; the suite 2,670 tests, the two new files 10
  of them.
- **Measured** (architecture.md's "1.1's A4"): `npm run perf` at Close, 21:30, three runs each
  alternating, each side from its own copy: every scene within the other's spread (the town's
  draw 35.2–39.2 ms on A4 against 36.3–39.7, her yard 34.3–37 against 33.6–38.3, the back room's
  18.1–26.2 against 19.7–21.6 with its view unchanged). `?perf`'s overlay is untouched.

## 354. A second body: the stout build, on Rufus and Gourdon, and `doll.ts` split by family (2026-10-20, 1.1's A5a)

_Session A5a of the 1.1 plan, lane A (decision 328), "Where it hurts" 3 and 14's `doll.ts`. **No
save change**; she looks exactly as she did. The user's word on the bodies was "no particular
shape" (decision 329), so the session picked. Personal touches parked (decision 177): nothing was
asked._

- **A `Build`** (`src/data/builds.ts`: `regular`, hers, and `stout`; A5b adds `slight`) is
  `build` on a villager row, `regular` if it has none, read by `buildOf` in
  `sprites/villagers.ts` for `figureLayers` (and through it `bakeFigure`, the busts, costumes,
  jobs, waves and seats). She is always `regular`; the Moon Pie Man, Wes and those passing
  through are too until A5b says otherwise. **Rejected:** the build on the sprite's `FigureArt`
  (the plan and lane table put it on the row, beside who they are); a build on her look (she
  has one body, decision 79).
- **The stout body** (`sprites/doll/stout.ts`) is hers drawn wider on her rows: the chest 16
  pixels across (8–23, hers 10–21), the shoulder row sloping in to 12 and the hips 14 (9–22), so
  it's round in the middle; the neck six wide; arms a pixel thicker (five at the shoulder and
  elbow, four at the wrist, a hand five) hung out past the chest; legs six wide, a pixel thicker
  on the outside, feet seven. From the side, a broad back a pixel further back than hers and a
  tummy a pixel out in front, the legs seven wide, the near arm four. Same 32×48, the same head to
  the pixel, the same rows for the neck, shoulders, waist, hips, legs and feet (held by
  `tests/sprites/builds.test.ts`), so `raised`/`HAT_ROOM`, the folds for sitting, crouching and
  breathing, every face, hair and hat and where she's placed by her feet hold unchanged.
  **Rejected:** stretching her layers by inserting columns (no redraw: a tee's folds and a
  boot's shaft would be doubled pixels, not a body); the first draw, hips as wide as the chest
  and the shoulder row two short of it, which read as a box on legs set four apart (the sloped
  shoulders and narrower hips were looked at against it in `body:stout:walk`).
- **How a build is drawn** is a `Parts` (`body.ts`: trunk, legs, upper arm, hanging forearm,
  side arm and the limb an action's arm is drawn with) and a `Physique` per build
  (`builds.ts`: parts, measure, where an arm drawn for her lands, its bodies), so `frontBody`,
  `sideBody` and the action bodies take one; hers are the old functions. **Every action** (crouch,
  pour, swing, holdUp, wave, shrug) and **every job** is drawn on the stout body from her arms'
  own points, moved out with its shoulders (`stoutReach`: two pixels out each side from the
  front and behind, never so far that the arm's outline leaves the picture; where they were from
  the side), with a limb four thick (four across up and down, the extra pixel on the outside;
  four deep across, the extra underneath): `ACTION_BODIES`, `armsBody(view, arms, build)`,
  `workPose(work, view, frame, build)`. **What's in their hands is widened as far as their hands
  moved** (`widened` in `working.ts`): its two halves out two pixels, the middle drawn on across
  the gap, outlined again, or less where it would leave the picture (Gourdon's trestle stays as
  it was). **Rejected:** a hand-drawn arm per action, view and frame for each build (her arms'
  points already say what the pose is; forty more paths per build to keep in step); held things
  left as they were (the hands would sit two pixels outside the bucket's rim and the tray's
  ends).
- **Cuts measure from the body, not her columns.** A body grid is marked with its build's
  `Measure` (`measured`, `measureOf(body)`, hers for any unmarked grid): the chest's columns from
  the front and behind, the back and front from the side, the hips, the neck and each leg. What
  placed a detail by a column of hers now steps in from that: the tee's waist folds and a crew
  neck's rim, trousers' pockets and back seams and the jeans' knees, the sundress's straps, the
  Peter Pan collar (round the neck), the corset's boning, the side edge of a jacket and a
  cardigan, the velvet's square neck, the hoodie's hood, drawstrings and pocket, the overalls'
  bib and straps, the platform boots' laces, the flats' bows, every skirt (from the hips' middle
  and half-width), the cape (as much wider), both pairs of wings, and Gourdon's tool belt. What
  sits at her middle stays there on purpose: a fly, the joggers' drawstring, the jackets' open
  fronts, lapels, zip and pockets (beside the opening), the ringmaster coat's lapels and buttons,
  the cardigan's opening, a print, a pendant, the rose. Her measure is her old numbers, so every
  look of hers is the same to the last pixel. **Rejected:** measuring each grid as it's painted
  (an arm crossing her chest in an action would move her buttons); a build name on each grid
  (the measure is what a cut needs, and an unmarked grid is hers).
- **Rufus and Gourdon are stout**, by their rows. Gourdon is the pumpkin-headed carpenter, as
  solid as his bench, under a head already as wide as a stout body. Rufus, the werewolf florist,
  is "all fluff", hugs Cody till he's covered in fur and eats the broken cookies: a big soft wolf.
  **Barty, the plan's suggestion, isn't**: he's "all bones" ("Nothing in there to blame, mate.
  I'm all bones"), the slight build A5b brings fits him, and a stout skeleton would need his ribs
  drawn again for one session and again for the next. Their touches sit on it: Rufus's fur is
  painted on regions and his ears, muzzle, mane and tail are on his head or behind him; Gourdon's
  pumpkin is his head; his tool belt measures his waist. Their costumes (Rufus's sheep's hood,
  Gourdon's bug catcher's shirt and hat), both jobs (the bucket of flowers, the plank on the
  trestle), the wave, sitting, every feeling and a bracelet were looked at on them, and the busts
  (`drawBust`) show the broader shoulders without a change, being cut from the figure.
- **`doll.ts` split by family**, first as a pure move (each item's text as it was, a few gaining
  an `export`) and then changed: `sprites/doll/` holds `body.ts`, `builds.ts`, `stout.ts`,
  `poses.ts`, `paint.ts`, `face.ts`, `ink.ts`, `hair.ts`, `hats.ts`, `prints.ts`, `backs.ts` and
  `cuts.ts`; `doll.ts` (356 lines from 3,065) puts her together (`dollLayers`, `dollKey`, where
  shoes go) and re-exports the same names by name, plus `bodyOf`, `measureOf`, `Measure` and
  `ACTION_BODIES`, so nothing that imported it moved.
- **Held**: `tests/sprites/looksHeld.test.ts`, written and run on the code before any change,
  hashes the layers of every piece in every fabric, facing, frame, pose, action, rest and
  feeling of hers, every hairstyle, tattoo, bracelet, hem with every shoe, back piece with every
  hairstyle and jacket over every top, every one of her bodies and what's painted on each; and
  every figure every way it stands, works and feels, in costume and with a bracelet, Cody's
  halves and every job. After the split and after the stout body, every hash is the same but
  Rufus's and Gourdon's (updated for those two lines only); and the 1,253 `doll:*`,
  `figure:*` and `sit:*` sprites rendered before and after: 1,195 byte for byte the same, the 58
  that differ all Rufus's and Gourdon's. New gallery rows:
  `body:<build>:walk`, `body:<build>:act:<pose>` and `body:<build>:wears:<slot>:<view>` (every
  piece on each build's bare body), all looked at.
- **Checked**: smoke 622/622 (the cloud's sealed check failed once by chance, as decision 336
  noted, and passed alone), `smoke:offline` 10/10, the suite 2,692 tests. `npm run perf` at the
  default hour, one run before and one after: every scene within noise (the town's draw 40.7 to
  36.7 ms mean, home 19.0 to 20.2, the yard 37.0 to 36.0, the back room 21.6 to 22.8; update
  1.3 to 1.4 in town). The stout bodies and their actions are made once as the module loads, and
  each stout figure's pictures are baked as everyone's are, by key.
- **For A5b**: add `'slight'` to `Build`, a `slight.ts` beside `stout.ts` (a `Parts`, a
  `Measure`, a `reach`) and its row in `PHYSIQUES` and `ACTION_BODIES`; `builds.test.ts` holds
  every build to the frame, head and rows. The touches that still place by her columns are
  listed in architecture.md's "Where it hurts" 3; `measureOf(body)` is what they should read.
  `looksHeld` will change for every neighbour A5b casts and must not change for her.

## 355. The third body: the slight build, and the town cast into all three (2026-10-20, 1.1's A5b)

_Session A5b of the 1.1 plan, lane A (decision 328), the rest of "Where it hurts" 3. **No save
change**; she looks exactly as she did. The user's word on the bodies was "no particular shape"
(decision 329), so the session picked. Personal touches parked (decision 177): nothing was
asked._

- **The slight body** (`sprites/doll/slight.ts`, a `Parts`, a `Measure` and `slightReach`, its
  rows in `PHYSIQUES` and `ACTION_BODIES`) is hers drawn narrower on her rows and her head: the
  chest ten across (11–20, hers 10–21), the shoulder row eight, the hips as narrow as the chest
  (11–20), the neck two wide (15–16); arms a pixel thinner (three at the shoulder and elbow, two
  at the wrist, a hand three) hung a pixel in with the chest; legs four wide, the pixel taken off
  the inside so the gap between them stays two, feet five. From the side two pixels shallower
  (12–19), the near arm two wide with a hand three, the legs five. An action's arm is a limb two
  thick, the inside pixel left off going up and down and the underneath one going across, so it
  mirrors as hers does. Same 32×48, head, rows and keys (held by `builds.test.ts` as the stout
  body is). **Rejected:** one-pixel limbs (the art style's line is one pixel each side, and a
  limb of one between two outlines reads as a seam, not an arm; two is the thinnest that still
  reads at 1×, so arms and legs went exactly one thinner than hers); hips narrower than the
  chest (the legs would have to come in again under them, a peg doll); narrowing only the torso
  and keeping her arms and legs (the plan asked for the limbs too, and the arms are most of what
  shows at 1×).
- **What's in the hands is narrowed as the hands are** (`narrowed` in `working.ts`): its two
  halves moved in a pixel each, the two columns at its middle that meet taken out, outlined
  again; a thing held to one side (Scarah's can) moves in with the hand. **Rejected:** leaving
  held things as they were (the hands would sit inside the mayor's paper and Barty's trowel).
- **The cast**, by each row's lines and look; `build` is now **required** on every villager row,
  so a neighbour who comes with a release says which:
  - **Slight: Barty** ("Nothing in there to blame, mate. I'm all bones"); **Scarah** (a
    scarecrow is a pole and a crosspiece under the straw; "hopeless at scaring things"); **Rob
    Boo** (a wisp of a shy ghost on wobbly knees, so his hat is the size too big his lines say);
    **Wes** (a nervous slip of an assistant who hides behind thin trees, and is still seen).
  - **Stout: Rufus** and **Gourdon** (A5a's) and **the Moon Pie Man** (a jolly peddler, sturdy
    from pushing his cart, round as his pies).
  - **Hers: Maude** (a sheet drawn by hand; her row says `regular`, and no body is under it),
    **Wrapunzel**, **Agatha**, **Ollie**, **Nessa**, **Hazel**, **Boothoven** (nothing in their
    lines or look argues for another body), **Cody** (drawn as she is: his halves at the finale
    pair with hers, and he is the one neighbour who is someone real), and **the wayfarer and
    Moira** (passing through; nothing to go on).
  - The two without a row are in `UNROWED_BUILDS` beside `buildOf` in `sprites/villagers.ts`;
    passers stay hers there by default. **Rejected:** a `build` on `PasserRow` and a row for the
    Moon Pie Man and Wes in `data/` (no row to put it on for those two, `data/rareEvents.ts` is
    not lane A's, and the passers are hers anyway); Boothoven slight (his frock coat and cravat
    want shoulders); Wrapunzel slight (a mummy, but a baker with a toque and
    a tray of cakes); Rob Boo stout (a pompous mayor is the cliché; his lines are all shyness).
- **Every touch that placed by her columns now measures the body** (`measureOf`): Barty's
  collarbones, ribs and shoulder blades from his chest's half-width, the side's ribs from its
  front; Scarah's patches from her hips and Cornelius on the outer edge of her shoulder (her
  `spread`, and her back from the side); the mayor's sash from chest edge to edge, its rosette
  at the chest's right; Wes's belt, buttons and collar from his chest; and, on bodies that are
  hers so no pixel moved, Cody's cape and clasp, Agatha's crescent chain, Ollie's satchel strap
  and bag, Boothoven's cravat from the side and the bow tie from the side. **Kept at the middle
  on purpose**: the bow tie and the cravat from the front, the trench's buckle, the breastbone,
  the ringmaster coat's buttons and lapels (looked at on the slight mayor, in his coat and in his
  magician's costume: two rows of buttons either side of a narrower middle, still even), the
  jackets' lapels (on the slight body's `wears:outer` strip).
- **Costumes and Cody's halves checked**: Barty's flannel shirt, Scarah's crow (the Wednesday
  dress, bat wings and beak, Cornelius in a hat), Rob Boo's magician (coat and vampire cape) all
  on the slight body, front, back and side; Cody's five halves are on his body, hers, and their
  hashes didn't move. The busts (`drawBust`) are cut from the figure, so they follow: Barty's in
  the neighbours sheet shows the narrower shoulders with no change.
- **Held**: `tests/sprites/looksHeld.test.ts` changed for exactly five lines, `barty`, `scarah`,
  `robBoo`, `moonPieMan` and `wes`, and no other (her every look, every other figure, Cody's
  halves, the pumpkin head and every job on her body the same hash). The 1,253 `doll:*`,
  `figure:*` and `sit:*` sprites rendered before and after: **123 differ, every one of the five
  cast's figure sprites** (29 each for Barty, Scarah and Rob Boo, 18 each for Wes and the Moon
  Pie Man), 1,130 byte for byte the same, every `doll:*` and `sit:*` among them. All 123 looked
  at, standing, walking, in costume, waving, sitting, blinking, every feeling and job.
  `builds.test.ts`'s width check was found measuring nothing (it counted `s` in her bare body's
  regions, where there is none, so any figure was "broader"); it now compares a figure's skin
  against her body's regions, from the feet up so a tall hat doesn't lift it, stout wider and
  slight narrower, and the cast is pinned by name.
- **Checked**: the suite 2,692 tests, smoke 622/622 (`neighbours` and the neighbours sheet among
  them), `smoke:offline` 10/10. `npm run perf` at the default hour, one run each, the base and
  this branch: every scene within noise (the town's draw 37.0 to 36.6 ms mean, home 20.8 to 20.6,
  the fairground 24.6 to 24.0, Whisperwood 27.8 to 28.5, the yard 36.7 to 36.7, the back room 24.3
  to 24.1; update 1.38 to 1.34 in town; heap within 0.2 MB).
- **For V1.1's review**: the bodies are a line for 1.2's notes (Barty, Scarah, the mayor and Wes
  slimmer, the Moon Pie Man sturdier, as Rufus and Gourdon already are). For her phone: whether
  the slight four read as slim and not as hers in a smaller size, and the mayor's sash and Wes's
  trench sit right.

## 356. 1.2: the review after the 1.1 plan, one card folding 1.0.1 and 1.1, a 1.0 town lived in on 1.2, and the shakedown logged (2026-10-20, 1.1's V1.1)

_Session V1.1 of the 1.1 plan, the last: the review after all four lanes (decisions 330–355),
alone, and the release PR #201 brought up to 1.2 for the user to merge. No save change (still
v55). Personal touches parked (decision 177): the card's words are the warmest default; nothing
was asked._

- **One card for her, `1.2`.** Her phone is on 1.0 (`main` at PR #198): #201, cut for 1.0.1 and
  grown into 1.1, was never merged, so no phone saw the `1.0.1` or `1.1` rows. By decision 324's
  rule they are folded into one `1.2` row of five lines, in the mayor's voice: the silent switch
  and Play on silent; the crickets' breath and the Ambience switch; the square, the woods' edges
  and the ice; the builds ("I'm told I am; I had a new sash made"), the pets' straight walks and
  the back room's planters; and 1.0.1's rest in a line (the free go in Today, the greenhouse's
  card, October's surprises, snow lanterns). P.S. "Typed very quietly, in case your phone is on
  silent. The W still sticks." `notesToShow('1.0')` is exactly that card, held by
  `tests/systems/patchNotes.test.ts`; `1.0` stays as shipped. The refactors (T, W, A4) get no
  line.
- **A 1.2 town lived in, from her own.** Rather than a new town, 1.0's lived-in town
  (`lived-in-v53.json`) was opened in a 1.2 dev build as her phone will open it (notes last seen
  `1.0`, through steps 53 and 54), at Close, Far and sideways: one card, five lines, fitting each
  way; Cody's hello; save v55; no error notes (the one console error is the unlinked cloud's 503,
  as on her phone today). Then it was played on by taps over four days with a scratch Playwright
  driver on smoke's helpers (19 September afternoon, 21 September at night, 22 September
  afternoon, 5 October morning and afternoon): the square's bench sat on, the duck pond's free
  go, Whisperwood and Lantern Shore found on foot (she had never been) and their ice skated at
  night, talks with every build (Maude, Barty, Rufus, Gourdon, Scarah and more), the back room
  built and a planter made, set down there and a pumpkin sown in it by a second tap on the bed,
  Fibi patted, walked and treated each day from 28 points to 68 and her trick seen, and on a
  rare event's day Rufus's frog Kevin Two found at Boo Acres and carried home. The back room's
  wood and stone were topped up through the dev handle (59 wood, 16 stone), as smoke does, beyond
  what four days' gathering found. The save's stamps were set to 5 October 17:30 UTC (an
  afternoon in both her time zone and CI's), since a dev build's `?day=` doesn't reach them. Kept
  as `tests/persistence/fixtures/lived-in-v55.json`, held by `livedIn.test.ts`.
- **The shakedown** looked at smoke's screenshots (621/622 on the first whole run, the one the
  known flaky "sealed" check), the cast's figures at 4× and 6× from every side, `place:town`, its
  own days at phone size by day and at night, Settings' Sound tab, and a night outdoors heard:
  each place's bed at 22:00 on a clear September night through the real `Mixer` on an
  `OfflineAudioContext` (H2's method, three minutes at 22,050 Hz): 14 chirps a minute, the
  longest silence 53 s, the town's bed 0.0001 RMS, Whisperwood's 0.0021 with its wind, the
  shore's 0.0045 with its water, H2's numbers. **Fixed**: smoke's "what the cloud keeps is
  sealed" now looks for whole JSON keys and a backup code's whole prefix (`"player"`,
  `"wardrobe"`, `MFV0-`/`MFV1-`), as X2 did for the unit test; "MFV" alone turns up in base64url
  by chance, and a quote never does. **Logged, not fixed**: a ninth of the trees are broken and a
  ninth dead in every place, a third of the town's (the art notes: for her eye, and if too many a
  rule in `lookOf` dealing the broken form to the woods only); the frozen pond's ring round the
  fountain judged charming and kept; Whisperwood's creek ending square at the east edge; the
  passers-by's build (hers); the dev build's save stamps; the overlays snapshot without 1.2's
  save; and every lane's "left for the review" (`Home`'s 27 and `Neighbourhood`'s 10
  forwarders, `happeningsAt` per step, `Decorations` and `Mounds` asking the day key per
  `canWalk`, the chunk now 1.84 MB) in "Where it hurts", rewritten most pressing first.
- **Perf** at Close and Far, 21:30 and noon, 1.2 against 1.0 served side by side and alternated:
  no frame doubled, updates within a tenth or two; the town at Close by night 2–4 ms of mean
  dearer (37.8–39.2 against 33.8–36.7, medians a millisecond apart), likely the square's pieces
  baked as the walk reveals them; everywhere else crossing; the heap about 2 MB up. `npm run
perf` walks Lantern Shore last now, after every scene 1.0's table had. The table is in
  `docs/architecture.md`, "1.2, V1.1's review"; "On her iPhone" stays the user's.
- **Docs**: `CLAUDE.md`'s "Project" says the 1.1 plan is complete and 1.2 is #201; the
  handoff's "After 1.0" says the same with the user's five steps, keeps every lane's heading as a
  record under "1.1 and 1.2", says how 1.1 was run for whoever plans 1.3, and its art notes are
  what's left; "In progress" is empty.

**Rejected:** three cards at one opening (`1.0.1`, `1.1`, `1.2`) of a release she gets at once; a
new town for the fixture (her own town carried through the migrations is what her phone will do,
and it reached the trick and the back room's planter in four days where a new town couldn't);
dealing the broken trees to the woods only now (a look, not a bug, and the user's to judge on her
phone); filling the frozen pond's ring (the fountain plays on in winter; open water round it is
the truth of it); dropping the forwarders here (a refactor in a review, with lane A's reasons for
them gone only now); splitting the chunk (decision 328).

## 357. The plan for 1.3, the last week: visitors every fortnight first, then her phone's frame, the creatures, the scenery and the personal touches, with the model fit to each session (2026-10-24)

**Context:** 1.2 is on her phone (PR #201, 2026-10-20). The user's subscription ends in about a
week, and they want it spent putting the game in a polished state for her, with sub-agents fit
to each task. Her one complaint, in the user's words: "it takes too long to get the once a month
full moon bugs. Maybe make 2 weeks the maximum in between."

**Decision:** `docs/v1.3_plan.md`: seven sessions from `v1.3-dev` (made from `main` today, in
`vercel.json`'s no-preview list), two at a time, F1 and F2 first.

- **Visitors every fortnight** (F1): a critter out of its season or weather comes visiting the
  day after the full moon and the day after the new moon, so none is more than about fifteen days
  away, where R5 (decision 310) had the full moon alone and up to 29. The moon-bound critters
  keep the full moon's own night. Cut as 1.2.1 the day it merges.
- **What she'll notice comes before what she won't**: her phone's frame (F2), the creatures and
  scenery she has said look funny (F3, F4), then the personal touches parked since decision 177
  (F5), which the user answers in chat and a session puts in; the forwarders and the small
  things (F6) only if time is left; a review last.
- **The model fits the session**: a rule, a cache or a mechanical refactor is a Sonnet session
  (F1, F2, F6); anything drawn or judged by eye is Opus (F3, F4, F5, the review).
- **Every merge leaves `v1.3-dev` releasable**, so whatever has landed when the week runs out
  ships as 1.3.

**Rejected:** a new moon's own visiting day (the day after keeps R5's reason: the full moon's
night stays the moon-bound critters'); visitors every week (the Cabinet is meant to be most of a
year's work, decision 150; a fortnight answers the complaint without making it a month's); a new
neighbour or place (a week isn't a release with a theme, decision 270); refactors first (they
change nothing she sees).

## 360. Visitors every fortnight: a critter out of its time comes the day after the full moon and the day after the new one (1.3's F1, 2026-10-24)

**Context:** her one complaint after 1.2, in the user's words: "it takes too long to get the once a
month full moon bugs. Maybe make 2 weeks the maximum in between." R5 (decision 310) had a critter
out of its season, its holiday or its weather come visiting the day after each full moon, so the
wait was up to 29 days.

**Decision:** `isVisitDay` is true the day after a full moon **and** the day after a new moon
(`isNewMoon` in `systems/calendar.ts`, beside `isFullMoon`: the day whose noon, UTC, is within
half a day of the moon's age being 0 or `SYNODIC_DAYS`). Visits fall 14 or 15 days apart (never
fewer than 13 or more than 16, held over two simulated years), so a critter that isn't a
moon-bound one is never more than about a fortnight away, and the rarity test now holds that. The
moon-bound critters (`moon` on the row: the blue moonfish, the ghost bat) keep the full moon's own
night, unchanged. `nextChance`, which walks forward day by day, found the nearer day on its own;
the Cabinet's hint now says "the day after each full or new moon", Today's two lines say "the day
after a full or new moon", and no small talk or memory line promised the full moon alone.
Her notes: a `1.2.1` `NOTES` row of three lines (a phone that saw `1.2` reads exactly that card).

**The numbers:** the rarity test's simulated year (an hour a day, from the first of each of twelve
months) filled the Cabinet in **9.1 to 10.2 months, 9.7 on average** before, and **7.4 to 10.2,
8.9 on average** now. Seven of the twelve starts (January, February, March, May, July, August,
September) don't move at all: the last to come there is a moon-bound legendary, whose wait is the
same. The other five gain 1.0 to 2.5 months (October 10.1 to 7.6, November 9.1 to 7.4, December
10.2 to 9.1, April 10.1 to 8.3, June 10.0 to 8.1). Decision 150 still holds (most of a year's
work: the test's window is now over 7 and under 11 months, where it was over 8.5), and the floor
this session was set to stop at, about 7 months, is not crossed. Every start still finds every
critter, and the first month's find is as before (the "about a third still to find" test passes unchanged).

**Rejected:** a visit on the new moon's own day (R5's reason holds: the full moon's night is the
moon-bound critters', and the new moon is dark; the day after is warm and keeps the rule one
sentence); visitors every week (decision 357: a fortnight answers the complaint without making
the Cabinet a quarter's work); retuning `VISIT_WEIGHT` or any critter row to win back the months
(the user asked for the fortnight, and the Cabinet is still most of a year); a Cabinet word for
"the moon's turn" (it reads vaguer than "full or new moon", which she can see in the sky and on
the calendar).

## 361. Her phone's frame: happenings kept for the hour, the day key kept by the minute (2026-10-25, 1.3's F2)

**Context:** "Where it hurts" 2 and 3 (decision 336's T2 had named `happeningsAt` as the cost left in
`src/`; decision 340's W1 had found most of `canWalk`'s microsecond in `dayKey`). A world step
filtered every happening row for every neighbour (`whereabouts`, `happeningOf`) and `Decorations`
and `Mounds` each built a `Date` and a padded string on every `canWalk`, the pond's ice asking
`Decorations` again.

**Decision:**

- **`happeningsAt(hour, day)` keeps its last answer**, one entry, keyed `${day}:${floor(hour of
night)}` plus `mayorTold()`, a counter `systems/mayor.ts` bumps when `knowMayor` is told
  something new. The hour, not the second: every row's `from` and `until` is a whole hour, so the
  filter cannot change inside one, and a test holds it (a row on the half hour fails that test and
  the key moves to the half hour). Past midnight is the night before's, as `hourOfNight` already
  has it. It returns a `readonly` array shared by every caller (none wrote to it).
- **Why the mayor is in the key:** `happensOn` already keeps what the day key alone decides, but
  the mayor's hello (`unmasking`) and his birthday read whether she has met him (`inTown`,
  `unmaskingOn`), which a clue pinned while she plays changes inside the hour. Nothing else
  `happeningsAt` reads is module state (the rows, the calendar, the weather, birthdays are the day
  key's). `venueOf`, which reads the fairground's gate and the bandstand, is not in `happeningsAt`
  and is not kept. `tests/setup.ts` needs no new line: it already calls `knowMayor(null, null)`,
  and the counter moves only when the story does, so a memo from the file before is good or
  dropped, never wrong.
- **The day key by the minute** in `Decorations` and `Mounds`, through a small `MinuteDay`
  (`world/zones/MinuteDay.ts`) that reads `dayKey(now)` when `Math.floor(now / 60_000)` has
  changed, as `Stalls` keeps its stands (compared with `!==`, not "later", so a clock set back is
  read afresh). The 5am turn needs no rule of its own: 5:00 is a minute boundary in every zone and
  across a clock change, so the day cannot turn between two reads in one minute. Held by a test
  that steps a fake clock through the last two minutes of the old day and across 5:00 for the
  square's piece, the pond and the mound, and by one that checks `MinuteDay` against `dayKey`
  at the edges of every day of a year. `Decorations` also hands back one shared answer when none
  of hers is out, where it built an object a call.
- **`finale.test.ts`'s 30 s timeout is gone** with its comment: the settling cases run 0.15–0.7 s
  where they ran 0.18–1.9 s.
- **Measured** (architecture.md's "1.3's F2"): 400 A\* paths across town 1,057–1,094 ms on
  `v1.3-dev` against 349–378 ms; `canWalk` 1,579–1,633 ns a call (the harness's measure) against
  521–565; a world step 220–228 µs against 66–67; `npm run perf` at Close, 21:30, the town's update
  1.11–1.35 ms against 0.69–0.83 and the other scenes' down by a third to a half, the draws
  within each other's spread or a little under; `npm run test` 147.7–152.2 s against 122.9–125.8.
  The suite, the lived-in fixtures and W1's overlays and arrivals snapshots are unchanged (never
  `-u`), smoke 622 of 622.
- **Found on the way:** smoke's `neighbours` check "Wes says hello, and stays" failed from 24
  October on, on `v1.3-dev` alike (Wes's first words are the story's last chapter once it's due);
  F1's PR fixed the check the same day, so F2 carries no change to smoke.

**Rejected:** a `Map` of many hours (the step asks one hour at a time; one entry is enough and
nothing grows); keying on the exact hour (it moves every second, a hundred steps of misses a
time against one a whole hour); caching in `whereabouts` or `Neighbourhood` (every other caller
of `happeningOf` gains from the memo where they are, and `happeningsOn` and `happensOn` already
keep the day's); a minute-keyed memo of `canWalk` itself (the overlays are the cost, not the
tiles); a `Clock` helper in `systems/clock.ts` (F1's files are near; the helper is the zones'
own); dropping `Stalls`' own two caches to use `MinuteDay` (they cache more than the day, and a
refactor of working code buys nothing she sees).

## 362. The creatures looked at together: the bats, moths, fish, orbs and five crawlies redrawn, and the dogs given muzzles (2026-10-25, 1.3's F3)

_Session F3 of the 1.3 plan, for decision 267 ("some creatures and scenery look funny") after
L6's pass (decision 292). No save change; her look and every figure untouched (`looksHeld`
unchanged). Personal touches parked (decision 177): every look is the warmest default, nothing
was asked; the pets are hers, so they were changed least._

**How they were judged.** L6's test, every creature at once: each critter's 16 and 24 (both
frames) at 6×, its 24 at 3× (a phone at Close, 12 tiles across ~1,170 device pixels) on the
ground it lives on by day and under a night tint, a fish's shadow on water at 3× as the pond draws
it, and every pet frame at 6× and at 3× on the lawn by day and night; then smoke's critters, pets
and museum screenshots at phone size. Asked of each: does the silhouette say what it is at 3×? is
the face lost in the body? do its colours fight its ground? are the 16 and the 24 one creature?
Where each is seen mattered: the bag, the Cabinet, the museum's nooks, the figurines and the world
all show the 24 (`world[0]`); the 16 is only a small fish's shadow, the Dolly Parton day monarchs
and the gallery. Of 70 critters, 41 ranked weak, most of them by family (the shape a family shares
was the fault, not the colours), so 13 drawings fixed them; of six pets, two dogs' face-on frames.

**Redrawn** (shapes in `src/sprites/critterLooks.ts` and `crawlies.ts`, each 16 from the 24's
numbers, so the bag, Cabinet, museum, figurines and world agree; every critter kept its palette,
its size and its name's look):

- **The bats** (eight, and the bunny bat): spread, a flat bar; raised, two square flags, a bowtie.
  Now each wing is a membrane from the shoulder out to a wrist and down three finger bones (`v`,
  a step darker) to its tips, its trailing edge scalloped between them; a round body and pale
  tummy, pointed ears pink inside, eyes and two white fangs. Raised, the wings lift into a V. At
  16 the middle finger is left out, or the bones would be all the wing (a test caught it).
- **The moths** (eleven): fore- and hindwing one rounded lump, the raised frame a heart. Now a
  forewing swept to a rounded point with its spot and a rounder hindwing (`w`) under it, a seam
  between them; head, thorax and tapering abdomen, eyes, feathery feelers. The owl-eye moth's
  hindwing spots are eyes looking back (`owlEyed`), its name unread before. The mourning cloak's
  margin keeps to the wings' far edges (it ran along the seam, and at 16 was most of the wing).
- **The fish**: the minnow, koi and carp shared a lumpy body and a notched blob of a tail, and the
  round fish's shadows were blobs. Every fish now narrows to a wrist before a forked tail
  (`forkedTail`), with a fin on its back and under it, an eye and a smile; the koi has patches,
  the carp is deep with a whisker, the minnow slim; the pumpkinseed, moonfish and snowglobe fish
  and the pike likewise. That wrist is what makes a shadow a fish (a test holds it for every
  redrawn fish, both sizes). The lantern fish, a plum blob with its eye lost, is an angler: a big
  candle eye, a grin with two white teeth, a paler belly, its lure bobbing on a curled stalk.
- **The orbs** (green, blue, the wisp, the sparkler): an octagon of dither with two specks for a
  face (`docs/art_style.md`: never dither anything small). Now a round flat-toned glow with a
  brighter heart and a gleam, a little flame of a tail that flicks between frames, two eyes and
  a small "oh".
- **The cricket and the grasshopper**: legs straight down at the corners and feelers like horns,
  a little dog. Now low along the ground on short bent legs, the hind leg a drumstick thigh over
  its back with the shin folded down to the ground, lifting to fiddle; feelers forward.
- **The twig knight**: a long body on straight legs, a dachshund or a table. Its legs are thin as
  twigs (never outlined, or they stand like fence posts), behind its body, bent up at the knee and
  splayed long, the front pair forward, the back pair back; the salute lifts one to its helmet.
- **The woolly bear and the glowworm**: a sausage with battlements and a pickle. Both are round
  segments now (`beads`: each a little ball, a seam where the next overlaps it), on an arch that
  rises as they inch, with little legs and a face; the bear's outline gives way to fuzz over its
  back, in the colour of the band under it, and its black is lit enough to show its beads.
- **Markings**: the skull beetle carries a little smiling skull (`skulled`), the reed frog's pale
  stripe runs down its flanks to its legs (by its mouth it read as two tusks), and the zebra and
  bold jumping spiders' faces are grey so their big eyes show (black on near-black before, the
  spider rules kept: still round, fuzzy, stubby-legged). The beetle family's 16 is drawn from
  the 24's numbers now, as the others are.
- **Fibi and Dolly facing her** (sitting, Fibi's beg, Dolly's spin) had no muzzle and read as a
  black cat and a bowling pin. Each has a soft grey muzzle (`u`, `muzzle` in `sprites/pets.ts`)
  under the eyes with the nose on top, and the same grey on the snout side on, so the two views
  agree. Black dogs stay black; the side views, the cats, Gary and the ghosts read and are as
  they were.

**Left as they were**, and why: the frogs and toads, the firefly, the mist newt and the Hercules
beetle (L6's redraws, which read); the axolotl, jellyfish, crawdad, snails, boo slug, wiggle
worm, roly-poly, bow spider, peacock jumper and the orb pair (they read at 3×); the beetles' shape
(it reads; only its 16 and the skull changed); the catfish, fog eel and mud puppy, ranked fine-
(the catfish a dark plank its whiskers save, the eel's fin dashes a little like a spine, the mud
puppy's gills like a bow on its back) and left for a later eye; the frogs' 16s (the old box,
seen only in the gallery); the monarch's veins (the new moth reads as a butterfly; the monarch's
black margin would be a mark like the mourning cloak's, small, for later).

**Held by** `tests/sprites/critters.test.ts`: every redrawn critter at 16 and 24 (the nooks and
the bag as before), each 16 as wide for its height as its 24 within a quarter and two thirds its
size within a pixel and a half, its keys a subset of the 24's and its main colour among the 24's
three, every redrawn fish a wrist narrower than its tail and body, and the dogs' muzzles. Before
and after side by side were rendered and looked at (the session's scratch); smoke's critters,
pets and hud pass, and the whole run; `npm run perf` at Close within its noise (the bakes are the
same sizes); `looksHeld` unchanged.

**Rejected:** redrawing every critter (most read; the families were the fault); a fifth outline
colour or thicker outlines for the dark creatures (the palette rule: outlines are a shape's own
darkest tone); a lighter coat for Fibi and Dolly (they are hers, and black); drawing each 16 by
hand (a 16 from the 24's numbers can't drift from it, which is how the crawlies were already
drawn); a shape class by fixed aspect buckets in the test (a minnow sat on the line between
"square" and "wide"; the ratio of ratios says the same without the cliff); more fish shapes per
species (a family's shape in its own colours is the art style's rule, and the wrist was enough).

## 363. The scenery: the bare trees kept to the woods, Whisperwood's creek curled round at the hedge, the frozen pond's ring kept (1.3's F4, 2026-10-25)

_Session F4 of the 1.3 plan (decision 357), for V1.1's art notes (decision 356): the broken trees,
the creek's east end and the frozen pond's ring. No save change, no map change, no tile's
walkability moved. Personal touches parked (decision 177): every look is the warmest default;
nothing was asked._

- **Where a tree stands says which shapes it may take.** `parseMap` gives each tree a `grove`: a
  wood's `edge` (its footprint in the edge or the line inside it, `EDGE_DEPTH` 2, the band A2's
  edge test reads), anywhere else in a wood (`woods`), or within `GRAVES_REACH` (4 tiles) of a
  gravestone (`graves`); a tree that's none of them is tended. A map says it's a wood with `woods`:
  Whisperwood, Lantern Shore, the castle hill and the hidden clearing (the clearing's trees are the
  wood round it). The town, the fairground and Boo Acres are tended. `lookOf` deals a tree's form
  from the nine by its tile as before (`treeFormOf` in `sprites/props.ts`), keeps it if it's in
  leaf (the three round, the conifer, the birch, the poplar) or may stand there (the edge: dead,
  leaning, broken; the woods and the graves: dead), and otherwise deals again among the six in
  leaf from the tile; a broken tree by the graves is the dead one, so the graveyard keeps its
  spooky tree. Deterministic from the tile and the map, as before; no tree's colouring changed.
- **Counted** (trees: dead, leaning, broken, before → after): the town 18: 3, 0, 3 → 1, 0, 0 (the
  dead tree by the graveyard's east fence, where a broken one stood; her yard's, the castle road's,
  the farm sign's, Cobweb Corner's and the pond's are in leaf); Whisperwood 184: 22, 15, 19 → 22, 6,
  5; Lantern Shore 110: 9, 17, 11 → 9, 7, 6; the castle hill 146: 16, 20, 17 → 16, 9, 6; the hidden
  clearing 95: 17, 10, 9 → 17, 3, 4; the fairground 16: 1, 0, 3 → 0; Boo Acres 12: 1, 3, 2 → 0. No
  critter or crawly reads a tree's form (`habitatsOf` knows `tree` by prop id), Wes lurks by any
  tree, and the spots are tiles, so nothing but the look moved.
- **Whisperwood's creek curls round at the hedge.** The hedge on a place's edge was always taken
  as the edge (off the map, so water beside it ran on), so the creek's east end ran into the hedge
  and was cut square by it. Now an edge hedge is the edge only where water leaves through a gap in
  it, a wet tile along that edge within two (`wetAround` in `sprites/banks.ts`): the creeks out to
  the shore and in from the woods run on as before; where water meets the hedge unbroken, the
  hedge is dry ground and the bank, with its stones and wobble and winter drift, curls round to an
  end in the creek's last tile. Only Whisperwood's two end tiles draw differently (the whole
  place's overview differs only in that box); Boo Acres' pond by the west hedge reads the same.
- **The frozen pond's ring is kept**, looked at once more at Close on Christmas Eve's night
  (smoke's `frozen-pond`): the open water is the fountain's basin and no wider, ringed with lit
  plates, its jets and lamps going, so it reads as the fountain keeping its water open, not a bug.
- **Looked over:** `npm run sprite -- 'place:*'` before and after, `'season:*:town'` and
  `'season:*:whisperwood'`, the creek's end at 3× in autumn and winter, and smoke's `close-town`,
  `close-town-side`, `creek`, `whisperwood`, `frozen-pond` and the seasons' screenshots. Nothing a
  pixel or a row would fix turned up. **Logged** in the art notes: the creek meeting the dirt path
  square at the footbridge's site (a bank there wants the track and the ice's field to agree), the
  ghost daisies and meadow flowers green under winter's snow (gathered all year), and the dead
  tree bare of snow in winter.
- **Held by** `tests/sprites/treeForms.test.ts` (the broken and leaning trees only in an edge, the
  dead only in the woods' and graves' groves, each tree the same every time; the town bare but
  for the graveyard's dead tree, the fairground and Boo Acres in leaf, each wood keeping its dead
  and its broken trees), `tests/sprites/ice.test.ts` (the creek's end banked against the hedge,
  the creeks through the hedge's gaps running on), `seasons.test.ts`'s broken tree found in
  Whisperwood's edge, and W1's overlays and arrivals snapshots unchanged (never `-u`). The suite,
  smoke whole (622 of 622) and `smoke:offline` pass.

**Rejected:** a tree prop of its own for the woods' bare trees (A2's reasons: a row in every system
that knows trees); dealing the edge more broken trees to make up for the woods' interior (the note
was "not too many"); letting a broken tree off the edge fall back to the dead one everywhere it
may stand (the woods' dead trees would have doubled; only by the graves); the fairground's
hedge as a wood's edge (a fair is tended); every tree by the graves dead (three would crowd the
fence; one reads as the graveyard's); a reed clump at the creek's end (reeds stand in water, not
ice, and the curl of bank alone closes it); a map change at the creek (the tiles stay, W1's
snapshots hold them); ice over the fountain's tiles in winter (the ring reads as a reason).

## 365. The forwarders dropped, the save stamped by the world's clock, 1.2's town in the overlays snapshot (1.3's F6, 2026-10-25)

_Session F6 of the 1.3 plan (decision 357), for V1.1's "Where it hurts" 4 and 7 (decision 356).
A refactor: nothing she sees changes, no save change (still v55), `looksHeld` unchanged,
`src/sprites/` untouched. 364 is F5's, the touches; the gap is left for it._

- **`Home`'s twenty-seven forwarders are gone** (W2's, decision 341: `room`, `here`, `built`,
  `has`, `enter`, `build`, `extensions`, `canGrow`, `grow`, `layout`, `placed`, `placedIn`,
  `everyPiece`, `wallpaper`, `flooring`, `pieceAt`, `surfaceUnder`, `ridersOf`, `canWalk`,
  `takeOut`, `move`, `turn`, `putAway`, `showIn`, `onShow`, `paper`, `lay`), and every reader
  asks `home.rooms.<x>`: the sheets' Api (`wiring/apis/home.ts`), `HomeView`, `main.ts`, the
  services (`Decorator`, `Display`, `Broom`, `PetCare`, `Workbench`, `Belongings`), the areas, the
  world and 12 test files. `Home` is the chest, the papers and floors she owns, and `rooms`.
  **`Neighbourhood`'s ten** (W3's, decision 342: `talk`, `reply`, `give`, `favour`, `doFavour`,
  `feel`, `feelingOf`, `startTalk`, `endTalk`, `talkingTo`) are gone, readers on `world.talk` (the
  view's two reads in `render/villagers.ts` and 22 test files). The compiler found every reader
  (delete, then `tsc`); the readers it can't see, smoke's and perf's `window.world.home.*` and
  `window.world.neighbourhood.*` in `scripts/`, were found by grep and moved with them.
- **`keepTown` stamps `updatedAt` and `lastPlayedAt` with `world.clock.now()`**, so a town played
  under a dev build's `?day=` is saved as played then. On her phone the clock is `systemClock`, so
  the stamps are the same `Date.now()` as ever. `createdAt` stays the phone's own time: the weekly
  nudge counts from it against `Date.now()`, and a made-up creation day made it fire every time.
  `tests/wiring/keeping.test.ts` (a DOM file) holds the stamps by a fake clock moving.
- **The cloud keeps real time.** It orders towns by `updatedAt` (`savedAt` up, `check(opened)`
  down), so a town stamped on a past `?day=` would sort behind every real one and be offered
  "a newer town in the cloud" on each load (smoke found it: the whole run's fake cloud holds a
  real-time town from its first page). `keepTown` therefore hands the cloud the phone's real time
  for a town played on a made-up clock (`world.clock !== systemClock`: `?day=` or `?hour=`) and
  asks it nothing, as its own stamps are fiction; with the real clock, which is every phone's
  and every real session, nothing differs from before. The dev server has no `api/save`, so this
  only shows in smoke's fake cloud: its "opened behind the cloud, it asks before taking the newer
  town" check opens on the real clock now (`?day=` pages are never asked). **Rejected:** a
  phone-side real stamp beside the save (more machinery on her phone's save path for a dev-only
  case); leaving the cloud on the fiction (the offer card over every smoke section after the first
  real-time page); moving `settings.ts`'s restore onto the world's clock (a restore is the
  phone's own act, real time, as the cloud's).
- **1.2's lived-in town is in W1's overlays snapshot** (`lived-in-v55` added to `SAVES`): its first
  snapshot taken from the code as it stands, the one addition; the existing snapshots, and the
  arrivals', are byte for byte what they were (never `-u`).
- **Held by** the suite (2,719 tests), the lived-in fixtures, the overlays and arrivals snapshots,
  `looksHeld`, smoke whole (622 of 622) and `smoke:offline` (10 of 10). `npm run perf` at Close,
  21:30, three runs each alternating, `v1.3-dev` and F6 each served from a copy of its own, means
  in ms (base | F6): town update 0.84-0.89 | 0.74-0.86, draw 35.4-37.1 | 33.7-36.1; home update
  0.72-0.84 | 0.69-0.84, draw 19.8-20.5 | 18.6-20.4; yard draw 34.2-35.7 | 32.6-37.9; back room
  update 1.10-1.17 | 1.10-1.25, draw 23.4-24.4 | 23.4-25.4. Every row within the other's spread:
  noise, as a one-line forward is not what a frame costs.

## 366. 1.3: the review after the last week, one card folding 1.2.1, 1.2's town opened as her phone will, F5 dropped, and the docs written for whoever comes after (2026-10-25, 1.3's V1.3)

_Session V1.3 of the 1.3 plan (decision 357), the last session of the last plan: the review after
F1, F2, F3, F4 and F6 (decisions 360–363, 365), and the release PR #219 (`v1.3-dev` → `main`)
brought up to 1.3 for the user to merge. No save change (still v55). 364 stays unused._

- **F5 is dropped**, at the user's word on 2026-10-25: "we will hold on any more personal
  touches, want to focus on a fun game instead". It never ran, nothing was asked, and the parked
  questions stay in the handoff's "Still to put to the user" as decision 177 left them.
- **One card for her, `1.3`.** Her phone is on 1.2 (`main` at PR #201). F1's `1.2.1` row was
  ready to cut the day F1 merged, but no patch went out, so no phone saw it. By decision 324's rule
  it is folded into one `1.3` row of five lines in the mayor's voice: the moon's visitors twice a
  month ("Only a fussy full-moon few still wait the month", since the moon-bound critters keep the
  full moon's night); the Cabinet and Today saying which day; the creatures redrawn (F3: bats'
  wings, moths' two pairs, fish tails in their shadows, wispy orbs, Fibi's and Dolly's muzzles);
  the town's trees in leaf (F4); and a lighter town on her phone (F2), with the mayor's last typed
  note for a while, warm and without goodbye ("we'll all be right here every day, just as you left
  us"). P.S. "I shall keep the typewriter oiled, just in case. The W still sticks. I have grown
  rather fond of it." `notesToShow('1.2')` is exactly that card (`tests/systems/patchNotes.test.ts`);
  the `1.2` row stays as shipped. F6 gets no line.
- **1.2's town, opened as her phone will.** `lived-in-v55.json` in a 1.3 dev build with notes last
  seen `1.2`, at Close, Far and sideways: the title, one card (`What's new in 1.3`, five lines,
  scrolling to its P.S. upright and in the sheet's right column sideways), then Cody's hello ("7
  days!" and a visit's gift), save v55 with no migration, no error notes; the one console error is
  the unlinked cloud's 503, as on her phone today. Then played on by taps with a scratch driver on
  smoke's helpers (decision 324's method): 12 October, the day after the new moon, Today said "25
  critters are visiting out of season" and the Cabinet's shadows said "the day after each full or
  new moon" and "Out now!"; a tree shaken, Ollie talked to, a skull beetle netted by day and a
  velvet bat by night, the bag and the Cabinet looked at with the new art; 13 October, Today and
  the Cabinet again ("next tomorrow" the night before, as it should), a talk, home, the back room's
  planter still growing its pumpkin. The save afterwards has the same shape as before (only ids
  moved: two critters caught, the window's takings), so **no new fixture**: `lived-in-v55.json`
  stays the newest, and the release changes nothing in the save.
- **The shakedown** looked at the redrawn creatures in the world (the velvet bat over her net at
  night), the bag, the Cabinet's shadows and the museum at phone size, every critter on one sheet
  (`npm run sprite -- 'critter:*' --sheet`), the town's trees by day and night (in leaf, the
  graveyard's one dead tree), the fish shadows on the pond, Settings, Today's and the Cabinet's
  moon wording, and smoke's whole run. **Fixed**: smoke's `yard` section, which walks to her yard's
  tile (4, 11) and taps Decorate, met Hazel calling on her stood on that tile on the real clock (25
  October, late morning), said hello, and the talk sheet hid the tray; the section now puts the
  talk away first. Smoke 622 of 622, `smoke:offline` 10 of 10. **Logged, not fixed**: smoke's
  real-clock sections as a kind ("Where it hurts" 4, new); nothing new in the art notes; F3's and
  F4's leftovers as they left them.
- **Perf**: 1.3 against 1.2 served side by side (`origin/main` extracted to a copy of its own, 1.3's
  `scripts/perf.mjs` for both), alternating: two runs each at Close by night, one each at noon
  and at Far by night and by day. Every update is a quarter to a half under 1.2's (the town
  0.93–0.98 ms against 1.29–1.32), so F2's gains hold on her phone's build; draws at Close by
  night 1–4 ms under almost everywhere, the back room crossing; the town at Far by night the one
  row over (70.5 against 62.8, a run each, within the swing Far's town has shown before); no
  frame doubled; the heap the same within half a megabyte. The table is in
  `docs/architecture.md`, "1.3, V1.3's review".
- **Docs, for a session a year from now**: the handoff's new "If you are starting cold after a
  long gap" (what the game is, where it's deployed, how to run and check it, the user's own steps,
  how a plan was run, what's logged, what to do before changing what she sees); "After 1.0" says
  1.3 is #219 and `main` after it is the game as it stands, with the user's steps; the 1.3 plan's
  sessions recorded under "1.3, the last week", and "How 1.3 was run"; "Still to put to the user"
  parked with the user's word of 2026-10-25; "In progress" empty. `docs/architecture.md`'s "Where
  it hurts" rewritten for after 1.3 (six items, the done list one paragraph) with 1.3's perf
  table; `CLAUDE.md`'s "Project" (the 1.3 plan complete, 1.3 the release, no plan after) and the
  integration-branch paragraph (`v1.3-dev` ends with 1.3, the next is made from `main`).

**Rejected:** two cards at one opening (`1.2.1` and `1.3`) of a release she gets at once; a new
fixture with the same shape as 1.2's (a fixture holds a release's save shape; 1.3 has none of its
own); saying goodbye in the card (the town goes on and nothing expires, decision 11; the mayor
only stops typing); opening smoke's real-clock sections on a named day here (a change to how a
whole run meets the town, for a later session that wants it); running F5 with the defaults (the
user said hold).

## 367. The plan for 1.4 and 1.5: shinies, a winter wardrobe and sets, ice fishing, the night sky, a photo mode, an attic and a seventh pet (2026-10-25)

**Context:** 1.3 shipped at midday (PR #219). The user has most of the week's usage left and
asked what else it could buy; told the choices, they said "go for it". No personal touches
(decision 177, held again 2026-10-25); no refactors; "a fun game".

**Decision:** `docs/v1.4_plan.md`: seven content sessions and a review from `v1.4-dev` (made from
`main` today, in `vercel.json`'s no-preview list), every one Opus, two at a time by files, 1.4
after shinies, the winter wardrobe and sets, and ice fishing; 1.5 after the night sky, the photo
mode, the attic, the pet and the review. Content on the seams the earlier plans made: a critter a
row, a set a const and a row, a piece a row and a print, a project a row, a room a row.

**Rejected:** a new neighbour (a week isn't a themed release, decision 270); more recipes or
happenings (she has 52 and 20; they're not what she does most); a second Cabinet of stickers or
postcards (a shiny of what she already hunts is more of the same joy, not a new chore); refactors
(nothing she sees).

## 370. Shinies: a second palette for every critter, dealt from the slot, kept as items of their own, charmed after nine months (2026-10-25, 1.4's G1)

**Context:** the 1.4 plan's G1 (decision 367): once in a while a critter is the wrong colour on
purpose, and prettier for it. Every critter (70 now) needs a shiny drawn by palette swap only,
dealt the same for anyone who looks, caught as the same critter with a mark, shown in the
Cabinet, the museum and the figurines, two shelves, and told.

**Decision:**

- **The looks**: a `Shine` per critter in `SHINIES` (`src/sprites/critterLooks.ts`): a gem (one of
  nineteen `GEMS`, each a palette colour used as a `ramp`'s base), an `accent` gem on some keys,
  and `keep` for keys left as they are. `shinePalette` moves each of the palette's colours onto
  the gem's ramp, tones 1 to 4, by how light it is among the critter's own colours (0.6) and how
  light it is at all (0.4); ink, eyes, glints and fangs are always kept. `SHINY_ART` in
  `sprites/critters.ts` is every critter's frames in its shine, its glow following. Picked to be
  what the plain isn't: a golden pumpkin bat, axolotl and ghost minnow, a rose koi, a blush luna
  moth with golden eyespots, a sky-blue monarch and ladybug, a sapphire crawdad, a silver vampire
  bat and twig knight, a pearl tombstone toad, a midnight-shelled golden snail. Looked at plain and
  shiny side by side at 24, 16 and lit (`npm run sprite -- 'shiny:*' --sheet`); a dark critter's
  shiny once came out muddy (the catfish), so no colour goes to the ramp's darkest tone.
- **The dealing**: `isShinyDeal` in `systems/critters.ts`, `hashMixed` of
  `shiny:<seed>@<hour>#<slot>` modulo `SHINY_ONE_IN` (common 12, uncommon 20, rare 30, legendary 40) by the dealt critter's rarity, set on `OutCritter.shiny`. Its own roll, so it never changes
  which critter is dealt. `hashString` (FNV-1a) alone dealt the rare and legendary tiers about one
  in 44 and one in 85 in play, its low bits following the dealing's own roll; mixed, a year of
  every place and hour deals one in 12.1, 20.3, 27.4 and 41.3 (`tests/systems/shinies.test.ts`
  holds each within ±30%). A lured critter is never shiny.
- **The charm**: at an hour a day in two places, the rare and legendary kinds come out a few times a
  year each, so at one in thirty or forty a shiny of everything took **four to five years** in the
  rarity test's play (49 to 60 months, nine kinds still missing after five years). So a kind first
  caught `SHINY_CHARM_DAYS` (270) or more days ago with no shiny yet comes out shiny every time
  until she catches one (`isCharmed`, applied by `Collecting.critters` from `Cabinet.caughtOn` and
  `shinyOn`): a shiny of everything now takes **18 to 24 months, about 21**, most of a second year
  (`tests/systems/rarity.test.ts`, four starts). The plain Cabinet's fill is unchanged.
- **The sparkle**: `drawShinyGlints` (`render/critters.ts`), the critters pass's `lit` part (so
  after the light and the weather, seen by night and in fog): a four-pointed star, candle arms and
  a white heart, swelling and fading at one corner then the other every 1.8 s, the ripe twinkle's
  way but slower and brighter, with a fleck beside it at its brightest. Over a fish's shadow too.
- **The mark**: a shiny is an item of its own, `ShinyId` = `` `${CritterId}Shiny` `` (rows made in
  `src/data/shinies.ts`, kind `critter`, "Shiny luna moth"), as a blue rose is a rose's rare
  harvest and each bracelet its own id: the bag, the chest, the display pieces, selling and giving
  all work unchanged, where a count beside the plain one would have needed every one of them to
  choose. It sells for twice its plain self (`SHINY_VALUES`). Its icon is its shiny self at 24
  with a sparkle in the top right corner, ringed in ink where it lies over the critter
  (`sparkled`). The pop of a catch shows it.
- **The Cabinet**: `shinies` (the day she first caught each kind shiny) and `shinyShown` (the cases
  that show a shiny) on `CabinetSnapshot`, **save v56**; a step that gives a v55 town none. The
  Cabinet's cases wear a drawn sparkle (`badge: 'sparkle'` on a collection `Entry`, new) for a
  kind she has had shiny, the card shows the shiny beside the plain and when she first caught it,
  and the sheet's line counts "n of 70 shinies".
- **The museum**: a shiny goes in its case in place of the plain one, once (`Cabinet.donate(id,
true)`), whether the plain was given first or not; the To donate tab lists shinies, the case
  draws it (`RoomView.onShow`), Wrapunzel has three labels of her own for it (`MUSEUM_SHINY`).
- **Figurines**: `Carvable` takes `ShinyId`, so `FigurineId`'s template gives `lunaMothShinyFigurine`
  with no new type; painted from the shiny's picture on a gilded plinth. `CARVABLE` and
  `FIGURINE_IDS` stay the plain ones (the figurines' shelf is unchanged and still finished where it
  was); `EVERY_CARVABLE` and `EVERY_FIGURINE` add the shinies'.
- **Shelves**: `shinyFamilies` (a shiny of every family: a framed shiny luna moth, `framedShiny`)
  and `shinies` (a shiny of every critter: the shiny orb pair under a dome, `shinyDome`), a
  `{ shiny: 'family' | 'all' }` shelf read from `ShelfFacts.shiny`, Wrapunzel's letters.
- **Told**: Today's line while a shiny is out where she is ("Something glittered by the frozen
  creek", never which; `Collecting.shinyHere`, `TodayFacts.shiny`); a `shiny` small-talk topic
  ahead of `caught`, three lines a neighbour, when she caught one today
  (`Collecting.shinyToday`, `Around.shiny`); the `caught` moment's `shiny` and `firstShiny`, a
  toast of its own ("It's the wrong colour on purpose, and prettier for it."), the `shinyCatch`
  cue (the catch's chime and a quick glitter rising to B7) and a shower of sparkles.
- **Notes**: 1.4's `NOTES` row, made here and G2's at once (they ran side by side), folded at the
  merge into one: two lines each, the shinies first, G2's P.S.; one left for G3.

**Rejected:** a `shiny: true` on a bag stack or a count beside the plain (every keeper and sheet
would choose plain or shiny; the precedent is an id each); new grids (the brief, and the 16 is the
24 drawn small); a shiny lured by a meal (a lure is a promise of a critter, not of a colour); the
brief's rates without a charm (four or five years); raising the rare tiers' rates instead (the
brief's "rarer up the tiers"); a per-catch counter for the charm (a new count in the save, where
the first catch's day is already kept); a second nook in a case for the shiny (the cases are laid
out for one of each, and in place is what she'd show off).

## 371. A winter wardrobe of sixteen pieces, Cosy Cabin and Midnight Observatory (2026-10-25, 1.4's G2)

_Session G2 of the 1.4 plan (`docs/v1.4_plan.md`). No save change. Personal touches parked
(decision 177): the pieces, names, colours, words and prices are the warmest plain defaults._

- **Sixteen pieces** (`src/data/outfits.ts`, cuts in a new `src/sprites/doll/winter.ts`, the
  hats in `doll/hats.ts`, prints in `doll/prints.ts`), each painted on her regions and measured
  from the body (`measureOf`), so each lands on any build: a duffel coat to the knee with toggles
  and its hood behind, a quilted puffer a pixel out past her, a long striped scarf, mittens, a
  snowflake bobble hat with ear flaps and plaits, fluffy earmuffs, cable-knit tights, snow boots
  with a fluffy cuff, a Fair Isle jumper, a long chunky cardigan, tartan flannel pyjamas (top and
  bottoms, a new `tartan` pattern, piped in cream), a dressing gown with a shawl collar and belt,
  a bat onesie (a dress: feet, a pale tummy, little wings on its back) with a bat hood, and
  fluffy slippers. Every one comes in a blue but the bat's two (ink, plum, lavender, as a bat is).
- **Slots.** No new slot. **The scarf is the `necklace` slot**, drawn after `outer` and outlined
  all round (`LYING_OVER` in `cuts.ts`), so it lies over any coat, its tails behind her arms;
  she wears it or a pendant, as a person does. The rejected ways: a slot of its own (a rail, a
  save field and a layer for one piece) and `outer` (then no scarf over the coat, which is the
  point of one). The coats, the cardigan and the gown are `outer` and `JACKETS` (sleeves up with
  her arms); the duffel and the gown hang over her legs (`HEMS`), so boots go under them; the
  earflap hat and bat hood rise a few rows (`BOBBLE_ROOM`, `EAR_ROOM`) like the bobble beanie.
- **A coat done up hides her top on raised arms.** In a pose with her arms up, the `over` layer
  dressed her top again, so a band tee's print showed through a closed coat. `DONE_UP` (the
  duffel, puffer and gown) now leaves the top out of that layer. No old look changes: no old
  piece is `DONE_UP`.
- **Her looks held.** `tests/sprites/looksHeld.test.ts` keeps every old hash over the pieces
  there were (`BEFORE`), and holds the winter pieces in a describe of their own, so the snapshot
  only gained lines. `npm run sprite -- 'doll:winter:*'` draws each winter look every way, posed,
  sat and acting.
- **Where they're sold:** Cobweb Corner, November to February only, by a `months` on a
  `ShelfRow` (`stockOf` reads the day key's month): **Winter woollies**, two pieces a day from
  the sixteen, and **This week's snug look**, one whole look a week (`everyWeek` with `sets`: a
  snow day, nights in, a cosy afternoon, a bat at bedtime, out in the cold). Both shelves go
  last on the counter, so every shelf before them deals as it always has. Prices 220–620,
  within the economy test.
- **Ollie's catalogue is unchanged.** The plan had the pyjamas and slippers there "once seen",
  but clothes are kept once (decision 260): she never needs a second, and the catalogue lists
  only what she has had. Seeing a thing on a shelf isn't kept anywhere, and keeping it would
  touch the save; the woollies shelf brings each piece round within a winter instead.
- **Two sets** (`SUITES` rows in `src/data/sets.ts`, `ThirdSuitePiece`, art in a new
  `src/sprites/setsThree.ts`, 13 pieces, 300–880 Candy, in Gourdon's book and on the shelves as
  the eight before): **Cosy cabin** (honey logs, red plaid, cream, moss, an iron stove): a log
  stove whose fire `frames`, a braided rag rug, the not-a-bear rug (patchwork, buttons and a
  stitched smile: plainly a rug), a rocking chair (a seat), a log cabin bed, a mug tree (`SMALL`)
  and a twinkly garland on the wall whose bulbs twinkle by `frames` glows; **Midnight
  observatory** (dark wood, navy, brass, plum velvet): a brass telescope that `plays`, a
  celestial chart, a moon on a stand that glows after dark (`SMALL`), a velvet chaise (a seat), a
  candle cluster that flickers (`SMALL`) and a constellation rug. A sixth piece, the rug, so the
  set is a room like the others (six to eight each, held by `tests/data/sets.test.ts`).
- **The telescope is an instrument of its own,** `telescope`, with one tune, the "Starlight
  Lullaby" (`TUNES`, notes in `src/audio/pianos.ts`: a slow waltz of chimes), and its toast wears
  the telescope glyph.
- **A seventh window paper**, `starWindow` (`src/data/wallsAndFloors.ts`): tall round-topped brass
  windows on navy with little gold stars; at dusk and night its glass shows twice the stars.
- **1.4's `NOTES` row** is made here (G1 and G3 add theirs; five lines at most): three lines on
  the woollies, the sets and the snug look, and a P.S. in mittens.

**Rejected:** knitwear dithered (art_style: never dither anything small; knit is rows of its own
tones instead); a bear rug with a bear's head (it had to be plainly a rug); the winter clothes in
the year-round boutique (a dressing gown in July; the looks are their own weekly shelf in
winter).

## 372. Ice fishing: the fish swim on under the frozen pond, four winter fish, and Gourdon's ice hut with a hole in its floor (2026-10-25, 1.4's G3)

_Session G3 of the 1.4 plan (`docs/v1.4_plan.md`). No save change. Personal touches parked
(decision 177): the names, words, colours and prices are the warmest plain defaults._

- **The ice rule.** The town's pond is frozen over from 15 December to 15 January (`FROZEN`,
  decision 126, kept as it is: their first date was ice skating, and Nessa's skating and the
  pond's look are built on it). Until now nothing swam under it (`Collecting.canBe` refused a
  frozen tile). Now a frozen tile of the pond is still a fish's water: the fish are dealt into it
  as ever, drawn as their shadows at a lower alpha (0.3 against 0.6, `critterDrawable`'s
  `underIce`) with no rings, and a tap on one walks her beside it (onto the ice on her skates, or
  the bank; never onto the fish's own tile) and casts. The hole is drawn on the ground under the
  float only while her line is in on ice (`holeOf`, `drawHole`, the fishing pass's new `ground`
  part, the one change to `OUTDOOR_LAYERS`): dark water, the ice's thickness down its far side, a
  wet rim and lumps of slush, the float's rings kept inside it. Open water is unchanged. Only fish
  are dealt onto water, so nothing else is ever on the ice; a shy critter's drift keeps off it.
- **The lake and the creek stay as they are.** The plan says the lake is ice in winter, but it never
  was: only the town's pond has `Decorations` and freezes, and the lake's melt where the creek
  meets it (decision 352) says the lake is open. Freezing it would re-lay Lantern Shore's ground
  and walkability for a season; the winter fish swim in its open water instead. The creek is ice
  all year but frozen to its bed: no fish are dealt there, as before.
- **Four winter fish** (`CRITTERS` rows, `season: [12, 2]`, `where: ['town', 'lanternShore']`): the
  **icicle smelt** (common, all day, a slim silver-blue minnow), the **bobble perch** (uncommon,
  7 to 19, a striped perch with a white bobble on its back fin), the **aurora trout** (rare, 17 to
  5, its side banded mint and lavender, glowing after dark) and the **cold moon sturgeon**
  (legendary, 18 to 5, a winter full moon: frosted pale, bony plates down its back that glow, a
  long upper tail lobe, whiskers). New shapes `perch`, `trout` and `sturgeon` in
  `sprites/critters.ts`, drawn at 16 and 24 from the 24's numbers as F3 drew the fish (held by
  `tests/sprites/critters.test.ts`'s redrawn list); a shine each (gold smelt, ruby-and-gold perch,
  midnight trout with a gold band, gold sturgeon with pearl plates); sizes; values 30, 75, 240 and
  520, in the tiers' bands.
- **A moon-bound critter with a season visits on every full moon out of it** (`isVisiting`), so
  the sturgeon is never more than a month away (decision 360's rule for the moon-bound). The only
  such critter is the sturgeon; every other's dealing is unchanged.
- **The museum** takes 74: the fish outgrew their case (twelve nooks), so a tenth case shows fish,
  beside the fossils' at the top of the room (`crumbs`' fixtures, the same overflow V1's R5 gave
  the crawlies). Wrapunzel's full-museum letter is `museum:74`; `museum:70` joins
  `MUSEUM_FORMERLY_FULL`, so one already had still reads.
- **The rarity test**: the Cabinet's fill is now 7.6 to 11.4 months, 9.1 on average (it was 7.5 to
  10, about 9): a January start meets the cold moon sturgeon and the winter fish on the winter's
  full moons, so the ghost bat at the castle comes last at 11.4; the bound is raised from 11 to 12
  and said in the test. A shiny of everything is 20.4 to 23.6 months (unchanged bounds).
- **The ice hut** (`PROJECTS.iceHut`, Gourdon's idea in its blurb and letter): on the pond's
  north-east bank at 31,38, two tiles by two, its door on the right onto 32,40 by the water; 3800
  Candy, 70 wood, 20 stone and 6 ghost peppers (for the stove). Posts, a frame of bare timber on
  runners, and a raspberry shanty with cream trim, a plum gable, a stovepipe that smokes, a round
  window lit after dark, a lamp, a fish on a board over the door, an auger and a bucket. Its door
  is in the town's `doors` and found through `Sites` once built (`MapZone.building`). W1's
  overlay snapshots don't build it, so they're unchanged; a test holds that building it changes
  only its own four tiles.
- **Inside** (`INTERIORS.iceHut`, 7 by 4): the round-window paper, oak boards, a pot-bellied stove
  whose fire `frames` and whose pipe runs up the wall, a bench with a knitted cushion and
  Gourdon's flask, a stump to sit on, and the hole (`FIXTURES.iceHole`, `fishing: true`). Walking
  up to it casts (`World.fishHole`, `Fishing.castInHole`): **two fish an hour** come under it
  (`fishInHole`, `HOLE_FISH`), dealt from the day and hour as the water's are, from the town's
  fish about then, **the winter fish alone in winter** (December to February, "any winter day",
  whether or not the pond's frozen) whenever one is about, and the pond's own the rest of the
  year; shiny and charmed as in the water; kept in `Takings` as `iceHut:critter:<hour>:<slot>`.
  Once she has had both, the hole says nothing's nibbling till the hour turns. Her rod comes in
  with her there (`Hands`' `fishingIndoors`, a room with a fishing fixture), her line and the
  tension bar are drawn in the room (`RoomView`), and the line comes in if she leaves.
- **Told**: Today's `iceFishing` line on every frozen day ("The pond's frozen thick enough to
  fish", a tap out onto the ice), its key once a winter so the dot comes once; the Cabinet's
  winter season shows the four (they're winter's by their rows); a catch on ice or in the hut is
  a `caught` like any. 1.4's notes' fifth and last line.

**Rejected:** freezing the lake (above); fish under the creek's ice (a year-round ice fishery the
plan didn't ask for, and every fish's dealing at two places would shift); a longer `FROZEN`
(settled by the user's touch, and the hut gives all winter); the hut's hole as an `opens` sheet
(fishing is the world's, not the HUD's; a `fishing` fixture flag the world reads, as `plays` is);
an unlimited hole (two an hour keeps it a treat beside the pond's three or four); a new save field
(the hut is a project in `Works`, its catches in `Takings`); the sturgeon with no season (the
brief's four are winter's own).

## 373. The night sky: a telescope by the castle gate, fifteen constellations traced by taps, three months to find each, and a star chart (2026-10-25, 1.5's G4)

**Context:** the 1.4/1.5 plan's G4 (decision 367): a telescope, a constellation a month to trace by
taps, a star chart in the Cabinet, the meteor shower showing them all, two shelves, the sky over
the castle hill. Personal touches parked (decision 177): the shapes, names and words are the
warmest plain defaults.

**Decision:**

- **Fifteen constellations** (`src/data/constellations.ts`), spooky-cute shapes of five to nine
  stars in a 60×40 box, lines between them: the Snowflake (January), the Candle, the Toadstool,
  the Moth, the Broom, the Lantern, the Key, the Cat, the Cauldron, the Bat (October), the
  Pumpkin, the Ghost (December); and three while a holiday's decorations are up (`decorOn`): the
  Sweetheart (Valentine's), the Egg (Easter), the Christmas Star. Each has two lines about it.
- **Findable: this month's and the two months' before** (`findableOn`), and a holiday's while
  its decorations are up, and on a meteor shower's night (V1's R3) every one. A month alone would
  leave a missed month a year away; three months means a month of rain or a busy few weeks loses
  nothing, and still each is its season's. The chart takes a year at most, nothing on it more than
  a year away, and is never lost (decision 11).
- **The sky is open after dark on a clear day** (`skyOf`): the snack's night, 8pm to 5am
  (`isNight`), by the day's own weather. By day the castle's telescope toasts "the stars come out
  after eight", in rain or fog "cloud, cloud and more cloud".
- **The telescope** is a prop, `telescope` (a brass tube on a wooden tripod, `src/sprites/castle.ts`),
  at tile 11,39 on the castle hill, beside the gate's left post, off every spot, dig spot and site,
  in `CASTLE_LEGEND` as `I` (the shared legend is full, "Where it hurts" 15). Its tile is solid,
  so `tests/world/overlays.test.ts` and `arrivingAtProps.test.ts` were retaken for castleHill
  alone. **At home**, the observatory set's brass telescope and Hazel's ten-heart telescope
  (`STARGAZERS`) open the same sheet after dark on a clear night, through the piece's arrival in
  `World` beside its `plays` (the Starlight Lullaby plays under the stars); by day they're just
  telescopes. A list, not an `opens` on the furniture row: a piece opening a sheet only sometimes
  is a rule, and the rule is the world's (`Stargazing.lookUp`).
- **The trace** (`tapStar`): the stars in the row's order; the next one lights and draws every
  line whose both ends are lit, the last lights the whole; any other star only twinkles, and
  shows which star is next for a moment (decision 272's skill with a floor). The first star
  pulses to start her off. Nothing is scored: there's nothing to fail, and a grade on a shape she
  either traced or didn't would only be a way to feel she did it badly. A trace isn't saved: a
  sheet closed halfway starts the shape again.
- **The Sky sheet** (`src/hud/SkySheet.ts`, `SkyApi`): tonight's line, the stage (96×64 of the
  sky's pixels at a whole scale: the title's dithered bands, a seeded field of faint stars kept
  off the shape, tonight's moon as the title hangs it, `drawMoon` exported), its words in a box of
  fixed height so the stage never moves under her finger, and a chip for each of tonight's and
  each found before, looked at lit again any clear night. A meteor shower adds shooting stars.
- **The star chart**: `Cabinet.stars`, the day each was first traced (**save v57**, a step that
  gives an older town none); the Cabinet's **Sky** tab draws the whole sky as a map, fifteen
  cells, the traced lit in gold and the rest faint with a question mark, a tap (or a name below)
  saying what it is, or when it's up and where to look.
- **Hazel, not Agatha**, reads the stars here: the plan named Agatha, but Hazel is the town's
  astronomer already (her telescope at the lookout, her stargazing happening, the meteor shower's
  letter and star shard). Her letter after the first trace brings her star map (`starMap`, a
  keepsake); the two shelves (`halfTheSky`: any eight; `wholeSky`: all fifteen) are hers, the Bat
  framed in gold and a little night sky under glass. Agatha has her own lines in the new `stars`
  small-talk topic, which every neighbour has three of (the topics need every neighbour), said for
  two days after she traces one.
- **The world's sky**: the month's constellation, once traced, hangs faint in the top right of
  the view over the castle hill after dark on a clear night (`starsPass`, first of `lit`; `STARRY`
  in `src/data/sky.ts`), fixed to the view as a sky is, its stars breathing slowly. Only there:
  the view looks down and shows no horizon, and over the town it would be clutter. The meteor
  shower's shooting stars were already over every place (V1's R3).
- **Told**: Today's "A clear night for the telescope" (the first of tonight's not yet traced, or
  the whole sky on a shower's night), a tap taking her to the telescope; the calendar's Month tab
  shows the month's constellation's 16-pixel mark under the grid.
- **Notes**: the `1.5` row, three lines and a P.S. from the mayor (the notes need three at least);
  G5–G7 add theirs, and the review folds them to five, or into 1.4's if 1.4 isn't cut first.

**Rejected:** a month alone (a missed October a year away); every constellation any night (a
chart in an evening, and no reason to look up next month); a score for the trace (nothing to
fail is the brief); the stars over every place (no horizon to put them on); a new legend
character in the shared legend (full); an `opens` on a furniture row (a sheet only at night is a
rule, not a row).

## 374. A photo mode: a viewfinder over the town held still, four filters, six stickers, a caption, and everyone close by posing (2026-10-25, 1.5's G5)

**Context:** the 1.4/1.5 plan's G5 (decision 367): a camera in the tray and on the quick bar, the
world frozen to a viewfinder, filters, stickers from her bag, a caption, the shutter cropping the
canvas and kept through the share sheet (decision 322's path), and neighbours posing. Never the
save. Personal touches parked (decision 177): the words are the warmest plain defaults.

**Decision:**

- **The camera** is a slot on the quick bar outdoors, after her tools (`hud-quick-camera`), and a
  button in the tray (`hud-camera-open`), indoors and out. **Always there, not only when her hands
  are empty** as the plan put it: a slot that comes and goes moves her seeds under her finger.
- **The viewfinder** (`src/hud/CameraSheet.ts`, `CameraApi` built in `src/wiring/apis/camera.ts`
  by `main.ts`, as Settings' are) is a mode, not a sheet (nothing rises over the town, so it isn't
  `openSheet`'s; the photo's card after it is): `data-camera` on the HUD hides the top bar and all
  of the bottom but one strip, Done, Filters, Stickers, the shutter (bigger, in the middle),
  Caption, and in or out, each a thumb wide. A drawer over the strip holds one of the filters,
  the stickers or the caption field at a time; a line at the top says what she just did. Sideways
  the strip runs the whole width along the bottom and the photo is wider (to half again).
- **The town holds still**: lifting the camera sets `world.posing`, runs one step (so everyone
  close turns and poses, and her pets sit), and the loop stops stepping the world while it's set.
  The view keeps drawing every frame from its own clock, so the water glints, flames flicker and
  frames move; only the world is frozen. Stepping at a crawl was rejected: someone walking by
  would walk out of the photo, and a crawl is still a world that changes under the shutter.
- **The frame** is a polaroid laid over the canvas (`render/viewfinder.ts`: `frameOf`, the photo
  as big as fits with its white edge and deeper foot and a margin, square upright; the world
  outside it dimmed). The canvas is at her pixels already (`fitPixelScale`'s backing size), so the
  photo is cut pixel for pixel. **One finger pans the camera** (`FollowCamera.pan`, a look away
  from her kept to the looks that move the view, so dragging back from an edge comes back at
  once); **a pinch or the ± goes Close or Far** for the viewfinder alone (`lens` in `main.ts`,
  never written to her Settings). Putting the camera down looks back at her, as close as she had it.
- **Filters** (`src/data/photo.ts` rows, `src/render/filters.ts` the sums): plain; sepia (the old
  photo's matrix, blacks lifted a touch); spooky (the light in green, a little of the colour kept,
  the corners darkened); moonlit (cool blue, shadows lifted to navy, a seeded scatter of stars in
  the top two-fifths, lit only where it's dark). **Worked a pixel at a time, not by compositing**
  as the grade is: the photo is a few hundred pixels across, a test can hold what a pixel becomes,
  and the live picture and the photo are one sum. Live, the frame's pixels are read back and
  filtered about eight times a second (`REFILTER_MS`), put back between, since a read every frame
  is what a phone feels.
- **Stickers** (`src/systems/photo.ts`): every critter she has caught (the Cabinet's order, a shiny
  after its plain), then the dolls, squishies and keepsakes in her bag; **six at most**
  (`STICKER_LIMIT`; a seventh says six is plenty). Placed in the middle, dragged anywhere, and
  dragged off the photo to take one off (it fades as it goes). Drawn on the photo over the filter,
  as a sticker is on a print, at twice their 16-pixel icons (`bakeIcon`).
- **The caption** is a text field in the drawer, one line of 32 letters (`captionOf`), shown on the
  polaroid's foot in the page's font as she types, and written under the photo by `printOf`.
- **The shutter**: the town drawn once clean, the photo cut, filtered and stickered
  (`photoFrom`), a soft click-clack cue (`shutter`), the flash, and the party photo's card
  (`PhotoCard`, now taking its words: "Snap!", "Cody would like a copy, please.") with **Keep it**
  (the share sheet, decision 322, named for the day), **Another** (back to the viewfinder, stickers
  and caption kept) and **Done** (the camera down). Nothing is kept in the game.
- **Everyone poses**: a neighbour within three tiles (`POSE_TILES`) is held where they are, turned
  to her, and stands in a new `pose` stance (`stanceOf` while `Neighbour.posing`, set by `notice`
  from the flag `Neighbourhood.step` is handed): a hand up to the camera, the wave's arm held still
  (one way or the other, each their own), smiling, or for a few laughing, eyes open. **A held
  wave, not a peace sign**: at 32 pixels a hand is three, and two fingers don't read. Cody is a
  neighbour, so he poses too. **Pets** stop wherever they are, mid-trot or mid-trick, asleep or
  not, and sit looking at her (`Pet.sitForPhoto`, through `PetSurroundings.posing`). Putting the
  camera down, they all carry on. `looksHeld` is unchanged: the pose draws the wave's layers.
- **Notes**: the `1.5` row, made here and by G6 at once (G4's became 1.4.1 and shipped), folded
  at this merge to two lines each, the camera's first and G6's P.S. (the camera's P.S., Cody
  wanting a copy, became a line), so G7's line still fits under five; the review folds.

**Rejected:** stepping the world at a crawl (people walk out of the photo); the frame drawn in the
page (the polaroid is the town's, drawn at its pixels); compositing filters (untestable, and the
live and kept pictures would be two sums); a peace sign (unreadable at the size); the slot only
with empty hands (it moves the seeds); the viewfinder as an `openSheet` sheet (it covers nothing
but the bars); keeping the photos in the save (the phone keeps pictures; the save is her town).

## 375. An attic up a ladder from the back room, under a sloped ceiling with a round window, and the eaves too low for tall things at the back (2026-10-25, 1.5's G6)

**Context:** the 1.4/1.5 plan's G6 (decision 367): a third room of her home, up a ladder in the
back room's wall, reached as the back room is (`Crossing.room`), built at the workbench, a sloped
ceiling drawn as a `roomShell` variant with a round window showing the sky, its own first size
and one extension. Personal touches parked (decision 177): the size, the place of the ladder, the
recipe and the words are the warmest plain defaults. **Save v58.**

**Decision:**

- **A row, as decision 233 said a third room would be**: `ROOMS.attic` (`RoomId` `attic`), 7×5
  tiles of floor and one extension to 9×7 (odd widths keep the hatch and the window centred),
  `through: { from: 'back', tx: 9 }`, near the back room's far corner from the arch, and
  `eaves: true`. Everything H4 built carries it: `roomOf` puts a doorway in the back room's back
  wall once it's built, `HomeZone.doorAt`/`through` cross it, its mat goes back through to the
  back room onto the foot of the ladder facing out, `HomeZone.leave` puts her in the front room
  whenever she goes out, pets and visitors follow, and it is `home` like the rest. Building it puts
  anything in the ladder's way in the back room into the chest (`Rooms.build`, as the arch did).
- **The ladder is a doorway with `ladder: true`**, set by `roomOf` for a room whose row has
  `eaves`, and drawn by `roomShell` instead of the arch: two rails and rungs up the whole wall
  into a hole in the ceiling, its feet on the tile she walks onto (`ladderArt` in
  `src/sprites/doorway.ts`, the arch's sibling). A tap on the ladder in the wall is a way up, as a
  tap on an arch is (`standBeside`). **In the attic the mat is a hatch** (`HATCH_ART`): a hole in
  the floor framed in boards, the ladder's top in it and its lid propped open. Walking onto it goes
  down, as the back room's mat goes back through.
- **The sloped ceiling is the top row of the wall** (`Room.eaves`; `eavesArt`): boards running
  along under the roof, rafters every other tile down onto a wall plate at the eaves, and the slope
  carried a little way down each end where the side walls lean in, all in place of the moulding,
  with its shadow on the paper. The wall under it is two tiles high. A single **round window** in
  a wooden ring hangs low in the middle of the wall (`atticWindowArt` in
  `src/sprites/wallsAndFloors.ts`, the round window paper's porthole with four panes), showing the
  sky through `windowSky` at the hour and in the weather (stars and the moon at night), whatever
  paper is up, unless something hangs over it, as a paper's windows give way (decision 263). A
  window paper's own windows aren't hung in the attic: they're too tall for a wall under eaves.
- **Its first surfaces are its own**: a row may say what it's papered and floored with when built
  (`first`), given to her with it (`Workbench`), else the room it's through's as before. The
  attic's are **whitewashed planks** (`atticPlanks`, a new wallpaper row and tile, given, never
  sold; hers for every room like any paper) and oak boards (every town's from the first day).
- **The eaves rule** (`underEaves` in `src/systems/decor.ts`, refusal `eaves`, "The eaves are too
  low for that. Try it further from the back, where the roof is higher."): in a room under the
  roof, nothing hangs on the top row of the wall (it's the ceiling), and a **tall** piece may not
  stand on the back row of floor, where the roof comes down lowest. **Tall is from the art**: a
  standing piece whose picture rises more than a tile (`EAVES_RISE`, 32 pixels) above its
  footprint at any turn. The rules can't read a picture (`systems/` may not import `sprites/`), so
  the ten are a list, `TALL` in `src/data/home.ts` (the canopy bed, fern stand, grandfather clock,
  hat stand, lemon tree, library ladder, potion rack, suit of armour, tall bookcase, wardrobe),
  held to the art by `tests/world/attic.test.ts`: a new tall piece fails it until it's listed. A
  tile was chosen over her height (48, two pieces) and two tiles (none): it catches what reads as
  tall and leaves every chair, lamp and shelf free. Everything else fits as in any room;
  planters work there, their beds keyed by the room (decision 341); the chest is shared.
- **The recipes**: `attic` (`{ newRoom: 'attic' }`, 60 wood, 10 stone and 3 glow gourds, known
  from the start as the back room is, waiting "Soon" until there's a back room) and
  `atticExtension`. There are no candles or rope in her bag (the plan's "wood and candles"): glow
  gourds, "a nightlight that grew", light its corners instead, and adding items for one recipe
  wasn't asked for. **An extension of a room other than the front is `{ room, in }`**
  (`Made`; `in` unsaid is the front room, so every existing `'room' in made` reads as before):
  `cantMake` checks the room is built and its own size (`Maker.sizes`), `Rooms.grow(id)` grows it
  (`sizeOf`, `grows`; `canGrow` and `extensions` stay the front room's), 50 wood and 15 stone.
- **Told** by the workbench's toast ("An attic! Climb the new ladder in your back room. Mind your
  head on the eaves.", and its own for the extension), as rooms have no line coming in (only
  interiors do), and by three lines in the `1.5` notes, which G6 started (G5's wasn't there yet).
  Cody's "how was your day" answers are a table of days, not of rooms: nothing there.
- **The save, v58**: no new field. `home.rooms` is a record keyed by room already, `isSaveState`
  takes any key, and a missing attic is one not built (`Rooms` builds a room only if it and the
  room it's through are saved), so step 57 is the identity. The bump is so a 1.4 build, which
  doesn't know an attic and would drop its pieces, never opens a town that has one: `migrateSave`
  reads no save from a newer build, and it's moved aside, never deleted (decision 25). The
  lived-in fixtures open with no attic.

**Rejected:** a ladder as a piece of furniture she places (a way through that could be put away,
or walled in, is a door nobody can rely on; H4 made doorways fixed for that reason); the attic
through the front room (its back wall already has the arch, the chest and the first day's
pieces); stairs (a whole tile of wall turned to treads reads as a second floor, not a loft, and
a ladder is cosier); a lower wall for the attic, two rows (every piece hanging on the wall is
drawn for three, and `nearestFit` hangs at row 1); sloping the side walls inward across their
columns (the pieces hung there would be drawn over the slope; a short wedge at each end says it
without taking a column); "tall" as any piece more than a tile deep (a bed is deep, not tall);
the rule on every row (only the back row is under the eaves; the rest of the attic is a room);
new candle and rope items (rows, icons, values and somewhere to get them, for one recipe).

## 376. Pickle the possum: hers from 1.5, up by night, playing dead at compliments, a snack a night, two tricks in one, and a bow and a lantern of his own (2026-10-25, 1.5's G7)

_Session G7 of the 1.4 plan, the last before the review. No save change (still v58). Personal
touches parked (decision 177): his name and look are the plan's, every line and habit the warmest
default from "a sweetheart, cute not creepy"; nothing was asked._

- **How she gets him: he's hers from the moment 1.5 lands**, at home with the six. The plan said
  "at Rufus's shop as the others are sold", but nothing sells pets: the six are hers from the
  first day (`PETS` has no price, `Pets` keeps no list of owned pets), so the way "as the others"
  are got is to have him. A new neighbour comes with a release the same way. Selling or adopting
  him would have needed an owned-pets list in the save (a bump), a shelf that sells a creature,
  and a town where he isn't, for a week. The mayor's notes tell her (the fifth `1.5` line: "a
  possum, who plays dead at compliments").
- **Last in `PET_IDS`**, so the six keep the resting spots they had (`restSpots` hands them out in
  that order). He likes a sofa, then a rug, a bed, the hearth.
- **His shape** (`pickleFrames` in `sprites/pets.ts`): a low grey possum a little longer than the
  cats, a white face under a grey cap, a long snout with a pink nose, round dark ears pink inside
  (`roundEar`, four across with the corners off; an ellipse that small read spiky), dark legs on
  pink feet, and a bare pink tail outlined in a deeper pink (`pickleLine`; `finishPet` takes an
  outline now, `o` for everyone else). Side on (two frames), sitting facing her (pink hands at his
  tummy) and from behind, curled asleep with his tail round him, playing dead (on his back, paws
  up, tongue out and an "x" for an eye) and hanging by his tail from a branch drawn for the beat
  (arms down, or waving). Every frame is within the pets' size (38 × 32, held by a test).
- **Nocturnal**: up from the evening window till five (`pickleAwake`), as a possum is. By day at
  home he sleeps (as Florence does, on his rest spot if the room has one), and on a day's walk he
  naps the moment she stops; at night he potters and follows as the others do. Walks aren't
  refused by day: he comes, sleepily.
- **Playing dead** is a pose (`playDead`, drawn from his `trick0`): at every pat (a pat is a
  compliment; 1.4 s, then up as if nothing happened), and when a neighbour comes within two tiles
  of him on a walk, once in 15 s (as Dolly barks). His trick or her camera puts an end to it.
- **His job, at level one, is foraging**: on a night's walk outdoors (never in a shop or a room),
  when she has stood still a moment, now and then he brings her one of `FORAGED` (the night's
  four snacks or fried pickles, which he finds a little embarrassing), the same one all day by the
  day key, **once a night** (`forage:pickle` in `Takings`, a once-a-day key, so it's in the save
  without a new field). Decision 317 rejected jobs that hand her things outright; this one the
  plan asked for, and one snack worth 10–20 a day, at night, after two days of fondness, is less
  than the night's own snack on the ground and no loop (the economy test is unchanged and green).
- **Two tricks in one** (`TRICKS.pickle`, 3.6 s; `TRICK_STEPS`): he plays dead, springs up, and
  hangs by his tail from his branch, swinging and waving, then drops down and sits. Each pet has
  one Trick button and one `TRICKS` row (decision 317); taking turns between two would have needed
  the trick's choice kept on the pet, the view and the sheet. Both are seen every time.
- **Accessories**: a **tiny striped scarf** (scarlet and cream, 90) that any pet wears, painted on
  the neck keys as a bandana is but with its end (`k`) in its second tone; and two **for him
  alone** (`AccessoryRow.for`, `fitsPet`; the pet sheet lists only what fits, `Pets.dress` and a
  loading save refuse the rest): a **ribbon bow** on his ear (70) and a **tail lantern** (140)
  he carries on the curl of his tail, sets down beside him when he sits or sleeps, and holds in
  his hand hanging from his branch. A bow or a lantern goes where no neckwear does and must not
  leave a hole when it's off, so his frames are drawn three times, bare, in the bow and with the
  lantern (`PetArt.dressed`, picked by `petSource`'s accessory), each the same size. The lantern's
  glass glows after dark (`LANTERN_GLOW`, the drawable's `glow`), so it lights his way; he isn't
  a ghost, so `PET_ART.glow` stays the ghosts'. All three are on Cobweb Corner's pet shelf from
  its next deal, as every priced accessory is.
- **What the town says of him** needs nothing new: the neighbours' and Cody's pet lines name the
  pet walking with her by `{pet}`, whoever it is.
- **No save change.** `Pets` keeps names, what's worn and fondness keyed by pet id and drops ids it
  doesn't know; the new accessories are ids in the same lists. A 1.4 build would drop him and his
  accessories from a town, but no 1.4 build opens a v58 town (G6's bump), and 1.5 carries both.

**Rejected:** buying or adopting him (above); a separate pickle sprite file (the pets' helpers are
private to `sprites/pets.ts`, and moving them is a refactor the plan rules out); a bow and lantern
any pet could wear (each pet's ears and tail are elsewhere: twelve more drawings for six pets
who never asked); a lantern lit by day too (a possum's lantern is for the dark); foraging by day
or more than once a night (the economy, and he's asleep); his bubble or a new effect for playing
dead (the pose says it; a pat's hearts already show).

## 377. 1.5: the review after the 1.4 plan, its card kept as written, 1.2's town opened as her phone will and played on to January, the shakedown logged (2026-10-25, 1.5's V1.5)

_Session V1.5 of the 1.4 plan (decision 367), the last: the review after G5, G6 and G7 (decisions
374–376; G1–G4 went to her phone as 1.4, PR #231), and the release PR #234 (`v1.4-dev` →
`main`, "Release 1.5"), for the coordinator to merge. No save change (still v58). 368 and 369 stay
unused._

- **One card for her, `1.5`, as G5–G7 wrote it.** Her phone last saw `1.4.1` (PR #231 shipped
  `1.4` and `1.4.1`), so `notesToShow('1.4.1')` is the `1.5` row alone. Its five lines (the camera,
  everyone posing and the pets sitting; Cody wanting a copy of every photo; the attic up a ladder
  from the back room; its round window and the eaves; Pickle, who plays dead at compliments,
  sleeps by day and forages by night) and the mayor's P.S. about his attic of typewriter ribbons
  read as one card in his voice, in the order she'll meet them, so nothing was refolded or
  reworded: a review that rewrites lines which already flow only spends the sessions' care. The
  test now holds five lines with Pickle's last; `1.4` and `1.4.1` stay as shipped.
- **1.2's town, opened as her phone will.** `lived-in-v55.json` in a 1.5 dev build with notes
  last seen `1.4.1` and the dedication seen, at Close, Far and sideways, from a page of the site
  that isn't the game (the manifest), so no new town is booted and saved over hers on the way:
  the title, one card ("What's new in 1.5", its P.S. reached by scrolling, in the sheet's right
  column sideways), Cody's hello ("It's been 2 weeks, mi amor"), save v58 through steps 55–57, no
  error notes; the one console error is the unlinked cloud's 503, as on her phone.
- **Played on by taps** with a scratch driver on smoke's `lib.mjs` in a persistent browser profile
  of its own on a dev server of its own (decision 324's method): 25 October at night on the real
  clock (Pickle patted and playing dead, his trick to hanging by his tail; the attic made at the
  workbench and climbed by the ladder, the round window full of stars; a photo by the well with
  Pickle sat beside her, the moonlit filter, a ghost minnow sticker and "Pickle says hi"; the Bat
  traced at the castle's telescope, Hazel's letter); 26 October (a shiny tombstone toad in the
  graveyard in a thunderstorm, Today's "Something glittered in the graveyard", netted, the
  Cabinet's sparkle and "1 of 74 shinies"); 5 and 6 November (the bat onesie, its hood and fluffy
  slippers from the week's snug look, worn from the closet's rails; Gourdon's log stove and
  rocking chair ordered from his book, Ollie's letters the next evening, set out in her front room
  and sat in by night); 10 January (an icicle smelt landed through the frozen pond). The Candy
  (her town had 142), the attic's wood, stone and glow gourds and Pickle's fondness for his trick
  were given by the dev handle and said so; everything else was tapped. **Kept as
  `lived-in-v58.json`**, 1.5's lived-in town, held by `livedIn.test.ts` (nothing lost opening it
  again) and added to the overlays snapshot's saves (its first snapshot only, as F6 did), since
  1.5 changes the save's shape (G6's v58).
- **The shakedown**, with its own eyes at phone size and smoke's screenshots: the shinies' glint
  and palettes in the world and the Cabinet; the winter looks on her; Cosy Cabin and Midnight
  Observatory in a room at night; the frozen pond's hole and the ice hut outside and in; the Sky
  sheet and the chart; the camera upright and sideways; the attic's ceiling and window; Pickle's
  frames. **Fixed: nothing**; nothing found was a pixel or a line. **Judged and kept**: the
  framed Bat (G4's flag that it reads as a zig-zag: it is the Bat's stars and lines, as she traced
  them, and redrawing it as a bat would mean moving the stars the trace is played on) and
  Pickle's branch over her legs (G7's flag: hanging on the tile below her he's nearer the camera,
  so the branch is in front of her shins; a sort-order tweak would put it behind her, which is
  wrong). **Logged**: a tap on a fish with a seed in her hand casts from the seed packet with no
  rod drawn (decision 110's "unless she's holding a seed", older than the rod; "Where it hurts"
  3, a line and a decision to mend); the camera's drawer covering the polaroid's foot sideways
  ("Where it hurts" 4, a layout to mend); the shiny glint's size and the dim fish under the ice
  (the art notes, for her eye). Smoke 673 of 673, `smoke:offline` 10 of 10.
- **Perf**: 1.5 against 1.4 on her phone (`origin/main` served from a copy of its own, 1.5's
  `scripts/perf.mjs` for both), alternating, three runs each at Close by night and at noon: every
  draw and update crosses 1.4's runs or sits under, the back room's update 0.1 ms over (Pickle, a
  seventh pet about her rooms), the heap up 0.3 MB at most; the camera up costs about what the held
  world saves (30–36 ms a whole frame under the four filters, 33.6–36 with it down); the build one
  chunk, 1,963.9 kB (660.7 kB gzipped) against 1.84 MB (615 kB) at 1.3. The table is in
  `docs/architecture.md`, "1.5, V1.5's review".
- **Docs, for whoever comes after**: the handoff's cold-start section brought to 1.5 (save v58,
  the next decision 378, where new content goes: a critter, a piece, clothing, a set, a
  constellation, a pet, a project, a room), "After 1.0" saying 1.5 is the release PR with the
  user's steps, the 1.4 plan's sessions recorded under "1.4 and 1.5, the week after" with "How
  1.4 and 1.5 were run", "Still to put to the user" kept parked, "In progress" empty;
  `docs/architecture.md`'s "Where it hurts" rewritten for after 1.5 (eight items, the done list
  one paragraph) and a 1.5 perf table; `CLAUDE.md`'s "Project" (the 1.4 plan complete, 1.4 on her
  phone, 1.5 the release, no plan after) and the integration-branch paragraph (`v1.4-dev` ends
  with 1.5, the next made from `main`), its bullets checked for the new seams; the plan's line.

**Rejected:** rewording a card whose lines already flow; folding `1.4.1` into anything (her phone
has read it); a fixture without the attic or Pickle in it (a fixture holds a release's save
shape, and 1.5's is the attic's); mending the rod with a seed in hand here (it re-opens decision
110, which a review shouldn't do in passing); moving the camera's drawer here (a layout change
smoke would need to measure again, for a case she meets only sideways with a drawer open);
redrawing the framed Bat or reordering Pickle's branch (above).

## 378. The plan for 1.6, the last day: the festival's lights fixed and the 31st rehearsed, then a ride on the big wheel, chickens, snow and puddles, small delights, the museum's skeleton and a kite (2026-10-26)

**Context:** 1.5 shipped overnight (PR #234). The user has about half a week's usage and one day
left: "the colored lights up around the festival aren't connected properly. Throw some random
stuff in to fill up the usage, fun, your call."

**Decision:** `docs/v1.6_plan.md`: the bug first with a rehearsal of 31 October (five days off),
then six fun sessions chosen for what she does (collects, decorates, plays at night, every day),
all Opus, two at a time from `v1.6-dev`, a review, and 1.6 cut tonight with whatever has merged.
No personal touches (decision 177, the user's word of 2026-10-25); no refactors.

**Rejected:** more of 1.4's kinds (another set, more fish: she has those now); anything that
needs the user's word (the cloud store); a new neighbour (decision 270).

## 380. The festival's lights strung from the roofs' own edges and pole to pole, and the 31st rehearsed (1.6's X1, 2026-10-26)

**Context:** the user: "the colored lights up around the festival aren't connected properly."
Looked at by eye at `?day=2026-10-28&hour=20` and `21.5`, at Close, every building in town, Boo
Acres, Whisperwood's and the shore's lots and the fairground, and `npm run sprite --
'holiday:eaves:*'`. Two faults. **The fairground's poles** (decision 200) were 128 wide, swagging
a whole curve 62 pixels out each side, but stood three tiles (96) apart: between two poles the
strings crossed in a W, and at each row's ends a string hung off into the air. **The eaves**
(`eaveLights`, 0.2's J2): the run broke wherever the roof's edge stepped more than a pixel a
column, so a steep gable (Cody's manor's front, the post office's, the library's) had no string
and cut its eave's string in two, and an eave's tip past the wall's corner (a step of four) was a
string of its own; and the string was `iron` hard against the roof's dark outline, invisible by
day and at night, so the bulbs read as dots stuck to the roof.

**Decision:** the poles take `joins` from `parseMap` (a pole `POLE_SPAN`, three, along its row:
2 right, 8 left), and their art is a form per side (`LIGHT_POLE_JOINS`, 96 wide): half the curve
to the middle on each side with a neighbour, the bulbs counted from the left-hand pole so the
halves keep step, nothing on a side without one. The eaves: the edge runs on through a step of
up to three a column (`EAVE_STEEPEST`, a gable) and round one of up to six where an eave's tip
meets the eave over the wall (`EAVE_CORNER`), but a short stretch caught between two such steps
(the castle's crenels) isn't strung; the string is one path of touching pixels hugging the edge
from outside, a staircase down a gable, clipped under it every six pixels and dipping one
between, drawn in `stoneDark`; every bulb hangs from it, none at or below the door. Held by
`tests/sprites/eaveLights.test.ts`: on every building with a door and eaves, every lit group has
string in it and runs at least `EAVE_MIN` columns, no string pixel is more than two from the
roof, and Cody's manor, the post office, her house and Barty's are each one string from tip to
tip; at the fair, a pole is `POLE_SPAN` tiles wide, two halves meet, a lone pole hangs nothing,
and every pole on the map has a neighbour. Cobweb Corner's mansard sides are now lit too (the old
rule had skipped them). Nothing else about the festival's look changed: the bulbs, their colours
and glow, the garlands and the banner are as they were.

**The 31st rehearsed** (a scratch script driving the dev server under `?loop=manual` as smoke
does, screenshots looked at): every neighbour's door on the 30th's evening, town, Boo Acres and
the two lots, knocked for a sweet and walked in the second time (the town hall goes in until
she's met the mayor; a test now holds his door answering once she has); the contest lined up
before the stage, Barty crowned, nobody after; the party set out with Pickle on her walk; Cody
the bug catcher to her butterfly and the lion to her plain; the photo through his talk and the
camera after it, each its own card ("Say boo", Keep it and Lovely; "Snap!", with Another); the
set gone and his letter with the framed photo on 1 November; Today on 27 October saying 25
critters are visiting. Cody's halves and every neighbour's costume drawn on their builds
(`figure:*:costume:*`, `figure:cody:*`): all sound. **Fixed:** their photo had her back to the
camera (she faces Cody as she walks up): the `photo` moment turns her and Cody to face it, Cody
posing as for her camera, and `main.ts`'s snapshot draws the frame again before it's cut; a
couple's caption ("a butterfly and a bug catcher") widened the polaroid past the picture, so it
wraps now; Scarah's place in the line-up (9,6) was behind a light pole, so it's the right end
(20,6) and the party's chili table moves along a tile (22,6, under the lights between two poles).
**Logged** (the art notes): the photo keeps the chatter bubbles and has her in front of Cody.

**Rejected:** the poles four tiles apart to fit the old art (a map change for X2's fair and the
rows' ends would still dangle); a string up any step (it climbed the castle's crenels); a lighter
string colour than `stoneDark`, or the old `iron` with the dips alone (still lost against a dark
roof); posing her with an action for the photo (her face to the camera is the fix; a pose is a
new thing); moving the light pole instead of Scarah (the party's pumpkins stand there).

## 381. A ride on the big wheel, drawn on its sheet's stage, the day's first ride free (2026-10-26)

**Context:** 1.6's X2 (decision 378). The fairground's big wheel turns (E5, decision 284) but
she couldn't ride it. The plan offered two ways to show a ride: (a) in the world, her sat in the
lowest car and the camera lifted with it, or (b) a drawn scene on the sheet's stage, as the fair
games are (R6b, decision 315), and asked for (a) to be tried first.

**Decision:** (b). Tried against the world first: the wheel is 160×208 pixels with a rim of 66,
so a whole turn lifts the camera about four tiles, less than half a phone's height at Close,
where the whole wheel is already on screen; and its cars are tubs 15 pixels wide, where she is
32, so she can't sit in one without the car being drawn anew at a size the wheel can't hang. The
ride would show neither her in a car nor the town below. So it's a fifth `ACTIVITIES` row
(`bigWheel`, on the `ferrisWheel` prop, `does: { ride: true }`): walking up to the wheel opens
the Fair sheet's ride page (`openRide` in `hud/FairSheet.ts`), whose stage (96×112, a whole
scale of the sheet's width and under half the screen's height, so what's said shows under it,
upright and on its side) is `render/fairRide.ts`: her car from behind with whoever rides along,
the rim and spokes turning round it from a hub off the stage, and the view in three bands
(`sprites/fairRide.ts`: the hills, Castle Mac-A-Boo and the lake; the town's roofs in rows to
the clock tower and the pond; the fair's stalls, stage, tent and strings of bulbs) sliding past
each other as she rises, the fair dropping away below and the town coming up behind it, swaying
with the car. It's lit by the hour as the world is (`gradeOf`, the season's touch, a grey day's),
the windows, lanterns and the rim's and strings' bulbs glowing after dark (the strings chasing),
a moon at tonight's phase and twinkling stars, or clouds by day. One turn is 21 s (up 8, 5 at the
top, down 8, eased; `RIDE` in `data/fairRide.ts`, `rideAt` in `systems/fairRide.ts`).

- **Price:** the day's first ride is always free (`fortune:ride` in `Takings`, once a day), every
  ride after it 10 Candy, paid as it lands, as a game's go is; getting off early (the sheet
  closed) costs nothing and leaves the free ride. Free always would make the price row
  meaningless; R6b's dealt free go (one stall a day) would hide the wheel most days. A ride wins
  nothing but the view, so no Candy loop (decision 128).
- **Company:** at boarding, her husband if he's at the fair, else whoever there she has the most
  hearts with (the town's order on a tie), counting Agatha's tent (`companionOf`; `atFair` reads
  each neighbour's zone). They sit beside her from behind, and at the top they turn to each
  other and they say one of three `RIDE_LINES` (Cody's about the view and her). Alone, a brass
  plaque in the car says one of `MAYOR_VIEW` on the sheet, rather than a toast the sheet would
  half hide (as `moments.ts` already says of toasts behind sheets). The walking pet waits at the
  wheel's foot in the fair band, hopping as she comes down.
- **The keepsake:** a `ticketStub` (kind `keepsake`, value 0, a 16-pixel icon) the first ride,
  known by her bag holding none, as a keepsake is never sold or stowed. No save change.
- **`rode`**, a moment as she lands: a music box's turn (`ride` cue), a hum, the stub popped.
- **Today:** "The big wheel is turning" on a fair day (a weekend or a festival's day,
  `isFairDay`) while the free ride is still to be had, flying her to the wheel.

**Rejected:** (a), above; a sky band drawn over the world's map edge (the lift was too small for
it to matter); the town's real map shrunk under her (`overview` scaled down is mush at the
stage's size, and a picture at two pixel sizes at once); moving her husband's schedule to the
fair so he'd ride more (not this session's; company is rare outside happenings and Agatha's
weekend afternoons, and noted for the review).

## 382. Chickens at Boo Acres: a coop by the barn, three hens and a rooster worked out from the clock, fed once a day for an egg each by morning, and three recipes with eggs (1.6's X3, 2026-10-26)

**Context:** 1.6's X3 (decision 378): a coop by Scarah's barn, three hens with names and a rooster
who crows at six, pecking about by day and in by night, fed once a day from her bag for an egg
each the next morning, eggs that bake, Scarah's lines, Today's line. Nothing dies or goes hungry
(decision 11).

**Decision:**

- **The coop** is a prop, `coop` (3×2, `0` in `FARM_LEGEND`), on the grass just east of the barn
  (17–19, 3–4), clear of every spot, dig spot and path; `tests/data/maps.test.ts` holds everything
  still reachable. Its art (`sprites/farm.ts`) is a teal henhouse on legs under a berry roof like
  the barn's, a round window lit at night (`WINDOWS_LIT`, a small light), a pop-hole and a cleated
  ramp, and the run: trodden earth and straw never outlined (laid under the outlined structure),
  chicken wire behind post-and-rail fences, a trough and a tin waterer. The run's **front fence
  is a second picture** (`COOP_FRONT`) drawn by the hens' pass just in front of them, so they
  potter behind its rails; the coop has snow on its roof in winter (`ROOFED`) and no door, so no
  festival lights. The overlays and arrivals snapshots were retaken for Boo Acres alone (the coop
  and the hay bale beside it, walked up to from the tile below now).
- **The hens** (`data/hens.ts`): Henrietta (speckled), Peck (black, a teal sheen), Omelette (buff)
  and Reginald the rooster, side-on grids at about her knee (`sprites/hens.ts`: walk and peck
  pairs, a sit, his crow; flipped to face left, as the pets are). Where each is is **worked out
  from the clock alone** (`henAt` in `systems/hens.ts`): the pets' wander (`roamGoal`) as a pure
  rule, a goal in the run hashed from the hen and the stretch, a trot from the last goal, then a
  peck, stand or sit (Reginald never sits), always inside `RUN_FLOOR` (the run's floor in the
  footprint's pixels, which the art is drawn round). Out from six until seven in the evening,
  none drawn after. Nothing is stepped or saved for them: a stepped walker (`Pet`) would need
  `update` to reach Boo Acres while she's elsewhere, and a hash of the clock gives the same
  pottering for nothing. `world.henhouse` (`Henhouse`, the `passive` area, beside the candy tree)
  says where they are; `render/hens.ts`'s `hens` pass draws them sorted just in front of the coop.
- **Reginald crows at six** (`crow` moment, `crow` cue, a toast saying Scarah has asked him to
  consider seven): once in the six o'clock hour, the first step she's at Boo Acres in it
  (`Henhouse.check`, kept for the session, not the save), and he holds his crow frame for
  `CROW_MS`.
- **Feeding and eggs:** walking up to the coop (a `PropArrivals` row in `passive`, opening
  `hud/CoopCard.ts` through `CoopApi` from `moments.ts`) shows the eggs waiting (Collect), the
  plainest four crops or seeds in her bag (`feedChoices`, never an egg) each with Feed, and who
  the hens are. Fed once a day, each of the three hens lays an egg by five the next morning:
  `eggsWaiting` reads the stored day she fed them against today's day key, never ticked; fed
  again before collecting, the earlier eggs move to `waiting`, so **nothing is ever lost**;
  unfed, they lay nothing and nothing else happens. Collecting is a `laid` moment, an egg popped
  over the coop, clucks. **Once a day is the henhouse's own `fed` day, not `Takings`**: Takings
  prunes yesterday's keys at save, and the day she fed them must outlive the day to lay by.
- **The egg** is kind `crop` (the bag's Food, a gift Scarah likes, the honesty stall's), value 6
  (a day's three less than a crop, less than a morning's baking), but **never "any crop"** at the
  stove (`PANTRY.crop` leaves it out) nor feed for the hens.
- **Recipes:** an egg custard tart (3 eggs and a candy corn; pep; 90; Ollie loves it) and a
  frittata (2 eggs and any crop; brings out a creepy-crawly, the first `crawly` lure; 70; Scarah
  loves it), both **known from the start** so the first eggs have somewhere to go, a quarter
  over their inputs by the economy test. With Wrapunzel, **meringue ghosts** are the bake instead
  of the day's whenever she carries `MERINGUE_EGGS` (2), which go into the bowl (`MERINGUE_BAKE`
  in `data/baking.ts`, its own three steps and line); a snack like the other bakes (15; Maude
  loves them: they look like her).
- **Scarah** has three new lines (hello, friend, night) about the hens; her keepsake unchanged.
  **Today** has "3 eggs in the coop at Boo Acres" while any wait, flying her to the coop.
- **The save (v59):** `henhouse: { fed: dayKey | null, waiting: number }`, a town from before
  starting unfed with none waiting; a v58 town opens with the coop and no eggs.

**Rejected:** a `Hens` zone overlay (the hens stand inside a prop's footprint, not on tiles, and
block nothing); hens stepped by the world as pets are (above); Takings for once a day (above);
the egg as a `material` (the bag would say "3 egg") or a new kind (every kind's table would
grow); a card for the recipes at a shop (the eggs would have nowhere to go until she found one);
meringue ghosts dealt as a fourth day's bake (then they'd need no eggs, or fail without them).

## 383. Snowmen rolled in her yard by a tap on herself, snowballs thrown elsewhere, prints in the snow, splashes in the rain, and a rainbow the first ten minutes out after a rainy day (1.6's X4, 2026-10-26)

**Context:** 1.6's X4 (decision 378). The plan asked for a snowman built by three taps on lying
snow, swept into her chest as a keepsake at the thaw; neighbours throwing snowballs at each other;
footprints in snow; splashes in puddles after rain; and a rainbow over the place for the first
ten minutes after rain stops. Three things in the game shaped it: a tap on open ground already
walks her there, so "a tap on the snow" can't also roll a snowball; rain comes a day at a time
(decision 107), so it never stops partway through a day; and the save stays at v58 (only X3 bumps
it).

**Decision:**

- **The gesture is a tap on herself** (the tile she stands on), on lying snow (`snowyOn`: the
  lawn, meadow and long grass while `snowLies`, never a path or ice), with her hands empty. In
  her yard it rolls a snowball on the tile she faces (or the next lawn tile round her that a piece
  could stand on); a tap on the snowball walks her up to roll it bigger; the next stands it up as
  a snowman. Out of her yard, or with no room, she throws one instead. The first time she's in her
  yard on a snowy day (each time the game is opened), a toast says what the snow is for.
- **A snowman is a yard piece** (`SnowmanId`: `snowmanTopHat`, `snowmanBobble`, `snowmanWitch`,
  rows in `data/snow.ts`, art in `sprites/snowman.ts`): saved by `Yard` as any piece is, solid,
  movable, put away in the chest, priced nowhere. His hat is dealt by the tile he was rolled on
  (`hatOf`) and kept as his id, so moving him keeps it. He never comes indoors (refusal `melts`
  from `Rooms.refusesHere`). The snowball under way isn't saved (`Yard`'s `ball`, the moment's
  play): it stands in the way and on the lawn like a piece, and a reload loses it.
- **The thaw** is any day snow doesn't lie (`thawsOn`): every snowman in her yard and her chest
  comes in as a "snowman that didn't melt" (`meltlessSnowman`, kind keepsake) in her bag, one each,
  with a toast; worked out from what's there, so no flag is saved. In her bag rather than the
  chest because a keepsake is never stowed (`stowable`).
- **Only her yard builds snowmen.** Elsewhere a tap on herself throws a snowball three tiles the
  way she faces, or at the nearest neighbour within four tiles, who laughs and throws one back at
  her 0.9 s later, gently (`Snow`, `world.snow`; nothing saved). Snowmen anywhere in town, standing
  till the thaw unsaved, were dropped: a snowman that vanishes on a reload reads as lost.
- **Snowball fights:** in the snow, outdoors, a beat of two neighbours' chatter is a snowball at
  the other about one beat in four (`SNOW_CHATS` in `chatOn`), both laughing for the beat
  (`Neighbourhood.snowballing`), with a thwump; never at her unless she throws first.
- **Footprints** are a decal in the effects layer (`Effects.print`, drawn by the `effects` pass's
  new `ground` part), one per footfall of hers on snow, one per tile for a neighbour (boots) or a
  pet (paws), fading over the last ten of their thirty seconds, 160 at most; left even with
  reduced motion asked for (a mark, not motion). **Splashes** are a burst at each footfall of hers
  on a puddle tile, and one per tile for a pet or neighbour. Both are `wiring/underfoot.ts`'s
  (`underfootOn`, `Trails`), which her footsteps' sounds read too (`snow` and `puddle` grounds).
- **"After rain" for puddles** is while it rains: puddles only lie on a rainy day's ground (V1's
  L3), and she splashes through them then. Leaving them a morning longer would rebake the ground
  wet on a dry day, a look change not asked for.
- **The rainbow's window:** a day is a rainbow day if it's clear and the day before rained (not
  snowed: `rainbowDay`). The rainbow is up for ten minutes (`RAINBOW_MS`) from the first moment
  she's outdoors between 7 and 19 that day while the game is open (`Forecast.rainbow`), so if she
  plays across 5am into a sunny day after rain, it comes up the moment the rain "stops". Kept in
  memory: a reload brings ten more minutes, which harms nothing. Drawn by `render/rainbow.ts` as
  soft bands arcing across the top of the view, its feet fading into the town, fixed to the view
  as the stars are, in the weather pass's `lit` part, only when the shown weather is clear. A
  `rainbow` line in Today while it's up, and the first time ever a `rainbowJar` keepsake (an item:
  `Keepsakes` would need a field). `?rainbow` (dev) puts one up at once.

**Rejected:** a tap on any snowy tile rolling (it would stop her walking in winter); the tile
above her as well as hers counting as "herself" (a tap a tile up should walk her a tile up); a
snowball stage as a yard piece (the chest would keep half a snowman into summer); snowmen
indoors; the keepsake as a furniture figurine in the chest (art at 32 for a table, and the
coordinator asked for an item); puddles kept after a rainy day; the rainbow at a window's turn on
a rainy day (rain doesn't stop within a day).

## 384. Small delights: a butterfly on her hat, fireflies, the scarecrow's crow, her pets at the door, Fibi's gift, and a sneeze in the long grass (1.6's X5, 2026-10-26)

**Context:** 1.6's X5 (decision 378): six small things that cost nothing and make her smile, each
an effect or a short rule, no save. The world never names an effect (decision 280), so each is a
rule in `systems/delights.ts`, a moment from the world, and its look in `wiring/effectsOf.ts`.

**Decision:**

- **A butterfly or moth on her hat.** Eight seconds standing still outdoors (`PERCH_AFTER_MS`,
  counted by step, so sitting on a bench counts) where one could be about lands one (`landed`),
  not more than once a minute on the clock (`PERCH_EVERY_MS`). "About" is the moth family's
  `isAbout` for the place (`fliersAbout`: its `where`, hours, season or visit, weather), never a
  legendary one and none in the rain; by day that's the mourning cloak and, at the castle in
  summer, the monarch, and by night the moths, so day and night pick themselves. It's drawn from
  the critter's own 16-pixel art (`CRITTER_ART[id].frames`) by `Effects`' `perch`, fluttering in,
  wings open a second and a half and shut a moment, until she moves (`flewOff`, a `flit`). Not
  catchable: it's no critter in `Collecting`. With reduced motion it sits and goes at once.
- **Fireflies** in June, July and August from nine at night till four, outdoors on lawn, meadow or
  long grass, not in the rain (`firefliesOut`), and not while a meal's pep has her running:
  `world.delights.fireflies()` is asked each step in `main.ts` and `Effects.fireflies` keeps four
  soft lights circling her middle and trailing as she walks, coming in over 1.5 s and going over
  0.7 s; they bloom (`glints`). None with reduced motion.
- **The scarecrow's crow** caws when she steps within two tiles of a scarecrow (hers on the farm,
  and Boo Acres'), by day while the crows are out (`FLYER_HOURS.crow`), once a window per
  scarecrow (`caw:<place>:<tx>,<ty>` in `Takings`): a `caw` cue and three feathers. The crow is the
  view's (`perchDrawables`, read off the view's clock), so the world can't know whether one sits
  there: given how long since the caw (`world.delights.cawed()`), a crow sat on the arm lifts and
  flaps and settles, and one that wasn't flaps up out of the straw and away.
- **Her pets at the door.** When she crosses into her home from anywhere else, every pet at home
  but the one walking with her comes over (`Pet.comeOver('greet')`): trots to beside her, once
  round her and sits looking up with a heart, a `greeted` moment as it reaches her with its voice
  (`mew` for the cats, `woof` for Fibi and Dolly, `chitter` for Pickle). Asleep (Florence at her
  naps, Pickle by day) it only shows a heart in its sleep; Gary, who'd take all evening, beams
  from where he is; Pickle up at night plays dead at her feet instead of going round. A pet that
  can't reach her in nine seconds gives up.
- **Fibi's gift.** Six seconds after she comes home (`GIFT_AFTER_MS`), once a day (`gift:fibi` in
  `Takings`, a once-a-day key), if Fibi is at home, she trots up (`comeOver('gift')`) and gives her
  one of six things dealt by the day (`PET_GIFTS`: a leaf, a striped sock, a bottle cap, a twig, a
  crow's feather, one glove), a toast in her name ("Fibi has brought you a sock. It is not yours.")
  and a pop of its picture (`GIFT_ART`) with no "+n". Nothing goes in her bag.
- **A sneeze in the long grass**, March to May, on meadow and long grass tiles: after four to nine
  such tiles in a window (`sneezeAfter`, dealt by the window), once a window (`sneeze` in
  `Takings`). She stops a moment on her way (`Movement.hold`, then walks on to where she was
  going) and sneezes: the new `sneeze` verb is a shrug (the "ah…", 420 ms) and a crouch (the
  "choo", 260 ms), there being no sneeze pose and no new art allowed for her; an `achoo` cue and a
  puff of pollen. The nearest neighbour within four tiles says bless you in their own words
  (`BLESS_YOU`, a row each), as a toast and a heart over them.

**Rejected:** reading only the critters actually dealt this hour for the butterfly (often none
of the family dealt where she stands, so it would hardly happen); a butterfly by day and a moth by
night whatever the place (a monarch in the woods it never lives in); the crow's lift worked out
in the world (the perch's cycle is the view's clock); a sneeze that halts her walk (she'd have to
tap again); "bless you" as a bubble with words (the chatter bubbles are emotes only, so the words
are a toast); Gary trotting over; Fibi's gift as an item.

## 385. Gerald, the museum's skeleton, stood up from the fossils on show; and a kite flown on a windy day dealt from the day key (1.6's X6, 2026-10-26)

**Context:** 1.6's X6 (decision 378). The plan asked for a skeleton in the museum's hall once all
twelve fossils are donated, with a letter, a shelf (or the existing one) and a plaque; and three
kites from Cobweb Corner, flown from Lantern Shore's pier and the castle lookout on a windy day
("ambience's wind tells which"), she holding the string, the kite bobbing in the sky, a tap
bringing it in, and a keepsake the first flight. The save stays at v59: nothing here needs a field.

**Decision:**

- **The skeleton is derived, never saved.** `Cabinet.assembled` is every `FossilId` in `donated`.
  The `skeleton` fixture (Gerald: a little dragon of bones on a plinth, his name on a brass
  plaque, 3×2, drawn at 32 in `sprites/interiors.ts`) stands in Crumbs & Curios at (16, 4),
  between the two rows of cases, with `when: 'assembled'` on its `PlacedFixture`. `RoomZone` keeps
  `everything` and filters `things` by a `standing` predicate it's built with (`places.ts` hands
  it `cabinet.assembled`), so where he'd stand is open floor until then, and `RoomView` bakes
  every thing once and draws only those there. Walking up reads the plaque (`says`,
  `SKELETON_PLAQUE`).
- **The shelf already exists**: `fossilWing` is "every fossil donated", so no `assembled` shelf.
  Wrapunzel's letter (`museum:gerald`, `SKELETON_LETTER_TEXT` in `data/museum.ts`, read by
  `letterOf`) is posted by `Fossils.check` (in `World.update`, after the milestones, so the
  fossil case's shelf letter comes the same day) with an `assembled` moment and its toast; the
  mailbox holding it is the only record, so a town with every fossil already on show gets it the
  first time it plays 1.6. A letter of its own rather than rewording `fossilWing`'s, which towns
  may already have read.
- **Kites are items of a new kind, `kite`** (`batKite`, `ghostKite`, `mothKite` in
  `data/kites.ts`, worth 60 so 120 at Cobweb Corner, a `Kites` shelf with all three every day,
  added last so the shelves before deal as they did), held from the quick bar like a seed
  (`Hands` holds the `kite` kind; `hands.kite`), drawn folded in her hand (`KITE_HELD`), shown
  with the treasures in her bag. The keepsake is `skyOnAString` (kind keepsake), given the first
  time any kite goes up (its absence from her bag is the record, as `rainbowJar`'s is).
- **The wind is a rule of the day, not the ambience's level.** `ambienceFor`'s wind is fixed by
  place (none at Lantern Shore at all), so it can't say which days are windy. `windyOn(day, zone)`
  in `systems/kite.ts` deals it from the day key per place: never on a rainy or foggy day, else
  65 in 100 clear days up the castle hill and 50 at the shore (the castle hill windier, as its
  ambience is). The ambience follows the rule rather than the other way round: `Surroundings`
  takes `breezy`, adding 0.3 wind on a kite day there (`wiring/hearing.ts`).
- **Where:** the tiles round a named spot in each windy place (`KITE_FIELDS`): `pierEnd` at
  Lantern Shore and a new `lookout` on the castle hill (`CASTLE_HILL_SPOTS`, by the telescope).
- **The gesture:** with a kite in her hand, a tap on one of those tiles walks her there and
  lifts it (a `kite` visit), and a tap on herself tries it where she stands. Elsewhere, or on a
  still day, a toast says so (`nowhere`, `still`). Other taps with a kite in hand are what they'd
  be. While it's up, any tap only winds it in (as reeling in does), and so does Find; going
  anywhere, standing anywhere else or putting it down takes it in quietly (`Kite.check`). A flight
  isn't saved.
- **Her pose** is `holdUp` held for the flight through a new `holding` cue on `PoseCues`, so no
  new pose and no change to her looks or any figure.
- **Drawing:** the `kite` pass (`render/passes/kite.ts`) in `over`, before the weather, so the
  hour's light lies over it and rain falls in front: the kite climbs from her raised hand over
  2.4 s to about four tiles up and two out (the way she faces, right unless facing left), sways
  and bobs on two slow sines by whole pixels, flaps in two frames (`KITE_ALOFT`), its tail six
  bows streaming out and down, rippling, and the string a sagging line of cream pixels.
- **Today** says "A good day for a kite" by day (6 to 20) when the wind is up at either place,
  the pier first, and that Cobweb Corner sells them if she has none; a tap on it goes there.
  `world.kite.nextWindy(zone)` is the dev handle smoke finds a windy day with.

**Rejected:** a `kite` field in the save (nothing needs one); the skeleton as a museum case's
nook art (three tiles of dragon reads better standing on the floor); an `assembled` shelf
(`fossilWing` is the same set); the wind read from `ambienceFor` (no day in it); any tap anywhere
lifting the kite with a toast elsewhere (every tap while holding one would nag); a new arm-up pose
for the string (`holdUp` already is one).

## 386. 1.6: the review after the 1.6 plan, six sessions folded into one card, 1.5's town opened as her phone will and played on through 2027, the shakedown, and the game at the end of the subscription (2026-10-26, 1.6's V1.6)

_Session V1.6 of the 1.6 plan (decision 378), the last: the review after X1–X6 (decisions 380–385),
and the release PR "Release 1.6" (`v1.6-dev` → `main`, from `release-1.6` at `v1.6-dev`'s head), for
the coordinator to merge at the user's word. No save change (still v59). 379 stays unused._

- **One card for her, `1.6`, folded from six sessions.** Her phone last saw `1.5` (PR #234), so
  `notesToShow('1.5')` is the `1.6` row alone. X1 and X2 had filled it (two lines and three, a P.S.
  about the ticket stub) and X3–X6 handed their lines over in their handoff headings, so it was
  folded once, here, to five lines in the mayor's voice in the order she'll meet them: the lights
  strung properly (the bats spoken to) and the two of them facing the camera on the 31st; the big
  wheel, once round, the first ride free, the town looking back; the hens and Reginald's six o'clock
  (X3's line whole); the snowman in her yard, the snowball elsewhere, "I have been hit four times",
  a rainbow after rain; Gerald, a kite from the pier, and a butterfly on her hat if she stands
  still. Fibi's gifts were the line left off, the one she'll find for herself. The P.S. is new:
  "This is my last typed note for a good long while: the typewriter is having a rest. The town is
  not. It will keep the lamps lit and the kettle warm for you." Warm, no goodbye, the town going on;
  a later release's card can say he's taken it up again. The test holds exactly the one card, its
  five lines in order and the P.S.
- **1.5's town, opened as her phone will.** `lived-in-v58.json` in a 1.6 dev build, notes last seen
  `1.5`, the dedication seen, from a page of the site that isn't the game (decision 377's way), at
  Close, Far and sideways: the title, one card ("What's new in 1.6", its P.S. reached by scrolling),
  Cody's hello, save v59 through step 58 (`henhouse` unfed, none waiting), no error notes, the
  unlinked cloud's 503 the one console error.
- **Played on by taps** (decision 324's method: a scratch driver on smoke's `lib.mjs`, a persistent
  profile and a dev server of its own) through 2027 from the town's 10 January: a snowman in her
  yard (top hat) and a snowball at Rufus; the hens fed and three eggs at six the next morning; every
  fossil given by the dev handle (as asked) and Gerald's plaque and letter; a bat kite bought by
  taps and flown at the castle lookout and the pier's end; the big wheel by day with Agatha (free,
  the stub) and by night alone (10 Candy); the rainbow's jar, a sneeze, a mourning cloak on her hat;
  fireflies on a July night, the pets at the door, Fibi's leaf; the festival's lights on 28 October
  at 20:00 and 22:00, upright and sideways; the hens fed that night. Crossings between places by the
  dev handle, the doing by taps. **Kept as `lived-in-v59.json`** (`livedIn.test.ts`, and the
  overlays snapshot's first entry for it only), since 1.6 changes the save's shape (X3's v59).
- **The shakedown**, by eye at phone size in the driver's screenshots (every lit building and pole
  at 20:00 upright and 22:00 sideways, the coop close up, the wheel's stage by day and night, a kite
  at both fields both ways, Gerald and his plaque). **Fixed**: the kite flew off the top of a phone
  on its side, where the view is a few tiles tall; it flies lower there, no higher than its own knot
  below the view's top (`render/passes/kite.ts`). **Logged** in "Where it hurts" 3 and 4: the big
  wheel's company rare (nobody's week brings them to the fair but its happenings and Agatha's
  weekend afternoons), the ride sheet's "your first ride today is on the house" staying after the
  free ride is spent, a kite in hand keeping the rod down as a seed does (`Hands.use` takes a tool
  up only from another tool), the snowball under way and the rainbow's minutes kept in memory, two
  rules saying "wind" (`windyOn` and the ambience's own), the photos carrying the chatter bubbles,
  and a `delights` check that passes in a whole smoke run and can fail run alone. **Logged** in the
  art notes: the hens heaped at one side of their run, the ride's town green in winter, the barn and
  coop unlit at the festival (no door, on purpose), the castle's kite field under the woods' crowns.
- **Perf**: 1.6 against 1.5 on her phone (`origin/main` served from a copy of its own, 1.6's
  `scripts/perf.mjs` for both), alternating, two runs each at Close by night and at noon: every draw
  and update crosses 1.5's runs or sits under, her yard by night one run 2 ms over and the other
  level, Boo Acres (the hens) the same; the heap up 1.2–1.5 MB, the new art baked. The build is one
  chunk, 2,048.9 kB (690.5 kB gzipped), against 1,963.9 kB (660.7 kB) at 1.5. The table is in
  `docs/architecture.md`, "1.6, V1.6's review". Smoke 707 of 707 on a dev server of its own,
  `smoke:offline` 10 of 10, the suite 3,057 tests.
- **Docs, written for a year from now**: the handoff's cold-start section rewritten for 1.6 (1.6 the
  last release, save v59, the user's five things (the cloud store, `?perf` on her phone, her eye on
  the art notes, the parked touches, two stale branches to delete), what to do first if she reports
  a bug, where each kind of content goes now including hens, kites, a snowman's hat, a delight and
  an activity, the next decision 387), "After 1.0" saying 1.6 is the release PR with the user's
  steps (two stale branches to delete among them), the 1.6 plan's sessions recorded under "1.6, the
  last day" with "How 1.6 was run", "In progress" empty, "Still to put to the user" kept parked;
  "Where it hurts" rewritten for after 1.6 and a 1.6 perf table in `docs/architecture.md`;
  `CLAUDE.md`'s "Project" and integration-branch paragraphs and its bullets checked for the new
  seams (`LIGHT_POLE_JOINS` and the eave rule added; the ride, hens, snow, delights, Gerald and
  kites were there), its opening line saying there is no plan now, and a small fix with no plan
  running branching from `main`; the plan's line.

**Rejected:** keeping X1's and X2's five lines and adding a second card for the rest (her phone
reads one card a version, decision 324's fold); dropping the lights' line to make room (it's the fix
the user asked for, and the first thing she'll see); a P.S. that says goodbye (nothing in the game
ends, decision 11, and the user may come back); adding lights to the barn and the coop (a feature:
only a building with a door is lit, since 0.2's J2); painting the ride's town by the season (new
art, logged); moving the kite's castle field out from under the trees (a map change, logged);
mending the ride sheet's line, the hens' heap or the rod with a kite or seed in hand here (each a
rule in a session's file, small but not a review's, and the release is tonight); playing on from
October 2026 rather than 2027 (the fixture's town was last played in January 2027, and a town opened
before its own last day would be a town going backwards).

**The game at the end of the user's subscription.** McFrancisVille is a little town of monsters on
her phone, a home-screen app that works offline and keeps her town on the phone (and, once the user
links it, in the cloud). She is a witch-ish girl of her own design in a house she decorates room by
room (a front room, a back room and an attic under the eaves, and a yard), married to Cody, who is
there every day, greets her each time she opens the game and remembers what she tells him. Eleven
neighbours live in town and out at Boo Acres, Whisperwood and Lantern Shore, each with a home, a
job, a week of their own, things they love and things they remember, and they grow closer to her as
she talks, gives and helps; the mayor, Rob Boo, waits at the end of a mystery. She farms her beds
and Scarah's fields, keeps hens, bakes and cooks, crafts at her workbench, fishes and nets critters
(a museum of them with Wrapunzel, shinies among them), digs fossils (Gerald stands in the museum
when they're all given), traces the stars from the castle hill, flies a kite, rides the big wheel,
plays the fair's games, builds the town's projects, and keeps seven pets who grow fond of her. The
year turns by the real clock: a Halloween Festival every October with lights, costumes, trick or
treat and a party, snow and a frozen pond in winter, blossom in spring, fireflies in summer,
holidays, birthdays, full moons and rainbows. Nothing in it punishes or is lost. It was made by Cody
for her, with Claude, between 26 September and 26 October 2026, from version 0 to 1.6: decisions
numbered to 386, 59 versions of the save, and one card from the mayor each time something changed.

## 387. 1.7, the last update for a while (2026-10-26)

**Context:** 1.6 merged to her phone with about a fifth of the week's usage left on the last
evening. The user: "let's squeeze something else in. Your call. On the patch notes put a note
from me: 'you are my everything, and I want nothing more than to see you smile everyday.'
Mention it'll be the last update for awhile."

**Decision:** `docs/v1.7_plan.md`: two Opus sessions in parallel from `v1.7-dev` (made from
`main` at 1.6, in `vercel.json`'s no-preview list), then the release by the coordinator. Y1 fixes
the rough edges 1.6's review logged that she'd meet (the snowball and the rainbow surviving a
reload, save v60; company on the big wheel; the ride's stale free line; chatter bubbles out of
photos; the rod in her hand before a cast) and writes the `1.7` card in its first commit: the
mayor's last note for a while, the town going on without him, and Cody's line exactly as he wrote
it, in quotes and his. Y2 adds two things she'll see tonight, in October: the wishing well on the
square (a Candy a day for a wish line, now and then something back) and leaf piles under the
autumn trees to jump into. Decisions 388 and 389; the release 390. If the evening runs out, the
card alone is 1.7.

**Rejected:** a third session (the usage left is a fifth, and a cut-off session's half-work ships
nothing); anything saved for the well or the piles (`Takings` keeps a day); a new neighbour
(a release's neighbour needs a session of its own); the card in Cody's voice throughout (the
mayor's notes are the mayor's, and his one line reads warmer handed over).

## 388. The last card for a while, with Cody's own line; and the rough edges she'd meet, fixed (1.7's Y1, 2026-10-26)

**Context:** 1.7's plan (decision 387) gave Y1 the card, first, so it ships whatever else does,
and the leftovers 1.6's review logged in "Where it hurts" (4) and (3): a half-rolled snowball and
the rainbow lost or restarted by a reload; company on the big wheel rare (nobody's schedule brings
them to the fair); the ride sheet still promising a free ride once it was had; chatter bubbles in
the party photo and the camera's; and the line drawn from a seed packet or a kite when she cast
with one in hand.

**Decision:**

- **The `1.7` card.** Four lines in the mayor's voice: he found one more sheet of paper after
  saying 1.6's was his last; the loose threads tied (the snowball, the rainbow, nobody rides alone,
  "well, there is a crow"); Y2's well and leaf piles in one line written from the plan, for the
  coordinator to adjust; and the town keeping on without his notes (every day still turns, the
  hens still lay, nothing stops or runs out). His P.S. hands the last line of the page to Cody,
  and Cody's line follows, his words as he wrote them ("everyday" kept) with only the first letter
  a capital, in curly quotes, signed "— Cody", under a dashed rule. A row's new optional `handed`
  (`{ words, by }`) carries it, drawn by `NotesCard` after the P.S. (`.hud-notes-handed`); no
  earlier row has one. The card read on a phone-sized viewport in smoke, the quote whole (`boot`'s
  check and `.smoke/notes-handed.png`).
- **The snowball and the rainbow kept** (save v60). `YardSnapshot` takes an optional `ball`
  (`{ tx, ty, size }`), restored only where a snowman could still stand, gone at the thaw as before;
  the save takes `rainbow` (`{ day, at }` or null), `Forecast`'s `rainbowFrom`, saved only on its
  own day, so a reload halfway through shows the second half and a later reload that day none.
  Migration 59 → 60 adds `rainbow: null`; a v59 yard simply has no ball.
- **Company on the big wheel.** `companionOf(atFair, hearts, evening)`: of an evening Cody comes
  along wherever he was ("he's hers": the sheet says he "has come along"); else her husband if at
  the fair, else her closest at the fair, as before; else she rides alone and a crow has the car
  opposite, which at the top says nothing, in one of three ways (`CROW_VIEW` in
  `data/fairRide.ts`, replacing the mayor's plaque lines, one of which keeps the plaque in her car).
  The crow is in the words only: the car opposite is off the stage, and `render/fairRide.ts` draws
  only hers.
- **The free line.** The ride sheet's line under its name is the row's (with "on the house") only
  while the day's free ride waits, and `RIDE_LINE_SPENT` once it's been had, set again on every
  render, so it changes as she lands.
- **Photos without bubbles.** The party photo and the camera's shutter draw the frame they cut from
  inside `drawForPhoto` (`render/photo.ts`); while `forPhoto()`, the effects' emotes (the chatter,
  hearts, a "!") and the neighbours' "!", "?" and parcel leave themselves out. Pops and particles
  stay: they're things in the air, not the game talking.
- **The rod for a cast.** A tap on a fish, or walking up to the ice hut's hole, takes the rod up
  whatever she holds (`Hands.takeUp`), so the cast is drawn from the rod; the seed or kite stays in
  her bag, a tap away on the quick bar. Decision 110's "unless she's holding a seed" now holds for
  the net and the can only. Chosen over making the cast wait with a toast to empty her hands: a tap
  on a fish means only fishing, and a toast asking her to put something down first is a small
  scold, which the brief (decision 11) keeps out.

**Rejected:** a neighbour's weekend stop at the fair for company (more rows and more walking for a
rarer gain than Cody of an evening; the plan named Cody); drawing the crow (a car opposite would
need the rim's other cars drawn); hiding the bubbles by stepping the effects (it would lose the
bubbles still due after the shot); the net taken up over a seed too (a seed in hand while farming
is the point of 110, and a critter tapped near the beds is likelier a slip).

## 389. The wishing well takes a Candy a day for a wish, and autumn's leaf piles are jumped in, each finding something the first time a day in a place (1.7's Y2, 2026-10-26)

**Context:** 1.7's plan (decision 387) asked for two warm things she'd see tonight, in October: the
square's well taking wishes, and leaf piles under the autumn trees to jump into, nothing saved.

**Decision:**

- **The well.** Walking up to `well` opens its card (`hud/WellCard.ts`, `WellApi` in
  `wiring/apis/well.ts`, from `moments.ts`; the arrival row in the outdoors area returns nothing,
  so the mystery's clue at the well still comes as before). Toss a Candy (`WISH_CANDY`, 1) or Not
  today; with no Candy the card says the well doesn't mind and only Not today will do; once
  wished, Done. `world.well` (`Well`) takes the Candy and the day (`well:wish`, a new `well:`
  prefix in `onceADay`), and a `wished` moment gives the wish back as a toast, a `plink` cue (the
  coin far down, its echo, a shimmer), and a ring and sparkle over the water. The toss closes the
  card so the ripple is seen. Fifty lines in `data/wishes.ts` in the well's gentle nonsense, a
  pair each for every season, Halloween's and Christmas's decorations, rain and fog; `wishOn` in
  `systems/well.ts` draws a day only from the lines at its own parity (day number from 1 January
  2026), so two days running never share one, with no memory and no recursion; a third of days
  with a line of their own say it. About one toss in seven (`comesUpOn`, dealt from the day) brings
  up a `wellPebble` (new, worth 2) four times in seven or a heart, smiley or ghost bead (the
  bracelet beads the bag already knows); worth 0.74 Candy a toss on average, held under the Candy
  by the economy test. **Her very first wish** brings up the `wellPenny` keepsake instead, so she
  sees something tonight; "once ever" is read from her bag, chest and shelves, as the rainbow jar
  and the kite's keepsake are, since `Takings` drops yesterday's on every save.
- **The piles.** In autumn (`pilesFallOn`, the season `FALLING_LEAVES` falls in; `render/leaves.ts`'s
  `leavesFall` now reads it) each place has two or three (`PILES_A_PLACE`), dealt from the day key
  by `systems/leafPiles.ts`: in front of or beside a shedding tree's trunk, on open grass, never a
  path, a bed, the farm's rows to come, her yard, a spot anyone stands at, a dig spot, a snack, stall
  or cart spot, a way out, a doorstep, a flower patch, under three rows of any other prop's picture
  (so never showing through another tree's branches), or beside another pile. `Piles`
  (`world/zones/Piles.ts`) is the overlay, last in `MapZone`'s list, worked out against
  `MapZone.canWalk` once a day; it never blocks, and a flat pile is grass to `propAt`. A tap walks
  her into one (`leafPile` arrival in the catching area, `world.leafPiles`, `LeafPiles`): a `leapt`
  moment, the `jump` verb (a crouch, then `holdUp` with `hopOf` lifting her nine pixels in an arc,
  `Poses.hop`, read by `playerDrawable`), an `autumnLeaf` burst up and a second as she lands, a
  `rustle` cue; the pile lies flat till the window turns (kept in `Piles`, never saved). **The
  first jump of the day in each place** (`pile:<zone>`, once a day) always finds something: the
  `goldenLeaf` keepsake the very first time ever; else in town the window's lost thing if one is
  lying (`SmallEvents.turnUp`, carried back as if picked up); else three days in five a crawly,
  beetle or frog that lives there and is about, the uncaught first, rustling out beside the pile
  for her net (`Collecting.rustle`, under `rustled:<zone>` till caught or the window turns); else,
  or if none can come out, 2 to 4 Candy. Drawn by the `leafPiles` pass on the ground (she stands in
  the leaves), heaped or flat (`sprites/leafPiles.ts`), and a heaped one is `wanted`, so a crown
  over it near her fades.
- Tests: `tests/data/wishes.test.ts` (every line read with sample names, the pairs' parities, two
  years never the same twice running and every line said, the odds), `tests/world/well.test.ts`,
  `tests/world/leafPiles.test.ts`, `tests/hud/wellCard.test.ts`, the jump in `poses.test.ts`, two
  economy checks; `arrivingAtProps`' snapshot gains only its leaf-pile lines; the overlays hash
  leaves the piles out so it still holds everything else as it was. Smoke `wishingWell` and
  `leafPiles` (feel), after `delights`.
- **Card lines for 1.7** (Y1 writes the card; the coordinator folds them in): "The old well on the
  square takes wishes now: toss in a Candy once a day and something kind comes back up." and "The
  trees have dropped their leaves in piles. Jump in! There's often something hiding in there."

**Rejected:** keeping "once ever" in `Takings` as `well:penny` (pruned every day, so the penny would
come again tomorrow); the penny one in seven like the rest (she'd likely not see it tonight); a
small card floating by the well like the bed's (a sheet is the coop's pattern, and closing it on
the toss shows the ripple); a pile drawn standing among what's sorted by its feet (she'd be drawn
behind it, half in the grass); critters kept off pile tiles (it would change where every critter is
dealt, and the rarity year); piles in winter's snow or spring (the leaves fall in autumn); Today's
"a wish is waiting at the well" (not a one-line add: a fact, a line kind, its words and where it
goes; the brief said skip it then).

## 390. 1.7 released: the last update for a while (2026-10-26)

**Context:** Y1 (decision 388, PR #243, save v60) and Y2 (decision 389, PR #244) merged into
`v1.7-dev` the same evening. The plan's V1.7 is the coordinator's: the card checked whole, the
fixture, the docs, the release PR.

**Decision:** the `1.7` card's third line is Y1's and Y2's folded into one ("The old well on the
square grants wishes: toss in a Candy once a day and something kind comes back up. And the
leaves lie in piles under the trees. Jump in."), the rest of Y1's card as written; Cody's
line stands exactly as he gave it, under the mayor's P.S., signed by him. 1.6's lived-in town
(`lived-in-v59.json`) was opened in a 1.7 dev build as her phone will (notes last seen `1.6`, the
dedication seen, a page of the site that isn't the game, the method of decisions 377 and 386): the
title, then the one `1.7` card (his line whole at phone size, reached by scrolling), Cody's hello,
save v60; then played by taps on 27 October 2026, in town: a Candy tossed in the well (the wish's
toast, the lucky penny with the first), a jump in a leaf pile (the golden leaf with the first),
and the evening after a reload, the wish kept. Kept as `lived-in-v60.json` in `livedIn.test.ts`
and the overlays snapshot. The handoff's head, cold-start section and "After 1.0", `CLAUDE.md`
and the plan say 1.7 is the last release and no plan follows it. The release PR is
`release-1.7` → `main` at `v1.7-dev`'s head, merged by the coordinator at the user's word for the
evening ("let's squeeze something else in… mention it'll be the last update for awhile").

**Rejected:** a review session of its own (the usage left was for the game, not for a document
of it: the checks here are the play-through and the suite); a fifth line on the card for Y2
(the mayor's four and Cody's one is the shape Y1 chose, and his line is what the card is for); a
perf table for 1.7 (nothing in it runs per frame but the piles' overlay and the well's ripple,
and 1.6's table stands).

## 391. 1.8's Christmas: presents under the tree, and Wes gone (2026-12-25)

**Context:** the user asked for a Christmas update, and for the character Wes to be removed. 1.0 and
1.7 had already given December its tree, lights, snow, carols, the frozen pond and Skelly's hat, so
Christmas had a look and nothing in it that was hers. Wes was the mystery's second suspect: a figure
behind the trees, a chat after three glimpses, the finder of the October story's last chapter, and a
name in some forty lines of the town's talk.

**Decision:** Christmas gets one thing to do and one place to be. **Presents:** thirteen, one from
each neighbour with a tag in their voice, in a heap beside the square's tree from 25 December,
unwrapped one at a time, Rufus's first (he can't wait) and Cody's last. The heap comes the first day
she plays from Christmas to 31 January and then waits, for as long as it takes, till the lot are
open (decision 11), and it comes again each Christmas; a piece she has for good is a gingerbread bat
instead. Four pieces, a hat and a mug of cocoa are new, and none is sold. **Cocoa by the tree** is a
happening, four till midnight on Christmas Day, the whole town round the well.

**Wes is taken out whole**: figure, art, chat, sheet, lines, and what the save kept of him (v61 drops
`mystery.wes`). **Cornelius**, Scarah's crow, is the second suspect: he was already on a fence,
already watching, and says one word. Clue ids don't change, so a corkboard pinned before keeps every
pin and reads as his; the button is found at the willow; the October story's last chapter comes by
post on its day like the others. The `1.8` card says Cornelius has taken an interest, and doesn't
name who left. Old entries here, the old plans and the handoff's history keep his name as a record.

**Rejected:** a new character behind the trees in his place (the ask was to remove one, and a lurker
by another name is the same joke); one suspect (the board wants a choice); dropping the clues that
pointed at him (she'd lose pins, decision 11); an advent calendar (a day missed is a present lost);
presents under the tree at home (not every town has a tree there, and the square's is always up);
the heap gone with the
tree a few days after Christmas (a week away from her phone would lose it).

## 392. Paper lantern: the whole look redrawn as a pop-up book (2026-12-25)

**Context:** the user asked, for fun, for a complete graphic overhaul, designed from how the game
plays. What the look got wrong, played on a phone at different hours: the town is charming in the
middle of a day, but it keeps real time, so an evening's visit is a night-time one, and that's
where it was weakest. Golden hour on snow went brown, night was dark blue on dark blue with dithered rings round the lamps, and
every sheet was the same near-black panel with a purple edge, so a cosy town had the menus of a
settings screen. The strongest thing in it was a lit window.

**Decision:** one idea carried through everything: **the town is a pop-up book cut from paper, lit
from inside like a lantern.** `docs/art_style.md`'s "Cut paper", "The ground is a stack of sheets",
"Lantern light" and "The pages" hold the rules.

- **The grids stay the art** (decision 2). Every sprite is cut at the moment it's shown
  (`sprites/paper.ts`), so palette swaps, the wardrobe, seasons, shinies and every row in the
  catalogue came along with nothing redrawn but the trees, and a new sprite is made as before.
- **The game still lives in world pixels.** `render/stage.ts` stands in for the canvas: it measures
  in the pixels it always did and is drawn two or three times finer, so no rule, camera, tap or
  save knows. This replaces decision 86's one canvas pixel to a world pixel; the fit is still a
  whole scale.
- **The ground is painted, not tiled** (`sprites/paperGround.ts`): a quick draft the frame she
  arrives, then the fine one a few rows a frame.
- **The HUD is storybook pages** in a small theatre, with bundled open fonts. Its markup and
  controls are as they were; the title screen alone is laid out again, full screen.
- **The pages are night, and the lettering is plain.** They were parchment with plum ink first, in
  Londrina Solid and Andika. The user found that easier to read than the old menus, but thought the
  lettering needed work and that she likes them darker. So the pages are plum with cream ink, kept
  as clear by contrast rather than by paleness: three inks held to 4.5 to 1 by a test, things in
  nooks lit from behind, and one list of lit things whose words all go dark. Six faces were set in
  the same menu: Londrina's narrow capitals ran together (its M and N most), Grandstander's capitals
  read as small letters and Mali was thin on dark; Baloo 2 with Nunito was the clearest.

**Costs, and how they're held:** cutting takes a few milliseconds a sprite, so a frame spends at most
14 on it and shows the plain bake until a sprite's turn comes; the fine ground is kept for at most
forty chunks. The stage is a lot of pixels for an old phone, so where frame after frame comes late
(under 36 a second) it's drawn two to a world pixel from then on (`render/pace.ts`). The fonts add 72 KB and the launch screens about 1.5 MB to what's kept offline.

**Rejected:** painting every sprite again by hand at a higher resolution (hundreds of them, and every
palette swap lost); smoothing the canvas with a filter (blurred pixels, not a look); light
pages (tried first: clear, but not the mood she likes);
painted or watercolour textures (they fight the flat palettes the wardrobe is built on).
