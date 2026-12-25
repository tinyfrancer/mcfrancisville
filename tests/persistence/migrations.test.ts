import { describe, expect, it } from 'vitest';
import { LANTERN_SHORE, TOWN } from '../../src/data/maps';
import { STARTER_PETS } from '../../src/data/pets';
import type { HomeSnapshot, RoomSnapshot } from '../../src/data/home';
import { parseMap } from '../../src/systems/grid';
import { isVersionZero, MIGRATIONS, migrateSave } from '../../src/persistence/migrations';
import { FIRST_VERSION, newSave, SAVE_VERSION } from '../../src/persistence/SaveState';

const SAVE = newSave(1000, { tx: 4, ty: 6, facing: 'down', zone: 'town' });

/** Her home as saves before 0.3's H4 kept it: one room, its things at the top. */
type OneRoom = Omit<HomeSnapshot, 'rooms' | 'here'> & RoomSnapshot;

/** SAVE with something of her front room's changed (0.3's H4), as a save of this version. */
function inMain(changes: Record<string, unknown>): Record<string, unknown> {
  const home = SAVE.home;
  return {
    ...SAVE,
    home: { ...home, rooms: { ...home.rooms, main: { ...home.rooms.main, ...changes } } },
  };
}

/** SAVE as an older version wrote it: her one room's things at the top of her home. */
function olderSave(version: number): Record<string, unknown> {
  const old = { ...structuredClone(SAVE), version } as Record<string, unknown>;
  // Her yard came in v40 (0.3's H5), and what she has ever had and her orders in v41 (S1).
  delete old.yard;
  delete old.ever;
  delete old.orders;
  const { rooms, ...rest } = old.home as HomeSnapshot;
  const home: Partial<HomeSnapshot> = rest;
  delete home.here;
  old.home = { ...(home as Omit<HomeSnapshot, 'rooms' | 'here'>), ...rooms.main } satisfies OneRoom;
  return old;
}

describe('migrateSave', () => {
  it('passes a current save through untouched', () => {
    expect(migrateSave(structuredClone(SAVE))).toEqual(SAVE);
  });

  it('refuses things that are not saves', () => {
    for (const raw of [null, 3, 'save', [], {}, { version: '1' }, { version: 1.5 }]) {
      expect(migrateSave(raw), JSON.stringify(raw)).toBeNull();
    }
  });

  it('refuses a save from a newer build', () => {
    expect(migrateSave({ ...SAVE, version: SAVE_VERSION + 1 })).toBeNull();
  });

  it('refuses a current-version save with the wrong shape', () => {
    expect(migrateSave({ ...SAVE, player: { tx: 1, ty: 'two', facing: 'down' } })).toBeNull();
    expect(migrateSave({ ...SAVE, player: { tx: 1, ty: 2, facing: 'sideways' } })).toBeNull();
  });

  it('walks a chain of steps one version at a time, and stops at a gap', () => {
    const steps = {
      1: (s: Record<string, unknown>) => ({ ...s, a: 1 }),
      2: (s: Record<string, unknown>) => ({ ...s, b: (s.a as number) + 1 }),
    };
    const old = { ...SAVE, version: FIRST_VERSION };
    const upgraded = migrateSave(old, FIRST_VERSION + 2, {
      [FIRST_VERSION]: steps[1],
      [FIRST_VERSION + 1]: steps[2],
    }) as unknown as Record<string, unknown>;
    expect(upgraded).toMatchObject({ version: FIRST_VERSION + 2, a: 1, b: 2 });
    expect(migrateSave(old, FIRST_VERSION + 2, { [FIRST_VERSION + 1]: steps[2] })).toBeNull();
  });

  it('refuses a look or wardrobe of the wrong shape', () => {
    expect(migrateSave({ ...SAVE, look: 'splitDye' })).toBeNull();
    expect(migrateSave({ ...SAVE, look: { ...LOOK, gauges: 'yes' } })).toBeNull();
    expect(migrateSave({ ...SAVE, look: { ...LOOK, outfit: { top: 'jeans' } } })).toBeNull();
    expect(migrateSave({ ...SAVE, wardrobe: 'jeans' })).toBeNull();
    expect(migrateSave({ ...SAVE, wardrobe: [3] })).toBeNull();
  });

  it('keeps a look with ids it does not know, for the wardrobe to repair', () => {
    const later = { ...LOOK, hairStyle: 'mohawk', outfit: { top: { id: 'cape', fabric: 'gold' } } };
    expect(migrateSave({ ...SAVE, look: later })?.look).toEqual(later);
  });
});

const LOOK = {
  name: 'Her',
  skin: 'peach',
  eyes: 'brown',
  hairStyle: 'long',
  hairColour: 'coral',
  splitColour: 'blonde',
  gauges: true,
  tattoos: 'sleeves',
  stripesArm: 'right',
  freckles: true,
  nosePiercing: true,
  wrist: [],
  outfit: { top: { id: 'teeScreamDion', fabric: 'blue' } },
};

describe('the phase D1 step (12 to 13)', () => {
  it('keeps the face she chose, and starts a record of what she has picked', () => {
    const before: Record<string, unknown> = { ...LOOK };
    delete before.freckles;
    delete before.nosePiercing;
    const v12 = { ...olderSave(12), look: before } as Record<string, unknown>;
    delete v12.harvested;
    const up = migrateSave(v12);
    expect(up?.look).toEqual({ ...before, freckles: false, nosePiercing: false });
    expect(up?.harvested).toEqual([]);
  });

  it('upgrades a save from before the creator', () => {
    const v12 = { ...olderSave(12), look: null } as Record<string, unknown>;
    delete v12.harvested;
    expect(migrateSave(v12)?.look).toBeNull();
  });
});

describe('the phase E step (13 to 14)', () => {
  it('has found the town and her home, and opened nothing shut', () => {
    const v13 = olderSave(13);
    delete v13.atlas;
    expect(migrateSave(v13)?.atlas).toEqual({ found: ['town', 'home'], opened: [] });
  });

  it('refuses an atlas of the wrong shape', () => {
    expect(migrateSave({ ...SAVE, atlas: { found: 'town', opened: [] } })).toBeNull();
    expect(migrateSave({ ...SAVE, atlas: null })).toBeNull();
  });
});

describe('the phase F step (14 to 15)', () => {
  const v14 = (changes: Record<string, unknown>) =>
    ({ ...olderSave(14), ...changes }) as Record<string, unknown>;
  const planting = { crop: 'pumpkin', plantedAt: 5, waterings: 1, lastWatered: '2026-09-27' };

  it('moves every bed she tilled, and what grows in it, onto the re-laid farm', () => {
    const old = [
      { tx: 9, ty: 5, planting },
      { tx: 16, ty: 6, planting: null },
    ];
    const beds = migrateSave(v14({ beds: old }))!.beds;
    expect(beds).toEqual([
      { zone: 'town', tx: 11, ty: 6, planting },
      { zone: 'town', tx: 18, ty: 7, planting: null },
    ]);
    const onMap = new Set(parseMap(TOWN).beds.map((b) => `${b.tx},${b.ty}`));
    for (const b of beds) expect(onMap.has(`${b.tx},${b.ty}`)).toBe(true);
  });

  it('stands her at her door if she was in town, and leaves her where she was anywhere else', () => {
    const town = migrateSave(v14({ player: { tx: 20, ty: 30, facing: 'left', zone: 'town' } }));
    expect(town!.player).toEqual({ ...TOWN.spawn, facing: 'down', zone: 'town' });
    const woods = { tx: 3, ty: 4, facing: 'up', zone: 'whisperwood' };
    expect(migrateSave(v14({ player: woods }))!.player).toEqual(woods);
  });
});

