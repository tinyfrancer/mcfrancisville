/**
 * The id unions. Data is keyed by these through `Record<Id, …>`, so adding an id is a compile error
 * everywhere it has to be answered.
 */
export type TileId =
  | 'grass'
  | 'path'
  | 'water'
  | 'hedge'
  | 'bed'
  | 'cliff'
  | 'steps'
  | 'ice'
  | 'boards'
  // V1's L2: a dirt track, gravel, a meadow and long grass.
  | 'dirt'
  | 'gravel'
  | 'meadow'
  | 'longGrass'
  // 1.1's A1: the square's flagstones, and the ring of setts round its well.
  | 'flagstones'
  | 'setts';

export type PropId =
  // The wandering stall, in town for a week now and then (V1's R3).
  | 'wanderingStall'
  | 'tree'
  | 'rock'
  | 'pumpkin'
  | 'pumpkinPatch'
  | 'filmScreen'
  | 'popcornTable'
  | 'contestStage'
  | 'chiliTable'
  | 'catPumpkin'
  | 'lantern'
  | 'gravestone'
  | 'fence'
  | 'fencePost'
  | 'well'
  | 'homeHouse'
  | 'shopHouse'
  | 'salonHouse'
  | 'roseBush'
  | 'hosta'
  | 'farmSign'
  | 'popUpShop'
  | 'storageChest'
  | 'mailbox'
  | 'bakery'
  | 'moonPieCart'
  | 'willow'
  | 'fountain'
  | 'skelly'
  | 'pottedPlant'
  | 'maudeHouse'
  | 'rufusHouse'
  | 'agathaHouse'
  | 'bartyHouse'
  | 'codyHouse'
  // The places beyond the town (phase I).
  | 'toadstools'
  | 'oldTree'
  | 'floatLantern'
  | 'reeds'
  | 'rowboat'
  | 'mound'
  | 'gatePost'
  | 'castle'
  | 'weddingArch'
  | 'gate'
  // The telescope at the castle lookout (1.5's G4).
  | 'telescope'
  // Clutter (phase L).
  | 'bush'
  | 'stump'
  | 'log'
  | 'bench'
  | 'signpost'
  | 'noticeboard'
  | 'candyTree'
  // Where a candy sapling grows into another candy tree (0.2's E1).
  | 'saplingPlot'
  | 'honestyStall'
  | 'barrel'
  | 'hayBale'
  | 'scarecrow'
  // A porch goose in its outfit of the season (0.2's K1).
  | 'goose'
  // Newcomers' houses (phase T), which stand on their lots once they move in, and what stands
  // there until they do.
  | 'ollieHouse'
  | 'nessaHouse'
  | 'gourdonHouse'
  | 'hazelHouse'
  // Boothoven's (0.2's L1), a composer's tall townhouse east of the square.
  | 'boothovenHouse'
  | 'lotSign'
  | 'soldSign'
  | 'movingBoxes'
  // What stands in the square while a holiday's decorations are up (phase U).
  | 'spookyTree'
  | 'heartArch'
  | 'potOfGold'
  | 'eggTree'
  | 'flagPole'
  | 'pumpkinTower'
  | 'harvestTable'
  | 'glitterBall'
  // The presents beside its tree, till she's opened them all (1.8's Christmas).
  | 'presentHeap'
  // The Hollow Fairground's (0.2's M1): its stage, its ring of stalls, the fortune teller's tent,
  // the big wheel and the poles its string lights hang between.
  | 'fairStage'
  | 'ringTossStall'
  | 'cornDogStall'
  | 'hookAGhostStall'
  // The duck pond and the strength bell (V1's R6b).
  | 'duckPondStall'
  | 'strengthBellStall'
  | 'toffeeAppleStall'
  // Market day's table at the fairground (0.2's M3).
  | 'marketStall'
  | 'fortuneTent'
  | 'ferrisWheel'
  | 'lightPole'
  // Boo Acres' (0.3's F1): Scarah's farmhouse, the barn, the greenhouse, the seed cart, the farm's
  // well and the orchard's four kinds of fruit tree.
  | 'farmhouse'
  | 'barn'
  | 'greenhouse'
  | 'seedCart'
  | 'farmWell'
  | 'appleTree'
  | 'pearTree'
  | 'plumTree'
  | 'persimmonTree'
  // The town hall by the square (V1's P3b), Rob Boo's, on a lot of its own.
  | 'townHall'
  // The town's projects going up (V1's R4): the posts, each one's frame, and what's built.
  | 'sitePost'
  | 'bandstandFrame'
  | 'bandstand'
  | 'bedFrame'
  | 'planks'
  | 'flowerBed'
  | 'gardenSeat'
  | 'bridgeFrame'
  | 'footbridge'
  | 'greenhouseFrame'
  | 'herGreenhouse'
  // The ice hut on the pond's bank (1.4's G3), and its frame.
  | 'iceHutFrame'
  | 'iceHut'
  // The henhouse by Scarah's barn, its run fenced in (1.6's X3).
  | 'coop'
  // A pile of autumn leaves at a tree's foot, to jump in (1.7's Y2), never written in a map.
  | 'leafPile';

/** What's growing in the pots by her door (phase G). */
export type PotPlantId = 'mums' | 'plumMums' | 'succulents' | 'hostas';

/** A patch of wildflowers growing in the grass, picked by walking onto it (phase 4). */
export type PatchId = 'moonpetals' | 'forgetMeBoos' | 'ghostDaisies' | 'milkweed';

/** What she cooks at a stove (phase R): each a thing in her bag, and a recipe of the same name. */
export type DishId =
  | 'pumpkinSoup'
  | 'fishChowder'
  | 'moonpetalCake'
  | 'midnightPlate'
  | 'ghostChili'
  | 'pumpkinPie'
  | 'toadstoolStew'
  | 'roseJam'
  | 'moonflowerTea'
  // Her own (0.2's N2, questions 19 and 20), and what the new crops make.
  | 'spaghetti'
  | 'chipsAndGuac'
  | 'roastGourd'
  | 'lavenderShortbread'
  // From Boo Acres' orchard (0.3's F2).
  | 'applePie'
  | 'plumCrumble'
  | 'hotCider'
  | 'persimmonPudding'
  // From the hens at Boo Acres (1.6's X3).
  | 'custardTart'
  | 'frittata';

/** What Boo Acres' orchard gives (0.3's F2): a fruit for each kind of tree, once a window. */
export type FruitId = 'apple' | 'pear' | 'plum' | 'persimmon';

