import {
  CHARACTERS_SPRITES_MODEL,
  DEPTH,
  ENTITY_TYPES,
  PLAYER_DIMENSIONS,
} from '@/config/constants';

import {
  defaultInput,
  defaultKeymap,
  defaultMovement,
  defaultPlayerAnimation,
  defaultState,
} from '@/utils/factories/ecs/components';

import { PlayerEntity } from '@/ecs/entities';
import { IEntityBuilder } from '../types.i';
import {
  PlayerBuilderProp,
  PlayerBuilderLoadProp,
  MountPlayerEntityProp,
  CreatePlayerSpriteProp,
  PlayerBuilderPayloadProp,
} from './types.p';

class PlayerBuilder implements IEntityBuilder<
  PlayerBuilderLoadProp,
  PlayerBuilderPayloadProp,
  PlayerEntity
> {
  private readonly scene: Phaser.Scene;

  private readonly loadingSpritesKeys: Set<string> = new Set();
  private readonly baseCharacterSpritesPath = 'assets/sprites/characters';

  // ! Remove after the implementation of the respawn system
  private readonly tempSpawnPoints = {
    x: 100,
    y: 100,
  };

  constructor({ scene }: PlayerBuilderProp) {
    this.scene = scene;
  }

  load({ character }: PlayerBuilderLoadProp): void {
    this.loadCharacterSprites({ character });
  }

  build({ character, spawnPoint }: PlayerBuilderPayloadProp): PlayerEntity {
    return this.createPlayer({ character, spawnPoint });
  }

  private loadCharacterSprites({ character }: PlayerBuilderLoadProp): void {
    const characterSprites = CHARACTERS_SPRITES_MODEL[character.name];

    if (!characterSprites) {
      throw new Error(`Sprite model not found for character: ${character.name}`);
    }

    characterSprites.forEach(({ spriteName }) => {
      const key = `${character.name}_${spriteName}_${character.skin}`;
      const url = `${this.baseCharacterSpritesPath}/${character.name}/${character.skin}/${spriteName}.png`;

      if (this.scene.textures.exists(key)) return;
      if (this.loadingSpritesKeys.has(key)) return;

      this.loadingSpritesKeys.add(key);

      this.scene.load.once(`filecomplete-spritesheet-${key}`, () => {
        this.loadingSpritesKeys.delete(key);
      });

      this.scene.load.spritesheet(key, url, {
        frameWidth: PLAYER_DIMENSIONS.WIDTH,
        frameHeight: PLAYER_DIMENSIONS.HEIGHT,
      });
    });
  }

  private createPlayer({ character, spawnPoint }: PlayerBuilderPayloadProp): PlayerEntity {
    const playerSprite = this.createPlayerSprite({
      character,
      spawnPoint,
      options: { friction: 0 },
    });

    return this.mountPlayerEntity({
      character,
      sprite: playerSprite,
    });
  }

  private createPlayerSprite({ character, frame, options, spawnPoint }: CreatePlayerSpriteProp) {
    const initialSprite = `${character.name}_spr_idle_${character.skin}`;
    const x = spawnPoint?.x ?? this.tempSpawnPoints.x;
    const y = spawnPoint?.y ?? this.tempSpawnPoints.y;
    const sprite = this.scene.matter.add.sprite(x, y, initialSprite, frame, options);

    sprite.setFixedRotation();
    sprite.setDepth(DEPTH.ENTITIES);

    return sprite;
  }

  private mountPlayerEntity({ character, sprite }: MountPlayerEntityProp): PlayerEntity {
    return {
      entityId: `player_${character.playerRef}`,
      entityType: ENTITY_TYPES.PLAYER,
      sprite,
      character: {
        name: character.name,
        skin: character.skin,
      },
      input: defaultInput(),
      state: defaultState(),
      animation: defaultPlayerAnimation({ character }),
      movement: defaultMovement({ entityType: ENTITY_TYPES.PLAYER }),
      keymap: defaultKeymap({ player: character.playerRef }),
    };
  }
}

export { PlayerBuilder };
