export const SWORD = {
  CONFIG: {
    WIDTH: 36,
    HEIGHT: 18,
    ORIGIN_X: 0.5,
    ORIGIN_Y: 0.5,
    OFFSET: 18,
  },
  ATTACK: {
    DAMAGE: {
      BASE: 100,
      MULTIPLIER: 1,
    },
    DURATION_TICKS: 45,
  },
  COLLISION: {
    KNOCKBACK_FORCE: {
      X: 21,
      Y: -2,
    },
  },
} as const;

export const BULLET = {
  CONFIG: {
    WIDTH: 16,
    HEIGHT: 16,
    ORIGIN_X: 0.5,
    ORIGIN_Y: 0.5,
    ANGLE: 0,
    OFFSET: 18,
  },
  ATTACK: {
    CLIP_SIZE: 3,
    VELOCITY: 4,
    DAMAGE: {
      BASE: 100,
      MULTIPLIER: 1,
    },
    DURATION_TICKS: 60,
  },
  DESTRUCTION: {
    FRAME_COUNT: 9,
    FRAME_RATE: 18,
    DURATION_TICKS: 30,
  },
} as const;