/** Everything that can go in her bag. */
/** The monster dolls she collects (0.2's F2): the game's own, never a brand's. */
export type DollId =
  | 'vampDoll'
  | 'stitchDoll'
  | 'wolfDoll'
  | 'mummyDoll'
  | 'ghostDoll'
  | 'witchDoll'
  | 'gorgonDoll'
  | 'seaDoll';

export type ItemId =
  | 'wood'
  | 'stone'
  | 'moonpetal'
  | 'forgetMeBoo'
  | 'ghostDaisy'
  | 'purseButter'
  | 'midnightPizza'
  | 'batWingCookie'
  | 'pumpkinPudding'
  | 'ghostMallow'
  | 'pumpkin'
  | 'ghostPepper'
  | 'candyCorn'
  | 'batWingBean'
  | 'rose'
  | 'blueRose'
  | 'moonflower'
  | 'snapdragon'
  | 'spiderLily'
  | 'hosta'
  | 'batFlower'
  | 'pumpkinSeed'
  | 'ghostPepperSeed'
  | 'candyCornSeed'
  | 'batWingBeanSeed'
  | 'roseSeed'
  | 'moonflowerSeed'
  | 'snapdragonSeed'
  | 'spiderLilyBulb'
  | 'hostaDivision'
  | 'batFlowerSeed'
  // More to plant (0.2's N2): food for dishes the neighbours love, and more flowers.
  | 'tomato'
  | 'garlic'
  | 'basil'
  | 'avocado'
  | 'sweetcorn'
  | 'glowGourd'
  | 'sunflower'
  | 'blackTulip'
  | 'lavender'
  | 'marigold'
  | 'christmasRose'
  | 'iris'
  | 'tomatoSeed'
  | 'garlicClove'
  | 'basilSeed'
  | 'avocadoPit'
  | 'sweetcornSeed'
  | 'glowGourdSeed'
  | 'sunflowerSeed'
  | 'tulipBulb'
  | 'lavenderSeed'
  | 'marigoldSeed'
  | 'christmasRoseSeed'
  | 'irisBulb'
  | 'jackOLanternPizza'
  | 'ghostGooBall'
  | 'pumpkinGooBall'
  | 'blueMoonGooBall'
  | 'swampGooBall'
  | 'eyeballSquish'
  | 'booBao'
  | 'xiaoLongBoo'
  | 'batGyoza'
  | FairPrizeId
  | DollId
  | 'recordGhoulyParton'
  | 'recordLadyGhoulga'
  | 'recordFleetwoodMacabre'
  | 'recordScreamDion'
  | 'recordBoneJovi'
  | 'recordBoolafonte'
  | 'heartBead'
  | 'loveBeads'
  | 'smileyBead'
  | 'tigerFootballBead'
  | 'scarletFootballBead'
  | 'batBead'
  | 'ghostBead'
  | 'loveBracelet'
  | 'smileyBracelet'
  | 'friendshipBracelet'
  | 'tigersBracelet'
  | 'scarletBracelet'
  | 'spookyBracelet'
  | 'recordWalkTheTomb'
  // Boothoven's own (0.2's L1), given at three hearts.
  | 'recordBoonlightSonata'
  | 'sprinkler'
  | 'burritoBowl'
  | 'moonPie'
  | 'moonPieMini'
  | 'fibisBone'
  | 'iceSkates'
  // Her broom home, from Agatha (0.2's P1).
  | 'broom'
  // Dropped by the candy tree now and then, to plant in her yard (0.2's E1).
  | 'candySapling'
  | 'toadstool'
  | 'milkweed'
  | 'castleKey'
  // The holidays (phase U): eggs hunted at Easter, treats handed round, the castle hall's key.
  | 'chocolateEgg'
  | 'chocolateHeart'
  | 'shamrock'
  | 'icePop'
  | 'gingerbreadBat'
  | 'peppermintCocoa'
  | 'hallKey'
  // October's sweets (0.2's J2), handed out at the neighbours' doors.
  | 'gummyCluster'
  | 'chewyDots'
  | 'sourGhouls'
  // The pick of the pumpkin patch (0.2's J3), for carving, and film night's popcorn.
  | 'patchPumpkin'
  | 'popcorn'
  // The Halloween party's white chicken chili (0.2's J4).
  | 'whiteChickenChili'
  // The Hollow Fairground's snacks (0.2's M2, her answer 80) and its games' top prizes.
  | 'cornDog'
  | 'friedPickles'
  | 'vinegarFries'
  | 'toffeeApple'
  | 'ringTossRosette'
  | 'plushGhost'
  // A keepsake the first time each rare event comes (V1's R3).
  | RareKeepsakeId
  // Hazel's star map, the first time she traces a constellation (1.5's G4).
  | 'starMap'
  // A ticket stub from her first ride on the big wheel (1.6's X2).
  | 'ticketStub'
  // The hens' eggs at Boo Acres, and the meringue ghosts baked from them with Wrapunzel (1.6's X3).
  | 'egg'
  | 'meringueGhost'
  // A snowman swept in at the thaw, and the first rainbow after rain (1.6's X4).
  | SnowKeepsakeId
  // Three kites from Cobweb Corner, and the keepsake of her first flight (1.6's X6).
  | KiteId
  | 'skyOnAString'
  // What comes back up the wishing well, and the leaf piles' keepsake (1.7's Y2).
  | WellThingId
  | 'goldenLeaf'
  | DishId
  | FruitId
  | CritterId
  // A critter in its shiny colours (1.4's G1), kept as a thing of its own.
  | ShinyId
  | FossilId;

/** A critter's shiny (1.4's G1, decision 370), as a thing in her bag: `lunaMothShiny`. */
export type ShinyId = `${CritterId}Shiny`;

/** What the shiny shelves send her (1.4's G1): a framed shiny luna moth, a dome of shiny orbs. */
export type ShinyPiece = 'framedShiny' | 'shinyDome';

/**
 * The constellations (1.5's G4, decision 373): one for each month, traced through the telescope
 * at the castle lookout, and three that come out for a holiday.
 */
export type ConstellationId =
  | 'snowflake'
  | 'candle'
  | 'toadstool'
  | 'moth'
  | 'broom'
  | 'lantern'
  | 'key'
  | 'cat'
  | 'cauldron'
  | 'bat'
  | 'pumpkin'
  | 'ghost'
  | 'heart'
  | 'egg'
  | 'christmasStar';

/** What the star chart's shelves send her (1.5's G4): the Bat framed, and the sky under glass. */
export type StarPiece = 'framedConstellation' | 'skyDome';

/**
 * The fossils she digs up (0.3's C1), one mound a day in each place: something for her bag, her
 * Curiosity Cabinet and the seventh case at Wrapunzel's museum.
 */