describe('the phase G step (15 to 16)', () => {
  it('puts the mums in the pots by her door, as they were first drawn', () => {
    const v15 = olderSave(15);
    delete v15.porch;
    expect(migrateSave(v15)?.porch).toEqual({ plant: 'mums' });
  });

  it('refuses a porch of the wrong shape', () => {
    expect(migrateSave({ ...SAVE, porch: { plant: 3 } })).toBeNull();
    expect(migrateSave({ ...SAVE, porch: null })).toBeNull();
  });
});

describe('the phase H step (16 to 17)', () => {
  it('gives an old save no keepsakes yet', () => {
    const v16 = olderSave(16);
    delete v16.keepsakes;
    expect(migrateSave(v16)?.keepsakes).toEqual([]);
  });

  it('refuses keepsakes of the wrong shape', () => {
    expect(migrateSave({ ...SAVE, keepsakes: [3] })).toBeNull();
    expect(migrateSave({ ...SAVE, keepsakes: null })).toBeNull();
  });
});

describe('the phase I step (17 to 18)', () => {
  it('has an old save dig nothing up yet', () => {
    const v17 = olderSave(17);
    delete v17.dug;
    expect(migrateSave(v17)?.dug).toEqual([]);
  });

  it('refuses a dug list of the wrong shape', () => {
    expect(migrateSave({ ...SAVE, dug: [3] })).toBeNull();
    expect(migrateSave({ ...SAVE, dug: 'castleKey' })).toBeNull();
  });
});

describe('the phase J step (18 to 19)', () => {
  it('puts her stained-glass lamp in the storage chest of a home furnished before it', () => {
    const v18 = olderSave(18);
    const home = v18.home as OneRoom;
    home.placed = home.placed.filter((p) => p.id !== 'floralLamp');
    home.stored = [{ id: 'succulents', count: 1 }];
    expect(migrateSave(v18)?.home.stored).toEqual([
      { id: 'succulents', count: 1 },
      { id: 'floralLamp', count: 1 },
    ]);
  });

  it('gives her only the one', () => {
    const v18 = olderSave(18);
    expect(migrateSave(v18)?.home).toEqual(SAVE.home);
  });
});

describe('the phase M step (19 to 20)', () => {
  it('has an old save holding nothing, with nothing new', () => {
    const v19 = olderSave(19);
    delete v19.held;
    delete v19.fresh;
    const upgraded = migrateSave(v19);
    expect(upgraded?.held).toBe('hands');
    expect(upgraded?.fresh).toEqual({ bag: [], closet: [], storage: [], cabinet: [], recipes: [] });
  });

  it('refuses a held thing or new marks of the wrong shape', () => {
    expect(migrateSave({ ...SAVE, held: 3 })).toBeNull();
    expect(migrateSave({ ...SAVE, fresh: { bag: [] } })).toBeNull();
    expect(migrateSave({ ...SAVE, fresh: { ...SAVE.fresh, closet: [4] } })).toBeNull();
  });
});

describe('the phase O step (20 to 21)', () => {
  it('has an old save with no visits yet, a tree never shaken and an empty stall', () => {
    const v20 = olderSave(20);
    delete v20.visits;
    delete v20.candyTree;
    delete v20.stall;
    const upgraded = migrateSave(v20);
    expect(upgraded?.visits).toEqual({ count: 0, last: '' });
    expect(upgraded?.candyTree).toEqual({ shaken: null, saplings: [] });
    expect(upgraded?.stall).toEqual({
      stock: [],
      since: SAVE.lastPlayedAt,
      sold: [],
      tin: 0,
      shelves: 0,
    });
  });

  it('refuses visits, a tree or a stall of the wrong shape', () => {
    expect(migrateSave({ ...SAVE, visits: { count: -1, last: '' } })).toBeNull();
    expect(migrateSave({ ...SAVE, visits: { count: 2 } })).toBeNull();
    expect(migrateSave({ ...SAVE, candyTree: { shaken: 'yesterday' } })).toBeNull();
    expect(migrateSave({ ...SAVE, stall: { ...SAVE.stall, tin: 1.5 } })).toBeNull();
    expect(migrateSave({ ...SAVE, stall: { ...SAVE.stall, stock: [{ id: 'rose' }] } })).toBeNull();
  });
});

describe('the phase P step (21 to 22)', () => {
  it('has an old save with no sprinklers yet', () => {
    const v21 = olderSave(21);
    delete v21.sprinklers;
    expect(migrateSave(v21)?.sprinklers).toEqual([]);
  });

  it('refuses sprinklers of the wrong shape', () => {
    expect(migrateSave({ ...SAVE, sprinklers: [{ tx: 1, ty: 2 }] })).toBeNull();
    expect(
      migrateSave({ ...SAVE, sprinklers: [{ tx: 1.5, ty: 2, since: '2026-09-29' }] }),
    ).toBeNull();
    expect(migrateSave({ ...SAVE, sprinklers: {} })).toBeNull();
  });
});

describe('the phase R step (22 to 23)', () => {
  const v22 = () => {
    const old = olderSave(22);
    delete old.kitchen;
    const home = old.home as OneRoom;
    home.placed = home.placed.filter((p) => p.id !== 'stove');
    return old;
  };

  it('has an old save that has eaten nothing, with her stove waiting in the storage chest', () => {
    const upgraded = migrateSave(v22())!;
    expect(upgraded.kitchen).toEqual({ pep: null, bites: null, lure: null });
    expect(upgraded.home.stored).toContainEqual({ id: 'stove', count: 1 });
    expect(upgraded.home.rooms.main.placed.some((p) => p.id === 'stove')).toBe(false);
  });

  it('leaves a stove she already has where it is', () => {
    const old = olderSave(22);
    delete old.kitchen;
    const upgraded = migrateSave(old)!;
    expect(upgraded.home.stored.some((s) => s.id === 'stove')).toBe(false);
    expect(upgraded.home.rooms.main.placed.some((p) => p.id === 'stove')).toBe(true);
  });

  it('refuses meals of the wrong shape', () => {
    expect(migrateSave({ ...SAVE, kitchen: { pep: '12', bites: null, lure: null } })).toBeNull();
    expect(migrateSave({ ...SAVE, kitchen: { pep: null, bites: null } })).toBeNull();
    expect(
      migrateSave({ ...SAVE, kitchen: { pep: null, bites: null, lure: { family: 'moth' } } }),
    ).toBeNull();
  });
});

describe('the phase S step (23 to 24)', () => {
  it('has an old save carrying nothing back to anyone', () => {
    const old = olderSave(23);
    delete old.errand;
    expect(migrateSave(old)!.errand).toBeNull();
  });

  it('keeps what she is carrying, and refuses anything but a string', () => {
    expect(migrateSave({ ...SAVE, errand: 'readingGlasses' })!.errand).toBe('readingGlasses');
    expect(migrateSave({ ...SAVE, errand: 3 })).toBeNull();
  });
});

describe('the phase T step (24 to 25)', () => {
  it('walks an old save up past newcomers, which are let go again at 34', () => {
    const old = olderSave(24);
    expect(migrateSave(old)).not.toBeNull();
    expect(migrateSave(old)).not.toHaveProperty('newcomers');
  });
});

describe("0.2's P1 step (25 to 26)", () => {
  it('has no broom yet in an old save, in the colours it comes in, and nowhere to fly back to', () => {
    const old = olderSave(25);
    delete old.left;
    delete old.broom;
    const up = migrateSave(old)!;
    expect(up.left).toBeNull();
    expect(up.broom).toEqual({ ribbon: 'plum', bristles: 'straw' });
  });

  it('keeps where she flew from and her colours, and refuses anything else', () => {
    const left = { tx: 3, ty: 4, facing: 'left', zone: 'castleHill' } as const;
    const broom = { ribbon: 'teal', bristles: 'moss' };
    const kept = migrateSave({ ...SAVE, left, broom })!;
    expect(kept.left).toEqual(left);
    expect(kept.broom).toEqual(broom);
    expect(
      migrateSave({ ...SAVE, left: { tx: 1.5, ty: 2, facing: 'up', zone: 'town' } }),
    ).toBeNull();
    expect(migrateSave({ ...SAVE, broom: { ribbon: 3, bristles: 'moss' } })).toBeNull();
  });
});

