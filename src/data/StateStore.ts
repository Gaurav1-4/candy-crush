import { GameConfig, type ResourceType } from '../core/GameConfig';
import { Levels } from './LevelManager';

export interface GameState {
  currentLevel: number;
  highestLevel: number;
  movesLeft: number;
  score: number;
  resources: Record<ResourceType, number>;
  objectives: Partial<Record<ResourceType | 'score', number>>;
  status: 'playing' | 'won' | 'lost';
}

type Listener = (state: GameState) => void;

class StateStore {
  private state: GameState;
  private listeners: Listener[] = [];

  constructor() {
    this.state = this.getInitialState();
  }

  private getInitialState(): GameState {
    const resources = {} as Record<ResourceType, number>;
    GameConfig.types.forEach(t => resources[t] = 0);
    
    const savedHighest = parseInt(localStorage.getItem('highestLevel') || '1', 10);

    return {
      currentLevel: 1,
      highestLevel: savedHighest,
      movesLeft: 0,
      score: 0,
      resources,
      objectives: {},
      status: 'playing'
    };
  }

  public loadLevel(levelId: number) {
    const level = Levels[levelId];
    if (!level) return;

    this.state.currentLevel = levelId;
    this.state.movesLeft = level.moves;
    this.state.objectives = { ...level.objectives };
    this.state.score = 0;
    this.state.status = 'playing';
    
    GameConfig.types.forEach(t => this.state.resources[t] = 0);
    this.notify();
  }

  public subscribe(listener: Listener) {
    this.listeners.push(listener);
    listener(this.state);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  private notify() {
    this.listeners.forEach(l => l(this.state));
  }

  public getState() {
    return this.state;
  }

  public reset() {
    this.state = this.getInitialState();
    this.notify();
  }

  public addResource(type: ResourceType, amount: number) {
    if (this.state.status !== 'playing') return;
    this.state.resources[type] += amount;
    this.state.score += amount * 10;
    this.checkWinLoss();
    this.notify();
  }

  public decrementMove() {
    if (this.state.status !== 'playing') return;
    this.state.movesLeft--;
    this.checkWinLoss();
    this.notify();
  }

  private checkWinLoss() {
    let won = true;
    
    // Check if objectives are met
    if (this.state.objectives.score && this.state.score < this.state.objectives.score) won = false;
    
    GameConfig.types.forEach(type => {
      if (this.state.objectives[type] && this.state.resources[type] < this.state.objectives[type]!) {
        won = false;
      }
    });

    if (won) {
      this.state.status = 'won';
      if (this.state.currentLevel === this.state.highestLevel && this.state.highestLevel < 10) {
        this.state.highestLevel++;
        localStorage.setItem('highestLevel', this.state.highestLevel.toString());
      }
    } else if (this.state.movesLeft <= 0) {
      this.state.status = 'lost';
    }
  }
}

export const useStore = new StateStore();