export type FossilId =
  | 'trilobite'
  | 'fernInSlate'
  | 'ammonite'
  | 'stoneAcorn'
  | 'batSkull'
  | 'boneFish'
  | 'ghostShell'
  | 'dragonTooth'
  | 'fairyLoaf'
  | 'toadstone'
  | 'mothInAmber'
  | 'dragonEgg';

/**
 * The critters she catches with her net (phase 10), and the fish with her rod (phase Q). Each is
 * also something in her bag, so it can be kept, sold, given or donated like anything else she
 * carries.
 */
export type CritterId =
  | 'lunaMoth'
  | 'candleMoth'
  | 'owlEyeMoth'
  | 'ghostMoth'
  | 'pumpkinBat'
  | 'velvetBat'
  | 'vampireBat'
  | 'lilyFrog'
  | 'pumpkinToad'
  | 'glowToad'
  | 'greenOrb'
  | 'blueOrb'
  | 'orbPair'
  | 'skullBeetle'
  | 'jewelBeetle'
  | 'firefly'
  | 'ghostMinnow'
  | 'booKoi'
  | 'lanternFish'
  // Beyond the town (phase I): the woods, the shore, the hidden clearing and the castle hill.
  | 'toadstoolToad'
  | 'mossBeetle'
  | 'wisp'
  | 'mistNewt'
  | 'moonCarp'
  | 'ghostPike'
  | 'lanternBat'
  | 'wishingMoth'
  | 'monarch'
  // Out only in their weather (phase L).
  | 'raindropFrog'
  | 'veilMoth'
  // Caught with her rod (phase Q).
  | 'pumpkinseed'
  | 'catfish'
  | 'fogEel'
  | 'blueMoonfish'
  // Out by day, and the top of the Cabinet (0.2's F1).
  | 'tombstoneToad'
  | 'mourningCloak'
  | 'reedFrog'
  | 'ladybug'
  | 'herculesBeetle'
  | 'axolotl'
  | 'glowJelly'
  // A seventh family, the creepy-crawlies (0.3's C2).
  | 'pumpkinSnail'
  | 'booSlug'
  | 'glowworm'
  | 'woollyBear'
  | 'bowSpider'
  | 'moonCricket'
  | 'fiddleHopper'
  | 'twigKnight'
  | 'rolyPoly'
  | 'wiggleWorm'
  | 'goldenSnail'
  // The farm's own, the bats' missing tiers, and winter's (0.3's C2).
  | 'fruitBat'
  | 'mudPuppy'
  | 'crawdad'
  | 'longEaredBat'
  | 'ghostBat'
  | 'snowMoth'
  | 'frostBeetle'
  | 'snowglobeFish'
  // Under the winter ice (1.4's G3).
  | 'icicleSmelt'
  | 'bobblePerch'
  | 'auroraTrout'
  | 'coldMoonSturgeon'
  // A critter for each big holiday but Halloween, out on its days and round each full moon (V1's R5).
  | 'lovebug'
  | 'luckyFrog'
  | 'bunnyBat'
  | 'sparklerOrb'
  | 'turkeyTailMoth'
  | 'baubleBeetle'
  | 'confettiMoth'
  // Three jumping spiders among the crawlies (V1's R5, decision 275).
  | 'zebraJumper'
  | 'boldJumper'
  | 'peacockJumper';

/** What grows in her garden beds (phase 5). */
export type CropId =
  | 'pumpkin'
  | 'ghostPepper'
  | 'candyCorn'
  | 'batWingBeans'
  | 'rose'
  | 'moonflower'
  | 'snapdragon'
  | 'spiderLily'
  | 'batFlower'
  | 'hosta'
  // 0.2's N2.
  | 'tomato'
  | 'garlic'
  | 'basil'
  | 'avocado'
  | 'sweetcorn'
  | 'glowGourd'
  | 'sunflower'
  | 'blackTulip'
  | 'lavender'
  | 'marigold'
  | 'christmasRose'
  | 'iris';

export type Facing = 'down' | 'up' | 'left' | 'right';

/**
 * What she does standing still (personal_touches.md, "Her, drawn bigger"): her phone or her arms
 * crossed while she waits, and devil horns and a head-bang, rocking out at the big moments. And
 * sitting (0.2's G1), the one pose that can face away from us.
 */
export type Pose = 'phone' | 'arms' | 'horns' | 'bang' | 'pinup' | 'sit' | ActionPose;

/**
 * What she does for a moment as she does something (V1's E2, decision 281), facing whichever way
 * she faces: crouching to pick something up, tipping her can, swinging her net, holding up what
 * she found, and waving hello. And a shrug, where a tap asks her to go somewhere she can't (V1's
 * E4, decision 283).
 */
export type ActionPose = 'crouch' | 'pour' | 'swing' | 'holdUp' | 'wave' | 'shrug';

/**
 * What a neighbour does at their job (V1's E3, decision 282), a `doing` on a stop: a two-frame
 * loop with something in their hands, rows in `data/work.ts`, art in `sprites/working.ts`.
 */
export type WorkId =
  | 'flowers'
  | 'sawing'
  | 'digging'
  | 'tray'
  | 'lantern'
  | 'post'
  | 'watering'
  | 'telescope'
  | 'conducting'
  | 'reading'
  | 'stirring'
  | 'coffee'
  // V1's L4: on the frozen pond in winter (`data/skating.ts`).
  | 'skating'
  // V1's P4: Wrapunzel at her mixing bowl, the mayor at his stamp.
  | 'baking'
  | 'stamping';

/** Her look (phase 3). A body choice is made in the creator; hair changes at the Muse Salon. */
export type SkinId = 'porcelain' | 'peach' | 'honey' | 'bronze' | 'umber' | 'ghostly' | 'minty';

export type EyeId = 'brown' | 'blue' | 'green' | 'hazel' | 'grey' | 'plum';

export type HairStyleId = 'splitBob' | 'long' | 'bob' | 'bunches' | 'pixie';

export type HairColourId =
  | 'pink'
  | 'darkBrown'
  | 'blonde'
  | 'coral'
  | 'brown'
  | 'black'
  | 'auburn'
  | 'blue'
  | 'lavender'
  | 'silver';

export type TattooId = 'sleeves' | 'scattered';

/**
 * Where a piece of clothing is worn. A dress is worn as the top and leaves no room for a bottom;
 * `outer` goes on over the top (a jacket, a cape) and `tights` under the bottom (0.2's W3).
 */
export type Slot =
  'top' | 'bottom' | 'shoes' | 'hat' | 'necklace' | 'glasses' | 'gloves' | 'outer' | 'tights';