describe("0.2's K3 step (26 to 27)", () => {
  const v26 = (look: Record<string, unknown>) => {
    const old = { ...olderSave(26), look } as Record<string, unknown>;
    return migrateSave(old)!.look!;
  };
  const before = (hairColour: string) => {
    const look: Record<string, unknown> = { ...LOOK, hairColour };
    delete look.splitColour;
    delete look.stripesArm;
    return look;
  };

  it('turns her pink and brown split into pink with a dark brown split, stripes on her right', () => {
    expect(v26(before('pinkSplit'))).toMatchObject({
      hairColour: 'pink',
      splitColour: 'darkBrown',
      stripesArm: 'right',
    });
    expect(v26(before('splitDye'))).toMatchObject({ hairColour: 'coral', splitColour: 'blonde' });
  });

  it('leaves one colour as one colour', () => {
    expect(v26(before('silver'))).toMatchObject({ hairColour: 'silver', splitColour: null });
  });

  it('refuses a look without an arm for its stripes', () => {
    const look: Record<string, unknown> = { ...LOOK };
    delete look.stripesArm;
    expect(migrateSave({ ...SAVE, look })).toBeNull();
  });
});

describe("0.2's W1 step (27 to 28)", () => {
  const v27 = (look: Record<string, unknown> | null) => migrateSave({ ...olderSave(27), look });

  it('starts her with a bare wrist, her bracelets still in her bag', () => {
    const look: Record<string, unknown> = { ...LOOK };
    delete look.wrist;
    const bag = [{ id: 'loveBracelet', count: 2 }];
    const up = migrateSave({ ...olderSave(27), look, bag });
    expect(up?.look?.wrist).toEqual([]);
    expect(up?.bag).toEqual(bag);
  });

  it('upgrades a save from before the creator', () => {
    expect(v27(null)?.look).toBeNull();
  });

  it('refuses a look without a wrist', () => {
    const look: Record<string, unknown> = { ...LOOK };
    delete look.wrist;
    expect(migrateSave({ ...SAVE, look })).toBeNull();
    expect(migrateSave({ ...SAVE, look: { ...LOOK, wrist: [3] } })).toBeNull();
  });
});

describe("0.2's N1 step (28 to 29)", () => {
  const planting = { crop: 'rose', plantedAt: 5, waterings: 1, lastWatered: '2026-09-30' };

  it('puts every bed and sprinkler she had in town, with no extension rows built', () => {
    const up = migrateSave({
      ...olderSave(28),
      beds: [{ tx: 11, ty: 6, planting }],
      sprinklers: [{ tx: 12, ty: 7, since: '2026-09-29' }],
      farmRows: undefined,
    });
    expect(up?.beds).toEqual([{ zone: 'town', tx: 11, ty: 6, planting }]);
    expect(up?.sprinklers).toEqual([{ zone: 'town', tx: 12, ty: 7, since: '2026-09-29' }]);
    expect(up?.farmRows).toBe(0);
  });

  it('refuses extension rows that are not a whole number of them, and a sprinkler nowhere', () => {
    for (const farmRows of [-1, 1.5, '1', null]) {
      expect(migrateSave({ ...SAVE, farmRows }), String(farmRows)).toBeNull();
    }
    const sprinkler = { tx: 1, ty: 1, since: '2026-09-29' };
    expect(migrateSave({ ...SAVE, sprinklers: [sprinkler] })).toBeNull();
    expect(migrateSave({ ...SAVE, sprinklers: [{ ...sprinkler, zone: 'home' }] })).not.toBeNull();
  });
});

describe("0.2's F2 step (29 to 30)", () => {
  it('starts her collected squishies and dolls empty, and refuses a list that is not of strings', () => {
    const up = migrateSave({ ...olderSave(29), collected: undefined });
    expect(up?.collected).toEqual([]);
    expect(migrateSave({ ...SAVE, collected: [3] })).toBeNull();
    expect(migrateSave({ ...SAVE, collected: null })).toBeNull();
  });
});

describe("0.2's E1 step (30 to 31)", () => {
  it('plants no saplings and builds no stall shelf, and keeps the tree and stall as they were', () => {
    const v30 = olderSave(30);
    v30.candyTree = { shaken: 1234 };
    v30.stall = { stock: [{ id: 'pumpkin', count: 2 }], since: 5, sold: [], tin: 7 };
    const up = migrateSave(v30);
    expect(up?.candyTree).toEqual({ shaken: 1234, saplings: [] });
    expect(up?.stall).toEqual({
      stock: [{ id: 'pumpkin', count: 2 }],
      since: 5,
      sold: [],
      tin: 7,
      shelves: 0,
    });
  });

  it('refuses saplings or shelves of the wrong shape', () => {
    const tree = (saplings: unknown) => ({ ...SAVE, candyTree: { shaken: null, saplings } });
    expect(migrateSave(tree({}))).toBeNull();
    expect(migrateSave(tree([{ tx: 1, ty: 2 }]))).toBeNull();
    expect(migrateSave(tree([{ tx: 1, ty: 2, planted: 3, shaken: 'x' }]))).toBeNull();
    expect(migrateSave(tree([{ tx: 1, ty: 2, planted: 3, shaken: null }]))).not.toBeNull();
    expect(migrateSave({ ...SAVE, stall: { ...SAVE.stall, shelves: -1 } })).toBeNull();
    expect(migrateSave({ ...SAVE, stall: { ...SAVE.stall, shelves: 0.5 } })).toBeNull();
  });
});

describe('the step where everyone lives in town (33 to 34, decision 211)', () => {
  it('lets go of when each newcomer wrote, and keeps everything else', () => {
    const v33 = olderSave(33);
    v33.newcomers = { since: '2026-10-01', wrote: { ollie: '2026-10-01' }, heard: {} };
    const migrated = migrateSave(v33);
    expect(migrated).not.toHaveProperty('newcomers');
    // What she has had is seeded on the way up (S1); a new save leaves it to the world. An old
    // town's first day is over (V1's R1).
    expect({ ...migrated, ever: [] }).toEqual({ ...SAVE, firstDay: { done: [], over: true } });
  });
});

describe("0.3's F0 step (37 to 38)", () => {
  const planting = { crop: 'hosta', plantedAt: 5, waterings: 1, lastWatered: '2026-10-03' };

  it("moves the lake's beds and a sprinkler in one up the west bank, and nothing else", () => {
    const up = migrateSave({
      ...olderSave(37),
      beds: [
        { zone: 'lanternShore', tx: 1, ty: 22, planting },
        { zone: 'lanternShore', tx: 2, ty: 22, planting: null },
        { zone: 'lanternShore', tx: 3, ty: 22, planting },
        { zone: 'lanternShore', tx: 4, ty: 22, planting },
        { zone: 'town', tx: 4, ty: 22, planting },
        { zone: 'whisperwood', tx: 12, ty: 28, planting },
      ],
      sprinklers: [
        { zone: 'lanternShore', tx: 4, ty: 22, since: '2026-10-01' },
        { zone: 'town', tx: 1, ty: 22, since: '2026-10-01' },
      ],
    });
    expect(up?.version).toBe(SAVE_VERSION);
    expect(up?.beds).toEqual([
      { zone: 'lanternShore', tx: 1, ty: 19, planting },
      { zone: 'lanternShore', tx: 2, ty: 19, planting: null },
      { zone: 'lanternShore', tx: 1, ty: 20, planting },
      { zone: 'lanternShore', tx: 2, ty: 20, planting },
      { zone: 'town', tx: 4, ty: 22, planting },
      { zone: 'whisperwood', tx: 12, ty: 28, planting },
    ]);
    expect(up?.sprinklers).toEqual([
      { zone: 'lanternShore', tx: 2, ty: 20, since: '2026-10-01' },
      { zone: 'town', tx: 1, ty: 22, since: '2026-10-01' },
    ]);
  });

  it('moves them onto the beds the shore has now', () => {
    const shore = parseMap(LANTERN_SHORE).beds;
    const up = migrateSave({
      ...olderSave(37),
      beds: [1, 2, 3, 4].map((tx) => ({ zone: 'lanternShore', tx, ty: 22, planting: null })),
    });
    const moved = up?.beds.map(({ tx, ty }) => ({ tx, ty }));
    expect(moved).toHaveLength(4);
    expect(shore).toEqual(expect.arrayContaining(moved!));
  });
});

