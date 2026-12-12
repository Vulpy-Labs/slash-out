import { MapBuilder } from '@/builders';
import { ENTITY_TYPES, SWORD } from '@/config/constants';
import { EntityManager } from '@/managers';
import { MatchConfig } from '@/ecs/components';
import {
  AnimationSystem,
  CollisionSystem,
  InputSystem,
  KeymapSystem,
  MovementSystem,
  VelocitySystem,
  StateSystem,
  WeaponSystem,
} from '@/ecs/systems';

import { GlobalEntityMap } from './type.i';

export class MatchScene extends Phaser.Scene {
  private matchConfig: MatchConfig;

  private entities: GlobalEntityMap = new Map();

  private entityManager: EntityManager;

  private mapBuilder: MapBuilder;
  private spawnPoints: { x: number; y: number }[] = [];

  private keymapSystem: KeymapSystem;
  private inputSystem: InputSystem;
  private stateSystem: StateSystem;
  private weaponSystem: WeaponSystem;
  private collisionSystem: CollisionSystem;
  private movementSystem: MovementSystem;
  private velocitySystem: VelocitySystem;
  private animationSystem: AnimationSystem;

  constructor() {
    super('MatchScene');
  }

  init(data: MatchConfig) {
    this.matchConfig = data;

    this.initializeInstances();
    this.initializeEntities();
  }

  initializeInstances() {
    this.initializeSystems();
    this.initializeBuilders();
    this.initializeManagers();
  }

  initializeSystems() {
    this.keymapSystem = new KeymapSystem({ scene: this });
    this.inputSystem = new InputSystem();
    this.movementSystem = new MovementSystem();
    this.velocitySystem = new VelocitySystem({ scene: this });
    this.stateSystem = new StateSystem();
    this.weaponSystem = new WeaponSystem();
    this.collisionSystem = new CollisionSystem();
    this.animationSystem = new AnimationSystem({ scene: this });
  }

  initializeBuilders() {
    this.mapBuilder = new MapBuilder({ scene: this, mapName: this.matchConfig.mapName });
  }

  initializeManagers() {
    this.entityManager = new EntityManager({ scene: this });
  }

  initializeEntities() {
    this.entities = this.entityManager.getAll();
  }

  preload() {
    this.mapBuilder.load();
    this.loadEntities();
  }

  create() {
    this.createMap();
    this.createPlayers();
    this.createKeyboardInputs();
    this.createAnimations();
    this.createCollisionListeners();
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      this.entityManager.clear();
    });
  }

  loadEntities() {
    this.matchConfig.players.characters.forEach(character => {
      this.entityManager.load({
        entityType: ENTITY_TYPES.PLAYER,
        payload: { character },
      });
    });

    this.entityManager.load({ entityType: ENTITY_TYPES.SWORD });
    this.entityManager.load({ entityType: ENTITY_TYPES.GUN });
  }

  createMap() {
    const { spawnPoints } = this.mapBuilder.build();
    this.spawnPoints = spawnPoints;
  }

  createPlayers() {
    this.matchConfig.players.characters.forEach((character, index) => {
      const player = this.entityManager.create({
        entityType: ENTITY_TYPES.PLAYER,
        payload: {
          character,
          spawnPoint: this.spawnPoints[index],
        },
      });

      const weaponX = player.sprite.x + SWORD.CONFIG.OFFSET;
      const weaponY = player.sprite.y;

      this.entityManager.create({
        entityType: ENTITY_TYPES.SWORD,
        payload: {
          x: weaponX,
          y: weaponY,
          ownerEntityId: player.entityId,
        },
      });

      this.entityManager.create({
        entityType: ENTITY_TYPES.GUN,
        payload: {
          x: weaponX,
          y: weaponY,
          ownerEntityId: player.entityId,
        },
      });
    });
  }

  createKeyboardInputs() {
    this.keymapSystem.createPhaserListeners({ entities: this.entities });
  }

  createAnimations() {
    this.animationSystem.create({ entities: this.entities });
  }

  createCollisionListeners() {
    this.collisionSystem.createMatterListeners({ scene: this, entities: this.entities });
  }

  update() {
    this.inputSystem.update({ entities: this.entities });
    this.movementSystem.update({ entities: this.entities });
    this.velocitySystem.update({ entities: this.entities });
    this.stateSystem.update({ entities: this.entities });
    this.weaponSystem.update({ entities: this.entities });
    this.animationSystem.update({ entities: this.entities });
  }
}
