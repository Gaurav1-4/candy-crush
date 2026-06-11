export const GameConfig = {
  boardSize: 8,
  tileSize: 80, // Size of each tile in pixels
  colors: {
    red: 0xe74c3c,
    orange: 0xe67e22,
    yellow: 0xf1c40f,
    green: 0x2ecc71,
    blue: 0x3498db,
    purple: 0x9b59b6,
  },
  types: ['red', 'orange', 'yellow', 'green', 'blue', 'purple'] as const,
  animationDuration: 200, // ms
};

export type ResourceType = typeof GameConfig.types[number];
export type SpecialType = 'none' | 'rocket_h' | 'rocket_v' | 'bomb' | 'investor';