describe("1.7's Y1 step (59 to 60)", () => {
  it('opens a town with no rainbow seen today and no snowball, everything else as it was', () => {
    const old = { ...structuredClone(SAVE), version: 59 } as Record<string, unknown>;
    delete old.rainbow;
    const up = migrateSave(old);
    expect(up?.version).toBe(SAVE_VERSION);
    expect(up?.rainbow).toBeNull();
    expect(up?.yard).toEqual({ placed: [] });
    expect(up?.henhouse).toEqual(SAVE.henhouse);
    expect(up?.bag).toEqual(SAVE.bag);
  });

  it('keeps a rainbow and a snowball, and refuses either of the wrong shape', () => {
    const rainbow = { day: '2027-04-03', at: 1_800_000_000_000 };
    const yard = { placed: [], ball: { tx: 30, ty: 47, size: 2 } };
    const kept = migrateSave({ ...SAVE, rainbow, yard });
    expect(kept?.rainbow).toEqual(rainbow);
    expect(kept?.yard).toEqual(yard);
    expect(migrateSave({ ...SAVE, rainbow: { day: 3, at: 0 } })).toBeNull();
    expect(migrateSave({ ...SAVE, rainbow: undefined })).toBeNull();
    expect(
      migrateSave({ ...SAVE, yard: { placed: [], ball: { tx: 1.5, ty: 2, size: 1 } } }),
    ).toBeNull();
  });
});

describe("1.6's X3 step (58 to 59)", () => {
  it('opens a town with the hens never fed and no eggs waiting, everything else as it was', () => {
    const old = { ...structuredClone(SAVE), version: 58 } as Record<string, unknown>;
    delete old.henhouse;
    const up = migrateSave(old);
    expect(up?.version).toBe(SAVE_VERSION);
    expect(up?.henhouse).toEqual({ fed: null, waiting: 0 });
    expect(up?.home).toEqual(SAVE.home);
    expect(up?.bag).toEqual(SAVE.bag);
  });

  it('keeps the day they were fed and the eggs waiting, and refuses a henhouse of the wrong shape', () => {
    const henhouse = { fed: '2026-10-26', waiting: 3 };
    expect(migrateSave({ ...SAVE, henhouse })?.henhouse).toEqual(henhouse);
    expect(migrateSave({ ...SAVE, henhouse: { fed: 3, waiting: 0 } })).toBeNull();
    expect(migrateSave({ ...SAVE, henhouse: { fed: null, waiting: -1 } })).toBeNull();
  });
});

describe("1.5's G6 step (57 to 58)", () => {
  it('opens a town with no attic as one that has none, everything else as it was', () => {
    const old = { ...structuredClone(SAVE), version: 57 } as Record<string, unknown>;
    const up = migrateSave(old);
    expect(up?.version).toBe(SAVE_VERSION);
    expect(up?.home).toEqual(SAVE.home);
    expect(Object.keys(up!.home.rooms)).toEqual(['main']);
  });

  it('keeps an attic a town has built, with what stands in it', () => {
    const attic: RoomSnapshot = {
      placed: [{ id: 'cauldron', tx: 2, ty: 4, turn: 0 }],
      wallpaper: 'atticPlanks',
      flooring: 'oakBoards',
      size: 1,
    };
    const back = { ...SAVE.home.rooms.main, placed: [] };
    const home: HomeSnapshot = { ...SAVE.home, rooms: { ...SAVE.home.rooms, back, attic } };
    expect(migrateSave({ ...SAVE, home })?.home.rooms.attic).toEqual(attic);
  });
});

describe("1.5's G4 step (56 to 57)", () => {
  it('gives a town an empty star chart, and keeps its Cabinet', () => {
    const old = { ...structuredClone(SAVE), version: 56 } as Record<string, unknown>;
    const cabinet = {
      caught: { lunaMoth: '2026-10-01' },
      donated: ['lunaMoth'],
      best: {},
      shinies: { lunaMoth: '2026-10-20' },
      shinyShown: [],
    };
    old.cabinet = cabinet;
    const up = migrateSave(old);
    expect(up?.version).toBe(SAVE_VERSION);
    expect(up?.cabinet).toEqual({ ...cabinet, stars: {} });
  });

  it('refuses a star chart whose days are not days', () => {
    const cabinet = { caught: {}, donated: [], best: {}, shinies: {}, shinyShown: [] };
    expect(migrateSave({ ...SAVE, cabinet: { ...cabinet, stars: { bat: 3 } } })).toBeNull();
    expect(migrateSave({ ...SAVE, cabinet: { ...cabinet, stars: ['bat'] } })).toBeNull();
    const charted = { ...cabinet, stars: { bat: '2026-10-07' } };
    expect(migrateSave({ ...SAVE, cabinet: charted })?.cabinet).toEqual(charted);
  });
});

describe("1.4's G1 step (55 to 56)", () => {
  it('gives a town no shinies caught and none on show, and keeps its Cabinet', () => {
    const old = { ...structuredClone(SAVE), version: 55 } as Record<string, unknown>;
    old.cabinet = { caught: { lunaMoth: '2026-10-01' }, donated: ['lunaMoth'], best: {} };
    const up = migrateSave(old);
    expect(up?.version).toBe(SAVE_VERSION);
    expect(up?.cabinet).toEqual({
      caught: { lunaMoth: '2026-10-01' },
      donated: ['lunaMoth'],
      best: {},
      shinies: {},
      shinyShown: [],
      stars: {},
    });
  });

  it('refuses a Cabinet whose shinies are not days or names', () => {
    const cabinet = { caught: {}, donated: [], best: {}, shinies: {}, shinyShown: [], stars: {} };
    expect(migrateSave({ ...SAVE, cabinet: { ...cabinet, shinies: { lunaMoth: 3 } } })).toBeNull();
    expect(migrateSave({ ...SAVE, cabinet: { ...cabinet, shinyShown: [3] } })).toBeNull();
    expect(migrateSave({ ...SAVE, cabinet })?.cabinet).toEqual(cabinet);
  });
});

describe("1.1's W2 step (54 to 55)", () => {
  const planting = { crop: 'basil', plantedAt: 5, waterings: 1, lastWatered: '2026-10-18' };

  it('puts every bed and sprinkler at home in the front room, and nothing else anywhere', () => {
    const old = { ...structuredClone(SAVE), version: 54 } as Record<string, unknown>;
    old.beds = [
      { zone: 'home', tx: 6, ty: 6, planting },
      { zone: 'town', tx: 11, ty: 6, planting: null },
    ];
    old.sprinklers = [
      { zone: 'home', tx: 6, ty: 6, since: '2026-10-18' },
      { zone: 'whisperwood', tx: 4, ty: 9, since: '2026-10-17' },
    ];
    const up = migrateSave(old);
    expect(up?.version).toBe(SAVE_VERSION);
    expect(up?.beds).toEqual([
      { zone: 'home', room: 'main', tx: 6, ty: 6, planting },
      { zone: 'town', tx: 11, ty: 6, planting: null },
    ]);
    expect(up?.sprinklers).toEqual([
      { zone: 'home', room: 'main', tx: 6, ty: 6, since: '2026-10-18' },
      { zone: 'whisperwood', tx: 4, ty: 9, since: '2026-10-17' },
    ]);
  });

  it('keeps a bed in the back room, and refuses a room that is not a name', () => {
    const back = { zone: 'home', room: 'back', tx: 6, ty: 6, planting };
    expect(migrateSave({ ...SAVE, beds: [back] })?.beds).toEqual([back]);
    expect(migrateSave({ ...SAVE, beds: [{ ...back, room: 2 }] })).toBeNull();
    const sprinkler = { zone: 'home', room: 'back', tx: 6, ty: 6, since: '2026-10-18' };
    expect(migrateSave({ ...SAVE, sprinklers: [sprinkler] })?.sprinklers).toEqual([sprinkler]);
    expect(migrateSave({ ...SAVE, sprinklers: [{ ...sprinkler, room: null }] })).toBeNull();
  });
});

