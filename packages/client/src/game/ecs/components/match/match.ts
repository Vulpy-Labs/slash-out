import { MatchConfigCharacter } from './character-config';

type MatchConfigPlayers = {
  characters: MatchConfigCharacter[];
};

interface MatchConfig {
  mapName: string;
  initialLives?: number;
  players: MatchConfigPlayers;
}

export type { MatchConfig, MatchConfigPlayers };