/** How a piece is drawn on the doll. Many outfits share a cut and differ by colour and print. */
export type CutId =
  | 'tee'
  | 'jersey'
  | 'sundress'
  | 'collarDress'
  | 'jeans'
  | 'cutoffs'
  | 'pleatedSkirt'
  | 'sneakers'
  | 'boots'
  | 'maryJanes'
  | 'heels'
  | 'platforms'
  | 'flats'
  | 'tallBoots'
  | 'sandals'
  | 'beanie'
  | 'witchHat'
  | 'catEars'
  | 'chainPendant'
  | 'pearls'
  | 'roundGlasses'
  | 'catEyeGlasses'
  | 'threeQuarterTee'
  | 'flowerCrown'
  | 'sunHat'
  // The Halloween Festival's costumes (0.2's J2).
  | 'explorerHat'
  | 'antennae'
  | 'wings'
  | 'topHat'
  | 'jacket'
  | 'mane'
  | 'turtleneck'
  | 'squareGlasses'
  // A fuller closet (0.2's W2).
  | 'hoodie'
  | 'leggings'
  | 'cardigan'
  | 'overalls'
  | 'pomBeanie'
  | 'skaterSkirt'
  | 'gloves'
  | 'bigTee'
  | 'longTee'
  | 'wellies'
  | 'joggers'
  | 'hairBow'
  | 'sweats'
  // Cooler clothes to buy (0.2's W3).
  | 'corset'
  | 'tulleSkirt'
  | 'fishnets'
  | 'tights'
  | 'moto'
  | 'denimJacket'
  | 'operaCoat'
  | 'velvetDress'
  | 'gown'
  | 'spacesuit'
  | 'helmet'
  | 'tiara'
  | 'platformBoots'
  | 'cape'
  | 'batWings'
  | 'wraps'
  | 'horns'
  // A farmer's floppy straw hat (0.3's F3).
  | 'farmHat'
  // The winter wardrobe (1.4's G2).
  | 'duffel'
  | 'puffer'
  | 'scarf'
  | 'mittens'
  | 'earflapHat'
  // Rufus's present (1.8's Christmas).
  | 'santaHat'
  | 'earmuffs'
  | 'knitTights'
  | 'snowBoots'
  | 'jumper'
  | 'chunkyCardigan'
  | 'pyjamaTop'
  | 'pyjamaBottoms'
  | 'dressingGown'
  | 'onesie'
  | 'batHood'
  | 'slippers';

export type OutfitId =
  | 'teeGhoulyParton'
  | 'teeLadyGhoulga'
  | 'teeFleetwoodMacabre'
  | 'teeScreamDion'
  | 'cozyTee'
  | 'jerseyTigers'
  | 'sundressFloral'
  | 'sundressGingham'
  | 'wednesdayDress'
  | 'jeans'
  | 'cutoffs'
  | 'pleatedSkirt'
  | 'sneakers'
  | 'stompyBoots'
  | 'maryJanes'
  | 'pumpkinBeanie'
  | 'batPendant'
  | 'moonLocket'
  | 'pearlStrand'
  | 'roundGlasses'
  | 'catEyeGlasses'
  | 'teeBoneJovi'
  | 'jerseyScarlet'
  | 'sundressDots'
  | 'glitterHeels'
  | 'velvetPumps'
  | 'platformMaryJanes'
  | 'batBowFlats'
  | 'rhinestoneBoots'
  | 'kneeHighBoots'
  | 'moonbeamSandals'
  | 'witchHat'
  | 'catEars'
  | 'skeletonTee'
  | 'jackOLanternDress'
  | 'bookwormTee'
  | 'flowerCrown'
  | 'crumbsTee'
  | 'starryDress'
  | 'strawSunHat'
  | 'maroonTee'
  | 'manyColoursCoat'
  | 'postieTee'
  | 'bubbleDress'
  | 'flannelShirt'
  | 'nightSkyTee'
  // The pop-up's Halloween shelf (0.2's J2): three costumes for two.
  | 'bugCatcherHat'
  | 'bugCatcherShirt'
  | 'butterflyAntennae'
  | 'butterflyWings'
  | 'ringmasterHat'
  | 'ringmasterCoat'
  | 'lionMane'
  | 'clueTurtleneck'
  | 'clueGlasses'
  | 'scaredyTee'
  // The fuller closet from the first day (0.2's W2).
  | 'cozyHoodie'
  | 'leggings'
  | 'mothCardigan'
  | 'overalls'
  | 'bobbleBeanie'
  | 'skaterSkirt'
  | 'gardenGloves'
  | 'comfyShirt'
  | 'stripyTee'
  | 'rainBoots'
  | 'joggers'
  | 'hairBow'
  | 'sweatpants'
  // Cooler clothes to buy (0.2's W3): Cobweb Corner's clothes, its weekly boutique, and the
  // pop-up's Halloween shelf.
  | 'walkTheTombHoodie'
  | 'corsetTop'
  | 'tulleSkirt'
  | 'fishnets'
  | 'stripyTights'
  | 'motoJacket'
  | 'denimJacket'
  | 'batSkirt'
  | 'velvetDress'
  | 'operaCoat'
  | 'ballGown'
  | 'tiara'
  | 'spaceSuit'
  | 'spaceHelmet'
  | 'platformBoots'
  | 'vampireCape'
  | 'batWings'
  | 'mummyWraps'
  | 'devilHorns'
  // Scarah's straw hat, the twin of hers (0.3's F3).
  | 'scarahHat'
  // Rob Boo's top hat, the twin of his (V1's P3b).
  | 'mayorHat'
  // A Santa hat like Skelly's, from Rufus (1.8's Christmas).
  | 'santaHat'
  // The winter wardrobe (1.4's G2).
  | 'duffelCoat'
  | 'pufferJacket'
  | 'longScarf'
  | 'mittens'
  | 'snowflakeHat'
  | 'earmuffs'
  | 'cableTights'
  | 'snowBoots'
  | 'fairIsleJumper'
  | 'chunkyCardigan'
  | 'pyjamaTop'
  | 'pyjamaBottoms'
  | 'dressingGown'
  | 'batOnesie'
  | 'batHood'
  | 'fluffySlippers';

/** The colours a piece of clothing comes in. Every piece that recolours comes in a blue. */
export type FabricId =
  | 'blue'
  | 'navy'
  | 'sky'
  | 'denim'
  | 'rose'
  | 'coral'
  | 'cream'
  | 'plum'
  | 'lavender'
  | 'ink'
  | 'moss'
  | 'teal'
  | 'pumpkin'
  | 'silver'
  | 'gold'
  | 'scarlet'
  | 'maroon';

