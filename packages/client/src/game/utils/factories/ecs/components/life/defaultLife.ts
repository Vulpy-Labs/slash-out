import { LIFE } from '@/config/constants';
import { LifeComponent } from '@/ecs/components';
import { DefaultLifeProp } from './types.p';

const normalizeCount = (value: number | undefined, fallback: number): number => {
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    return fallback;
  }

  return Math.floor(value);
};

const defaultLife = ({ initialLives, maxLives }: DefaultLifeProp = {}): LifeComponent => {
  const normalizedMax = Math.max(LIFE.MIN, normalizeCount(maxLives, LIFE.MAX));
  const rawInitial = normalizeCount(initialLives, LIFE.DEFAULT_INITIAL);
  const initial = Math.min(normalizedMax, Math.max(LIFE.MIN, rawInitial));

  return {
    initial,
    current: initial,
    max: normalizedMax,
    pendingLifeChange: 0,
    hasCountedDeath: false,
    isEliminated: initial <= LIFE.MIN,
  };
};

export { defaultLife };