describe('the 1.0.1 step (53 to 54)', () => {
  it('leaves what she ate unkept, as it was, and checks it once it is', () => {
    const old = { ...structuredClone(SAVE), version: 53 } as Record<string, unknown>;
    const meals = { pep: 1000, bites: null, lure: null };
    old.kitchen = meals;
    const up = migrateSave(old);
    expect(up?.version).toBe(SAVE_VERSION);
    expect(up?.kitchen).toEqual(meals);
    const kept = { ...meals, ate: { pep: 'midnightPizza' } };
    expect(migrateSave({ ...SAVE, kitchen: kept })?.kitchen).toEqual(kept);
    expect(migrateSave({ ...SAVE, kitchen: { ...meals, ate: { pep: 3 } } })).toBeNull();
    expect(migrateSave({ ...SAVE, kitchen: { ...meals, ate: ['midnightPizza'] } })).toBeNull();
    expect(migrateSave({ ...SAVE, kitchen: { ...meals, ate: null } })).toBeNull();
  });
});

describe("V1's R6c step (52 to 53)", () => {
  it('gives every pet no fondness yet, keeping its names, clothes and bones', () => {
    const old = { ...structuredClone(SAVE), version: 52 } as Record<string, unknown>;
    const pets = { ...STARTER_PETS, names: { gary: 'Sir Gary' }, bones: 4 } as Record<
      string,
      unknown
    >;
    delete pets.affection;
    old.pets = pets;
    const up = migrateSave(old);
    expect(up?.version).toBe(SAVE_VERSION);
    expect(up?.pets).toEqual({ ...pets, affection: {} });
    const fond = { points: 21, day: '2026-10-18', pat: 3, walk: 1, treat: 0 };
    const kept = { ...STARTER_PETS, affection: { fibi: fond, someDayPet: fond } };
    expect(migrateSave({ ...SAVE, pets: kept })?.pets).toEqual(kept);
    expect(migrateSave({ ...SAVE, pets: { ...STARTER_PETS, affection: [] } })).toBeNull();
    const bad = { ...STARTER_PETS, affection: { fibi: { ...fond, points: -1 } } };
    expect(migrateSave({ ...SAVE, pets: bad })).toBeNull();
    expect(migrateSave({ ...SAVE, pets: { ...STARTER_PETS, affection: undefined } })).toBeNull();
  });
});

describe("V1's R6a step (51 to 52)", () => {
  it('gives an old Cabinet no fish measured yet, keeping what was caught and shown', () => {
    const old = { ...structuredClone(SAVE), version: 51 } as Record<string, unknown>;
    const cabinet = { caught: { moonCarp: '2026-10-02' }, donated: ['moonCarp'] };
    old.cabinet = cabinet;
    const up = migrateSave(old);
    expect(up?.version).toBe(SAVE_VERSION);
    expect(up?.cabinet).toEqual({ ...cabinet, best: {}, shinies: {}, shinyShown: [], stars: {} });
    const measured = { ...cabinet, best: { moonCarp: 9 }, shinies: {}, shinyShown: [], stars: {} };
    expect(migrateSave({ ...SAVE, cabinet: measured })?.cabinet).toEqual(measured);
    expect(migrateSave({ ...SAVE, cabinet: { ...cabinet, best: { moonCarp: '9' } } })).toBeNull();
    expect(migrateSave({ ...SAVE, cabinet })).toBeNull();
  });
});

describe("V1's R4 step (50 to 51)", () => {
  it('gives an old town no project begun or built, keeping the rest', () => {
    const old = { ...structuredClone(SAVE), version: 50 } as Record<string, unknown>;
    delete old.projects;
    const up = migrateSave(old);
    expect(up?.version).toBe(SAVE_VERSION);
    expect(up?.projects).toEqual({ current: null, given: {}, built: [] });
    expect(up).toEqual(SAVE);
    const funding = {
      current: 'bandstand',
      given: { bandstand: { candy: 300, items: { wood: 12 } } },
      built: ['footbridge'],
    };
    expect(migrateSave({ ...SAVE, projects: funding })?.projects).toEqual(funding);
    expect(migrateSave({ ...SAVE, projects: { ...funding, built: 'footbridge' } })).toBeNull();
    expect(
      migrateSave({ ...SAVE, projects: { ...funding, given: { bandstand: { candy: '3' } } } }),
    ).toBeNull();
  });
});

describe("V1's R1 step (49 to 50)", () => {
  it("ends an old town's first day before it starts, with nothing counted", () => {
    const old = { ...structuredClone(SAVE), version: 49 } as Record<string, unknown>;
    delete old.firstDay;
    const up = migrateSave(old);
    expect(up?.version).toBe(SAVE_VERSION);
    expect(up?.firstDay).toEqual({ done: [], over: true });
    expect(SAVE.firstDay).toEqual({ done: [], over: false });
    const partway = { done: ['shake', 'eat'], over: false };
    expect(migrateSave({ ...SAVE, firstDay: partway })?.firstDay).toEqual(partway);
    expect(migrateSave({ ...SAVE, firstDay: { done: 'shake', over: false } })).toBeNull();
    expect(migrateSave({ ...SAVE, firstDay: { done: [] } })).toBeNull();
  });
});

describe("V1's P5 step (48 to 49)", () => {
  it('gives an old save no answer to his evening question and no scene told, keeping the rest', () => {
    const old = { ...structuredClone(SAVE), version: 48 } as Record<string, unknown>;
    const placed = { piece: 'batLamp', day: '2026-10-16' };
    old.lately = { placed, harvested: null, donated: null };
    const up = migrateSave(old);
    expect(up?.version).toBe(SAVE_VERSION);
    expect(up?.lately).toEqual({ placed, harvested: null, donated: null, herDay: null, told: [] });
    const lately = { ...SAVE.lately, herDay: { day: '2026-10-17', answer: 'long' }, told: ['ice'] };
    expect(migrateSave({ ...SAVE, lately })?.lately).toEqual(lately);
    expect(migrateSave({ ...SAVE, lately: { ...SAVE.lately, told: [3] } })).toBeNull();
  });
});

describe("V1's P4 step (47 to 48)", () => {
  it('gives an old save an empty record of joining in, and reads one with picks after', () => {
    const old = { ...structuredClone(SAVE), version: 47 } as Record<string, unknown>;
    delete old.happenings;
    const up = migrateSave(old);
    expect(up?.version).toBe(SAVE_VERSION);
    expect(up?.happenings).toEqual({});
    const happenings = { bookClub: { on: '2026-11-11', choice: 'wutheringFrights' } };
    expect(migrateSave({ ...SAVE, happenings })?.happenings).toEqual(happenings);
    expect(migrateSave({ ...SAVE, happenings: { bookClub: { on: 3 } } })).toBeNull();
  });
});

