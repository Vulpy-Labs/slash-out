import { CHARACTER_STATE, CharacterState, MOBILITY } from '@/config/constants';
import { getMobility } from '@/utils/physics';
import { MovementSystemUpdateProp } from './types.p';

const ATTACK_STATES = new Set<CharacterState>([
  CHARACTER_STATE.SHORT_ATTACK_FORWARD,
  CHARACTER_STATE.SHORT_ATTACK_UP,
  CHARACTER_STATE.SHORT_ATTACK_DOWN,
  CHARACTER_STATE.LONG_ATTACK_FORWARD,
  CHARACTER_STATE.LONG_ATTACK_UP,
  CHARACTER_STATE.LONG_ATTACK_DOWN,
]);

class MovementSystem {
  update({ entities }: MovementSystemUpdateProp) {
    entities.forEach(({ input, movement, sprite, state }) => {
      if (!input || !movement || state?.current === CHARACTER_STATE.DEAD) return;

      movement.intent.moveX = 0;
      movement.intent.moveY = 0;

      const isGroundedAttack =
        !!state?.current &&
        ATTACK_STATES.has(state.current) &&
        !!sprite &&
        getMobility(sprite) === MOBILITY.GROUNDED;

      if (isGroundedAttack) return;

      if (input.jump) movement.intent.moveY = -1;
      if (input.left) movement.intent.moveX = -1;
      if (input.right) movement.intent.moveX = 1;
    });
  }
}

export { MovementSystem };
