import { ENTITY_TYPES, EntityTypes } from '@/config/constants';
import {
  GunCollisionHandler,
  ICollisionSystemHandler,
  PlayerCollisionHandler,
  SwordCollisionHandler,
} from './handlers';
import { CollisionSystemCreateProp } from './types.p';

class CollisionSystem {
  private readonly handlers: Map<EntityTypes, ICollisionSystemHandler>;

  constructor() {
    this.handlers = new Map<EntityTypes, ICollisionSystemHandler>([
      [ENTITY_TYPES.PLAYER, new PlayerCollisionHandler()],
      [ENTITY_TYPES.SWORD, new SwordCollisionHandler()],
      [ENTITY_TYPES.GUN, new GunCollisionHandler()],
    ]);
  }

  registerHandler({
    entityType,
    handler,
  }: {
    entityType: EntityTypes;
    handler: ICollisionSystemHandler;
  }): void {
    this.handlers.set(entityType, handler);
  }

  createMatterListeners({ scene, entities }: CollisionSystemCreateProp): void {
    const handleCollision = (event: {
      pairs: Array<{
        bodyA: MatterJS.BodyType;
        bodyB: MatterJS.BodyType;
        collision?: { normal?: { x: number; y: number } };
      }>;
    }) => {
      event.pairs.forEach(pair => {
        const { bodyA, bodyB } = pair;

        const entityA = bodyA.label ? entities.get(bodyA.label) : undefined;
        const entityB = bodyB.label ? entities.get(bodyB.label) : undefined;

        if (!entityA && !entityB) return;

        if (entityA && !entityB) {
          this.handlers.get(entityA.entityType)?.handleEnvironmentCollision?.({
            affected: entityA,
            normal: pair.collision?.normal,
          });
          return;
        }

        if (entityB && !entityA) {
          this.handlers.get(entityB.entityType)?.handleEnvironmentCollision?.({
            affected: entityB,
            normal: pair.collision?.normal,
          });
          return;
        }

        if (!entityA || !entityB) return;

        const stateA = entityA.state?.current;
        const stateB = entityB.state?.current;

        this.handlers.get(entityA.entityType)?.handle({
          affected: entityA,
          collider: entityB,
          colliderState: stateB,
          entities,
        });

        this.handlers.get(entityB.entityType)?.handle({
          affected: entityB,
          collider: entityA,
          colliderState: stateA,
          entities,
        });
      });
    };

    scene.matter.world.on('collisionstart', handleCollision);
  }
}

export { CollisionSystem };
