import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { DECOR, EGG_SPOTS } from '../../src/data/holidays';
import { SPOTS, TOWN } from '../../src/data/maps';
import { PRESENT_AGAIN, PRESENTS, PRESENTS_AT } from '../../src/data/presents';
import { DEFAULT_LOOK } from '../../src/data/outfits';
import { VILLAGER_IDS } from '../../src/data/villagers';
import { migrateSave } from '../../src/persistence/migrations';
import { FakeClock } from '../../src/systems/clock';
import { parseMap, walkable } from '../../src/systems/grid';
import { christmasOf, presentsOn } from '../../src/systems/presents';
import { fromSave, World } from '../../src/world/World';
import { harness, type Harness } from './harness';

const her = { closet: { look: { ...DEFAULT_LOOK, name: 'Em' } } };
const CHRISTMAS = new Date(2026, 11, 25, 10);

function at(date: Date, options = {}): Harness {
  const h = harness(undefined, { ...her, ...options });
  h.clock.set(date);
  h.tick(2);
  return h;
}

const heap = (h: Harness) => h.world.townZone.propAt(PRESENTS_AT.tx, PRESENTS_AT.ty)?.id;

describe('the presents under the tree (1.8)', () => {
  it('are one from every neighbour, Cody last, each with a tag of its own', () => {
    expect(PRESENTS.map((p) => p.from).sort()).toEqual([...VILLAGER_IDS].sort());
    expect(PRESENTS.at(-1)!.from).toBe('cody');
    expect(new Set(PRESENTS.map((p) => p.tag)).size).toBe(PRESENTS.length);
  });

  it('stand on open ground beside the tree, clear of every spot anyone keeps', () => {
    const map = parseMap(TOWN);
    const { tx, ty } = PRESENTS_AT;
    expect(walkable(map, tx, ty)).toBe(true);
    const tree = DECOR.christmas.pieces[0]!;
    expect(Math.max(Math.abs(tree.tx - tx), Math.abs(tree.ty - ty))).toBe(1);
    const kept = [
      ...Object.values(SPOTS.town),
      ...EGG_SPOTS,
      ...map.snackSpots,
      ...(TOWN.digSpots ?? []),
      ...(TOWN.peddlerSpots ?? []),
      map.spawn,
    ];
    expect(kept.filter((t) => t.tx === tx && t.ty === ty)).toEqual([]);
  });

  it('belong to the Christmas before, through January, and no other day', () => {
    expect(christmasOf('2026-12-24')).toBeNull();
    expect(christmasOf('2026-12-25')).toBe(2026);
    expect(christmasOf('2027-01-31')).toBe(2026);
    expect(christmasOf('2027-02-01')).toBeNull();
    expect(presentsOn({ year: 2026, opened: 13 }, '2027-01-02')).toEqual({
      year: 2026,
      opened: 13,
    });
    expect(presentsOn({ year: 2026, opened: 4 }, '2027-12-25')).toEqual({ year: 2027, opened: 0 });
  });

  it('come on Christmas morning, solid, and open one at a time as she walks up', () => {
    const h = at(new Date(2026, 11, 24, 12));
    expect(heap(h)).toBeUndefined();
    expect(h.world.unwrapping.open()).toBeNull();
    h.clock.set(CHRISTMAS);
    h.tick(2);
    expect(heap(h)).toBe('presentHeap');
    expect(h.world.canWalk(PRESENTS_AT.tx, PRESENTS_AT.ty)).toBe(false);
    expect(h.world.tapTile(PRESENTS_AT.tx, PRESENTS_AT.ty)).toBe(true);
    const events = h.until(() => !h.world.player.moving && !h.world.target, 'reaching the heap');
    expect(events).toContainEqual(expect.objectContaining({ kind: 'arrived', at: 'presentHeap' }));
    // Nothing opens itself.
    expect(h.world.unwrapping.view()).toMatchObject({ left: 13, next: { from: 'rufus' } });
    const first = h.world.unwrapping.open()!;
    expect(first).toMatchObject({ from: 'rufus', gift: { outfit: 'santaHat' }, left: 12 });
    expect(first.tag).toContain('Em');
    expect(h.world.wardrobe.owned).toContain('santaHat');
    expect(h.tick(1)).toContainEqual(expect.objectContaining({ kind: 'unwrapped', left: 12 }));
  });

  it('put every gift where it belongs, and the heap goes with the last', () => {
    const h = at(CHRISTMAS);
    while (h.world.unwrapping.open());
    const stored = h.world.home.stored.map((s) => s.id);
    for (const { gift } of PRESENTS) {
      if ('furniture' in gift) expect(stored, gift.furniture).toContain(gift.furniture);
      if ('item' in gift) expect(h.world.bag.count(gift.item), gift.item).toBeGreaterThan(0);
    }
    expect(heap(h)).toBeUndefined();
    h.clock.set(new Date(2026, 11, 26, 10));
    h.tick(2);
    expect(heap(h)).toBeUndefined();
  });

  it('wait, half opened, through a save and long after the tree is down', () => {
    const h = at(CHRISTMAS);
    h.world.unwrapping.open();
    h.world.unwrapping.open();
    const saved = h.world.save();
    expect(saved.presents).toEqual({ year: 2026, opened: 2 });
    const later = at(new Date(2027, 2, 10, 10), { presents: saved.presents });
    expect(heap(later)).toBe('presentHeap');
    expect(later.world.unwrapping.view().left).toBe(11);
  });

  it('come again next Christmas, a treat in place of the hat she has', () => {
    const h = at(CHRISTMAS);
    while (h.world.unwrapping.open());
    h.clock.set(new Date(2027, 11, 25, 10));
    h.tick(2);
    expect(h.world.unwrapping.open()).toMatchObject({ gift: { item: PRESENT_AGAIN }, left: 12 });
  });

  it('never come to a town begun after January', () => {
    expect(heap(at(new Date(2027, 1, 3, 10)))).toBeUndefined();
  });

  it("come to 1.7's town, opened on Christmas morning by this build", () => {
    const file = join(
      dirname(fileURLToPath(import.meta.url)),
      '../persistence/fixtures/lived-in-v60.json',
    );
    const save = migrateSave(JSON.parse(readFileSync(file, 'utf8')));
    const world = new World({ clock: new FakeClock(CHRISTMAS), ...fromSave(save) });
    world.update(16);
    expect(world.unwrapping.view().left).toBe(PRESENTS.length);
    // Her button from Wes's day is still pinned, in the words it has now.
    expect(world.casebook.foundOn('button')).toBe('2026-09-19');
  });
});
