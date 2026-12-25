import type { PresentsApi } from '../../hud/PresentsSheet';
import { OUTFITS } from '../../data/outfits';
import { drawWornDetail } from '../../render/doll';
import { drawFurnitureIcon, drawSurfaceIcon } from '../../render/furniture';
import { drawItemIcon } from '../../render/items';
import { drawAccessoryIcon } from '../../render/pets';
import { drawParcel } from '../../render/presents';
import { drawRecipeIcon } from '../../render/recipes';
import { wear } from '../../systems/wardrobe';
import type { ApiWiring, SheetApis } from './shared';

/** The presents under the square's tree (1.8); each one's moment is played from the loop's. */
export function presentsApis({ world, changed }: ApiWiring): Pick<SheetApis, 'presents'> {
  const presents: PresentsApi = {
    view: () => world.unwrapping.view(),
    open() {
      changed();
      return world.unwrapping.open();
    },
    parcel: drawParcel,
    icon: drawItemIcon,
    pieceIcon: drawFurnitureIcon,
    recipeIcon: drawRecipeIcon,
    surfaceIcon: drawSurfaceIcon,
    accessoryIcon: drawAccessoryIcon,
    tryOn(canvas, outfit) {
      const owned = [...world.wardrobe.owned, outfit];
      drawWornDetail(canvas, wear(world.wardrobe.look, outfit, owned), OUTFITS[outfit].slot);
    },
  };
  return { presents };
}
