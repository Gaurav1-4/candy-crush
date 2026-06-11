import { type ResourceType } from '../core/GameConfig';

export interface LevelConfig {
  id: number;
  moves: number;
  objectives: Partial<Record<ResourceType | 'score', number>>;
  layout?: (ResourceType | null)[][];
}

export const Levels: Record<number, LevelConfig> = {
  1: { id: 1, moves: 15, objectives: { red: 20 } },
  2: { id: 2, moves: 20, objectives: { orange: 20, yellow: 10 } },
  3: { id: 3, moves: 25, objectives: { green: 30, score: 500 } },
  4: { id: 4, moves: 25, objectives: { blue: 25, purple: 25, red: 10 } },
  5: { id: 5, moves: 30, objectives: { orange: 30, score: 1000 } },
  6: { id: 6, moves: 35, objectives: { yellow: 40, green: 20 } },
  7: { id: 7, moves: 30, objectives: { blue: 30, purple: 30 } },
  8: { id: 8, moves: 40, objectives: { red: 40, score: 2000 } },
  9: { id: 9, moves: 45, objectives: { orange: 50, yellow: 50, green: 20 } },
  10: { id: 10, moves: 50, objectives: { blue: 60, purple: 60, score: 5000 } },
};