/** Where she can buy things (phase 6): Cobweb Corner, and the pop-up that wanders about town. */
export type ShopId =
  | 'corner'
  | 'popUp'
  | 'moonPie'
  | 'market'
  // Boo Acres' seed cart (0.3's F2): every seed, every day.
  | 'seeds'
  // Gourdon's workshop (0.3's S2), at his carpenter's bench.
  | 'workshop'
  // Rufus's flower buckets (V1's P4).
  | 'flowers'
  // The wandering stall's (V1's R3), in town for a week now and then.
  | 'wandering';

/**
 * Furniture for her home (phase 7): pieces that stand on the floor, rugs that lie on it, and
 * pieces that hang on the wall.
 */
/** What finishing a shelf or a wing sends her (0.2's F2). */
export type MilestonePiece =
  | 'framedMoth'
  | 'framedBat'
  | 'framedFrog'
  | 'framedOrb'
  | 'framedBeetle'
  | 'framedFish'
  | 'mothDome'
  | 'batDome'
  | 'frogDome'
  | 'orbDome'
  | 'beetleDome'
  | 'fishDome'
  | 'squishyShelf'
  | 'dollHouse';

/** A shelf to finish (0.2's F2): a family caught, a season's own, a wing of the museum, a set. */
export type MilestoneId =
  | 'moths'
  | 'bats'
  | 'frogs'
  | 'orbs'
  | 'beetles'
  | 'fish'
  | 'autumn'
  | 'winter'
  | 'spring'
  | 'summer'
  | 'mothWing'
  | 'batWing'
  | 'frogWing'
  | 'orbWing'
  | 'beetleWing'
  | 'fishWing'
  | 'squishies'
  | 'dolls'
  // The fossils (0.3's C1): every one she has had, and the seventh case full.
  | 'fossils'
  | 'fossilWing'
  // The creepy-crawlies (0.3's C2): every one caught, and the eighth case full.
  | 'crawlies'
  | 'crawlyWing'
  // Every figurine Gourdon carves (0.3's C3).
  | 'figurines'
  // The shinies (1.4's G1): one of every family, and one of everything.
  | 'shinyFamilies'
  | 'shinies'
  // The night sky (1.5's G4): half the sky on her star chart, and the whole of it.
  | 'halfTheSky'
  | 'wholeSky';

export type FurnitureId =
  | 'batBed'
  | 'twoHeadedDuck'
  | 'pumpkinChair'
  | 'coffinBookshelf'
  | 'cauldron'
  | 'batLamp'
  | 'marbleRun'
  | 'recordPlayer'
  | 'monstera'
  | 'snakePlant'
  | 'venusFlytrap'
  | 'succulents'
  | 'skeletonFriend'
  | 'candelabra'
  | 'crystalBall'
  | 'tombstone'
  | 'moonRug'
  | 'spiderwebRug'
  | 'ghostPortrait'
  | 'catPortrait'
  | 'moonPainting'
  | 'batClock'
  | 'wallShelf'
  | 'pothos'
  | 'gothicMirror'
  | 'mysteryCorkboard'
  | 'floralLamp'
  | 'batGarland'
  | 'workbench'
  | 'stove'
  | 'stumpStool'
  | 'jackOLantern'
  | 'catLantern'
  | 'halloweenPhoto'
  | 'roseVase'
  | 'pressedFlowers'
  | 'stoneHearth'
  | 'moonflowerLamp'
  | 'candyCornWreath'
  | 'hostaPlanter'
  | 'planterBox'
  | 'littleGargoyle'
  | 'piano'
  | 'blueRoseDome'
  | 'pepperGarland'
  | 'ghostStories'
  | 'moonBouquet'
  | 'coffinCake'
  | 'broomstick'
  | 'broomStand'
  | 'boneGnome'
  | 'codyPortrait'
  | 'birthdayCake'
  | 'lunaMothLamp'
  | 'curiosityCabinet'
  | 'longNeckYoshi'
  | 'butterflyFrame'
  | 'rhinestoneGuitar'
  | 'tealMixer'
  | 'makeupChair'
  | 'foreverOrbs'
  // For finishing a shelf of the Cabinet, a wing of the museum, her squishies or her dolls (0.2's F2).
  | MilestonePiece
  // The town's Christmas present to her (phase U).
  | 'holidayTree'
  // Her neighbours' presents under the square's tree (1.8's Christmas).
  | 'nutcracker'
  | 'christmasStockings'
  | 'gingerbreadManor'
  | 'batSleigh'
  // Keepsakes from her neighbours' houses (phase H), hers once a friendship is close enough.
  | 'floatingCandles'
  | 'wingbackChair'
  | 'roseBucket'
  | 'pawPrintRug'
  | 'potionShelf'
  | 'witchHatLamp'
  | 'seedlingTray'
  | 'skullPlanter'
  | 'velvetSettee'
  | 'stainedGlass'
  | 'cupcakeTower'
  | 'mummyTeapot'
  // Newcomers' keepsakes, what they teach her to make, and what they give her (phase T).
  | 'stampAlbum'
  | 'parcelStack'
  | 'smoothStones'
  | 'crossedOars'
  | 'toolRack'
  | 'carvedOwl'
  | 'orrery'
  | 'moonGlobe'
  | 'pigeonholes'
  | 'lilyLantern'
  | 'pumpkinStool'
  | 'starChart'
  | 'writingDesk'
  | 'bubbleTank'
  | 'pumpkinClock'
  | 'telescope'
  // Boothoven's (0.2's L1): his keepsakes, and the metronome he gives her.
  | 'musicStand'
  | 'sheetMusic'
  | 'metronome'
  // What shows off what she has (0.3's H2): sets that fill as hers does, and a place for one thing.
  | 'recordRack'
  | 'beadJar'
  | 'braceletWall'
  | DisplayPiece
  // Things on tables (0.3's H3): tables and the like, and small things to stand on them.
  | SurfacePiece
  | TrinketPiece
  // Out in her yard (0.3's H5): benches, lanterns, gnomes and the like.
  | YardPiece
  // Scarah's (0.3's F3): her keepsakes, and the straw friend she teaches her to make.
  | ScarahPiece
  // Rob Boo's (V1's P3b): his keepsakes, and what he sends her.
  | RobBooPiece
  // Furniture sets (0.3's S3): a room's worth of pieces that go together.
  | SuitePiece
  // What the fossils send her (0.3's C1).
  | FossilPiece
  // What the creepy-crawlies send her (0.3's C2).
  | CrawlyPiece
  // What the shinies send her (1.4's G1).
  | ShinyPiece
  // What the star chart sends her (1.5's G4).
  | StarPiece
  // Gourdon's figurines (0.3's C3), carved from three of a kind, and the one he carved of himself.
  | FigurineId
  | 'carvedGourdon'
  // Cody's keepsake for her first day (V1's R1).
  | 'welcomeSampler'
  // A snowman she rolled in her yard (1.6's X4), standing till the thaw.
  | SnowmanId;

