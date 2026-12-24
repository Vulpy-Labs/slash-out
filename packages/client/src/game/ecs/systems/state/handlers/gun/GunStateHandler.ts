import { BULLET, CHARACTER_STATE, ENTITY_TYPES, GUN_STATE } from '@/config/constants';
import { InputComponent, StateComponent } from '@/ecs/components';
import { GlobalEntity } from '@/ecs/entities';
import { decrementStateTicker, isTickerActive } from '@/utils/state';
import { IEntityStateHandler } from '../types.i';
import { GunStateHandlerUpdateProp, ValidGunEntity } from './types.p';

class GunStateHandler implements IEntityStateHandler {
  update({ entity, entities }: GunStateHandlerUpdateProp): void {
    if (!this.isValidGun(entity)) return;

    const { state } = entity;

    if (isTickerActive({ state })) {
      decrementStateTicker({ state });
      return;
    }

    const owner = entity.ownerEntityId && entities ? entities.get(entity.ownerEntityId) : undefined;

    if (state.current === GUN_STATE.IN_FLIGHT) {
      if (owner?.input) {
        this.resolveAttackSpamming({ state, input: owner.input });
      }
      return;
    }

    if (
      !owner ||
      owner.state?.current === CHARACTER_STATE.DEAD ||
      owner.state?.current === CHARACTER_STATE.DEAD_NO_HEAD
    ) {
      this.handleDeadOwner({ state });
      return;
    }

    const input = owner.input;
    if (!input) return;

    this.resolveAttackSpamming({ state, input });
    this.resolveGunState({ state, input });
  }

  private handleDeadOwner({ state }: { state: StateComponent }): void {
    state.current = GUN_STATE.IDLE;
  }

  private resolveAttackSpamming({
    state,
    input,
  }: {
    state: StateComponent;
    input: InputComponent;
  }): void {
    if (!input.gun) {
      state.isAttackSpamming = false;
    }
  }

  private resolveGunState({
    state,
    input,
  }: {
    state: StateComponent;
    input: InputComponent;
  }): void {
    if (input.gun && !state.isAttackSpamming) {
      state.current = GUN_STATE.FIRING;
      state.ticker = BULLET.ATTACK.DURATION_TICKS;
      state.isAttackSpamming = true;
      return;
    }

    if (state.current !== GUN_STATE.IN_FLIGHT) {
      state.current = GUN_STATE.IDLE;
      return;
    }
  }

  private isValidGun(entity: GlobalEntity): entity is ValidGunEntity {
    return !!entity.state && entity.entityType === ENTITY_TYPES.GUN;
  }
}

export { GunStateHandler };
