import {
  CHARACTERS_SPRITES_MODEL,
  COLLISION_CATEGORY,
  DEPTH,
  ENTITY_TYPES,
  PLAYER_DIMENSIONS,
} from '@/config/constants';

import {
  defaultInput,
  defaultKeymap,
  defaultLife,
  defaultMovement,
  defaultPlayerAnimation,
  defaultState,
} from '@/utils/factories/ecs/components';

import { PlayerEntity } from '@/ecs/entities';
import {
  PlayerBuilderProp,
  MountPlayerEntityProp,
  CreatePlayerSpriteProp,
  OnEntityCreatedCallback,
  PlayerBuilderPayloadProp,
} from './types.p';

class PlayerBuilder {
  private readonly scene: Phaser.Scene;
  private readonly onEntityCreated: OnEntityCreatedCallback;

  private readonly loadingSpritesKeys: Set<string> = new Set();
  private readonly baseCharacterSpritesPath = 'assets/sprites/characters';

  // ! Remove after the implementation of the respawn system
  private readonly tempSpawnPoints = {
    x: 100,
    y: 100,
  };

  constructor({ scene, onEntityCreated }: PlayerBuilderProp) {
    this.scene = scene;
    this.onEntityCreated = onEntityCreated;
  }

  load({ character }: PlayerBuilderPayloadProp) {
    this.loadCharacterSprites({ character });
  }

  build({ character, spawnPoint, initialLives }: PlayerBuilderPayloadProp) {
    this.createPlayer({ character, spawnPoint, initialLives });
  }

  private loadCharacterSprites({ character }: PlayerBuilderPayloadProp) {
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

  private createPlayer({ character, spawnPoint, initialLives }: PlayerBuilderPayloadProp) {
    const playerSprite = this.createPlayerSprite({
      character,
      spawnPoint,
      options: { friction: 0 },
    });
    const playerEntity = this.mountPlayerEntity({
      character,
      sprite: playerSprite,
      initialLives,
    });

    this.onEntityCreated(playerEntity);
  }

  private createPlayerSprite({ character, frame, options, spawnPoint }: CreatePlayerSpriteProp) {
    const initialSprite = `${character.name}_spr_idle_${character.skin}`;
    const x = spawnPoint?.x ?? this.tempSpawnPoints.x;
    const y = spawnPoint?.y ?? this.tempSpawnPoints.y;
    const sprite = this.scene.matter.add.sprite(x, y, initialSprite, frame, options);

    sprite.setFixedRotation();
    sprite.setDepth(DEPTH.ENTITIES);
    sprite.setCollidesWith(COLLISION_CATEGORY.WORLD);

    return sprite;
  }

  private mountPlayerEntity({
    character,
    sprite,
    initialLives,
  }: MountPlayerEntityProp): PlayerEntity {
    return {
      entityId: '', // This will be set by the EntityManager when registering the entity
      entityType: ENTITY_TYPES.PLAYER,
      sprite,
      character: {
        name: character.name,
        skin: character.skin,
      },
      input: defaultInput(),
      state: defaultState(),
      life: defaultLife({ initialLives }),
      animation: defaultPlayerAnimation({ character }),
      movement: defaultMovement({ entityType: ENTITY_TYPES.PLAYER }),
      keymap: defaultKeymap({ player: character.playerRef }),
    };
  }
}

export { PlayerBuilder };
