import { MatchConfigCharacter } from '@/ecs/components';

type PlayerBuilderProp = {
  scene: Phaser.Scene;
};

type PlayerBuilderLoadProp = {
  character: MatchConfigCharacter;
};

type PlayerBuilderPayloadProp = {
  character: MatchConfigCharacter;
  spawnPoint?: { x: number; y: number };
};

type CreatePlayerSpriteProp = {
  character: MatchConfigCharacter;
  frame?: string | number;
  options?: Phaser.Types.Physics.Matter.MatterBodyConfig;
  spawnPoint?: { x: number; y: number };
};

type MountPlayerEntityProp = {
  character: MatchConfigCharacter;
  sprite: Phaser.Physics.Matter.Sprite;
};

export type {
  PlayerBuilderProp,
  PlayerBuilderLoadProp,
  MountPlayerEntityProp,
  CreatePlayerSpriteProp,
  PlayerBuilderPayloadProp,
};
