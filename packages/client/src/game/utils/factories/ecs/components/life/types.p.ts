type DefaultLifeProp = {
  initialLives?: number;
  maxLives?: number;
};

type NormalizeCountProp = {
  value: number | undefined;
  fallback: number;
};

export type { DefaultLifeProp, NormalizeCountProp };
