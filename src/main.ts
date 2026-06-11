import Phaser from 'phaser';
import { MainMenuScene } from './scenes/MainMenuScene';
import { LevelMapScene } from './scenes/LevelMapScene';
import { SettingsScene } from './scenes/SettingsScene';
import { GameScene } from './scenes/GameScene';
import { UIScene } from './scenes/UIScene';

const config: Phaser.Types.Core.GameConfig = {
  type: Phaser.AUTO,
  parent: 'app',
  width: 640,
  height: 960,
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
  },
  backgroundColor: '#2c3e50',
  scene: [MainMenuScene, LevelMapScene, SettingsScene, GameScene, UIScene],
};

new Phaser.Game(config);
