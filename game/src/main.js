// main.js — boots The Lantern Keeper: renders the scene, wires clicks, sound and restart.

import { freshState, clickHotspot } from './world.js';
import { mountScene, syncUi } from './render.js';
import { stateForShot, shotFromUrl } from './shots.js';
import { playClick, playPickup, playTalk, playWin, setSoundEnabled } from './sound.js';

let state = stateForShot(shotFromUrl());
let soundOn = true;

function afterClick(id, wasWon) {
  if (id === 'grandma') playTalk();
  else if (id === 'jar' || id === 'matches') playPickup();
  else playClick();
  if (state.won && !wasWon) playWin();
  syncUi(state);
}

function bindHotspots() {
  document.querySelector('#scene').addEventListener('click', (ev) => {
    const spot = ev.target.closest('[data-hotspot]');
    if (!spot) return;
    const id = spot.getAttribute('data-hotspot');
    const wasWon = state.won;
    clickHotspot(state, id);
    afterClick(id, wasWon);
  });
  document.querySelector('#scene').addEventListener('keydown', (ev) => {
    if (ev.key !== 'Enter' && ev.key !== ' ') return;
    const spot = ev.target.closest('[data-hotspot]');
    if (!spot) return;
    ev.preventDefault();
    const id = spot.getAttribute('data-hotspot');
    const wasWon = state.won;
    clickHotspot(state, id);
    afterClick(id, wasWon);
  });
}

function bindChrome() {
  document.querySelector('#dialogue-close').addEventListener('click', () => {
    state.dialogue = null;
    playClick();
    syncUi(state);
  });
  document.querySelector('#play-again').addEventListener('click', () => {
    state = freshState();
    playClick();
    syncUi(state);
  });
  document.querySelector('#sound-toggle').addEventListener('click', (ev) => {
    soundOn = !soundOn;
    setSoundEnabled(soundOn);
    ev.currentTarget.innerHTML = soundOn ? '&#9834; Sound: on' : '&#9834; Sound: off';
    if (soundOn) playClick();
  });
}

mountScene(state);
syncUi(state);
bindHotspots();
bindChrome();
