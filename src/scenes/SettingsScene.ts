import Phaser from 'phaser';

export class SettingsScene extends Phaser.Scene {
  constructor() {
    super('SettingsScene');
  }

  create() {
    const bg = this.add.rectangle(320, 480, 640, 960, 0x000000, 0.7);
    bg.setInteractive(); // block clicks
    
    this.add.rectangle(320, 480, 400, 300, 0x2c3e50);
    
    this.add.text(320, 380, 'SETTINGS', { fontSize: '32px', color: '#fff', fontStyle: 'bold' }).setOrigin(0.5);
    
    const closeBtn = this.add.rectangle(320, 580, 150, 50, 0xe74c3c).setInteractive();
    this.add.text(320, 580, 'CLOSE', { fontSize: '24px', color: '#fff' }).setOrigin(0.5);
    
    closeBtn.on('pointerdown', () => {
      this.scene.stop();
    });
  }
}
