import { createPage } from './page-builder.js';
import { changeTheme } from './theme-change.js';

export let gameState = {
  patternName: 'Castle',
  gameLevel: 'easy',
};


createPage(gameState);
changeTheme();