describe("1.8's step (60 to 61)", () => {
  it('lets Wes go and keeps every clue, with no presents come yet', () => {
    const old = { ...structuredClone(SAVE), version: 60 } as Record<string, unknown>;
    delete old.presents;
    const clues = { rumour: '2026-10-08', button: '2026-10-09', assistant: '2026-11-20' };
    old.mystery = {
      clues,
      began: '2026-10-08',
      wes: { glimpses: 5, chats: 9, talked: '2026-12-20' },
    };
    const up = migrateSave(old);
    expect(up?.version).toBe(SAVE_VERSION);
    expect(up?.mystery).toEqual({ clues, began: '2026-10-08' });
    expect(up?.presents).toEqual({ year: null, opened: 0 });
  });

  it('reads the heap half opened, and refuses it in the wrong shape', () => {
    const presents = { year: 2026, opened: 5 };
    expect(migrateSave({ ...SAVE, presents })?.presents).toEqual(presents);
    expect(migrateSave({ ...SAVE, presents: { year: '2026', opened: 5 } })).toBeNull();
    expect(migrateSave({ ...SAVE, presents: { year: 2026, opened: -1 } })).toBeNull();
  });
});

describe("V1's P3b step (46 to 47)", () => {
  it('keeps the mystery and every friendship as they were, with the mayor not met yet', () => {
    const old = { ...structuredClone(SAVE), version: 46 } as Record<string, unknown>;
    const mystery = {
      clues: { welcome: '2026-09-26', promise: '2026-11-17' },
      began: '2026-09-27',
      wes: { glimpses: 3, chats: 4, talked: '2026-11-16' },
    };
    const friend = { points: 300, talked: '2026-11-16', gifted: null, favour: null };
    old.mystery = mystery;
    old.friends = { scarah: friend };
    const up = migrateSave(old);
    expect(up?.version).toBe(SAVE_VERSION);
    // Wes's part in it went with him later (1.8).
    expect(up?.mystery).toEqual({ clues: mystery.clues, began: mystery.began });
    expect(up?.friends).toEqual({ scarah: friend });
    expect(up?.friends.robBoo).toBeUndefined();
    expect(up?.mystery.clues.unmasked).toBeUndefined();
  });

  it("reads the day she met the mayor, and Rob Boo's friendship once he has one", () => {
    const friend = { points: 40, talked: '2026-11-18', gifted: null, favour: null };
    const mystery = { ...SAVE.mystery, clues: { promise: '2026-11-17', unmasked: '2026-11-17' } };
    const up = migrateSave({ ...SAVE, mystery, friends: { robBoo: friend } });
    expect(up?.mystery.clues.unmasked).toBe('2026-11-17');
    expect(up?.friends.robBoo).toEqual(friend);
    expect(migrateSave({ ...SAVE, friends: { robBoo: { ...friend, points: -3 } } })).toBeNull();
  });
});

describe("V1's P3a step (45 to 46)", () => {
  it('starts the chain on its first look', () => {
    const old = { ...structuredClone(SAVE), version: 45 } as Record<string, unknown>;
    old.mystery = { clues: { welcome: '2026-09-26', button: '2026-09-28' } };
    const up = migrateSave(old);
    expect(up?.version).toBe(SAVE_VERSION);
    expect(up?.mystery).toEqual({
      clues: { welcome: '2026-09-26', button: '2026-09-28' },
      began: null,
    });
  });

  it('reads the chain, and refuses it in the wrong shape', () => {
    const mystery = { clues: {}, began: '2026-10-09' };
    expect(migrateSave({ ...SAVE, mystery })?.mystery).toEqual(mystery);
    expect(migrateSave({ ...SAVE, mystery: { ...mystery, began: 4 } })).toBeNull();
    expect(migrateSave({ ...SAVE, mystery: { clues: {} } })).toBeNull();
  });
});

describe("V1's P2 step (44 to 45)", () => {
  it('keeps every friendship as it was, with nothing asked or told yet', () => {
    const old = { ...structuredClone(SAVE), version: 44 } as Record<string, unknown>;
    const friend = { points: 1000, talked: '2026-10-06', gifted: null, favour: null, spoke: 10 };
    old.friends = { nessa: friend };
    const up = migrateSave(old);
    expect(up?.version).toBe(SAVE_VERSION);
    expect(up?.friends).toEqual({ nessa: friend });
  });

  it('reads her answers and the moments told, and refuses them in the wrong shape', () => {
    const hazel = { points: 500, talked: null, gifted: null, favour: null };
    const told = { ...hazel, answered: 'red', moments: [2, 4, 5] };
    const up = migrateSave({ ...SAVE, friends: { hazel: told } });
    expect(up?.friends.hazel).toEqual(told);
    expect(migrateSave({ ...SAVE, friends: { hazel: { ...hazel, answered: 3 } } })).toBeNull();
    expect(migrateSave({ ...SAVE, friends: { hazel: { ...hazel, moments: 'all' } } })).toBeNull();
  });
});

describe("V1's P1 step (43 to 44)", () => {
  it('remembers nothing done lately, and keeps every friendship as it was', () => {
    const old = { ...structuredClone(SAVE), version: 43 } as Record<string, unknown>;
    delete old.lately;
    const friend = { points: 420, talked: '2026-10-05', gifted: '2026-10-04', favour: null };
    old.friends = { maude: friend };
    const up = migrateSave(old);
    expect(up?.version).toBe(SAVE_VERSION);
    // And, on the way up, nothing told Cody or by him yet (V1's P5).
    expect(up?.lately).toEqual({
      placed: null,
      harvested: null,
      donated: null,
      herDay: null,
      told: [],
    });
    expect(up?.friends).toEqual({ maude: friend });
  });

  it('reads what they remember once there is some, and refuses it in the wrong shape', () => {
    const lately = {
      placed: { piece: 'batLamp', day: '2026-10-07' },
      harvested: { crop: 'pumpkin', day: '2026-10-07' },
      donated: null,
      herDay: null,
      told: [],
    };
    const friends = {
      hazel: {
        points: 300,
        talked: null,
        gifted: null,
        favour: null,
        gave: 'rose',
        spoke: 3,
        opened: [7],
      },
    };
    const up = migrateSave({ ...SAVE, lately, friends });
    expect(up?.lately).toEqual(lately);
    expect(up?.friends.hazel?.opened).toEqual([7]);
    expect(migrateSave({ ...SAVE, lately: { ...lately, donated: { day: 3 } } })).toBeNull();
    expect(
      migrateSave({ ...SAVE, friends: { hazel: { ...friends.hazel, spoke: 'x' } } }),
    ).toBeNull();
  });
});

describe("0.3's C1 step (42 to 43)", () => {
  it('keeps what is on show and what she has had as it was, with no fossils yet', () => {
    const old = { ...structuredClone(SAVE), version: 42 } as Record<string, unknown>;
    old.cabinet = { caught: { lunaMoth: '2026-09-27' }, donated: ['lunaMoth'] };
    old.collected = ['vampDoll'];
    const up = migrateSave(old);
    expect(up?.version).toBe(SAVE_VERSION);
    // V1's R6a's step gives it no fish measured yet.
    expect(up?.cabinet).toEqual({
      ...(old.cabinet as object),
      best: {},
      shinies: {},
      shinyShown: [],
      stars: {},
    });
    expect(up?.collected).toEqual(['vampDoll']);
  });

  it('reads fossils on show and had once she has some, and refuses a list of the wrong shape', () => {
    const cabinet = {
      caught: {},
      donated: ['lunaMoth', 'trilobite', 'dragonEgg'],
      best: {},
      shinies: {},
      shinyShown: [],
      stars: {},
    };
    const up = migrateSave({ ...SAVE, cabinet, collected: ['trilobite'] });
    expect(up?.cabinet.donated).toEqual(cabinet.donated);
    expect(up?.collected).toEqual(['trilobite']);
    expect(migrateSave({ ...SAVE, cabinet: { caught: {}, donated: [7] } })).toBeNull();
  });
});

