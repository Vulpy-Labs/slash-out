type DeathDirection = {
  x: number;
  y: number;
};

interface StateComponent {
  current: string;
  ticker?: number;
  isAttackSpamming?: boolean;
  deathDirection?: DeathDirection;
}

export type { DeathDirection, StateComponent };