/** A snowman she rolls in her yard (1.6's X4): one a hat, dealt by the tile it stands on. */
export type SnowmanId = 'snowmanTopHat' | 'snowmanBobble' | 'snowmanWitch';

/** The keepsakes of 1.6's X4: a snowman that didn't melt, and a jar of the first rainbow. */
export type SnowKeepsakeId = 'meltlessSnowman' | 'rainbowJar';

/** What the wishing well gives back now and then (1.7's Y2): a pebble, and once a lucky penny. */
export type WellThingId = 'wellPebble' | 'wellPenny';

/** The kites she flies from the pier's end and the castle lookout (1.6's X6). */
export type KiteId = 'batKite' | 'ghostKite' | 'mothKite';

/** The squishies she collects (0.2's F2), kept apart for the figurines (0.3's C3). */
export type SquishyId =
  | 'ghostGooBall'
  | 'pumpkinGooBall'
  | 'blueMoonGooBall'
  | 'swampGooBall'
  | 'eyeballSquish'
  | 'booBao'
  | 'xiaoLongBoo'
  | 'batGyoza'
  | FairPrizeId;

/** What's only ever won at the Hollow Fairground (V1's R6b): a squishy of its own. */
export type FairPrizeId = 'luckyDuckSquish';

/**
 * What Gourdon carves a figurine of, from three (0.3's C3): a critter, a squishy, a doll, a fossil,
 * or a shiny (1.4's G1), whose figurine is painted in its shiny colours.
 */
export type Carvable = CritterId | SquishyId | DollId | FossilId | ShinyId;

/** A figurine, one for every carvable thing, its id made from the thing's (`lunaMothFigurine`). */
export type FigurineId = `${Carvable}Figurine`;

/** What finishing the creepy-crawlies sends her (0.3's C2): a framed golden snail, a glowworm dome. */
export type CrawlyPiece = 'framedSnail' | 'glowwormDome';

/** What finishing the fossils sends her (0.3's C1): a shelf of them, and a moth in amber. */
export type FossilPiece = 'fossilShelf' | 'amberDome';

/** Scarah's pieces (0.3's F3): two keepsakes in her farmhouse, and her straw friend. */
export type ScarahPiece = 'crowPerch' | 'harvestQuilt' | 'strawFriend';

/**
 * Rob Boo's pieces (V1's P3b): two keepsakes in his office, his old typewriter with the sticky W,
 * and the key to the town.
 */
export type RobBooPiece = 'ballotBox' | 'topHatStand' | 'stickyTypewriter' | 'keyToTown';

/** A piece that shows the set of something she owns, filling as hers does (0.3's H2). */
export type SetPiece =
  'squishyShelf' | 'dollHouse' | 'recordRack' | 'beadJar' | 'braceletWall' | 'fossilShelf';

/** A piece with a place in it to show off one thing from her bag (0.3's H2). */
export type DisplayPiece = 'bellJar' | 'displayFrame' | 'plinth' | 'terrarium' | 'budVase';

/** A piece with a flat top where small pieces stand (0.3's H3). */
export type SurfacePiece = 'sideTable' | 'teaTable' | 'dresser' | 'kitchenCounter' | 'lowShelf';

/** A piece made for her yard (0.3's H5), which may come indoors too. */
export type YardPiece =
  | 'gardenBench'
  | 'yardLantern'
  | 'toadstoolGnome'
  | 'flowerPots'
  | 'birdbath'
  | 'picnicTable'
  | 'pumpkinPile'
  | 'fairyLights'
  | 'picketFence'
  | 'yardScarecrow';

/** A furniture set (0.3's S3): a room's worth of pieces drawn to go together. */
export type SuiteId =
  | 'cosyKitchen'
  | 'bedroom'
  | 'library'
  | 'witchsCorner'
  // Part two (0.3's S4).
  | 'bathroom'
  | 'gardenRoom'
  | 'musicCorner'
  | 'hauntedLounge'
  // Part three, for the winter (1.4's G2).
  | 'cosyCabin'
  | 'midnightObservatory';

/** The cosy kitchen's pieces (0.3's S3). */
export type KitchenPiece =
  | 'cauldronStove'
  | 'batFridge'
  | 'cosyCounter'
  | 'cosySink'
  | 'kettleShelf'
  | 'copperKettle'
  | 'ghostCookieJar';

/** The bedroom's pieces (0.3's S3). */
export type BedroomPiece =
  'canopyBed' | 'wardrobe' | 'vanity' | 'nightstand' | 'tasselLamp' | 'heartRug' | 'dreamSampler';

/** The library's pieces (0.3's S3). */
export type LibraryPiece =
  | 'tallBookcase'
  | 'readingChair'
  | 'brassGlobe'
  | 'libraryLadder'
  | 'libraryDesk'
  | 'bankersLamp'
  | 'townMap';

/** The witch's corner's pieces (0.3's S3). */
export type WitchPiece =
  | 'potionRack'
  | 'seeingStone'
  | 'hatStand'
  | 'broomHook'
  | 'spellLectern'
  | 'herbBundles'
  | 'moonPhaseRug';

/** The bathroom's pieces (0.3's S4). */
export type BathroomPiece =
  'clawTub' | 'washstand' | 'bathMirror' | 'towelRail' | 'rubberDuck' | 'bathMat';

/** The garden room's pieces (0.3's S4). */
export type GardenRoomPiece =
  'pottingTable' | 'hangingPlants' | 'wateringCan' | 'wickerChair' | 'fernStand' | 'lemonTree';

/** The music corner's pieces (0.3's S4). */
export type MusicPiece =
  'bigAmp' | 'recordCrate' | 'microphone' | 'bassDrum' | 'guitarStand' | 'gigPoster';

/** The haunted lounge's pieces (0.3's S4). */
export type LoungePiece =
  'coffinSofa' | 'loungeCandelabra' | 'suitOfArmour' | 'eyePortrait' | 'grandClock' | 'clawTable';

/** Cosy Cabin's pieces (1.4's G2). */
export type CabinPiece =
  'logStove' | 'knitRug' | 'bearRug' | 'rockingChair' | 'quiltBed' | 'mugTree' | 'twinkleLights';

/** Midnight Observatory's pieces (1.4's G2). */
export type ObservatoryPiece =
  | 'brassTelescope'
  | 'celestialChart'
  | 'lunarGlobe'
  | 'velvetChaise'
  | 'candleCluster'
  | 'constellationRug';

