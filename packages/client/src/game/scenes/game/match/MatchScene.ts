import { MapBuilder } from '@/builders';
import { EntityManager } from '@/managers';
import { MatchConfig } from '@/ecs/components';
import { LifeHud } from '@/scenes/ui/hud';
import {
  AnimationSystem,
  CollisionSystem,
  InputSystem,
  KeymapSystem,
  LifeSystem,
  MovementSystem,
  PostMortemSystem,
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
  private lifeSystem: LifeSystem;
  private postMortemSystem: PostMortemSystem;
  private weaponSystem: WeaponSystem;
  private collisionSystem: CollisionSystem;
  private movementSystem: MovementSystem;
  private velocitySystem: VelocitySystem;
  private animationSystem: AnimationSystem;
  private lifeHud: LifeHud;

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
    this.initializeHud();
  }

  initializeSystems() {
    this.keymapSystem = new KeymapSystem({ scene: this });
    this.inputSystem = new InputSystem();
    this.movementSystem = new MovementSystem();
    this.velocitySystem = new VelocitySystem({ scene: this });
    this.stateSystem = new StateSystem();
    this.lifeSystem = new LifeSystem();
    this.postMortemSystem = new PostMortemSystem({ scene: this });
    this.weaponSystem = new WeaponSystem();
    this.collisionSystem = new CollisionSystem();
    this.animationSystem = new AnimationSystem({ scene: this });
  }

  initializeBuilders() {
    this.mapBuilder = new MapBuilder({ scene: this, mapName: this.matchConfig.mapName });
  }

  initializeManagers() {
    this.entityManager = new EntityManager({
      scene: this,
      matchConfig: this.matchConfig,
    });
  }

  initializeHud() {
    this.lifeHud = new LifeHud({ scene: this });
  }

  initializeEntities() {
    this.entities = this.entityManager.getAll();
  }

  preload() {
    this.mapBuilder.load();
    this.entityManager.load();
    this.lifeHud.load();
  }

  create() {
    this.createMap();
    this.createPlayers();
    this.createHud();
    this.createKeyboardInputs();
    this.createAnimations();
    this.createCollisionListeners();
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      this.postMortemSystem.destroy();
    });
  }

  createMap() {
    const { spawnPoints } = this.mapBuilder.build();
    this.spawnPoints = spawnPoints;
  }

  createPlayers() {
    this.entityManager.createPlayers(this.spawnPoints);
  }

  createHud() {
    this.lifeHud.create({ entities: this.entities });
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
    this.lifeSystem.update({ entities: this.entities });
    this.lifeHud.update({ entities: this.entities });
    this.postMortemSystem.update({ entities: this.entities });
    this.weaponSystem.update({ entities: this.entities });
    this.animationSystem.update({ entities: this.entities });
  }
}
