import { PlayerBuilder, WeaponBuilder } from '@/builders';
import { ENTITY_TYPES, EntityTypes } from '@/config/constants';
import { GlobalEntity } from '@/ecs/entities';
import { GlobalEntityMap } from '@/scenes/game';
import {
  CreateEntityProp,
  DeleteEntityProp,
  EntityManagerProp,
  GenerateFallbackIdProp,
  GetBuilderProp,
  GetEntitiesByTypeProp,
  GetEntityProp,
  LoadEntityProp,
  RegisterEntityProp,
} from './types.p';
import { EntityBuilderMap, EntityLoadPayloadMap, EntityTypeMap } from './types.t';

class EntityManager {
  private readonly scene: Phaser.Scene;
  private readonly entities: GlobalEntityMap = new Map();
  private readonly builders: EntityBuilderMap;
  private fallbackIdCounter = 0;

  constructor({ scene }: EntityManagerProp) {
    this.scene = scene;
    this.builders = this.createDefaultBuilders();
  }

  load<T extends EntityTypes>(props: LoadEntityProp<T>): void {
    const builder = this.getBuilder({ entityType: props.entityType });
    builder.load(props.payload as EntityLoadPayloadMap[T]);
  }

  create<T extends EntityTypes>({ entityType, payload }: CreateEntityProp<T>): EntityTypeMap[T] {
    const builder = this.getBuilder({ entityType });
    const entity = builder.build(payload);

    return this.registerEntity({ entity });
  }

  get({ id }: GetEntityProp): GlobalEntity | undefined {
    return this.entities.get(id);
  }

  getAll(): GlobalEntityMap {
    return this.entities;
  }

  getByType<T extends EntityTypes>({ entityType }: GetEntitiesByTypeProp<T>): EntityTypeMap[T][] {
    const matchingEntities: EntityTypeMap[T][] = [];

    for (const entity of this.entities.values()) {
      if (entity.entityType === entityType) {
        matchingEntities.push(entity as EntityTypeMap[T]);
      }
    }

    return matchingEntities;
  }

  deleteById({ id }: DeleteEntityProp): void {
    const entity = this.entities.get(id);

    if (!entity) {
      console.warn(`Entity with id ${id} not found to delete.`);
      return;
    }

    const childIds: string[] = [];

    for (const [childId, childEntity] of this.entities.entries()) {
      if (childEntity.ownerEntityId === id && childId !== id) {
        childIds.push(childId);
      }
    }

    this.entities.delete(id);

    if (entity.sprite) {
      entity.sprite.destroy();
    }

    for (const childId of childIds) {
      this.deleteById({ id: childId });
    }
  }

  clear(): void {
    for (const entity of this.entities.values()) {
      if (entity.sprite) {
        entity.sprite.destroy();
      }
    }

    this.entities.clear();
    this.fallbackIdCounter = 0;
  }

  private createDefaultBuilders(): EntityBuilderMap {
    const weaponBuilder = new WeaponBuilder({ scene: this.scene });

    return {
      [ENTITY_TYPES.PLAYER]: new PlayerBuilder({ scene: this.scene }),
      [ENTITY_TYPES.SWORD]: {
        load: () => weaponBuilder.load({ entityType: ENTITY_TYPES.SWORD }),
        build: payload => weaponBuilder.build({ ...payload, entityType: ENTITY_TYPES.SWORD }),
      },
      [ENTITY_TYPES.GUN]: {
        load: () => weaponBuilder.load({ entityType: ENTITY_TYPES.GUN }),
        build: payload => weaponBuilder.build({ ...payload, entityType: ENTITY_TYPES.GUN }),
      },
    };
  }

  private getBuilder<T extends EntityTypes>({
    entityType,
  }: GetBuilderProp<T>): EntityBuilderMap[T] {
    const builder = this.builders[entityType];

    if (!builder) {
      throw new Error(`No entity builder registered for entity type: ${entityType}`);
    }

    return builder;
  }

  private generateFallbackId({ entityType }: GenerateFallbackIdProp): string {
    const prefix = entityType.toLowerCase();
    let candidate = `${prefix}_${++this.fallbackIdCounter}`;

    while (this.entities.has(candidate)) {
      candidate = `${prefix}_${++this.fallbackIdCounter}`;
    }

    return candidate;
  }

  private registerEntity<T extends GlobalEntity>({ entity }: RegisterEntityProp<T>): T {
    if (!entity.entityId) {
      entity.entityId = this.generateFallbackId({ entityType: entity.entityType });
    }

    if (this.entities.has(entity.entityId)) {
      entity.sprite?.destroy();
      throw new Error(`Entity with id "${entity.entityId}" already exists.`);
    }

    if (entity.sprite?.body) {
      (entity.sprite.body as MatterJS.BodyType).label = entity.entityId;
    }

    this.entities.set(entity.entityId, entity);

    return entity;
  }
}

export { EntityManager };