/** A piece of the first four furniture sets (0.3's S3). */
export type FirstSuitePiece = KitchenPiece | BedroomPiece | LibraryPiece | WitchPiece;

/** A piece of the second four (0.3's S4). */
export type SecondSuitePiece = BathroomPiece | GardenRoomPiece | MusicPiece | LoungePiece;

/** A piece of the two winter sets (1.4's G2). */
export type ThirdSuitePiece = CabinPiece | ObservatoryPiece;

/** A piece of a furniture set (0.3's S3 and S4, 1.4's G2). */
export type SuitePiece = FirstSuitePiece | SecondSuitePiece | ThirdSuitePiece;

/** A small thing made for a table (0.3's H3). */
export type TrinketPiece =
  | 'skullMug'
  | 'spellbooks'
  | 'dripCandles'
  | 'toadstoolLamp'
  | 'potionBottles'
  | 'snowGlobe'
  | 'hourglass'
  | 'candyPail'
  | 'luckyCat'
  | 'ghostVase'
  | 'amethyst'
  | 'fireflyJar';

/** What her walls are papered with. She owns each one she buys, and picks which is up. */
export type WallpaperId =
  | 'plumStripes'
  | 'batDamask'
  | 'ghostPolka'
  | 'moonlitBlue'
  | 'mossPanels'
  | 'goldDamask'
  // The attic's own (1.5's G6), given with it.
  | 'atticPlanks'
  | WindowPaperId;

/** A wallpaper with windows in it that show the sky at the hour (0.3's S4). */
export type WindowPaperId =
  | 'archWindow'
  | 'roundWindow'
  | 'latticeWindow'
  | 'gothicWindow'
  | 'laceWindow'
  | 'ivyWindow'
  // Midnight Observatory's (1.4's G2).
  | 'starWindow';

/** The bracelets she strings at her workbench, which she can wear (0.2's W1). */
export type BraceletId = Extract<
  ItemId,
  | 'loveBracelet'
  | 'smileyBracelet'
  | 'friendshipBracelet'
  | 'tigersBracelet'
  | 'scarletBracelet'
  | 'spookyBracelet'
>;

/** What her floor is laid with, owned the same way. */
export type FlooringId =
  'oakBoards' | 'checkerboard' | 'bluePlanks' | 'mossCarpet' | 'cobblestone' | SetFlooringId;

/** The floorings that came with the second four furniture sets (0.3's S4). */
export type SetFlooringId = 'pennyTiles' | 'terracotta' | 'starCarpet' | 'chevron';

/**
 * What she can make at her workbench (phase 8): bracelets from beads, furniture from what she
 * gathers and grows, and extensions to her house; and at a stove, her dishes (phase R).
 */
export type RecipeId =
  | 'loveBracelet'
  | 'smileyBracelet'
  | 'friendshipBracelet'
  | 'tigersBracelet'
  | 'scarletBracelet'
  | 'spookyBracelet'
  | 'stumpStool'
  | 'jackOLantern'
  | 'catLantern'
  | 'roseVase'
  | 'pressedFlowers'
  | 'stoneHearth'
  | 'moonflowerLamp'
  | 'candyCornWreath'
  | 'hostaPlanter'
  | 'littleGargoyle'
  | 'piano'
  | 'blueRoseDome'
  | 'pepperGarland'
  | 'roomyExtension'
  | 'grandExtension'
  | 'backRoom'
  // 1.5's G6: the attic up a ladder from the back room, and its one extension.
  | 'attic'
  | 'atticExtension'
  | 'gardenRow'
  | 'northRow'
  // Boo Acres' extension rows (0.3's F1).
  | 'fieldRow'
  | 'lastFieldRow'
  | 'stallShelf'
  | 'planterBox'
  | 'sprinkler'
  | 'pigeonholes'
  | 'lilyLantern'
  | 'pumpkinStool'
  | 'starChart'
  // Scarah's (0.3's F3): a scarecrow for her yard, made as Scarah was.
  | 'strawFriend'
  // Rob Boo's (V1's P3b): a typewriter like his, its W sticking.
  | 'stickyTypewriter'
  | DishId;

/**
 * The places outdoors (decisions.md 78), each drawn from a map: the town and the places beyond its
 * edges. The castle hill and the secret place are more (phase I).
 */
/** Something buried somewhere outdoors, dug up once (phase I). */
export type BuriedId = 'castleKey' | 'hallKey';

export type MapZoneId =
  | 'town'
  | 'whisperwood'
  | 'lanternShore'
  | 'castleHill'
  | 'hiddenClearing'
  // The Hollow Fairground (0.2's M1), through a gate at the town's south-east.
  | 'fairground'
  // Boo Acres (0.3's F1), the farm down the main road west of town.
  | 'booAcres';

/**
 * The insides of the town's buildings (phase H), each a room gone into by its door: the shops, the
 * salon, the bakery and museum, and her neighbours' houses.
 */
export type InteriorId =
  | 'cobwebCorner'
  | 'muse'
  | 'crumbs'
  | 'library'
  | 'rufusCabin'
  | 'agathaCottage'
  | 'bartyCottage'
  | 'codyManor'
  | 'ollieCottage'
  | 'nessaBoathouse'
  | 'gourdonPumpkin'
  | 'hazelObservatory'
  | 'boothovenParlour'
  // Castle Mac-A-Boo's hall (phase U), for their anniversary.
  | 'castleHall'
  // The fortune teller's tent at the Hollow Fairground (0.2's M1), Agatha's on weekend afternoons.
  | 'fortuneTent'
  // The greenhouse at Boo Acres (0.3's F2), a room of raised beds under glass.
  | 'greenhouse'
  // Scarah's farmhouse at Boo Acres (0.3's F3).
  | 'scarahFarmhouse'
  // The mayor's office in the town hall (V1's P3b), Rob Boo's.
  | 'mayorsOffice'
  // The ice hut on the pond's bank (1.4's G3), once it's built.
  | 'iceHut';

/**
 * Her neighbours' own events (phase S): the book club, the midnight bake, a spell gone mildly
 * wrong and the rest, each a row in `data/happenings.ts`.
 */
export type HappeningId =
  | 'bookClub'
  | 'midnightBake'
  | 'spellGoneWrong'
  | 'moonHowl'
  | 'seedSwap'
  | 'movieNight'
  // Their anniversary duet at the castle hall (0.2's L2).
  | 'anniversaryDuet'
  // The Halloween Festival's (0.2's J3, J4).
  | 'filmNight'
  | 'costumeContest'
  // The holidays' own (phase U).
  | 'newYearDip'
  | 'valentineTea'
  | 'stPatricksJig'
  | 'eggHunt'
  | 'fireworksPicnic'
  | 'halloweenParty'
  | 'thanksgivingDinner'
  | 'carols'
  | 'cocoaByTheTree'
  | 'countdown'
  // The mayor says hello at the castle (V1's P3b), once, from the day of the promise.
  | 'unmasking'
  | WeeklyId
  | PartyId
  | RhythmId;

