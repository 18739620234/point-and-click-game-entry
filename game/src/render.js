// render.js — paints the night-market scene (one inline SVG, no image files)
// and keeps the message bar, dialogue box, inventory strip and win screen in sync.

import { HOTSPOTS, inventoryItems } from './world.js';
import { DIALOGUE } from './dialogue.js';

const JAR_ICON = `<svg viewBox="0 0 40 40" width="34" height="34"><rect x="12" y="10" width="16" height="24" rx="7" fill="#bfe3ff" stroke="#5a4a86" stroke-width="2"/><rect x="15" y="6" width="10" height="5" rx="2" fill="#d9a441"/><circle cx="18" cy="20" r="2.4" fill="#ffe27a"/><circle cx="23" cy="26" r="2.4" fill="#ffe27a"/><circle cx="20" cy="30" r="1.8" fill="#fff3b0"/></svg>`;
const MATCHES_ICON = `<svg viewBox="0 0 40 40" width="34" height="34"><rect x="7" y="13" width="26" height="16" rx="2" fill="#c96f3f" stroke="#5a2c14" stroke-width="2"/><rect x="7" y="13" width="7" height="16" fill="#7a3b1d"/><line x1="14" y1="17" x2="30" y2="17" stroke="#ffe9a8" stroke-width="1.4"/><line x1="14" y1="21" x2="30" y2="21" stroke="#ffe9a8" stroke-width="1.4"/><line x1="14" y1="25" x2="26" y2="25" stroke="#ffe9a8" stroke-width="1.4"/></svg>`;

function stars() {
  const pts = [[60,60],[180,40],[300,90],[420,50],[540,80],[700,45],[820,70],[950,40],[1080,80],[1200,50],[150,150],[380,130],[640,120],[900,140],[1140,150],[240,200],[760,190],[1020,200]];
  return pts.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i % 3 === 0 ? 2.6 : 1.6}" fill="#fff7d6" opacity="${0.5 + (i % 4) * 0.12}"/>`).join('');
}

function stringLights(y1, y2, sag) {
  const bulbs = [];
  for (let i = 0; i <= 12; i++) {
    const t = i / 12;
    const x = 60 + t * 1160;
    const y = y1 + (y2 - y1) * t + Math.sin(t * Math.PI) * sag;
    const c = ['#ffd97a', '#ff9d7a', '#9be8ff', '#ffb3d9'][i % 4];
    bulbs.push(`<line x1="${x}" y1="${y}" x2="${x}" y2="${y + 9}" stroke="#3a2c14" stroke-width="1.5"/><circle cx="${x}" cy="${y + 13}" r="5" fill="${c}"/>`);
  }
  return `<path d="M60 ${y1} Q 640 ${y1 + sag * 2 + (y2 - y1)} 1220 ${y2}" fill="none" stroke="#3a2c14" stroke-width="2"/>${bulbs.join('')}`;
}

