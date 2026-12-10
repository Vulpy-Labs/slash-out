import { CHARACTER_STATE, LIFE } from '@/config/constants';
import {
  ApplyLifeChangeProp,
  ClampLivesProp,
  IsValidPositiveAmountProp,
  LifeMutationProp,
  LifeResetProp,
  LifeSetProp,
  LifeSystemUpdateProp,
  TrackDeathTransitionProp,
} from './types.p';

class LifeSystem {
  update({ entities }: LifeSystemUpdateProp): void {
    entities.forEach(({ life, state }) => {
      if (!life) return;

      this.trackDeathTransition({ life, state });

      if (life.pendingLifeChange !== 0) {
        const normalizedChange = Math.trunc(life.pendingLifeChange);
        life.pendingLifeChange = 0;

        if (normalizedChange !== 0) {
          this.applyLifeChange({ life, amount: normalizedChange });
          return;
        }
      }

      life.isEliminated = life.current <= LIFE.MIN;
    });
  }

  addLife({ entity, amount = 1 }: LifeMutationProp): void {
    if (!entity.life || !this.isValidPositiveAmount({ amount })) return;

    this.applyLifeChange({
      life: entity.life,
      amount: Math.floor(amount),
    });
  }

  reduceLife({ entity, amount = 1 }: LifeMutationProp): void {
    if (!entity.life || !this.isValidPositiveAmount({ amount })) return;

    this.applyLifeChange({
      life: entity.life,
      amount: -Math.floor(amount),
    });
  }

  setLives({ entity, amount }: LifeSetProp): void {
    if (!entity.life || typeof amount !== 'number' || !Number.isFinite(amount)) return;

    entity.life.current = this.clampLives({
      value: Math.floor(amount),
      max: entity.life.max,
    });
    entity.life.pendingLifeChange = 0;
    entity.life.isEliminated = entity.life.current <= LIFE.MIN;
  }

  resetLives({ entity }: LifeResetProp): void {
    if (!entity.life) return;

    entity.life.current = entity.life.initial;
    entity.life.pendingLifeChange = 0;
    entity.life.hasCountedDeath = false;
    entity.life.isEliminated = entity.life.current <= LIFE.MIN;
  }

  private trackDeathTransition({ life, state }: TrackDeathTransitionProp): void {
    if (!state) return;

    const isDead =
      state.current === CHARACTER_STATE.DEAD || state.current === CHARACTER_STATE.DEAD_NO_HEAD;

    if (isDead && !life.hasCountedDeath) {
      life.pendingLifeChange -= 1;
      life.hasCountedDeath = true;
      return;
    }

    if (!isDead && life.hasCountedDeath) {
      life.hasCountedDeath = false;
    }
  }

  private applyLifeChange({ life, amount }: ApplyLifeChangeProp): void {
    life.current = this.clampLives({
      value: life.current + amount,
      max: life.max,
    });
    life.isEliminated = life.current <= LIFE.MIN;
  }

  private clampLives({ value, max }: ClampLivesProp): number {
    return Math.min(max, Math.max(LIFE.MIN, value));
  }

  private isValidPositiveAmount({ amount }: IsValidPositiveAmountProp): boolean {
    return typeof amount === 'number' && Number.isFinite(amount) && Math.floor(amount) > 0;
  }
}

export { LifeSystem };
