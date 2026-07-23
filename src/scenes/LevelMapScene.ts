import Phaser from 'phaser';
import { useStore } from '../data/StateStore';


export class LevelMapScene extends Phaser.Scene {
  constructor() {
    super('LevelMapScene');
  }

  preload() {
    this.load.image('map_bg', '/assets/map_bg.png');
  }

  create() {
    // Generate textures for kids theme
    if (!this.textures.exists('particle')) {
      const star = this.make.graphics({ x: 0, y: 0 });
      star.fillStyle(0xffffff, 1);
      star.fillCircle(8, 8, 8);
      star.generateTexture('particle', 16, 16);
    }
    
    if (!this.textures.exists('cloud')) {
      const g = this.make.graphics({ x: 0, y: 0 });
      g.fillStyle(0xffffff, 0.7);
      g.fillCircle(30, 40, 25);
      g.fillCircle(60, 30, 30);
      g.fillCircle(90, 40, 25);
      g.fillCircle(60, 50, 20);
      g.generateTexture('cloud', 120, 80);
    }

    if (!this.textures.exists('mascot')) {
      const g = this.make.graphics({ x: 0, y: 0 });
      g.fillStyle(0xf1c40f, 1); // Yellow star
      
      // Draw star manually
      const cx = 40;
      const cy = 40;
      const spikes = 5;
      const innerRadius = 16;
      const outerRadius = 35;
      let rot = Math.PI / 2 * 3;
      let x = cx;
      let y = cy;
      const step = Math.PI / spikes;

      g.beginPath();
      g.moveTo(cx, cy - outerRadius);
      for (let i = 0; i < spikes; i++) {
        x = cx + Math.cos(rot) * outerRadius;
        y = cy + Math.sin(rot) * outerRadius;
        g.lineTo(x, y);
        rot += step;

        x = cx + Math.cos(rot) * innerRadius;
        y = cy + Math.sin(rot) * innerRadius;
        g.lineTo(x, y);
        rot += step;
      }
      g.lineTo(cx, cy - outerRadius);
      g.closePath();
      g.fillPath();
      // Eyes
      g.fillStyle(0x000000, 1);
      g.fillCircle(30, 35, 4);
      g.fillCircle(50, 35, 4);
      // Smile
      g.lineStyle(3, 0x000000, 1);
      g.beginPath();
      g.arc(40, 40, 10, 0.2, Math.PI - 0.2, false);
      g.strokePath();
      // Cheeks
      g.fillStyle(0xff6b81, 0.6);
      g.fillCircle(22, 42, 5);
      g.fillCircle(58, 42, 5);
      g.generateTexture('mascot', 80, 80);
    }

    if (!this.textures.exists('lockIcon')) {
      const g = this.make.graphics({ x: 0, y: 0 });
      // Lock shackle (loop)
      g.lineStyle(3, 0xffffff, 1);
      g.beginPath();
      g.arc(20, 15, 6, Math.PI, 0, false);
      g.strokePath();
      // Lock body
      g.fillStyle(0xd5dbdb, 1);
      g.fillRoundedRect(11, 15, 18, 14, 3);
      // Keyhole
      g.fillStyle(0x000000, 1);
      g.fillCircle(20, 20, 2);
      g.fillRect(19, 20, 2, 5);
      
      g.generateTexture('lockIcon', 40, 40);
    }

    const createNodeTexture = (key: string, color: number, glossColor: number) => {
      const g = this.make.graphics({ x: 0, y: 0 });
      // Drop Shadow
      g.fillStyle(0x000000, 0.35);
      g.fillCircle(28, 30, 22);
      
      // Main Body
      g.fillStyle(color, 1);
      g.fillCircle(26, 26, 22);
      
      // Outer border/highlight
      g.lineStyle(2, 0xffffff, 0.5);
      g.strokeCircle(26, 26, 22);
      
      // Top Gloss
      g.fillStyle(glossColor, 0.4);
      g.fillEllipse(26, 12, 14, 7);
      
      g.generateTexture(key, 52, 52);
    };
    
    if (!this.textures.exists('unlockedNode')) createNodeTexture('unlockedNode', 0x3498db, 0xffffff); // Blue candy
    if (!this.textures.exists('currentNode')) createNodeTexture('currentNode', 0xe74c3c, 0xffffff); // Red candy
    if (!this.textures.exists('lockedNode')) createNodeTexture('lockedNode', 0x7f8c8d, 0xffffff); // Grey candy

    // Background
    const bg = this.add.image(320, 480, 'map_bg');
    bg.setDisplaySize(640, 960);

    // Animated Clouds
    for (let i = 0; i < 5; i++) {
      const cloud = this.add.image(Phaser.Math.Between(-100, 740), Phaser.Math.Between(150, 850), 'cloud');
      cloud.setScale(Phaser.Math.FloatBetween(0.5, 1.2));
      
      this.tweens.add({
        targets: cloud,
        x: '+=800', 
        duration: Phaser.Math.Between(20000, 35000),
        repeat: -1,
        onRepeat: () => { cloud.x = -120; cloud.y = Phaser.Math.Between(150, 850); }
      });
      this.tweens.add({
        targets: cloud,
        y: '+=20',
        duration: Phaser.Math.Between(2000, 3000),
        yoyo: true,
        repeat: -1,
        ease: 'Sine.easeInOut'
      });
    }

    // Magical floating particles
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

    const state = useStore.getState();
    const highestLevel = state.highestLevel;

    const nodes = [
      { id: 1, x: 320, y: 940 },
      { id: 2, x: 340, y: 860 },
      { id: 3, x: 380, y: 780 },
      { id: 4, x: 425, y: 710 },
      { id: 5, x: 355, y: 640 },
      { id: 6, x: 305, y: 570 },
      { id: 7, x: 380, y: 490 },
      { id: 8, x: 440, y: 350 },
    ];

    // Render nodes directly on the road stepping stones
    nodes.forEach(node => {
      const isUnlocked = node.id <= highestLevel;
      const isCurrent = node.id === highestLevel;
      const key = isCurrent ? 'currentNode' : (isUnlocked ? 'unlockedNode' : 'lockedNode');
      
      const container = this.add.container(node.x, node.y);
      container.setSize(80, 80);

      // Glowing pulsing ring behind the level number to highlight the active level
      if (isCurrent) {
        const glow = this.add.graphics();
        glow.lineStyle(5, 0xffffff, 0.8);
        glow.strokeCircle(0, 0, 32);
        container.add(glow);
        
        this.tweens.add({
          targets: glow,
          scale: 1.4,
          alpha: 0,
          duration: 1200,
          repeat: -1,
          ease: 'Sine.easeOut'
        });
      }

      // Base candy button background
      const nodeBg = this.add.image(0, 0, key);
      container.add(nodeBg);

      // Level number text
      const txt = this.add.text(0, 0, node.id.toString(), { 
        fontSize: '28px', 
        color: '#ffffff', 
        fontStyle: 'bold',
        stroke: isUnlocked ? '#e91e63' : '#4a4a4a', // Pink stroke for unlocked, grey for locked
        strokeThickness: 5,
        shadow: { color: '#000000', fill: true, offsetX: 1, offsetY: 1, blur: 3 }
      }).setOrigin(0.5);
      container.add(txt);

      // Draw lock icon badge for locked levels
      if (!isUnlocked) {
        const lockImg = this.add.image(14, 14, 'lockIcon').setScale(0.55).setAlpha(0.9);
        container.add(lockImg);
      }

      // Idle jelly wobble for all nodes
      this.tweens.add({
        targets: container,
        scaleY: 0.92,
        scaleX: 1.05,
        duration: Phaser.Math.Between(1000, 1500),
        yoyo: true,
        repeat: -1,
        ease: 'Sine.easeInOut',
        delay: Phaser.Math.Between(0, 500)
      });

      if (isCurrent) {
        // Breathe animation for the most recent level
        this.tweens.add({
          targets: container,
          scale: 1.2,
          duration: 1000,
          yoyo: true,
          repeat: -1,
          ease: 'Sine.easeInOut'
        });

        // Add a happy star mascot hovering over the current level!
        const mascot = this.add.image(node.x + 35, node.y - 45, 'mascot');
        this.tweens.add({
          targets: mascot,
          y: node.y - 60,
          duration: 1200,
          yoyo: true,
          repeat: -1,
          ease: 'Sine.easeInOut'
        });
        this.tweens.add({
          targets: mascot,
          angle: { from: -15, to: 15 },
          duration: 2500,
          yoyo: true,
          repeat: -1,
          ease: 'Sine.easeInOut'
        });
      }

      if (isUnlocked) {
        container.setInteractive({ cursor: 'pointer' });
        container.on('pointerover', () => this.tweens.add({ targets: container, scale: isCurrent ? 1.3 : 1.15, duration: 100 }));
        container.on('pointerout', () => this.tweens.add({ targets: container, scale: isCurrent ? 1.2 : 1.0, duration: 100 }));
        container.on('pointerdown', () => this.tweens.add({ targets: container, scale: 0.9, duration: 50 }));
        container.on('pointerup', () => {
          this.tweens.add({ targets: container, scale: 1.0, duration: 50, onComplete: () => {
            useStore.loadLevel(node.id);
            this.scene.start('GameScene');
          }});
        });
      }
    });

    // Title
    const titleText = this.add.text(320, 70, 'SELECT\nLEVEL', {
      fontSize: '60px',
      color: '#ffffff',
      fontStyle: 'bold',
      align: 'center',
      stroke: '#e91e63',
      strokeThickness: 14,
      shadow: { color: '#000000', fill: true, offsetX: 5, offsetY: 5, blur: 10 }
    }).setOrigin(0.5);

    this.tweens.add({
      targets: titleText,
      y: 65,
      angle: { from: -3, to: 3 },
      duration: 1500,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut'
    });

    // Back Button
    const backBtn = this.add.text(20, 20, '◀ BACK', { 
      fontSize: '28px', 
      color: '#ffffff',
      fontStyle: 'bold',
      stroke: '#e91e63',
      strokeThickness: 6,
      shadow: { color: '#000000', fill: true, offsetX: 3, offsetY: 3, blur: 5 }
    }).setInteractive({ cursor: 'pointer' });
    
    backBtn.on('pointerover', () => this.tweens.add({ targets: backBtn, scale: 1.1, duration: 100 }));
    backBtn.on('pointerout', () => this.tweens.add({ targets: backBtn, scale: 1.0, duration: 100 }));
    backBtn.on('pointerdown', () => this.tweens.add({ targets: backBtn, scale: 0.9, duration: 50 }));
    backBtn.on('pointerup', () => {
      this.tweens.add({ targets: backBtn, scale: 1.0, duration: 50, onComplete: () => {
        this.scene.start('MainMenuScene');
      }});
    });
  }
}
