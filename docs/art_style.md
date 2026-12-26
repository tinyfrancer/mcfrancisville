# McFrancisVille: the art style

The rules for drawing at 32 pixels a tile (decision 79), from phase C on. The user checked the
scale sheet (`src/sprites/scaleSheet.ts`) on the phone on 2026-09-27 and locked the style in. A sprite drawn to these
rules should sit beside every other one without looking pasted in. Where a rule and a sprite
disagree, change the sprite, or change the rule here first and say why.

**The look in one line:** spooky-cute, soft and warm. Rounded shapes, friendly faces, candlelit
colour, and a Halloween town that's always glad to see her. Nothing is scary, gory or sharp.

**What it's made of** (decision 392): the town is a pop-up book, cut from paper and lit from inside
like a lantern. She visits in short sittings, a lot of them of an evening, so the look is built to be
its best as the light goes: flat sheets of warm paper by day, and after dark their edges in plum
shade with every window and pumpkin glowing through. The next three sections are that look; where an
older rule further down speaks of pixels, it is about drawing the grid, not about what's shown.

## Cut paper

- **A sprite is still a grid** (decision 2) of semantic keys at 32 a tile, drawn as the rest of this
  page says. What's shown is that grid **cut**: `cutPaper` (`src/sprites/paper.ts`) takes each colour
  as a sheet, eases its staircase into a curve, stacks the sheets by how light they are, and gives
  each a lit lip, a little shade on what's under it, a grain, and a drop shadow on the page.
