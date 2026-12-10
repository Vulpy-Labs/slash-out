interface LifeComponent {
  initial: number;
  current: number;
  max: number;
  pendingLifeChange: number;
  hasCountedDeath: boolean;
  isEliminated: boolean;
}

export type { LifeComponent };
