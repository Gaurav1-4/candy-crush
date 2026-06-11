import Phaser from 'phaser';

export class MainMenuScene extends Phaser.Scene {
  constructor() {
    super('MainMenuScene');
  }

  preload() {
    this.load.image('bg', '/assets/bg.png');
  }

  create() {
    // Generate particle texture for background magic
    const star = this.make.graphics({ x: 0, y: 0 });
    star.fillStyle(0xffffff, 1);
    star.fillCircle(8, 8, 8);
    star.generateTexture('particle', 16, 16);

    // Generate glossy button textures
    const createBtnTexture = (key: string, color: number) => {
      const g = this.make.graphics({ x: 0, y: 0 });
      g.fillStyle(0x000000, 0.4);
      g.fillRoundedRect(4, 6, 240, 70, 35);
      g.fillStyle(color, 1);
      g.fillRoundedRect(0, 0, 240, 70, 35);
      g.fillStyle(0xffffff, 0.3);
      g.fillRoundedRect(10, 5, 220, 25, 18); // Top gloss
      g.generateTexture(key, 250, 80);
    };
    createBtnTexture('playBtn', 0x2ecc71); // Green Play
    createBtnTexture('settingsBtn', 0x9b59b6); // Purple Settings

    // Background
    const bg = this.add.image(320, 480, 'bg');
    bg.setDisplaySize(640, 960);
    bg.setTint(0xcccccc); // Keep it bright and cheerful

    // Magical particles floating up
    this.add.particles(0, 0, 'particle', {
      x: { min: 0, max: 640 },
      y: { min: 960, max: 1000 },
      lifespan: 5000,
      speedY: { min: -50, max: -150 },
      speedX: { min: -20, max: 20 },
      scale: { start: 0.6, end: 0 },
      alpha: { start: 0.5, end: 0 },
      blendMode: 'ADD',
      frequency: 150
    });

    // Glowing behind title
    const glow = this.add.ellipse(320, 200, 450, 250, 0xffffff, 0.3);
    glow.setBlendMode(Phaser.BlendModes.ADD);
    this.tweens.add({
      targets: glow,
      scaleX: 1.2,
      scaleY: 1.2,
      alpha: 0.6,
      duration: 1500,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut'
    });

    // Title text
    const titleText = this.add.text(320, 200, 'JELLY\nCRUSH', {
      fontSize: '72px',
      color: '#ffffff',
      fontStyle: 'bold',
      align: 'center',
      stroke: '#e91e63',
      strokeThickness: 16,
      shadow: { color: '#000000', fill: true, offsetX: 6, offsetY: 6, blur: 12 }
    }).setOrigin(0.5);

    // Title bounce animation
    this.tweens.add({
      targets: titleText,
      y: 185,
      duration: 2000,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut'
    });

    // Interactive Buttons
    const createButton = (y: number, key: string, text: string, onClick: () => void) => {
      const container = this.add.container(320, y);
      const btnBg = this.add.image(0, 0, key);
      const txt = this.add.text(0, 0, text, {
        fontSize: '32px',
        color: '#ffffff',
        fontStyle: 'bold',
        stroke: '#000',
        strokeThickness: 5,
        shadow: { color: '#000', fill: true, offsetX: 2, offsetY: 2, blur: 4 }
      }).setOrigin(0.5);
      
      container.add([btnBg, txt]);
      container.setSize(240, 70);
      container.setInteractive({ cursor: 'pointer' });

      // Hover and Click animations
      container.on('pointerover', () => {
        this.tweens.add({ targets: container, scale: 1.05, duration: 100 });
      });
      container.on('pointerout', () => {
        this.tweens.add({ targets: container, scale: 1.0, duration: 100 });
      });
      container.on('pointerdown', () => {
        this.tweens.add({ targets: container, scale: 0.95, duration: 50 });
      });
      container.on('pointerup', () => {
        this.tweens.add({ targets: container, scale: 1.0, duration: 50, onComplete: onClick });
      });
    };

    createButton(450, 'playBtn', 'PLAY', () => this.scene.start('LevelMapScene'));
    createButton(560, 'settingsBtn', 'SETTINGS', () => this.scene.launch('SettingsScene'));
  }
}
