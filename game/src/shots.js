// shots.js — deterministic states for the screenshots, driven by ?shot=.
// The same game code renders every shot; these are just saved states.
//   ?shot=start   the opening scene (default)
//   ?shot=talk    Grandma Lin's dialogue open
//   ?shot=items   both inventory objects collected, lantern still dark
//   ?shot=win     the Great Lantern lit and the ending screen

import { freshState } from './world.js';

export const SHOT_NAMES = ['start', 'talk', 'items', 'win'];

export function stateForShot(shot) {
  const state = freshState();
  if (shot === 'talk') {
    state.talked = true;
    state.dialogue = 'grandma';
    state.message = 'Grandma Lin smiles and beckons you closer.';
  } else if (shot === 'items') {
    state.jar = true;
    state.matches = true;
    state.talked = true;
    state.message = 'Satchel full: the Firefly Jar glows, the Matchbox waits. The Great Lantern is ready.';
  } else if (shot === 'win') {
    state.jar = true;
    state.matches = true;
    state.talked = true;
    state.lit = true;
    state.won = true;
    state.message = 'The fireflies rise, the match catches — and the Great Lantern wakes!';
  }
  return state;
}

export function shotFromUrl() {
  const shot = new URLSearchParams(window.location.search).get('shot');
  return SHOT_NAMES.includes(shot) ? shot : 'start';
}
