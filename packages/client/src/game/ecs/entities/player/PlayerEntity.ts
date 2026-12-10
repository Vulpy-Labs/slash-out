import {
  AnimationComponent,
  CharacterComponent,
  InputComponent,
  KeymapComponent,
  LifeComponent,
  MovementComponent,
  StateComponent,
} from '@/ecs/components';
import { BaseEntity } from '../base';

interface PlayerEntity extends BaseEntity {
  keymap: KeymapComponent;
  input: InputComponent;
  movement: MovementComponent;
  character: CharacterComponent;
  animation: AnimationComponent;
  state: StateComponent;
  life: LifeComponent;
  sprite: Phaser.Physics.Matter.Sprite;
}

export type { PlayerEntity };