- **Nobody draws an outline for the page.** The rim pixels still go in the grid, since they part one
  shape from another as you draw it, but the cutter gives a rim its inner colour and lets the
  shadow do the work. A line inside a shape (an eyelash, a window's bars, a stitch, a letter) is
  kept, and pulled a little harder so it isn't cut away with the corners.
- **Draw in flat tones.** Two or three to a material, each a shape you could snip. A dither, a noisy
  texture or one stray pixel is confetti once it's cut: leave it out.
- **Foliage is stacked sheets** (`paintCrown`): each clump a scalloped sheet with a lighter one laid
  on it; a pine is snipped skirts, one over the next.
- **The little pieces are snips** (`src/render/snips.ts`): a crumb is round, a sliver tapers to a
  point at each end, and any twinkle is a four-pointed star. Strings are threads.

## The ground is a stack of sheets

- `paintGround` (`src/sprites/paperGround.ts`) paints a place's ground whole, on the world's own
  coordinates, so nothing repeats and no tile shows. Every kind of ground has a height; a higher
  sheet throws its shade down and right on a lower one, so a path is let into the lawn, water lies
  under its bank in three depths, and a hedge stands over all of it.
- **A lawn is three or four sheets of one green**, never a texture: broad, slow edges, a few snipped
  blades and flowers. Cobbles and slabs are cut stones with the same gap. Snow is a pad laid over the
  lot, with drifts along its edges.
- The ground stays calmer and a little greyer than anything standing on it.

## Lantern light

- **Lamplight is laid over the dark, not added to it** (`src/render/lighting.ts`): a few rounds of
  warm tissue, so a pool is as golden on snow as on grass and never burns out to white.
- **What glows is never shadowed.** A lit window, a carved pumpkin or a bulb is the light behind the
  page, drawn over the night with no lip and no shade.
- Night is a violet you can still see into, dusk is rose, and golden hour is peach. Never brown.

## The pages

- **The HUD is the book, read after dark.** A sheet is a page cut from plum night (`PAGE` in
  `palette.ts`) with cream ink, torn along the top where the lantern behind it catches the tear.
  What she can press is a **tag** laid on it (a lighter plum, a lit edge, a shade under it, corners
  no two quite alike); what holds a thing is a **window cut in it**, lit softly from behind so a bat
  shows as well as a daisy; a person or a view stands before **the evening**, in an arch.
- **The bars are a little theatre** round the town: a striped valance with scallops along the top,
  a line of dark hedges, pickets and a pumpkin along the foot.
- **One accent does one job:** ember is ink for words that matter, pumpkin is the main thing to
  press, and the lantern's gold is what's picked. Whatever's gold or pumpkin takes the dark inks: it
  goes in `LIT` (`src/hud/paperStyles.ts`), and every word in it turns with it.
- **Every ink reads at a glance.** `tests/ui/theme.test.ts` holds each to 4.5 to 1 on whatever it's
  written on, and words are never under 13 pixels.
- **The lettering is round and thick**, all open (`public/fonts`, with the licences): Baloo 2 for
  titles, buttons and numbers, Nunito for anything longer, and Chewy for the town's name on the title
  alone (its file holds only those letters). Light words on dark look thinner than they are, so
  nothing is set lighter than 600.
- Edges and grain are small repeating pictures in `src/hud/paperStyles.ts`, sharp at any width.

## Where it takes its cues

No one game's look is copied (personal_touches.md, "The look, and the scale sheet"). Each of the
games she loves lends a cue, and the 3D ones are reimagined as 2D sprites:

| Game                         | The cue it lends                                                                     |
| ---------------------------- | ------------------------------------------------------------------------------------ |
| Animal Crossing              | Chunky rounded silhouettes, big heads, a town of little houses with their own yards. |
| Stardew Valley               | Rich, warm ramps that shift hue; tiles that read clearly; clutter placed by hand.    |
| Dreamlight Valley            | Soft glowing light, sparkles on anything magic, a dusky-but-cozy night.              |
| Hello Kitty Island Adventure | Candy colours kept soft; simple, very cute faces.                                    |
| Tomodachi Life               | Faces that show a mood at a glance: big eyes, small mouths, blush.                   |
| Pokopia                      | Round, friendly creature shapes, and a world built out of chunky, readable blocks.   |

## Sizes

- **A tile is 32×32.** The world measures in tiles; the renderer scales by a whole number of
  device pixels (decision 86). About 16 tiles show across a phone's short side.
- **Characters are 32×48, chibi** (decision 79): feet on the bottom row, centred on the tile
  they stand on, about a tile and a half tall.
  - Head (with hair) rows 0–23: about 24 of the 48 rows, and 22–26 pixels wide, the widest part.
  - Body rows 24–47: shoulders at 24, waist near 34, legs to 44, feet 45–47. The body is 12–14
    pixels wide; arms are 4 pixels wide at the shoulder and elbow and 3 at the wrist, with a
    rounded shoulder, and end in a hand 4 wide (0.2's K3, decision 152).
  - Eyes sit low on the face (rows 14–18): each 4 wide and 5 tall and round, 4 pixels apart,
    with an ink rim, a two-pixel highlight at the top left and the iris lightening toward the
    bottom. Brows at row 12 show where the fringe lets them. Lips are two pixels wide and two
    tones; a nose is one pixel of skin shade; cheeks get a 3-pixel blush mixed from the skin.
- **Buildings are 4–6 tiles wide** (128–192 px) and about as tall with the roof. A door is at
  least 28 wide and 52 tall, so she fits through it with room over her head: a door is a door.
- **Trees** are 2–3 tiles wide and 3–4 tall. Rocks, pumpkins and bushes stay within a tile or two.
- **Pets and critters** keep their proportion to her: a dog's back comes to her waist, a moth
  fits in her hand (critters can be drawn a little big, so they read).
- **The yard skeleton** (her house, from phase G) is about three times her height and stands
  over the eaves, up toward the ridge: 12 feet in a world where she is chibi.

## Light and shadow

- **Light comes from the top left**, a little in front. Tops and left edges catch it, bottoms and
  right edges fall into shade. `Sketch.sphere` and `Sketch.bevel` both follow this.
- **Cast shadows fall down and to the right**, like the hedges' in `ground.ts`. Something standing
  gets a soft, flat ellipse under its feet, drawn by the renderer (`shadow` on a drawable, or the
  ground's baked shadows), never painted into the sprite.
- **Don't paint the night into a sprite.** The time of day is a light map over the whole frame
  (decision 34). A sprite is drawn in daylight; what lights up after dark goes in its `glow`
  palette, and a pool of lamplight is a `light`.

## Colour

- **Every colour is in `src/sprites/palette.ts`**, and nothing else writes a hex (decision 3).
- **Ramps have five tones**, darkest first, made by `ramp(base)`: shadows lean toward the night's
  plum and lights toward candlelight, so a ramp shifts hue rather than just greying. Most
  materials use three or four of the five; the lightest is for a highlight, not a fill.
- **A sprite uses few ramps:** a character is skin, hair, two or three clothes, and accents.
  A building is walls, roof, trim, windows and door.
- **Keep it soft.** Saturated colour is for accents (a pumpkin, a door, a flower), on a ground of
  dusky greens, plums and warm stone. Black is never a fill: the darkest colour is `ink`, and
  it's a plum.

## Outlines

- **Soft, coloured outlines.** A shape's outline is the darkest tone of its own ramp, not black,
  so a pink-haired head has a deep pink edge and a green tree a deep green one
  (`Sketch.outline`, from the mask of what's painted).
- **Inside lines only where two shapes need separating** (an arm across a body, a door in a wall),
  in the darker of the two's second tone.
- **Never outline a glow, a light, water's surface or a shadow.**
- One pixel wide, always. Corners are rounded by leaving out the corner pixel. None of it shows as a
  line in the town ("Cut paper"): it says where one shape stops.

## Texture and dithering

- **Don't dither** (decision 392; it was "sparingly" before): a step between two tones is the edge
  of a sheet, and wants to be seen. A character's clothes are flat tones with a shaded side.
- **Leaves are clumps, lit as one mass** (phase F3). A crown or a bush is overlapping leafy clumps
  in flat tones, lit from the top left across the whole crown, with shade tucked under each clump
  that overlaps another, a few leaf flecks, and its soft outline: `paintCrown` in
  `src/sprites/nature.ts`. Never light each clump as its own ball (it reads as bubbles), and never
  a smooth dithered sphere (it reads as a lollipop). A trunk tapers up from its roots into the
  leaves and sits in the crown's shade; a bush has stems, not a trunk.
- **A row of the same thing isn't a copy.** A prop can come in `variants` (colourings) and
  `forms` (shapes), each picked by where it stands, as the trees are.
- **The ground is calmer than what stands on it.** Tiles use low contrast and sparse detail, so
  characters and props read against them.

## Buildings

- **Build from the kit** (`src/sprites/buildings.ts`, decision 95): `wall` (boards, plaster,
  stone, brick, shingles, logs), `slopedRoof` and `gableRoof`, `window` (square, arch, pointed,
  round, with sills, boxes, shutters, curtains), `door`, `awning`, `signBoard` and `letters`.
  Every part paints the shared keys, so a building's palette is `buildingPalette` from a few
  base colours, and `WINDOWS_LIT` lights its windows after dark.
- **Say what it is from the street.** A building wears its owner or its wares: goods in a shop's
  windows, books in the library's, a cauldron by the witch's door. One accent colour carries it.
- **The roof overhangs the walls** and the eaves cast a band of shade on them (`lightWall`); the
  left edge of a wall catches the light and the right falls into shade.
- **The door is centred over a tile** at the front of the footprint, and returned by `door` into
  `PropArt.door`; she walks up to the tile below it.
- **Names on signs** are the 3×5 capitals of `letters`: a word or two, never a sentence.
- **A newcomer's house says who lives there** as the first neighbours' do (0.2's L1): Boothoven's
  tall plum townhouse wears a stave of music along its band and a quaver for a weather vane. A
  house is the kit plus one or two such touches, never a new kit.

## Places

- **A place is a ring of things to do, joined by paths.** The Hollow Fairground (0.2's M1,
  `src/sprites/fairground.ts`) is the stage, four stalls, the fortune tent and the big wheel
  round a cobbled avenue, all from the kit's materials so it sits beside the town.
- **One stall, many signs.** Every stall is `drawStall`: the same striped frame and counter, its
  own sign (the 3×5 `letters`) and its wares stacked on the counter in two accent colours, so a
  new stall is a row of wares and a palette, and the ring reads as one fair.
- **String lights hang between poles three tiles apart**, swagged halfway each way from a pole,
  so a row of poles reads as one unbroken string along a path. The bulbs are four keys never
  outlined (gold, scarlet, blue, green, as the festival's), lit after dark; they're part of the
  pole's sprite, so a string of lights costs no pass over the frame.
- **A road is worn where feet go** (1.1's A1): the cobbles are paler and barely shaded down the
  middle of a road, a whole stone at a time, from the same distance to the edge that thins them
  into the lawn, so a road reads as a road and a crossing as trodden.
- **The square is the town's one built floor** (1.1's A1, `src/sprites/paving.ts`): random
  flagstones in a calm warm grey, laid on the world's grid so slabs run over the seams between
  tiles, inside a kerb wherever they stop, and a darker ring of setts round the well in courses
  that run round it. A paving laid like this is drawn for where its tile sits in its repeat, and
  takes moss in its joints in spring and summer and frost in winter.
- **A wood's edge steps in and out** (1.1's A2): round a place in the woods, trees stand in its
  hedge and a tile inside it, never a whole side of hedge with a row of trees behind it, and a
  rock or a stump sits in a gap here and there. Among them stand the edge's own trees, a tall
  thin poplar, a leaning one and an old broken one (`src/sprites/treeForms.ts`), so the edge reads
  as a wood and not a wall of one round crown. **Bare trees belong to the woods** (1.3's F4): the
  broken and leaning trees only in a wood's edge, the dead one in the woods and by the graves, so
  the town's trees are in leaf but for the graveyard's spooky one.
- **Water ends with a bank** (1.3's F4): where a creek leaves a place through a gap in the hedge it
  runs on off the map, but where it meets the hedge unbroken its bank curls round to an end.
- **Ice is drawn on the world, not the tile** (1.1's A3, `src/sprites/ice.ts`): soft patches of
  frosted, plain and clear ice from a slow noise, darker down the middle where it's thick over deep
  water, a frost along the bank that comes and goes, stones in the bank's lip, a few hairline
  cracks with a lit edge and the odd skate mark, all on the world's pixels, so it runs on over the
  seams and never repeats. A creek's banks bend further than a pond's. Where ice meets open water
  it thins, breaks into plates with a dark wet rim, and floes drift off; a slow band of sheen
  glides over it (`render/life.ts`), and in winter snow drifts in over its banks.
- **Flower beds in a garden have shapes of their own** (1.1's A2): the castle garden's milkweed
  is a cross, a corner, a long ribbon and a horseshoe, laid in the map as tiles; a bed rounds off
  wherever it ends (`src/sprites/flowerBeds.ts`), so a shape is just where its tiles are.
- **A new place has a legend of its own** (`FAIR_LEGEND`, decision 200; Boo Acres'
  `FARM_LEGEND`, 0.3's F1) for its props, rather than taking more of the town's map characters.
- **A farm is the kit in work clothes** (Boo Acres, `src/sprites/farm.ts`): the farmhouse, the
  barn (its name over its doors in `letters`) and the greenhouse are the building kit's walls,
  roofs and doors, and the glass of the greenhouse glows after dark and strings no festival
  lights (`noEaves`). Fruit trees are `paintCrown` lower and rounder than the woods' trees, two
  tiles wide, with the fruit stamped on and a picked look (`spent`) without it.

## Furniture

- **Draw it as the fixtures are** (decision 105): a shape in the building kit's material keys and
  `palette(...)` from `src/sprites/furnish.ts`, finished by `finish`. `slab` for a block, `ball`
  for anything round, `candle`, `frame`, `pot`, `bat` and `column` for the things every room has.
- **A piece fills its footprint's width**: 32 a tile. A floor piece stands on its footprint's
  front edge and may rise over the wall behind; a rug or a wall piece is exactly its footprint,
  with a pixel left round it for the outline.
- **Walls and floors are calm, and repeat.** Draw a surface with `tile` in
  `src/sprites/tiling.ts`, which folds three tiles onto one, so nothing is cut at an edge.
- **A window in a wallpaper looks out** (0.3's S4, `src/sprites/wallsAndFloors.ts`): hung every
  four tiles, balanced on the middle, never in a corner, beside an arch or behind a hung piece.
  Its sky is a look per hour and weather (dawn, day, the golden hour, dusk, night, rain, fog, a
  rainy night): three bands stepping into each other over a dithered row, low hills with a
  cottage whose window is lit after dark, clouds by day, the moon at dawn and night, stars at
  dusk and night, rain in streaks one across for four down. The room's light is multiplied over
  it like everything else, so the night is painted dark and nothing in a window glows.
- **What glows** is a piece's `glow` (its lit keys in candlelight) and `lights`, as a prop's are.
- **A set is one family of materials** (0.3's S3 and S4, `src/sprites/sets.ts` and `setsTwo.ts`):
  each of the eight takes three or four from the palette and keeps to them across every piece (the
  kitchen sage cupboards, oak tops and copper; the bedroom rose, lavender, cream wood and gold;
  the library dark oak, teal and brass; the witch's corner plum, moss and a glowing green; the
  bathroom white enamel, mint, marble and brass; the garden room wicker, terracotta and green;
  the music corner black, cherry red and chrome; the haunted lounge dark wood, crimson velvet and
  old silver), so any two pieces of a set side by side read as a room. A new colour a set needs
  goes in the palette with a name (`sage`, `copper`, `mint`, `terracotta`).
- **Knitting and fur are rows and rings of their own tones** (1.4's G2, `src/sprites/setsThree.ts`
  and `doll/winter.ts`): a braid a stitch at a time round its ring, a jumper's band of diamonds
  between two lines, cables as a two-pixel zigzag up a leg, a puffer's quilting a line every
  three rows (its sleeves out of step with its body, so her arms read), a patchwork's squares
  with a running stitch along every seam. Never a dither: at 32 it reads as dirt.
- **Pieces meant to stand in a run share a line.** The kitchen's counter, sink and stove have one
  worktop height from the floor (`WORKTOP_FROM`), so side by side they're one run of cupboards;
  a new piece for that run (a bathroom's washstand) takes the same height.
- **A small piece stands on a table's top** (0.3's H3): drawn one tile, standing, with its foot on
  its own bottom row, and lifted by the surface's height (`SURFACES`) when it's up there, with no
  shadow of its own. Anything for a table is drawn small enough to look it beside her.
- **What's on show is its own picture between the piece's back and front** (0.3's H2,
  `showcaseLayers` in `src/sprites/display.ts`): the back (a shelf, a jar's far side), each thing
  in its slot as its bag icon, then the front (a jar's glass, a rack's rails, a vase's neck). A
  piece for many little things halves each icon (a 2×2 block takes the key most of it is), and
  nothing spills past its slot. So a squishy added later shows without a drawing of its own.
- **A figurine is the thing itself on a plinth** (0.3's C3, `src/sprites/figurines.ts`): its own
  picture at the size it's seen (a critter or fossil at 24, a squishy or doll at 16, never
  doubled, so every pixel in the piece is one size), trimmed, on a little turned plinth with a
  brass plate: warm wood for a critter, rose for a squishy, lavender for a doll, stone for a
  fossil. What glows on the thing glows on its figurine. A figurine never moves.
- **A portrait that watches** (the haunted lounge's) is drawn three ways, looking left, ahead and
  right (`WATCHERS`), and picked by where she stands: three looks read at 1× where a pupil moving
  pixel by pixel wouldn't.
- **Yard pieces are furniture drawn for the grass** (0.3's H5, `src/sprites/yard.ts`): the same
  kit and helpers, at 32, with a shadow on the lawn like a prop's and a glow and lamplight at
  night where they have a light.

## Faces and characters

- **Friendly first.** Every face is a face you'd want to wave at. Monsters are cute: fangs are
  two white pixels, claws are rounded, a skeleton smiles.
- **Her** is the most detailed character on screen. Neighbours are drawn from the same body and
  parts (decision 27), so they share her proportions.
- **Clothes are painted onto body regions** (`src/sprites/doll/cuts.ts`, decision 88): a short sleeve
  is her upper arm, a ¾ sleeve reaches her elbow, a long one her forearm. Each layer gets its
  own light and soft outline from `finish`, so a new cut paints regions and never draws lines.
- **Detail is worked out from the shape, not placed by hand** (decision 152). Hair's shine is a
  band two rows in from its top on the lit side, and its strands fan from the parting (`groom`);
  a top creases under the arms and toward the waist, trousers get a fly, pockets and knees
  (`tailor`). A new style or piece of a known cut gets them for free.
- **A piece may reach past her** only where her side meets the air (her comfy shirt, a size too
  big, decision 155), never onto a line across her, so she still reads as one shape.
- **Tattoos are laid along the arm**, from the hand up and the outside in (`SLEEVES` in
  `doll/ink.ts`), so the same design lands on any pose and any view, and clothes cover what they
  would. Her ink is black and white (decision 153): keep a motif to a few pixels of ink and grey
  against skin, so it reads as shape, never as a picture.
- **A neighbour is her parts plus a touch of their own** (decision 154): what makes them a
  creature (ears, a muzzle, a tail, bones, wraps, a carving) is a `Touch` worked out from the
  body for each view, like her clothes, so it follows every facing and frame. Keep it to a few
  pixels that read at 1×, in their own colours; a detail that reads as something else (two
  lines as legs, grey flecks as dirt) comes out.
- **A build is the body under the look** (1.1's A5a and A5b, decisions 354 and 355;
  `src/data/builds.ts`, `src/sprites/doll/`): her `regular` body, `stout` (Rufus, Gourdon, the
  Moon Pie Man) and `slight` (Barty, Scarah, Rob Boo); everyone else is hers, and so is
  Cody. A build changes only how wide each part of the body is: the stout chest two pixels out
  each side and round over narrower hips, a thicker neck, arms a pixel thicker hung out past the
  chest, legs a pixel thicker; the slight chest a pixel in each side (ten across) over hips as
  narrow, a neck two wide, arms a pixel thinner (three at the shoulder and elbow, two at the
  wrist, a hand three) hung in with it, legs four wide, and from the side two pixels shallower.
  A limb is never thinner than two pixels inside its outline, so it still reads as an arm at 1×.
  It **never** changes the frame (32×48), the head (so every face, hairstyle, hat and
  glasses is hers), the rows (shoulders at 25, waist, hips at 34, the fold for sitting and
  crouching, feet on the bottom row but one) or the regions' keys, so every cut paints onto it
  as onto her. A cut that places a detail (a strap, a pocket, a button, a seam, a knee) steps in
  from what the body measures (`measureOf`: the chest, hips, neck and legs), never from a column
  of hers; a detail at the middle (a fly, laces, a lapel, a print) stays at the middle. So does
  a neighbour's touch (Barty's ribs, the mayor's sash, Scarah's patches, Cornelius
  on her shoulder): it measures the body it's drawn on. An arm drawn for her (an action, a job)
  lands on a build moved out or in with its shoulders, and what's in the hands is as much wider
  or narrower as the hands are apart. She is always `regular`; a new neighbour's row says which
  build fits them, `regular` where nothing in their lines or look argues otherwise.
- **A ghost is the doll in pale tones**, not a see-through sprite: Boothoven (0.2's L1) is her
  body in ghostly white and lavender with wild hair; Maude, under her sheet, is the one drawn by
  hand. See-through and glowing is for the ghost pets.
- **A portrait is a bust** (`drawBust`, V1's L5, decision 295; for the talk sheet, the greeting,
  the neighbours sheet and the corkboard): head and shoulders of the figure facing her, framed from
  the top of the head down to just under the shoulders, cut fine, on a scalloped round of evening
  with a moon behind the head. Its `mood` is the face, the same feeling the figure has in the world (V1's L7, decision 296). A neighbour she hasn't met is the same portrait filled with one colour,
  a shape only (`drawShadowPortrait`), never a question mark.
- **Idle and moods** move whole pixels: a bob is one pixel, a blink is one frame.
- **A feeling is the face's own pixels** (V1's L7, decision 296: `sprites/faces.ts`): eyes, brows,
  blush and mouth only, nothing below the chin, readable at 1× (Tomodachi Life's rule above). A
  face of its own (a carving, a skull, glasses) has its feelings drawn in its own keys
  (`sprites/moodFaces.ts`); a feeling never makes a face less friendly, cross is the fond kind.

## Spiders

She finds spiders frightening, and they are still in the game, drawn gently
(personal_touches.md):

- **Round, big-eyed and a little fuzzy:** a round body with a dithered fuzzy edge, two big shiny
  eyes (sometimes a bow or a hat), and short, stubby, bent legs, four a side, like a plush toy's.
- **Never realistic legs, fangs, hairs or a menacing pose.** Nothing hunched, nothing with
  pincers.
- **Never a surprise.** A spider doesn't jump out, crawl toward her, drop onto her, or appear
  without warning. They sit in their webs, dangle slowly on a thread, or potter where they can be
  seen from afar. A web is lacy decoration.
- **The bow spider** (0.3's C2) is these rules drawn: round, fuzzy, big shiny eyes, a pink bow,
  stubby bent legs four a side, sat in a lacy web on the fences at Boo Acres, and both her frames
  the same, so she keeps perfectly still in the field and as a figurine.

## Critters, crawlies and fossils

- **Each family has its shapes**, drawn for the bag at 16 and for the world at 24 from the same
  numbers (0.3's C2: a shape worked out from a size, `src/sprites/crawlies.ts`), lit from the
  top left and softly outlined. A new critter in a family is the family's shape in its own
  colours (the long-eared bat is the bat with tall ears), not a new drawing.
- **Each 16 is the 24 drawn small** (1.3's F3, decision 362): a shape is worked out from the
  24's numbers at either size, never drawn twice by hand, so the bag, the Cabinet, the museum,
  a small fish's shadow and the world show one creature. What a family must have to read at 3×
  on a phone: a bat's wing is a membrane on finger bones with a scalloped edge; a moth has a
  forewing and a hindwing with a seam between; a fish narrows to a wrist before its forked tail
  (that wrist is all that makes its shadow a fish); an orb is flat tones, never dithered; an
  insect stands low on bent legs, and a thin leg isn't outlined, or it stands like a fence post.
- **The creepy-crawlies keep to the ground and are friendly at a glance:** a snail side on with
  eye stalks and a smile, its shell a pumpkin's ribs or a golden spiral; a woolly bear in soft
  bands; a slug under a little ghost sheet; a glowworm whose tail glows; a cricket, a grasshopper,
  a stick insect in an acorn-cap helmet, a roly-poly in plates. Two frames, 900ms each: a slow
  wiggle where it is, never pottering toward her.
- **A shiny is the same critter in another palette** (1.4's G1, decision 370), never a new grid:
  a gem's `ramp` (`GEMS`, `SHINIES` in `src/sprites/critterLooks.ts`) laid over its colours by how
  light each is, so its shading, spots and outline keep their places and it reads as itself in
  colours it never has (a golden bat, a rose koi, a sky-blue monarch). What makes one read at 3×:
  a hue far from the plain one, not a lighter or darker step of it; an accent gem only where the
  creature has a part of its own (a shell, spots, a bow, the other orb); its eyes and ink kept, and
  a lamp, a glowing tail or a peacock's fan kept as they are; nothing on the ramp's darkest tone, or
  a dark critter's shiny goes muddy. In her bag it wears a four-pointed sparkle in its top right
  corner, ringed in ink where it lies over the critter; out and about a slow glint over the light.
- **A fossil is drawn once, at 24** (0.3's C1, `src/sprites/fossils.ts`), stone and amber in
  the kit's warm greys, and that one picture is its bag icon, its case in the Cabinet, its nook
  at the museum and its figurine. What's magic in it (the ghost shell, the amber, the egg's
  crack) glows after dark.

## Stars

- **Stars are four-pointed snips** (1.5's G4, decision 373; cut, decision 392): a speck, a small
  star, or a bigger one on a round of its halo, in cream and lavender until traced and gold once
  lit, a thread between them; the sky behind them is torn sheets (`skySheets`), and tonight's moon
  is the title's, at tonight's phase.

## Animation

- Two to four frames, gentle and slow: a walk is two steps a tile, a flutter a few frames.
- Anything that moves does so by whole pixels, and nothing shimmers (decision 85).
- Small life in the world (phase L) is subtle: water glints, smoke curls, grass sways by a pixel.
  It's drawn over the baked ground each frame, never baked into it (decision 108).

## Making art

1. Sketch it with the helpers in `src/sprites/sketch.ts` (shapes, `sphere`, `bevel`, `outline`,
   `dither`, `stamp`, `mirrorX`) or type the grid, whichever is clearer. The result is always a
   grid of semantic keys and a palette (decision 2), so it recolours by palette swap.
2. Add it to the catalogue (`src/sprites/catalogue.ts`), which the gallery and the test that draws
   everything read from.
3. Look at it: `npm run sprite -- <name>` writes a PNG to `.sprites/`, and `?gallery` shows it on
   the phone, the scale sheet first and at the size the game draws it.

## Icons, and version 0's art

Everything in the world has been redrawn at 32 since phase L, and the bridge that baked version
0's grids at 2× is gone (decision 108). Item icons and the pets' speech bubbles stay 16-pixel grids
on purpose (decision 105): they read well in the sheets, and the world doubles them with
`bakeIcon`. A new icon is drawn at 16; anything that stands in the world is drawn at 32.

## Marks and pictures in the sheets

- **The calendar's marks are the game's own** (`src/sprites/calendarMarks.ts`, decision
  181): a 16-pixel grid for each row of the calendar, a few keys outlined in ink, so the month
  looks like the town rather than a phone's emoji. A festival is one band across its days in its
  colour; a birthday is a lavender cake.
- **A sheet's picture** (decision 179) is the thing it's about, sized by `fitIcon`: an item's
  icon, a piece's or fixture's art, a portrait. A sheet without one leaves the space to its title.

- **The chrome's pictures are the game's own** (`src/sprites/ui.ts`, decision 295): a 16-pixel
  grid for every mark on a button, a toast, the map or a sheet, drawn like the calendar's marks and
  outlined in ink, which `svgOf` (`src/sprites/svg.ts`) cuts into smooth sheets, so it's sharp in a
  line of text and on a button alike. Here the outline is kept, in the page's plum. Where a
  thing has a picture already (an item, a calendar mark, a tool) that picture is its glyph; never an
  emoji.
- **The app icon and the launch screens** (`src/sprites/appIcon.ts`) are her house at night, cut as
  the town's is, the important part inside the middle 80% for a maskable icon's circle.
- **The title is the book open at her house** (`src/render/title.ts`): the whole screen, the night in
  torn sheets with the castle on its hill, her corner of the town lit at dusk, and a dark strip of
  garden nearest, where the words sit.

## Weather

- **A grey day is still cozy.** Rain and fog grey the light a little (`WEATHER_LOOK`), and the
  lamps and windows glow at every hour, so a rainy afternoon looks like somewhere warm to be.
- **Rain, fog and snow are paper too:** rain is slivers of tissue leaning one across for four down,
  fog is three thicknesses of it with soft torn edges, and a flake is a snipped scrap.