describe("0.3's F3 step (41 to 42)", () => {
  it('keeps every friendship as it was, with Scarah not met yet', () => {
    const old = { ...structuredClone(SAVE), version: 41 } as Record<string, unknown>;
    const friend = { points: 120, talked: '2026-09-27', gifted: null, favour: null };
    old.friends = { cody: friend, boothoven: { ...friend, points: 40 } };
    const up = migrateSave(old);
    expect(up?.version).toBe(SAVE_VERSION);
    expect(up?.friends).toEqual(old.friends);
    expect(up?.friends.scarah).toBeUndefined();
  });

  it("reads Scarah's friendship once she has one, and refuses one of the wrong shape", () => {
    const friend = { points: 310, talked: '2026-10-05', gifted: null, favour: null };
    expect(migrateSave({ ...SAVE, friends: { scarah: friend } })?.friends.scarah).toEqual(friend);
    expect(migrateSave({ ...SAVE, friends: { scarah: { ...friend, points: -3 } } })).toBeNull();
  });
});

describe("0.3's S1 step (40 to 41)", () => {
  it('seeds what she has ever had from what she owns and wears now, with nothing on its way', () => {
    const old = { ...structuredClone(SAVE), version: 40 } as Record<string, unknown>;
    delete old.ever;
    delete old.orders;
    old.bag = [
      { id: 'ghostGooBall', count: 1 },
      { id: 'wood', count: 9 },
    ];
    old.collected = ['vampDoll'];
    old.yard = { placed: [{ id: 'gardenBench', tx: 2, ty: 3, turn: 0 }] };
    const up = migrateSave(old);
    expect(up?.version).toBe(SAVE_VERSION);
    expect(up?.orders).toEqual([]);
    expect(up?.ever).toEqual(
      expect.arrayContaining([
        'furniture:pumpkinChair',
        'furniture:succulents',
        'furniture:gardenBench',
        'item:ghostGooBall',
        'item:vampDoll',
        `outfit:${SAVE.wardrobe[0]}`,
        `wallpaper:${SAVE.home.wallpapers[0]}`,
      ]),
    );
    expect(up?.ever).not.toContain('item:wood');
  });

  it('refuses a save whose orders are not orders', () => {
    expect(migrateSave({ ...structuredClone(SAVE), orders: [{ ware: 3 }] })).toBeNull();
    expect(migrateSave({ ...structuredClone(SAVE), ever: 'everything' })).toBeNull();
  });
});

describe("0.3's H5 step (39 to 40)", () => {
  it('gives her an empty yard, and keeps her home as it was', () => {
    const old = { ...structuredClone(SAVE), version: 39 } as Record<string, unknown>;
    delete old.yard;
    const up = migrateSave(old);
    expect(up?.version).toBe(SAVE_VERSION);
    expect(up?.yard).toEqual({ placed: [] });
    expect(up?.home).toEqual(SAVE.home);
  });

  it('refuses a yard that is not a list of placed pieces', () => {
    expect(migrateSave({ ...structuredClone(SAVE), yard: { placed: 'bench' } })).toBeNull();
    const none = structuredClone(SAVE) as Partial<typeof SAVE>;
    delete none.yard;
    expect(migrateSave(none)).toBeNull();
  });
});

describe("0.3's H4 step (38 to 39)", () => {
  it('makes her one room the front room, with every piece, wall, floor and size as it was', () => {
    const old = olderSave(38);
    const up = migrateSave(structuredClone(old));
    expect(up?.version).toBe(SAVE_VERSION);
    expect(up?.home).toEqual(SAVE.home);
    const one = old.home as OneRoom;
    expect(up?.home.rooms).toEqual({
      main: {
        placed: one.placed,
        wallpaper: one.wallpaper,
        flooring: one.flooring,
        size: one.size,
      },
    });
    expect(up?.home.here).toBe('main');
    expect(up?.home).not.toHaveProperty('placed');
  });

  it('keeps a grown room grown and a piece with something on show', () => {
    const old = olderSave(38);
    const one = old.home as OneRoom;
    one.size = 2;
    one.placed = [{ id: 'bellJar', tx: 15, ty: 14, turn: 0, shows: 'lunaMoth' }];
    const up = migrateSave(old);
    expect(up?.home.rooms.main.size).toBe(2);
    expect(up?.home.rooms.main.placed).toEqual(one.placed);
  });
});

describe("0.3's H3 step (36 to 37)", () => {
  it('keeps every placed piece on the floor, as it was', () => {
    const v36 = olderSave(36);
    const up = migrateSave(v36);
    expect(up?.version).toBe(SAVE_VERSION);
    expect(up?.home).toEqual(SAVE.home);
    expect(up?.home.rooms.main.placed.some((p) => p.on !== undefined)).toBe(false);
  });

  it('keeps a piece on a surface, and refuses an `on` that is anything but true', () => {
    const placed = (on: unknown) =>
      inMain({
        placed: [
          { id: 'sideTable', tx: 2, ty: 4, turn: 0 },
          { id: 'skullMug', tx: 2, ty: 4, turn: 0, on },
        ],
      });
    expect(migrateSave(placed(true))?.home.rooms.main.placed[1]?.on).toBe(true);
    expect(migrateSave(placed('yes'))).toBeNull();
  });
});

describe("0.3's H2 step (35 to 36)", () => {
  it('keeps every placed piece as it was, with nothing on show', () => {
    const v35 = olderSave(35);
    const up = migrateSave(v35);
    expect(up?.version).toBe(SAVE_VERSION);
    expect(up?.home).toEqual(SAVE.home);
    expect(up?.home.rooms.main.placed.some((p) => p.shows !== undefined)).toBe(false);
  });

  it('keeps what is on show, and refuses something on show that is no thing', () => {
    const placed = (shows: unknown) =>
      inMain({ placed: [{ id: 'bellJar', tx: 2, ty: 4, turn: 0, shows }] });
    expect(migrateSave(placed('lunaMoth'))?.home.rooms.main.placed[0]?.shows).toBe('lunaMoth');
    expect(migrateSave(placed(7))).toBeNull();
  });
});

describe("0.3's H1 step (34 to 35)", () => {
  it('puts nothing of her bag in the chest, and keeps the chest as it was', () => {
    const v34 = olderSave(34);
    const stored = [{ id: 'cauldron', count: 2 }];
    const home = { ...(v34.home as OneRoom), stored } as Partial<OneRoom>;
    delete home.items;
    v34.home = home;
    expect(migrateSave(v34)?.home).toEqual({ ...SAVE.home, stored, items: [] });
  });

  it('refuses things in the chest of the wrong shape, and keeps one it does not know', () => {
    const home = (items: unknown) => ({ ...SAVE, home: { ...SAVE.home, items } });
    expect(migrateSave(home(undefined))).toBeNull();
    expect(migrateSave(home([{ id: 'wood', count: 0 }]))).toBeNull();
    expect(migrateSave(home([{ id: 'wood' }]))).toBeNull();
    const later = [{ id: 'someDayThing', count: 2 }];
    expect(migrateSave(home(later))?.home.items).toEqual(later);
  });
});

describe("0.2's L2 step (32 to 33)", () => {
  it('knows no tune from Boothoven yet, and refuses a list that is not of strings', () => {
    const v32 = olderSave(32);
    delete v32.tunes;
    expect(migrateSave(v32)?.tunes).toEqual([]);
    expect(migrateSave({ ...SAVE, tunes: ['lanternWaltz'] })?.tunes).toEqual(['lanternWaltz']);
    expect(migrateSave({ ...SAVE, tunes: [3] })).toBeNull();
    expect(migrateSave({ ...SAVE, tunes: null })).toBeNull();
  });
});

describe('version 0 saves (decisions.md 80)', () => {
  it('sets aside every one of them, whatever it holds', () => {
    for (let version = 1; version < FIRST_VERSION; version++) {
      const v0 = { ...structuredClone(SAVE), version };
      expect(isVersionZero(v0), String(version)).toBe(true);
      expect(migrateSave(v0), String(version)).toBeNull();
    }
    expect(isVersionZero(SAVE)).toBe(false);
  });

  it('has no steps left for them', () => {
    expect(
      Object.keys(MIGRATIONS)
        .map(Number)
        .every((v) => v >= FIRST_VERSION),
    ).toBe(true);
  });
});

