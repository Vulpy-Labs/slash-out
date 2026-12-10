import { GlobalEntityMap } from '@/scenes/game';

type LifeHudProp = {
  scene: Phaser.Scene;
};

type LifeHudPayloadProp = {
  entities: GlobalEntityMap;
};

type PlayerHudAlign = 'left' | 'right';

type PlayerLifeHudEntry = {
  align: PlayerHudAlign;
  icons: Phaser.GameObjects.Image[];
  lastRenderedLives: number;
};

export type { LifeHudProp, LifeHudPayloadProp, PlayerHudAlign, PlayerLifeHudEntry };
