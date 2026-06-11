import Phaser from 'phaser';
import { useStore } from '../data/StateStore';
import { GameConfig } from '../core/GameConfig';

export class UIScene extends Phaser.Scene {
  private levelText!: Phaser.GameObjects.Text;
  private movesText!: Phaser.GameObjects.Text;
  private scoreText!: Phaser.GameObjects.Text;
  private resourcesText!: Record<string, Phaser.GameObjects.Text>;
  private resourceIcons!: Record<string, Phaser.GameObjects.Image>;
  private statusText!: Phaser.GameObjects.Text;
  private returnBtn!: Phaser.GameObjects.Text;
  private targetPanelBg!: Phaser.GameObjects.Rectangle;

  constructor() {
    super('UIScene');
  }

  create() {
    this.levelText = this.add.text(320, 20, 'Level 1', { fontSize: '28px', color: '#fff', fontStyle: 'bold' }).setOrigin(0.5);
    this.movesText = this.add.text(20, 20, 'Moves: 0', { fontSize: '24px', color: '#fff' });
    this.scoreText = this.add.text(20, 50, 'Score: 0', { fontSize: '24px', color: '#fff', fontStyle: 'bold', stroke: '#000', strokeThickness: 4 });
    
    // Draw an objectives panel background that anchors to the top right
    this.targetPanelBg = this.add.rectangle(530, 10, 200, 100, 0x000000, 0.5).setOrigin(0.5, 0);
    this.add.text(530, 30, 'TARGET', { fontSize: '24px', color: '#fff', fontStyle: 'bold', stroke: '#000', strokeThickness: 4 }).setOrigin(0.5);

    this.resourcesText = {};
    this.resourceIcons = {};
    
    GameConfig.types.forEach(type => {
      this.resourceIcons[type] = this.add.image(0, 0, type).setScale(0.3).setVisible(false);
      this.resourcesText[type] = this.add.text(0, 0, `0/0`, { fontSize: '20px', color: '#fff', fontStyle: 'bold', stroke: '#000', strokeThickness: 3 }).setVisible(false);
    });

    this.statusText = this.add.text(320, 400, '', { fontSize: '64px', color: '#ff0', fontStyle: 'bold', stroke: '#000', strokeThickness: 8 }).setOrigin(0.5);
    
    this.returnBtn = this.add.text(320, 480, 'CONTINUE', { fontSize: '32px', color: '#fff' })
      .setOrigin(0.5).setInteractive().setVisible(false);

    this.returnBtn.on('pointerdown', () => {
      this.scene.stop('GameScene');
      this.scene.start('LevelMapScene');
      this.scene.stop('UIScene');
    });
    
    useStore.subscribe(state => {
      this.levelText.setText(`Level ${state.currentLevel}`);
      this.movesText.setText(`Moves: ${state.movesLeft}`);
      this.scoreText.setText(`Score: ${state.score}`);
      
      let currentY = 60;
      GameConfig.types.forEach(type => {
        const target = state.objectives[type] || 0;
        if (target > 0) {
          const current = Math.min(state.resources[type], target);
          this.resourcesText[type].setText(`${current} / ${target}`);
          
          this.resourceIcons[type].setPosition(470, currentY + 10);
          this.resourcesText[type].setPosition(500, currentY);

          this.resourceIcons[type].setVisible(true);
          this.resourcesText[type].setVisible(true);
          
          if (current >= target) {
            this.resourcesText[type].setColor('#0f0');
          } else {
            this.resourcesText[type].setColor('#fff');
          }
          currentY += 35;
        } else {
          this.resourceIcons[type].setVisible(false);
          this.resourcesText[type].setVisible(false);
        }
      });
      
      this.targetPanelBg.height = currentY - 10 + 10; // Dynamic height

      if (state.status === 'won') {
        this.statusText.setText('LEVEL COMPLETE!');
        this.returnBtn.setVisible(true);
      } else if (state.status === 'lost') {
        this.statusText.setText('OUT OF MOVES');
        this.statusText.setColor('#f00');
        this.returnBtn.setVisible(true);
      } else {
        this.statusText.setText('');
        this.returnBtn.setVisible(false);
      }
    });
  }
}
