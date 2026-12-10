const LIFE = {
  DEFAULT_INITIAL: 3,
  MIN: 0,
  MAX: 99,
  HUD: {
    TEXTURE_KEY: 'spr_lives_1',
    TEXTURE_PATH: 'assets/sprites/lives/spr_lives_1.png',
    ICON_SIZE: 8,
    ICON_GAP: 2,
    PADDING_X: 8,
    PADDING_Y: 8,
  },
} as const;

export { LIFE };
