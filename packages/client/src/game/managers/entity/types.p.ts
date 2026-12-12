import { EntityTypes } from '@/config/constants';
import { GlobalEntity } from '@/ecs/entities';
import { EntityBuilderMap, EntityCreatePayloadMap, EntityLoadPayloadMap } from './types.t';

type EntityManagerProp = {
  scene: Phaser.Scene;
  builders?: Partial<EntityBuilderMap>;
};

type LoadEntityProp<T extends EntityTypes> = EntityLoadPayloadMap[T] extends void
  ? { entityType: T; payload?: undefined }
  : { entityType: T; payload: EntityLoadPayloadMap[T] };

type CreateEntityProp<T extends EntityTypes> = {
  entityType: T;
  payload: EntityCreatePayloadMap[T];
};

type GetEntityProp = {
  id: string;
};

type GetEntitiesByTypeProp = {
  entityType: EntityTypes;
};

type DeleteEntityProp = {
  id: string;
};

type RegisterEntityProp<T extends GlobalEntity = GlobalEntity> = {
  entity: T;
};

type GetBuilderProp<T extends EntityTypes> = {
  entityType: T;
};

type GenerateFallbackIdProp = {
  entityType: EntityTypes;
};

export type {
  EntityManagerProp,
  LoadEntityProp,
  CreateEntityProp,
  GetEntityProp,
  GetEntitiesByTypeProp,
  DeleteEntityProp,
  RegisterEntityProp,
  GetBuilderProp,
  GenerateFallbackIdProp,
};