/** A happening of every neighbour's week (V1's P4), and Nessa's lanterns at dusk every day. */
export type WeeklyId =
  'stargazing' | 'recital' | 'lanternNight' | 'parcelDay' | 'openDay' | 'lanternLighting';

/**
 * The weeks' new beats (V1's R3): a daytime happening on Monday, Tuesday and Thursday, and the
 * weekly beat of each season's festival.
 */
export type RhythmId =
  'marketRound' | 'cloudWatching' | 'herbWalk' | 'blossomPicnic' | 'sparklerNight' | 'lightsWalk';

/** The keepsake each rare event leaves her the first time it comes (V1's R3). */
export type RareKeepsakeId =
  'starShard' | 'stallPennant' | 'wayfarerPostcard' | 'snowflakeCharm' | 'finderRosette';

/** Whose birthday it is, of those with a day: Cody's is always tomorrow. */
export type Celebrant = Exclude<VillagerId, 'cody'>;

/** A neighbour's birthday party (V1's P4), at theirs on the day. */
export type PartyId = `${Celebrant}Birthday`;

/** Something one of her neighbours has lost in town, for her to find and hand back (phase S2). */
export type LostId =
  | 'readingGlasses'
  | 'tennisBall'
  | 'rollingPin'
  | 'hatPin'
  | 'fingerBone'
  | 'sunglasses'
  // Boothoven's (0.2's L1), once he lives here.
  | 'lostNote';

/** The zones she can be in: outdoors, her home, and inside a building. Each is a row in `data/zones.ts`. */
export type ZoneId = MapZoneId | 'home' | InteriorId;

/**
 * The rooms of her home (0.3's H4), each a row in `ROOMS` (`data/home.ts`): the one she starts
 * with, the back room through a doorway in its back wall, and the attic up a ladder from the back
 * room (1.5's G6), once she has built each.
 */
export type RoomId = 'main' | 'back' | 'attic';

/**
 * What stands in a building for good (phase H), drawn at 32: counters, shelves, the salon chair,
 * the museum's cases. Never hers, so never furniture.
 */
export type FixtureId =
  | 'shopCounter'
  | 'goodsShelf'
  | 'clothesRack'
  | 'salonChair'
  | 'salonMirror'
  | 'hoodDryer'
  | 'washBasin'
  | 'bakeryCounter'
  | 'bakeryOven'
  | 'museumCase'
  // Gerald, every fossil donated stood up in the museum's hall (1.6's X6).
  | 'skeleton'
  | 'libraryShelf'
  | 'flowerBuckets'
  | 'bigCauldron'
  | 'pottingBench'
  | 'pipeOrgan'
  | 'pinUpPortrait'
  | 'sortingTable'
  | 'lanternRack'
  | 'carpentersBench'
  | 'bigTelescope'
  // Ollie's post counter, where the catalogue is kept (0.3's S1).
  | 'postCounter'
  // Boothoven's grand piano (0.2's L1), which stays in his parlour.
  | 'grandPiano'
  // The castle hall's (phase U).
  | 'weddingCake'
  | 'weddingPortrait'
  | 'musicBox'
  | 'hallWindow'
  // The hall's piano (0.2's G2).
  | 'hallPiano'
  // The fortune tent's (0.2's M1).
  | 'fortuneTable'
  | 'starCharts'
  // The greenhouse's (0.3's F2): a raised bed, each one of her beds, and its glass.
  | 'raisedBed'
  | 'glassPanes'
  // Scarah's (0.3's F3): a wall of seed drawers in her farmhouse.
  | 'seedDrawers'
  // Rob Boo's desk in the town hall (V1's P3b).
  | 'mayorsDesk'
  // The ice hut's (1.4's G3): its pot-bellied stove, its bench, and the hole in its floor.
  | 'hutStove'
  | 'hutBench'
  | 'iceHole';

/**
 * Her neighbours (phase 9), every one a spooky creature (decisions.md 16): a ghost librarian, a
 * werewolf florist, a mummy baker, a witch, a skeleton gardener, and Cody, a vampire.
 */
export type VillagerId =
  | 'maude'
  | 'rufus'
  | 'wrapunzel'
  | 'agatha'
  | 'barty'
  | 'cody'
  // Newcomers (phase T): a postie, a lake monster, a pumpkin-headed carpenter and a stargazer;
  // and Boothoven, a ghost composer (0.2's L1).
  | 'ollie'
  | 'nessa'
  | 'gourdon'
  | 'hazel'
  | 'boothoven'
  // Scarah, a scarecrow come to life one harvest moon, who comes with 0.3 (decision 214).
  | 'scarah'
  // Rob Boo, the shy ghost mayor, met at the castle at the mystery's end (V1's P3b, decision 270).
  | 'robBoo';

/**
 * Their pets (phase 11, decisions.md 17): Florence, Fibi, Dolly and Gary as themselves, Wybie
 * and Elvira as gentle ghost pets, and Pickle the possum (1.5's G7, decision 376).
 */
export type PetId = 'florence' | 'fibi' | 'dolly' | 'gary' | 'wybie' | 'elvira' | 'pickle';

/** What a pet wears: collars and bandanas (phase 11), and a scarf, a bow and a lantern (1.5's G7). */
export type AccessoryId =
  | 'pinkSpikedCollar'
  | 'plumSpikedCollar'
  | 'blueBandana'
  | 'scarletBandana'
  | 'lavenderBandana'
  | 'pumpkinBandana'
  | 'mossBandana'
  | 'skyBandana'
  | 'tealCollar'
  | 'roseCollar'
  | 'bellCollar'
  | 'ghostBandana'
  | 'tinyScarf'
  | 'ribbonBow'
  | 'tailLantern';

/** What she can hold in her hand from the quick bar, besides a seed (phase M). A rod comes later. */
export type ToolId = 'hands' | 'net' | 'can' | 'rod';

/** The collections that mark what's new in them until she has looked (phase M). */
export type ShelfId = 'bag' | 'closet' | 'storage' | 'cabinet' | 'recipes';

/** The steps of Cody's first-day thread (V1's R1), in any order. */
export type FirstDayStepId = 'shake' | 'plant' | 'stall' | 'notice' | 'meet' | 'eat';

/** The town's projects (V1's R4), funded over weeks at the noticeboard. */
export type ProjectId = 'bandstand' | 'castleGarden' | 'footbridge' | 'greenhouse' | 'iceHut';
