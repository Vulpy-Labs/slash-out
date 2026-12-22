import { CHARACTER_STATE } from '@/config/constants';
import { isGrounded } from '@/utils/physics';
import { MovementSystemUpdateProp } from './types.p';

class MovementSystem {
  update({ entities }: MovementSystemUpdateProp) {
    entities.forEach(({ input, movement, sprite, state }) => {
      if (!input || !movement || state?.current === CHARACTER_STATE.DEAD) return;

      movement.intent.moveX = 0;
      movement.intent.moveY = 0;

      if (input.jump && sprite && isGrounded(sprite)) movement.intent.moveY = -1;
      if (input.left) movement.intent.moveX = -1;
      if (input.right) movement.intent.moveX = 1;
    });
  }
}

export { MovementSystem };