/** The whole painted scene as one SVG string. `lit` swaps the Great Lantern to glowing. */
export function sceneSvg(state) {
  const lit = state.lit;
  const lanternFill = lit ? 'url(#lanternLit)' : 'url(#lanternDark)';
  const glow = lit ? '<circle class="lantern-lit-glow" cx="640" cy="300" r="150" fill="url(#goldGlow)"/>' : '';
  const flame = lit ? '<ellipse class="flame" cx="640" cy="305" rx="16" ry="26" fill="#fff3b0"/><ellipse class="flame" cx="640" cy="308" rx="9" ry="16" fill="#ffdf6b"/>' : '';
  const jarHere = state.jar ? '' : `
    <g id="prop-jar">
      <rect x="880" y="440" width="52" height="62" rx="16" fill="#cfe8ff" opacity="0.9" stroke="#5a4a86" stroke-width="2"/>
      <rect x="892" y="432" width="28" height="10" rx="4" fill="#d9a441"/>
      <circle class="firefly" cx="898" cy="470" r="4" fill="#ffe27a"/><circle class="firefly" cx="916" cy="482" r="4" fill="#ffe27a"/><circle class="firefly" cx="908" cy="458" r="3" fill="#fff3b0"/>
    </g>`;
  const matchesHere = state.matches ? '' : `
    <g id="prop-matches">
      <rect x="1052" y="536" width="46" height="26" rx="3" fill="#c96f3f" stroke="#5a2c14" stroke-width="2"/>
      <rect x="1052" y="536" width="12" height="26" fill="#7a3b1d"/>
    </g>`;
  const fireflies = [[520, 520], [580, 600], [700, 540], [760, 620], [460, 640], [820, 480]]
    .map(([x, y], i) => `<circle class="firefly" style="animation-delay:${i * 0.7}s" cx="${x}" cy="${y}" r="4" fill="#ffe27a"/>`).join('');

  return `<svg viewBox="0 0 1280 800" role="img" aria-label="A night market stall under string lights, with the Great Lantern hanging dark above it">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#171233"/><stop offset="0.55" stop-color="#3a2560"/><stop offset="1" stop-color="#8a4a3a"/>
    </linearGradient>
    <linearGradient id="ground" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#6b4a2f"/><stop offset="1" stop-color="#3d2a1a"/>
    </linearGradient>
    <radialGradient id="goldGlow" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="#ffdf6b" stop-opacity="0.85"/><stop offset="1" stop-color="#ffdf6b" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="lanternLit" cx="0.5" cy="0.4" r="0.65">
      <stop offset="0" stop-color="#fff3b0"/><stop offset="0.6" stop-color="#ffcf5e"/><stop offset="1" stop-color="#e89b2e"/>
    </radialGradient>
    <radialGradient id="lanternDark" cx="0.5" cy="0.4" r="0.65">
      <stop offset="0" stop-color="#b9c4d6"/><stop offset="1" stop-color="#7d8aa5"/>
    </radialGradient>
  </defs>

  <rect width="1280" height="800" fill="url(#sky)"/>
  ${stars()}
  <circle cx="1120" cy="90" r="38" fill="#f7ead0"/><circle cx="1108" cy="82" r="8" fill="#e8d5a8" opacity="0.7"/><circle cx="1132" cy="100" r="6" fill="#e8d5a8" opacity="0.6"/>

  <g fill="#241a3d">
    <rect x="0" y="470" width="1280" height="130"/>
    <path d="M80 470 L130 410 L180 470 Z"/><rect x="118" y="430" width="24" height="40"/>
    <path d="M1020 470 L1090 400 L1160 470 Z"/><rect x="1078" y="420" width="24" height="50"/>
    <rect x="330" y="440" width="90" height="30"/><rect x="850" y="450" width="70" height="20"/>
  </g>
  <rect x="0" y="600" width="1280" height="200" fill="url(#ground)"/>
  <g stroke="#2c1f12" stroke-width="2" opacity="0.55">
    <line x1="0" y1="660" x2="1280" y2="660"/><line x1="0" y1="720" x2="1280" y2="720"/>
    ${[90, 260, 430, 600, 770, 940, 1110].map((x) => `<line x1="${x}" y1="600" x2="${x - 30}" y2="800"/>`).join('')}
  </g>

  ${stringLights(120, 150, 60)}
  ${stringLights(210, 180, 50)}

  <!-- Tea stall, left -->
  <g>
    <rect x="90" y="330" width="14" height="270" fill="#5a3a1c"/><rect x="330" y="330" width="14" height="270" fill="#5a3a1c"/>
    <path d="M70 330 L364 330 L340 278 L94 278 Z" fill="#c94f43"/>
    <path d="M70 330 L364 330 L340 278 L94 278 Z" fill="none" stroke="#8a2f26" stroke-width="2"/>
    <g fill="#f5e9c8" opacity="0.9"><rect x="104" y="278" width="26" height="52"/><rect x="156" y="278" width="26" height="52"/><rect x="208" y="278" width="26" height="52"/><rect x="260" y="278" width="26" height="52"/><rect x="312" y="278" width="26" height="52"/></g>
    <rect x="80" y="470" width="280" height="130" rx="6" fill="#7a4a22"/>
    <rect x="80" y="470" width="280" height="16" fill="#9c652f"/>
    <g><ellipse cx="150" cy="462" rx="26" ry="10" fill="#3f6fb5"/><circle cx="150" cy="440" r="18" fill="#3f6fb5"/><rect x="142" y="418" width="16" height="10" rx="4" fill="#2c4f85"/><path d="M168 436 q18 4 0 16" fill="none" stroke="#2c4f85" stroke-width="5"/></g>
    <g><rect x="215" y="448" width="20" height="16" rx="3" fill="#f5e9c8"/><rect x="275" y="448" width="20" height="16" rx="3" fill="#f5e9c8"/></g>
    <path d="M150 412 q6 -12 0 -22 M162 414 q-6 -12 0 -22" stroke="#fff" stroke-width="2.5" fill="none" opacity="0.5"/>
  </g>

  <!-- Grandma Lin behind the tea stall -->
  <g>
    <rect x="228" y="448" width="14" height="22" fill="#f2c9a0"/>
    <path d="M187 532 q0 -86 48 -86 q48 0 48 86 Z" fill="#7a4a8a"/>
    <path d="M187 532 q0 -86 48 -86 q48 0 48 86" fill="none" stroke="#5a3468" stroke-width="2"/>
    <circle cx="235" cy="462" r="6" fill="#ffd97a"/>
    <circle cx="235" cy="420" r="33" fill="#f2c9a0"/>
    <path d="M202 420 q-4 -50 33 -50 q37 0 33 50 q-6 -21 -33 -21 q-27 0 -33 21" fill="#cfd2d8"/>
    <circle cx="235" cy="372" r="12" fill="#cfd2d8"/><rect x="228" y="358" width="14" height="8" rx="3" fill="#c94f43"/>
    <circle cx="224" cy="420" r="3" fill="#2a1c05"/><circle cx="246" cy="420" r="3" fill="#2a1c05"/>
    <path d="M226 434 q9 8 18 0" stroke="#8a4a3a" stroke-width="2.5" fill="none"/>
  </g>

  <!-- Mira, the lantern keeper -->
  <g>
    <ellipse cx="520" cy="688" rx="52" ry="10" fill="#000" opacity="0.3"/>
    <path d="M500 688 L492 580 q0 -26 28 -26 q28 0 28 26 L540 688 Z" fill="#2e6f8e"/>
    <path d="M500 688 L492 580 q0 -26 28 -26 q28 0 28 26 L540 688 Z" fill="none" stroke="#1e4a60" stroke-width="2"/>
    <rect x="489" y="566" width="10" height="78" rx="5" fill="#f2c9a0"/>
    <rect x="541" y="566" width="10" height="78" rx="5" fill="#f2c9a0"/>
    <circle cx="494" cy="650" r="7" fill="#f2c9a0"/><circle cx="546" cy="650" r="7" fill="#f2c9a0"/>
    <circle cx="520" cy="540" r="26" fill="#f2c9a0"/>
    <circle cx="511" cy="540" r="3" fill="#2a1c05"/><circle cx="529" cy="540" r="3" fill="#2a1c05"/>
    <path d="M512 552 q8 7 16 0" stroke="#8a4a3a" stroke-width="2.5" fill="none"/>
    <path d="M492 540 q-6 -60 28 -60 q34 0 28 60 q-4 -30 -28 -30 q-24 0 -28 30" fill="#3a2418"/>
    <path d="M494 512 q26 -26 52 0 l4 -18 q-30 -22 -60 0 Z" fill="#3a2418"/>
    <rect x="540" y="560" width="26" height="34" rx="6" fill="#b5651d"/>
    <rect x="540" y="560" width="26" height="8" rx="4" fill="#8a4a14"/>
  </g>

  <!-- The Great Lantern, centre, on its pole -->
  <g>
    <rect x="632" y="180" width="16" height="420" fill="#4a2f16"/>
    <rect x="600" y="180" width="80" height="12" rx="4" fill="#6b4a2f"/>
    ${glow}
    <line x1="640" y1="192" x2="640" y2="222" stroke="#2a1c05" stroke-width="4"/>
    <ellipse cx="640" cy="300" rx="86" ry="92" fill="${lanternFill}" stroke="#8a5a1a" stroke-width="3"/>
    <ellipse cx="640" cy="300" rx="86" ry="92" fill="none" stroke="#a87c2e" stroke-width="1.5" opacity="0.6"/>
    <path d="M566 260 q74 -26 148 0 M560 300 q80 -14 160 0 M566 340 q74 26 148 0" stroke="#a87c2e" stroke-width="2" fill="none" opacity="0.7"/>
    ${flame}
    <rect x="618" y="196" width="44" height="12" rx="4" fill="#c94f43"/>
    <rect x="618" y="388" width="44" height="12" rx="4" fill="#c94f43"/>
    <path d="M622 400 h36 l-6 26 h-24 Z" fill="#ffd97a"/>
    <text x="640" y="252" text-anchor="middle" font-size="26" fill="${lit ? '#7a4a00' : '#4a5a75'}" font-family="Georgia, serif" font-weight="bold">&#22823;</text>
  </g>

  <!-- Crates and the old chest, right -->
  <g>
    <rect x="850" y="520" width="120" height="80" fill="#8a5a2e"/>
    <rect x="850" y="520" width="120" height="80" fill="none" stroke="#5a3a1c" stroke-width="3"/>
    <line x1="850" y1="560" x2="970" y2="560" stroke="#5a3a1c" stroke-width="2"/><line x1="910" y1="520" x2="910" y2="600" stroke="#5a3a1c" stroke-width="2"/>
    ${jarHere}
    <rect x="1000" y="540" width="130" height="70" rx="6" fill="#6b4a2f"/>
    <rect x="1000" y="540" width="130" height="70" rx="6" fill="none" stroke="#3d2a1a" stroke-width="3"/>
    <rect x="1000" y="528" width="130" height="22" rx="8" fill="#8a5a2e"/>
    <rect x="1058" y="566" width="14" height="18" rx="3" fill="#ffd97a"/>
    ${matchesHere}
  </g>

  ${fireflies}
  ${hotspotLayer(state)}
</svg>`;
}

