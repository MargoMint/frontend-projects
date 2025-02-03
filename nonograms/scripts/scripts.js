import { createPage } from './page-builder.js';
import { changeTheme } from './theme-change.js';
import { randomGame } from "./random-game.js";
import { soundSwitch } from './sound-effects.js';


export let gameState = {
  clickedFieldPoints: [],
  isGameStarted: false,
  isFieldEnable: true,
  isSolutionShown: false,
  timer: undefined,
  timerFinishedTime: 0,
  isSoundOn: true,
  patternName: 'castle',
  gameLevel: 'easy',
};


createPage(gameState);
changeTheme();
randomGame(gameState);
soundSwitch(gameState);
