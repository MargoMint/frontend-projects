import { createPage } from './page-builder.js';
import { changeTheme } from './theme-change.js';

export let gameState = {
  isGameStarted: false,
  isSolutionShown: true,
  patternName: 'castle',
  gameLevel: 'easy',
};


createPage(gameState);
changeTheme();