function hotspotLayer(state) {
  return HOTSPOTS.map((h) => {
    const hidden = (h.id === 'jar' && state.jar) || (h.id === 'matches' && state.matches);
    if (hidden) return '';
    const w = h.label.length * 9 + 26;
    return `<g class="hotspot" data-hotspot="${h.id}" tabindex="0" role="button" aria-label="${h.label} hotspot">
      <circle class="pulse" cx="${h.cx}" cy="${h.cy}" r="46"/>
      <circle class="ring" cx="${h.cx}" cy="${h.cy}" r="46"/>
      <g transform="translate(${h.cx - w / 2}, ${h.cy - 78})">
        <rect class="tag-bg" width="${w}" height="26" rx="13"/>
        <text class="tag" x="${w / 2}" y="18" text-anchor="middle">${h.label}</text>
      </g>
    </g>`;
  }).join('');
}

const $ = (sel) => document.querySelector(sel);

export function mountScene(state) {
  $('#scene').innerHTML = sceneSvg(state);
}

export function syncUi(state) {
  $('#scene').innerHTML = sceneSvg(state);
  $('#message-bar').textContent = state.message;
  const dlg = $('#dialogue');
  if (state.dialogue && DIALOGUE[state.dialogue]) {
    dlg.hidden = false;
    $('#dialogue-speaker').textContent = DIALOGUE[state.dialogue].speaker;
    $('#dialogue-text').textContent = DIALOGUE[state.dialogue].text;
  } else {
    dlg.hidden = true;
  }
  for (const item of inventoryItems(state)) {
    const slot = $(`#slot-${item.id}`);
    slot.classList.toggle('filled', item.filled);
    slot.classList.toggle('empty', !item.filled);
    slot.querySelector('.slot-icon').innerHTML = item.id === 'jar' ? JAR_ICON : MATCHES_ICON;
    slot.querySelector('.slot-name').textContent = item.filled ? item.name : `${item.name}?`;
  }
  $('#win-screen').hidden = !state.won;
}
