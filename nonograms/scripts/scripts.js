import { createPage } from './page-builder.js';
import { changeTheme } from './theme-change.js';
import { randomGame } from "./random-game.js";


export let gameState = {
  clickedFieldPoints: [],
  isGameStarted: false,
  isSolutionShown: false,
  patternName: 'castle',
  gameLevel: 'easy',
};


createPage(gameState);
changeTheme();
randomGame(gameState);