describe("0.1's saves", () => {
  it('have a step from every version 0.1 made, so 0.2 reads them all', () => {
    expect(SAVE_VERSION).toBeGreaterThanOrEqual(25);
    for (let version = FIRST_VERSION; version < SAVE_VERSION; version++) {
      expect(MIGRATIONS[version], String(version)).toBeTypeOf('function');
    }
  });
});

describe('the shape check', () => {
  it('refuses a player with no zone, and keeps one in a zone it does not know for the world to repair', () => {
    expect(migrateSave({ ...SAVE, player: { ...SAVE.player, zone: undefined } })).toBeNull();
    const attic = { ...SAVE.player, zone: 'attic' };
    expect(migrateSave({ ...SAVE, player: attic })?.player).toEqual(attic);
    const home = { ...SAVE.player, zone: 'home' };
    expect(migrateSave({ ...SAVE, player: home })?.player).toEqual(home);
  });

  it('refuses a bag or takings of the wrong shape', () => {
    expect(migrateSave({ ...SAVE, bag: 'wood' })).toBeNull();
    expect(migrateSave({ ...SAVE, bag: [{ id: 'wood', count: 0 }] })).toBeNull();
    expect(migrateSave({ ...SAVE, bag: [{ id: 'wood', count: 1.5 }] })).toBeNull();
    expect(migrateSave({ ...SAVE, taken: [] })).toBeNull();
    expect(migrateSave({ ...SAVE, taken: { snack: 3 } })).toBeNull();
  });

  it('keeps an item it does not know, for the bag to leave out', () => {
    const later = [{ id: 'moonstone', count: 1 }];
    expect(migrateSave({ ...SAVE, bag: later })?.bag).toEqual(later);
  });

  it('refuses beds of the wrong shape, and keeps a crop it does not know for the farm', () => {
    const planting = { crop: 'pumpkin', plantedAt: 5, waterings: 1, lastWatered: '2026-09-26' };
    expect(migrateSave({ ...SAVE, beds: {} })).toBeNull();
    const bed = { zone: 'town', tx: 1, ty: 1 };
    expect(migrateSave({ ...SAVE, beds: [{ ...bed, ty: 'a', planting: null }] })).toBeNull();
    expect(migrateSave({ ...SAVE, beds: [{ ...bed, planting: { crop: 3 } }] })).toBeNull();
    expect(
      migrateSave({ ...SAVE, beds: [{ ...bed, planting: { ...planting, waterings: -1 } }] }),
    ).toBeNull();
    expect(migrateSave({ ...SAVE, beds: [{ ...bed, planting: { ...planting, quick: 1 } }] })).toBe(
      null,
    );
    expect(migrateSave({ ...SAVE, beds: [{ tx: 1, ty: 1, planting: null }] })).toBeNull();
    const later = [{ ...bed, planting: { ...planting, crop: 'turnip', quick: true } }];
    expect(migrateSave({ ...SAVE, beds: later })?.beds).toEqual(later);
  });

  it('refuses Candy that is not a whole number of it', () => {
    for (const candy of [-1, 1.5, '100', null]) {
      expect(migrateSave({ ...SAVE, candy }), String(candy)).toBeNull();
    }
  });

  it('refuses a home of the wrong shape, and keeps a piece it does not know for the home', () => {
    const home = SAVE.home;
    expect(migrateSave({ ...SAVE, home: null })).toBeNull();
    expect(migrateSave(inMain({ placed: [{ id: 'bed', tx: 1 }] }))).toBeNull();
    expect(
      migrateSave({ ...SAVE, home: { ...home, stored: [{ id: 'bed', count: 0 }] } }),
    ).toBeNull();
    expect(migrateSave(inMain({ wallpaper: 3 }))).toBeNull();
    expect(migrateSave({ ...SAVE, home: { ...home, rooms: { main: null } } })).toBeNull();
    expect(migrateSave({ ...SAVE, home: { ...home, here: 3 } })).toBeNull();
    expect(migrateSave({ ...SAVE, home: { ...home, floorings: 'oak' } })).toBeNull();
    const later = [{ id: 'hotTub', tx: 1, ty: 4, turn: 0 }];
    expect(migrateSave(inMain({ placed: later }))?.home.rooms.main.placed).toEqual(later);
  });

  it('refuses recipes or a size of the wrong shape', () => {
    expect(migrateSave({ ...SAVE, recipes: 'stool' })).toBeNull();
    expect(migrateSave({ ...SAVE, recipes: [3] })).toBeNull();
    expect(migrateSave(inMain({ size: 'big' }))).toBeNull();
    expect(migrateSave({ ...SAVE, recipes: ['someDayRecipe'] })?.recipes).toEqual([
      'someDayRecipe',
    ]);
  });

  it('refuses friendships or mail of the wrong shape, and keeps a neighbour it does not know', () => {
    const friend = { points: 120, talked: '2026-09-27', gifted: null, favour: null };
    expect(migrateSave({ ...SAVE, friends: [] })).toBeNull();
    expect(migrateSave({ ...SAVE, friends: { cody: { ...friend, points: -1 } } })).toBeNull();
    expect(migrateSave({ ...SAVE, friends: { cody: { ...friend, talked: 5 } } })).toBeNull();
    expect(migrateSave({ ...SAVE, mail: [{ id: 'cody:3', on: '2026-09-27' }] })).toBeNull();
    expect(migrateSave({ ...SAVE, friends: { someDayFriend: friend } })?.friends).toEqual({
      someDayFriend: friend,
    });
  });

  it('refuses a cabinet of the wrong shape, and keeps a critter it does not know', () => {
    expect(migrateSave({ ...SAVE, cabinet: [] })).toBeNull();
    expect(migrateSave({ ...SAVE, cabinet: { caught: [], donated: [] } })).toBeNull();
    expect(migrateSave({ ...SAVE, cabinet: { caught: { lunaMoth: 3 }, donated: [] } })).toBeNull();
    expect(migrateSave({ ...SAVE, cabinet: { caught: {}, donated: 'all' } })).toBeNull();
    const later = {
      caught: { someDayMoth: '2026-09-27' },
      donated: ['someDayMoth'],
      best: {},
      shinies: {},
      shinyShown: [],
      stars: { someDayStar: '2027-01-02' },
    };
    expect(migrateSave({ ...SAVE, cabinet: later })?.cabinet).toEqual(later);
  });

  it('refuses pets of the wrong shape, and keeps a pet or accessory it does not know', () => {
    const pets = STARTER_PETS;
    expect(migrateSave({ ...SAVE, pets: [] })).toBeNull();
    expect(migrateSave({ ...SAVE, pets: { ...pets, walking: 3 } })).toBeNull();
    expect(migrateSave({ ...SAVE, pets: { ...pets, names: { fibi: 7 } } })).toBeNull();
    expect(migrateSave({ ...SAVE, pets: { ...pets, bones: -1 } })).toBeNull();
    expect(migrateSave({ ...SAVE, pets: { ...pets, accessories: 'all' } })).toBeNull();
    const later = { ...pets, walking: 'someDayPet', accessories: ['someDayHat'] };
    expect(migrateSave({ ...SAVE, pets: later })?.pets).toEqual(later);
  });

  it('refuses a mystery of the wrong shape, and keeps a clue it does not know', () => {
    expect(migrateSave({ ...SAVE, mystery: [] })).toBeNull();
    expect(migrateSave({ ...SAVE, mystery: { clues: { rumour: 3 } } })).toBeNull();
    expect(migrateSave({ ...SAVE, mystery: { clues: [] } })).toBeNull();
    const later = { ...SAVE.mystery, clues: { someDayClue: '2026-09-27' } };
    expect(migrateSave({ ...SAVE, mystery: later })?.mystery).toEqual(later);
  });
});
