import { ENTITY_TYPES } from '@/config/constants';

type WeaponEntityTypes = typeof ENTITY_TYPES.SWORD | typeof ENTITY_TYPES.GUN;

type WeaponBuilderProp = {
  scene: Phaser.Scene;
};

type WeaponBuilderLoadProp = {
  entityType: WeaponEntityTypes;
};

type WeaponBuildPayloadProp = {
  x: number;
  y: number;
  ownerEntityId: string;
};

type WeaponBuilderBuildProp = WeaponBuildPayloadProp & {
  entityType: WeaponEntityTypes;
};

export type {
  WeaponBuilderProp,
  WeaponBuilderLoadProp,
  WeaponBuildPayloadProp,
  WeaponBuilderBuildProp,
  WeaponEntityTypes,
};
