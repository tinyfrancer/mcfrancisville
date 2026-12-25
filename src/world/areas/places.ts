import { INTERIOR_IDS } from '../../data/interiors';
import { TOWN } from '../../data/maps';
import type { FurnitureId, MapZoneId, ZoneId } from '../../types/ids';
import { Decorations } from '../zones/Decorations';
import { Heap } from '../zones/Heap';
import { HomeZone } from '../zones/HomeZone';
import { Lots } from '../zones/Lots';
import { MapZone } from '../zones/MapZone';
import { Mounds } from '../zones/Mounds';
import { Piles } from '../zones/Piles';
import { RoomZone } from '../zones/RoomZone';
import { Sites } from '../zones/Sites';
import { Stalls } from '../zones/Stalls';
import { Zones } from '../zones/Zones';
import type { Shared } from './shared';

/** The places she can be, and what stands in town only on some days. */
export interface Places {
  stalls: Stalls;
  townZone: MapZone;
  homeZone: HomeZone;
  zones: Zones;
}

/** `isOpen` is read through travel, made after the places; until then every gate is open. */
export function places(s: Shared, isOpen: (zone: ZoneId) => boolean): Places {
  const { ctx, home } = s;
  const now = () => ctx.clock.now();
  const stalls = new Stalls(ctx.clock, s.map);
  const lotsIn = (zone: MapZoneId) => new Lots(zone);
  const hers = (piece: FurnitureId) =>
    home.rooms.everyPiece.some((p) => p.id === piece) ||
    home.stored.some((st) => st.id === piece) ||
    s.yard.placed.some((p) => p.id === piece);
  // The square's holiday pieces stand in the town's own map, not a test's small one; and so do
  // the town's projects (V1's R4).
  const real = (s.options.map ?? TOWN) === TOWN;
  const townZone = new MapZone(
    'town',
    s.map,
    stalls,
    isOpen,
    lotsIn('town'),
    real ? new Decorations(now, hers) : null,
    () => s.farm.rows,
    s.yard,
    new Mounds('town', s.map.digSpots, ctx.clock),
    real ? new Sites(s.works, 'town') : null,
    new Piles('town', s.map, ctx.clock),
    real ? new Heap(s.presents) : null,
  );
  const homeZone = new HomeZone(home);
  const zones = new Zones(
    homeZone,
    [
      townZone,
      ...s.beyond.map(({ id, map }) => {
        // What's set out for a happening at the fairground's stage (0.2's M3).
        const set = id === 'fairground' ? new Decorations(now, hers, id) : null;
        const mounds = new Mounds(id, map.digSpots, ctx.clock);
        const sites = new Sites(s.works, id);
        const rows = () => s.farm.rows;
        const piles = new Piles(id, map, ctx.clock);
        return new MapZone(
          id,
          map,
          null,
          isOpen,
          lotsIn(id),
          set,
          rows,
          null,
          mounds,
          sites,
          piles,
        );
      }),
    ],
    // Gerald stands in the museum once every fossil is on show (1.6's X6).
    INTERIOR_IDS.map((id) => new RoomZone(id, () => s.cabinet.assembled)),
  );
  return { stalls, townZone, homeZone, zones };
}
