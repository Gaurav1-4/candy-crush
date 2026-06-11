import Phaser from 'phaser';

export class MainMenuScene extends Phaser.Scene {
  constructor() {
    super('MainMenuScene');
  }

  preload() {
    this.load.image('bg', '/assets/bg.png');
  }

  create() {
    const bg = this.add.image(320, 480, 'bg');
    bg.setDisplaySize(640, 960);
    bg.setTint(0x555555); // Darken so text is very readable

    this.add.text(320, 200, 'STARTUP CRUSH', {
      fontSize: '64px',
      color: '#ffffff',
      fontStyle: 'bold'
    }).setOrigin(0.5);

    const playBtn = this.add.rectangle(320, 400, 200, 60, 0x3498db).setInteractive();
    this.add.text(320, 400, 'PLAY', { fontSize: '32px', color: '#fff', fontStyle: 'bold' }).setOrigin(0.5);

    playBtn.on('pointerdown', () => {
      this.scene.start('LevelMapScene');
    });

    const settingsBtn = this.add.rectangle(320, 500, 200, 60, 0x7f8c8d).setInteractive();
    this.add.text(320, 500, 'SETTINGS', { fontSize: '32px', color: '#fff', fontStyle: 'bold' }).setOrigin(0.5);

    settingsBtn.on('pointerdown', () => {
      this.scene.launch('SettingsScene');
    });
  }
}
