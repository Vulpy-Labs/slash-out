import { BULLET, GUN_STATE } from '@/config/constants';
import { AnimationComponent } from '@/ecs/components';

function defaultBulletAnimation(): AnimationComponent {
  const destructionFrames = Array.from({ length: BULLET.DESTRUCTION.FRAME_COUNT }, (_, index) => ({
    key: `spr_bullet_destruction_${index}`,
  }));

  return {
    animations: {
      [GUN_STATE.IDLE]: {
        key: 'spr_bullet_idle',
        start: 0,
        end: 0,
        repeat: true,
        frameRate: 1,
        frames: [{ key: 'spr_bullet_0' }],
      },
      [GUN_STATE.FIRING]: {
        key: 'spr_bullet_firing',
        start: 0,
        end: 1,
        repeat: true,
        frameRate: 10,
        frames: [{ key: 'spr_bullet_0' }, { key: 'spr_bullet_1' }],
      },
      [GUN_STATE.IN_FLIGHT]: {
        key: 'spr_bullet_firing',
        start: 0,
        end: 1,
        repeat: true,
        frameRate: 10,
        frames: [{ key: 'spr_bullet_0' }, { key: 'spr_bullet_1' }],
      },
      [GUN_STATE.DESTROYING]: {
        key: 'spr_bullet_destruction',
        start: 0,
        end: BULLET.DESTRUCTION.FRAME_COUNT - 1,
        repeat: false,
        frameRate: BULLET.DESTRUCTION.FRAME_RATE,
        frames: destructionFrames,
      },
    },
  };
}

export { defaultBulletAnimation };
