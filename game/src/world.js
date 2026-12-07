// world.js — the game state, the hotspots, and what each click does.
// The Lantern Keeper: one scene, one small puzzle. Collect the Firefly Jar and the
// Matchbox, then light the Great Lantern before the market opens.

export const HOTSPOTS = [
  { id: 'grandma', label: 'Talk', kind: 'talk', cx: 235, cy: 420 },
  { id: 'jar', label: 'Take', kind: 'take', cx: 905, cy: 470 },
  { id: 'matches', label: 'Take', kind: 'take', cx: 1075, cy: 560 },
  { id: 'lantern', label: 'Light it', kind: 'use', cx: 640, cy: 300 },
];

export function freshState() {
  return {
    jar: false,        // Firefly Jar collected
    matches: false,    // Matchbox collected
    talked: false,     // Grandma Lin spoken to
    lit: false,        // Great Lantern lit
    won: false,
    dialogue: null,    // open dialogue line key, or null
    message: 'The night market hums. Somewhere above the stalls, the Great Lantern has gone dark.',
  };
}

/** What a click on a hotspot does. Returns nothing; mutates `state`. */
export function clickHotspot(state, id) {
  if (state.won) return;
  state.dialogue = null;
  if (id === 'grandma') {
    state.talked = true;
    state.dialogue = 'grandma';
    state.message = 'Grandma Lin smiles and beckons you closer.';
    return;
  }
  if (id === 'jar') {
    if (state.jar) {
      state.message = 'The jar is already in your satchel — the fireflies glow softly inside.';
    } else {
      state.jar = true;
      state.message = 'You take the Firefly Jar. A dozen fireflies swirl inside, warm as candlelight.';
    }
    return;
  }
  if (id === 'matches') {
    if (state.matches) {
      state.message = 'You already have the Matchbox, tucked safely in your satchel.';
    } else {
      state.matches = true;
      state.message = 'You lift the Matchbox from the old chest. One good spark is all it promises.';
    }
    return;
  }
  if (id === 'lantern') {
    if (state.lit) {
      state.message = 'The Great Lantern burns warm and gold. The market glows again.';
      return;
    }
    if (state.jar && state.matches) {
      state.lit = true;
      state.won = true;
      state.message = 'The fireflies rise, the match catches — and the Great Lantern wakes!';
      return;
    }
    const missing = [];
    if (!state.jar) missing.push('the fireflies\u2019 light');
    if (!state.matches) missing.push('a spark');
    state.message = `The Great Lantern is cold and dark. It needs ${missing.join(' and ')} first.`;
  }
}

/** Inventory contents, in strip order. */
export function inventoryItems(state) {
  return [
    { id: 'jar', name: 'Firefly Jar', filled: state.jar },
    { id: 'matches', name: 'Matchbox', filled: state.matches },
  ];
}
