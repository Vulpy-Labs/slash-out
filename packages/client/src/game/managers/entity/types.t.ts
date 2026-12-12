import {
  IEntityBuilder,
  PlayerBuilderLoadProp,
  PlayerBuilderPayloadProp,
  WeaponBuildPayloadProp,
} from '@/builders';
import { ENTITY_TYPES, EntityTypes } from '@/config/constants';
import { GlobalEntity, PlayerEntity } from '@/ecs/entities';

type EntityLoadPayloadMap = {
  [ENTITY_TYPES.PLAYER]: PlayerBuilderLoadProp;
  [ENTITY_TYPES.SWORD]: void;
  [ENTITY_TYPES.GUN]: void;
};

type EntityCreatePayloadMap = {
  [ENTITY_TYPES.PLAYER]: PlayerBuilderPayloadProp;
  [ENTITY_TYPES.SWORD]: WeaponBuildPayloadProp;
  [ENTITY_TYPES.GUN]: WeaponBuildPayloadProp;
};

type EntityTypeMap = {
  [ENTITY_TYPES.PLAYER]: PlayerEntity;
  [ENTITY_TYPES.SWORD]: GlobalEntity;
  [ENTITY_TYPES.GUN]: GlobalEntity;
};

type EntityBuilderMap = {
  [K in EntityTypes]: IEntityBuilder<
    EntityLoadPayloadMap[K],
    EntityCreatePayloadMap[K],
    EntityTypeMap[K]
  >;
};

export type { EntityLoadPayloadMap, EntityCreatePayloadMap, EntityTypeMap, EntityBuilderMap };
