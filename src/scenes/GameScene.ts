import Phaser from 'phaser';
import { BoardSystem } from '../systems/BoardSystem';
import { MatchSystem } from '../systems/MatchSystem';

export class GameScene extends Phaser.Scene {
  constructor() {
    super('GameScene');
  }

  preload() {
    this.load.image('bg', '/assets/bg.png');
    
    // Generate glossy candy graphics for the tiles
    const graphics = this.make.graphics({ x: 0, y: 0 });

    const createCandy = (key: string, color: number, shape: string) => {
      graphics.clear();
      
      // Base shadow
      graphics.fillStyle(0x000000, 0.3);
      
      switch(shape) {
        case 'bean':
          graphics.fillEllipse(42, 44, 60, 40);
          graphics.fillStyle(color, 1);
          graphics.fillEllipse(40, 40, 60, 40);
          graphics.fillStyle(0xffffff, 0.4);
          graphics.fillEllipse(40, 30, 30, 10);
          break;
        case 'diamond':
          graphics.beginPath();
          graphics.moveTo(42, 14); graphics.lineTo(74, 44); graphics.lineTo(42, 74); graphics.lineTo(10, 44);
          graphics.fillPath();
          graphics.fillStyle(color, 1);
          graphics.beginPath();
          graphics.moveTo(40, 10); graphics.lineTo(70, 40); graphics.lineTo(40, 70); graphics.lineTo(10, 40);
          graphics.fillPath();
          graphics.fillStyle(0xffffff, 0.4);
          graphics.fillTriangle(40, 15, 60, 40, 40, 40);
          break;
        case 'circle':
          graphics.fillCircle(42, 44, 32);
          graphics.fillStyle(color, 1);
          graphics.fillCircle(40, 40, 32);
          graphics.fillStyle(0xffffff, 0.4);
          graphics.fillCircle(30, 30, 10);
          break;
        case 'square':
          graphics.fillRoundedRect(12, 14, 60, 60, 16);
          graphics.fillStyle(color, 1);
          graphics.fillRoundedRect(10, 10, 60, 60, 16);
          graphics.fillStyle(0xffffff, 0.4);
          graphics.fillRoundedRect(15, 15, 50, 20, 8);
          break;
        case 'triangle':
          graphics.fillTriangle(42, 14, 12, 64, 72, 64);
          graphics.fillStyle(color, 1);
          graphics.fillTriangle(40, 10, 10, 60, 70, 60);
          graphics.fillStyle(0xffffff, 0.4);
          graphics.fillTriangle(40, 25, 25, 55, 55, 55);
          break;
        case 'hexagon':
          graphics.beginPath();
          graphics.moveTo(42, 14); graphics.lineTo(67, 28); graphics.lineTo(67, 58); graphics.lineTo(42, 72); graphics.lineTo(17, 58); graphics.lineTo(17, 28);
          graphics.fillPath();
          graphics.fillStyle(color, 1);
          graphics.beginPath();
          graphics.moveTo(40, 10); graphics.lineTo(65, 25); graphics.lineTo(65, 55); graphics.lineTo(40, 70); graphics.lineTo(15, 55); graphics.lineTo(15, 25);
          graphics.fillPath();
          graphics.fillStyle(0xffffff, 0.4);
          graphics.fillCircle(40, 30, 10);
          break;
      }

      graphics.generateTexture(key, 80, 80);
    };

    createCandy('red', 0xe74c3c, 'bean');
    createCandy('orange', 0xe67e22, 'diamond');
    createCandy('yellow', 0xf1c40f, 'circle');
    createCandy('green', 0x2ecc71, 'square');
    createCandy('blue', 0x3498db, 'hexagon');
    createCandy('purple', 0x9b59b6, 'triangle');
  }

  private board!: BoardSystem;
  private matchSystem!: MatchSystem;

  create() {
    // Add the candy crush background
    const bg = this.add.image(320, 480, 'bg');
    bg.setDisplaySize(640, 960);
    bg.setTint(0xcccccc); // Slightly darken so the board pops
    
    // Draw grid background
    const gridBg = this.add.graphics();
    gridBg.fillStyle(0x000000, 0.2);
    gridBg.fillRoundedRect(
      (640 - (8 * 80)) / 2 - 10,
      200 - 10,
      8 * 80 + 20,
      8 * 80 + 20,
      16
    );

    this.scene.launch('UIScene');

    // Remove text since UIScene handles it, or keep for background
    // this.add.text(320, 40, 'Startup Crush', ...);

    // Initialize systems
    this.board = new BoardSystem(this);
    this.matchSystem = new MatchSystem(this.board);

    this.board.onSwapAttempt = (t1, t2) => {
      this.matchSystem.trySwap(t1, t2);
    };

    this.board.initializeBoard();
  }

  update() {
    // Update loop
  }
}
