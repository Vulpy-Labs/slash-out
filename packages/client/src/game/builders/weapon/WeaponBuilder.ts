import { ENTITY_TYPES } from '@/config/constants';
import { GlobalEntity } from '@/ecs/entities';
import {
  WeaponBuilderProp,
  WeaponBuilderLoadProp,
  WeaponBuilderBuildProp,
  WeaponEntityTypes,
} from './types.p';
import { IWeaponHandler, SwordWeaponHandler, GunWeaponHandler } from './handlers';

class WeaponBuilder {
  private readonly scene: Phaser.Scene;
  private readonly handlers: Map<WeaponEntityTypes, IWeaponHandler>;

  constructor({ scene }: WeaponBuilderProp) {
    this.scene = scene;

    this.handlers = new Map<WeaponEntityTypes, IWeaponHandler>([
      [ENTITY_TYPES.SWORD, new SwordWeaponHandler()],
      [ENTITY_TYPES.GUN, new GunWeaponHandler()],
    ]);
  }

  load({ entityType }: WeaponBuilderLoadProp): void {
    const handler = this.handlers.get(entityType);

    if (!handler) {
      throw new Error(`No weapon builder handler found for entity type: ${entityType}`);
    }

    handler.load({ scene: this.scene });
  }

  build({ x, y, ownerEntityId, entityType }: WeaponBuilderBuildProp): GlobalEntity {
    const handler = this.handlers.get(entityType);

    if (!handler) {
      throw new Error(`No weapon builder handler found for entity type: ${entityType}`);
    }

    return handler.build({ scene: this.scene, x, y, ownerEntityId });
  }
}

export { WeaponBuilder };
