import { LifeComponent, StateComponent } from '@/ecs/components';
import { GlobalEntity } from '@/ecs/entities';
import { GlobalEntityMap } from '@/scenes/game';

type LifeSystemUpdateProp = {
  entities: GlobalEntityMap;
};

type LifeMutationProp = {
  entity: GlobalEntity;
  amount?: number;
};

type LifeSetProp = {
  entity: GlobalEntity;
  amount: number;
};

type LifeResetProp = {
  entity: GlobalEntity;
};

type TrackDeathTransitionProp = {
  life: LifeComponent;
  state?: StateComponent;
};

type ApplyLifeChangeProp = {
  life: LifeComponent;
  amount: number;
};

type ClampLivesProp = {
  value: number;
  max: number;
};

type IsValidPositiveAmountProp = {
  amount: number;
};

export type {
  LifeSystemUpdateProp,
  LifeMutationProp,
  LifeSetProp,
  LifeResetProp,
  TrackDeathTransitionProp,
  ApplyLifeChangeProp,
  ClampLivesProp,
  IsValidPositiveAmountProp,
};
