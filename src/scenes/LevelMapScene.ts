import Phaser from 'phaser';
import { useStore } from '../data/StateStore';


export class LevelMapScene extends Phaser.Scene {
  constructor() {
    super('LevelMapScene');
  }

  create() {
    const bg = this.add.image(320, 480, 'bg');
    bg.setDisplaySize(640, 960);
    bg.setTint(0x555555); // Darken for map readability

    this.add.text(320, 50, 'SELECT LEVEL', {
      fontSize: '40px',
      color: '#ffffff',
      fontStyle: 'bold'
    }).setOrigin(0.5);

    const state = useStore.getState();
    const highestLevel = state.highestLevel;

    // Draw paths between nodes
    const graphics = this.add.graphics();
    graphics.lineStyle(4, 0x666666, 1);
    
    const nodes = [
      { id: 1, x: 150, y: 700 },
      { id: 2, x: 320, y: 650 },
      { id: 3, x: 490, y: 600 },
      { id: 4, x: 490, y: 450 },
      { id: 5, x: 320, y: 400 },
      { id: 6, x: 150, y: 350 },
      { id: 7, x: 150, y: 200 },
      { id: 8, x: 320, y: 150 },
      { id: 9, x: 490, y: 200 },
      { id: 10, x: 490, y: 350 }, // loop around
    ];

    graphics.beginPath();
    graphics.moveTo(nodes[0].x, nodes[0].y);
    for (let i = 1; i < nodes.length; i++) {
      graphics.lineTo(nodes[i].x, nodes[i].y);
    }
    graphics.strokePath();

    nodes.forEach(node => {
      const isUnlocked = node.id <= highestLevel;
      const color = isUnlocked ? 0x2ecc71 : 0x95a5a6;
      
      const circle = this.add.circle(node.x, node.y, 30, color);
      this.add.text(node.x, node.y, node.id.toString(), { fontSize: '24px', color: '#fff', fontStyle: 'bold' }).setOrigin(0.5);

      if (isUnlocked) {
        circle.setInteractive();
        circle.on('pointerdown', () => {
          useStore.loadLevel(node.id);
          this.scene.start('GameScene');
        });
      }
    });

    const backBtn = this.add.text(20, 20, '< BACK', { fontSize: '24px', color: '#fff' }).setInteractive();
    backBtn.on('pointerdown', () => {
      this.scene.start('MainMenuScene');
    });
  }
}
