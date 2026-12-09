import { GlobalEntity } from '@/ecs/entities';
import { GlobalEntityMap } from '@/scenes/game';

type CollisionHandleProp = {
  affected: GlobalEntity;
  collider: GlobalEntity;
  colliderState?: string;
  entities: GlobalEntityMap;
};

type EnvironmentCollisionHandleProp = {
  affected: GlobalEntity;
  normal?: { x: number; y: number };
};

interface ICollisionSystemHandler {
  handle({ affected, collider, entities }: CollisionHandleProp): void;
  handleEnvironmentCollision?({ affected }: EnvironmentCollisionHandleProp): void;
}

export type { CollisionHandleProp, EnvironmentCollisionHandleProp, ICollisionSystemHandler };
