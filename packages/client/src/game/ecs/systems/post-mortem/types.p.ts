import { CHARACTER_STATE } from '@/config/constants';
import { GlobalEntity } from '@/ecs/entities';
import { GlobalEntityMap } from '@/scenes/game';

type DeathState = typeof CHARACTER_STATE.DEAD | typeof CHARACTER_STATE.DEAD_NO_HEAD;

type PostMortemSnapshot = {
  deathState: DeathState;
  x: number;
  y: number;
  flipX: boolean;
};

type PostMortemSystemProp = {
  scene: Phaser.Scene;
};

type PostMortemSystemUpdateProp = {
  entities: GlobalEntityMap;
};

type PostMortemHandlerProp = {
  scene: Phaser.Scene;
};

type PostMortemEventProp = {
  entity: GlobalEntity;
  snapshot: PostMortemSnapshot;
  entities: GlobalEntityMap;
};

type ResolveDeathStateProp = {
  state?: string;
};

type BuildSnapshotProp = {
  entity: GlobalEntity;
  deathState: DeathState;
};

type ResolveCorpseTextureProp = {
  entity: GlobalEntity;
  deathState: DeathState;
};

export type {
  DeathState,
  PostMortemSnapshot,
  PostMortemSystemProp,
  PostMortemSystemUpdateProp,
  PostMortemHandlerProp,
  PostMortemEventProp,
  ResolveDeathStateProp,
  BuildSnapshotProp,
  ResolveCorpseTextureProp,
};
