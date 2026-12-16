// Lantern & Lens — eight painted scenes, nine differences each (72 in all).
//
// draw(g, v): v is the set of difference ids switched ON. Panel A draws with
// an empty set, panel B with every id, so the pictures differ only at the
// listed spots. Difference kinds are mixed on purpose: missing, extra,
// colour, text/number, count, direction and pattern changes.

import {
  scatter, grad, fillRR, strokeRR, circ, ring, ell, poly, line, curve, text,
  star, glow, cloud, bird, pine, roundTree, flower, lampPost, cat, person,
  windowPane, bunting, bulbString, lantern, clockFace, shadow, signBoard,
} from './art.js';

// ---------------------------------------------------------- 1 · night market
function drawMarket(g, v) {
  g.fillStyle = grad(g, 0, 0, 0, 600, [[0, '#1d2350'], [0.55, '#3a2f63'], [1, '#5c3a5e']]);
  g.fillRect(0, 0, 600, 600);
  for (const [x, y, s] of scatter(11, 70, 6, 6, 594, 210)) circ(g, x, y, 1 + s * 1.6, 'rgba(255,244,200,0.75)');
  // moon — difference: crescent becomes a full disc (pattern)
  glow(g, 512, 78, 74, 'rgba(255,240,190,0.55)');
  circ(g, 512, 78, 34, '#ffeeb8');
  circ(g, 500, 66, 7, 'rgba(220,190,120,0.55)');
  circ(g, 524, 90, 5, 'rgba(220,190,120,0.5)');
  if (!v.has('moon')) circ(g, 532, 64, 30, '#272a5c');
  // rooftops silhouette
  poly(g, [[0, 262], [70, 214], [150, 252], [228, 206], [318, 250], [402, 210], [486, 248], [560, 216], [600, 240], [600, 330], [0, 330]], '#2b2450');
  for (const [x, y] of [[52, 272], [128, 282], [262, 274], [352, 284], [446, 276], [540, 284]]) {
    windowPane(g, x, y, 26, 32, true, '#1d1838');
  }
  // cat on the roof — difference: gone in B (missing)
  if (!v.has('roofcat')) cat(g, 492, 240, 0.85, '#171233');
  // festival sign — difference: a letter sneaks in (text)
  line(g, 190, 150, 190, 172, '#171233', 5); line(g, 410, 150, 410, 172, '#171233', 5);
  signBoard(g, 168, 172, 264, 48, v.has('sign') ? 'LANTERN NIGHTS' : 'LANTERN NIGHT', '#7c2d3e', '#ffe3a1', 25);
  // bulb strings
  bulbString(g, 8, 96, 300, 66, 40, 9, ['#ffd166', '#f28bb4', '#7fd8c8', '#ffb35c']);
  bulbString(g, 300, 66, 592, 110, 44, 9, ['#7fd8c8', '#ffd166', '#f28bb4', '#ffb35c']);
  bulbString(g, 20, 250, 580, 238, 30, 11, ['#ffb35c', '#ffd166', '#f28bb4']);
  // big lanterns — left one changes colour, right one changes pattern
  line(g, 96, 96, 96, 112, '#171233', 3);
  lantern(g, 96, 158, 42, v.has('biglantern') ? '#2fa8a0' : '#e85d4f', 'dots');
  line(g, 448, 100, 448, 114, '#171233', 3);
  lantern(g, 448, 152, 34, '#f2a541', v.has('pattern') ? 'stripes' : 'dots');
  lantern(g, 540, 196, 26, '#b565a7', 'plain');
  lantern(g, 44, 330, 24, '#f2a541', 'dots');
  // street
  g.fillStyle = grad(g, 0, 430, 0, 600, [[0, '#4a3560'], [1, '#33244a']]);
  g.fillRect(0, 430, 600, 170);
  for (const [x, y, s] of scatter(23, 46, 8, 448, 592, 592)) ell(g, x, y, 16 + s * 14, 5 + s * 3, 'rgba(255,220,180,0.10)');
  // left food stall with price board — difference: 12 becomes 21 (number)
  fillRR(g, 56, 356, 196, 128, 8, '#6d4630');
  poly(g, [[44, 360], [264, 360], [238, 316], [70, 316]], '#c0392b');
  for (let i = 0; i < 6; i++) poly(g, [[70 + i * 28, 316], [84 + i * 28, 316], [90 + i * 28, 360], [62 + i * 28, 360]], i % 2 ? '#f6e3c5' : '#c0392b');
  fillRR(g, 66, 392, 176, 16, 4, '#8a5a3b');
  for (let i = 0; i < 5; i++) { circ(g, 92 + i * 34, 384, 11, '#f2c49b'); ell(g, 92 + i * 34, 378, 7, 5, '#e88ca0'); }
  person(g, 154, 428, 0.92, '#2fa8a0');
  fillRR(g, 56, 402, 196, 82, 8, '#6d4630');
  fillRR(g, 66, 392, 176, 16, 4, '#8a5a3b');
  signBoard(g, 108, 424, 92, 40, v.has('price') ? '21' : '12', '#fff3d6', '#7c2d3e', 28);
  text(g, 'BUNS', 154, 478, 15, '#ffe3a1');
  // middle dumpling steamer — difference: two dumplings vanish (count)
  fillRR(g, 286, 448, 128, 66, 8, '#8a5a3b');
  ell(g, 350, 448, 72, 16, '#c99a63');
  const dumplings = v.has('dumplings') ? 3 : 5;
  for (let i = 0; i < dumplings; i++) {
    const x = 306 + i * 22 + (dumplings === 3 ? 22 : 0);
    ell(g, x, 442, 11, 8, '#fff6e3');
    curve(g, [[x - 7, 440], [x, 434], [x + 7, 440]], '#e8cfa0', 2.4);
  }
  curve(g, [[330, 424], [322, 406], [332, 390]], 'rgba(255,255,255,0.65)', 4);
  curve(g, [[366, 424], [374, 406], [364, 390]], 'rgba(255,255,255,0.55)', 4);
  text(g, 'STEAMERS', 350, 492, 14, '#ffe3a1');
  // right toy stall + balloon — difference: an extra balloon (extra)
  fillRR(g, 448, 366, 128, 118, 8, '#5b4a7a');
  poly(g, [[438, 370], [586, 370], [562, 330], [462, 330]], '#2fa8a0');
  for (let i = 0; i < 4; i++) star(g, 478 + i * 26, 404, 10, ['#ffd166', '#f28bb4', '#7fd8c8', '#ffb35c'][i]);
  for (let i = 0; i < 3; i++) { circ(g, 482 + i * 32, 446, 13, ['#e85d4f', '#ffd166', '#7fd8c8'][i]); }
  person(g, 512, 442, 0.85, '#b565a7');
  fillRR(g, 448, 420, 128, 64, 8, '#5b4a7a');
  for (let i = 0; i < 3; i++) { circ(g, 482 + i * 32, 446, 13, ['#e85d4f', '#ffd166', '#7fd8c8'][i]); }
  if (v.has('balloon')) {
    line(g, 540, 344, 532, 392, 'rgba(255,240,220,0.8)', 2);
    ell(g, 542, 318, 21, 26, '#f28bb4');
    poly(g, [[538, 344], [546, 344], [542, 352]], '#d96a9c');
    ell(g, 534, 306, 6, 10, 'rgba(255,255,255,0.55)', -0.4);
  }
  // crowd — child's hat is a difference (missing)
  person(g, 120, 566, 1.05, '#e8a33d');
  person(g, 196, 576, 0.82, '#7fd8c8', '#c98a5e', '#201812');
  if (!v.has('hat')) {
    ell(g, 196, 512, 17, 6, '#e85d4f');
    fillRR(g, 184, 496, 24, 17, 7, '#e85d4f');
    circ(g, 196, 494, 5, '#ffd166');
  }
  person(g, 468, 568, 1.0, '#f28bb4', '#8a5a3b', '#120e0a');
  person(g, 540, 578, 0.78, '#ffd166');
  cat(g, 292, 568, 0.8, '#241b45');
  lampPost(g, 24, 560, 0.95, true);
  // kite flag
  line(g, 268, 300, 268, 356, '#171233', 4);
  const dir = 1;
  poly(g, [[268, 300], [268 + dir * 44, 312], [268, 326]], '#ffd166');
  circ(g, 268, 298, 4, '#ffe3a1');
}

// ---------------------------------------------------------- 2 · aquarium
function fish(g, x, y, s, body, fin, flip = 1, stripes = 0) {
  g.save(); g.translate(x, y); g.scale(flip * s, s);
  poly(g, [[-26, 0], [-46, -16], [-42, 0], [-46, 16]], fin);
  ell(g, 0, 0, 32, 17, body);
  poly(g, [[-4, -14], [10, -26], [16, -12]], fin);
  for (let i = 0; i < stripes; i++) {
    g.save();
    g.beginPath(); g.ellipse(0, 0, 32, 17, 0, 0, Math.PI * 2); g.clip();
    g.fillStyle = '#ffffff';
    g.fillRect(12 - i * 16, -18, 8, 36);
    g.restore();
  }
  circ(g, 20, -4, 4, '#ffffff'); circ(g, 21, -4, 2.2, '#1d2b45');
  curve(g, [[28, 4], [24, 7], [19, 6]], 'rgba(29,43,69,0.6)', 2);
  ell(g, 2, 6, 12, 6, 'rgba(255,255,255,0.35)', -0.3);
  g.restore();
}

function jelly(g, x, y, s, color) {
  glow(g, x, y, 40 * s, 'rgba(180,220,255,0.4)');
  g.beginPath(); g.arc(x, y, 24 * s, Math.PI, 0); g.closePath();
  g.fillStyle = color; g.fill();
  ell(g, x, y, 24 * s, 6 * s, color);
  for (const dx of [-16, -6, 4, 14]) {
    curve(g, [[x + dx * s, y + 4 * s], [x + (dx + 6) * s, y + 26 * s], [x + dx * s, y + 46 * s]], color, 3.4 * s);
  }
  circ(g, x - 8 * s, y - 12 * s, 3.4 * s, 'rgba(255,255,255,0.8)');
  circ(g, x + 7 * s, y - 8 * s, 2.6 * s, 'rgba(255,255,255,0.7)');
}

function coralBranch(g, x, y, s, color) {
  line(g, x, y, x, y - 46 * s, color, 10 * s);
  line(g, x, y - 30 * s, x - 24 * s, y - 58 * s, color, 8 * s);
  line(g, x, y - 38 * s, x + 22 * s, y - 68 * s, color, 8 * s);
  line(g, x - 24 * s, y - 58 * s, x - 34 * s, y - 82 * s, color, 6 * s);
  line(g, x + 22 * s, y - 68 * s, x + 30 * s, y - 92 * s, color, 6 * s);
  line(g, x - 12 * s, y - 44 * s, x - 30 * s, y - 66 * s, color, 6 * s);
  line(g, x + 10 * s, y - 52 * s, x + 34 * s, y - 74 * s, color, 6 * s);
  for (const [dx, dy] of [[0, -48], [-34, -84], [30, -94], [-24, -60], [22, -70], [-30, -68], [34, -76]]) circ(g, x + dx * s, y + dy * s, 6 * s, color);
}

function drawAquarium(g, v) {
  g.fillStyle = grad(g, 0, 0, 0, 600, [[0, '#7fd0e8'], [0.45, '#2e8fb8'], [1, '#14507e']]);
  g.fillRect(0, 0, 600, 600);
  // light rays + surface
  for (const [x, w] of [[70, 60], [210, 84], [390, 66], [510, 52]]) {
    poly(g, [[x, 0], [x + w, 0], [x + w + 90, 470], [x + 60, 470]], 'rgba(255,255,255,0.10)');
  }
  for (let i = 0; i < 8; i++) ell(g, 40 + i * 76, 12, 44, 10, 'rgba(255,255,255,0.35)');
  for (const [x, y, s] of scatter(31, 60, 8, 30, 592, 520)) circ(g, x, y, 1 + s * 2, 'rgba(255,255,255,0.35)');
  // sandy floor + rocks
  g.fillStyle = grad(g, 0, 492, 0, 600, [[0, '#ecd9a8'], [1, '#d9bc7e']]);
  g.beginPath(); g.moveTo(0, 516);
  g.quadraticCurveTo(150, 492, 300, 512); g.quadraticCurveTo(460, 532, 600, 506);
  g.lineTo(600, 600); g.lineTo(0, 600); g.closePath(); g.fill();
  ell(g, 96, 530, 74, 30, '#7d8aa0'); ell(g, 520, 536, 84, 32, '#6d7c94');
  ell(g, 300, 556, 110, 26, '#8d9ab0');
  // tank sign — difference: tank number changes (number)
  signBoard(g, 216, 40, 168, 44, v.has('tank') ? 'CORAL COVE · 1' : 'CORAL COVE · 7', '#0f3d5c', '#bfeaf7', 19);
  // turtle — difference: it turns around (direction)
  g.save(); g.translate(150, 168); g.scale((v.has('turtle') ? -1 : 1), 1);
  ell(g, -34, 16, 16, 8, '#5da87a', 0.6); ell(g, 34, 18, 16, 8, '#5da87a', -0.5);
  ell(g, 0, 0, 52, 34, '#3e8a5f');
  ell(g, 0, -4, 42, 26, '#57a873');
  for (const [dx, dy] of [[-20, -12], [4, -18], [24, -6], [-6, 6], [16, 10]]) {
    poly(g, [[dx - 10, dy], [dx, dy - 9], [dx + 10, dy], [dx, dy + 9]], '#2f6e4c');
  }
  circ(g, 58, -8, 13, '#6fbf8d');
  circ(g, 62, -11, 2.6, '#1d2b45');
  curve(g, [[66, -2], [62, 2], [57, 1]], '#2f6e4c', 2);
  g.restore();
  // clownfish — difference: a stripe disappears (pattern/count)
  fish(g, 452, 150, 1.15, '#f2762e', '#d95d1e', -1, v.has('stripes') ? 2 : 3);
  fish(g, 330, 238, 0.8, v.has('yellowfish') ? '#b565a7' : '#ffd166', v.has('yellowfish') ? '#8a4a80' : '#e8a33d', 1);
  fish(g, 96, 330, 0.72, '#f28bb4', '#d96a9c', 1);
  fish(g, 520, 300, 0.66, '#7fd8c8', '#3fae8c', -1);
  // school of small fish
  for (let i = 0; i < 7; i++) fish(g, 236 + (i % 4) * 34, 128 + Math.floor(i / 4) * 30, 0.34, '#bfeaf7', '#7fb8d9', 1);
  // jellyfish — difference: an extra one drifts in (extra)
  jelly(g, 76, 96, 0.9, 'rgba(242,139,180,0.85)');
  if (v.has('jelly')) jelly(g, 540, 420, 1.0, 'rgba(167,139,250,0.9)');
  // seahorse — difference: gone in B (missing)
  if (!v.has('seahorse')) {
    g.save(); g.translate(252, 392);
    curve(g, [[0, -34], [16, -18], [8, 6]], '#f2a541', 13);
    curve(g, [[8, 6], [2, 28], [-14, 30]], '#f2a541', 10);
    curve(g, [[-14, 30], [-26, 22], [-18, 12]], '#e08a2e', 7);
    circ(g, 2, -38, 11, '#f2a541');
    line(g, 10, -36, 26, -32, '#f2a541', 7);
    poly(g, [[-8, -46], [-2, -58], [4, -46]], '#e08a2e');
    circ(g, 4, -40, 2.4, '#1d2b45');
    poly(g, [[-10, -12], [-30, -22], [-26, 2]], 'rgba(242,165,65,0.75)');
    for (const dy of [-22, -8, 6]) line(g, -8, dy, 12, dy + 3, 'rgba(180,110,30,0.6)', 3);
    g.restore();
  }
  // coral — difference: the big coral changes colour
  coralBranch(g, 110, 548, 1.15, v.has('coral') ? '#b565a7' : '#f2762e');
  coralBranch(g, 492, 552, 0.95, '#f28bb4');
  coralBranch(g, 392, 560, 0.7, '#e85d4f');
  // anemone + seaweed
  for (let i = 0; i < 9; i++) {
    const a = (i / 8 - 0.5) * 1.6;
    curve(g, [[196, 548], [196 + Math.sin(a) * 26, 522], [196 + Math.sin(a) * 38, 502]], '#7fd8c8', 5);
    circ(g, 196 + Math.sin(a) * 38, 500, 4.4, '#bfeaf7');
  }
  for (const x of [36, 566, 330]) {
    curve(g, [[x, 560], [x - 14, 500], [x + 6, 448]], '#2f8a5f', 9);
    curve(g, [[x + 16, 560], [x + 26, 512], [x + 12, 472]], '#3fae72', 7);
  }
  // treasure chest + starfish — difference: starfish appears (extra)
  fillRR(g, 420, 500, 92, 52, 8, '#7a4a30');
  g.beginPath(); g.arc(466, 502, 46, Math.PI, 0); g.closePath();
  g.fillStyle = '#8a5a3b'; g.fill();
  fillRR(g, 458, 486, 16, 66, 4, '#e8a33d');
  circ(g, 466, 522, 9, '#ffd166'); circ(g, 466, 522, 4, '#8a5a2b');
  for (const [x, y] of [[438, 492], [466, 484], [494, 492]]) circ(g, x, y, 7, '#ffd166');
  star(g, 150, 566, 17, '#f28b4c', 0.4);
  if (v.has('starfish')) star(g, 300, 500, 16, '#e85d8a', -0.3);
  // bubble column — difference: fewer bubbles rise (count)
  const bubbles = v.has('bubbles') ? 3 : 6;
  for (let i = 0; i < bubbles; i++) {
    const x = 356 + (i % 2) * 18, y = 452 - i * 34;
    ring(g, x, y, 7 + (i % 3) * 2.4, 'rgba(255,255,255,0.85)', 2.2);
    circ(g, x - 3, y - 3, 2, 'rgba(255,255,255,0.9)');
  }
  // diver's helmet resting on a rock (set dressing)
  circ(g, 66, 452, 26, '#c9a227');
  circ(g, 66, 452, 17, '#9fc6dd');
  circ(g, 60, 446, 5, 'rgba(255,255,255,0.8)');
  fillRR(g, 44, 474, 44, 9, 4, '#8a6a1e');
}

// ---------------------------------------------------------- 3 · snow station
function drawStation(g, v) {
  g.fillStyle = grad(g, 0, 0, 0, 600, [[0, '#a8c8e8'], [0.5, '#d6e6f5'], [1, '#eef4fb']]);
  g.fillRect(0, 0, 600, 600);
  glow(g, 84, 76, 70, 'rgba(255,236,180,0.8)');
  circ(g, 84, 76, 32, '#ffe9a8');
  cloud(g, 250, 66, 0.9, 'rgba(255,255,255,0.92)');
  cloud(g, 480, 52, 0.75, 'rgba(255,255,255,0.85)');
  // mountains
  poly(g, [[-20, 330], [120, 120], [260, 330]], '#7d94b8');
  poly(g, [[86, 172], [120, 120], [156, 174], [136, 162], [120, 182], [104, 160]], '#ffffff');
  poly(g, [[180, 330], [350, 96], [520, 330]], '#8fa8c8');
  poly(g, [[306, 158], [350, 96], [396, 160], [372, 146], [350, 172], [328, 144]], '#ffffff');
  poly(g, [[420, 330], [540, 170], [640, 330]], '#7d94b8');
  poly(g, [[512, 208], [540, 170], [570, 210], [552, 198], [540, 216], [526, 196]], '#ffffff');
  // snowy ground
  g.fillStyle = grad(g, 0, 330, 0, 600, [[0, '#f4f8fd'], [1, '#dbe7f5']]);
  g.fillRect(0, 330, 600, 270);
  for (const [x, y, s] of scatter(41, 90, 4, 8, 596, 560)) circ(g, x, y, 1.4 + s * 2.6, 'rgba(255,255,255,0.9)');
  pine(g, 44, 420, 1.25, '#2f5a46', '#3d7260', true);
  pine(g, 556, 428, 1.1, '#2f5a46', '#3d7260', true);
  // pine star — difference: the star is gone (missing)
  if (!v.has('pinestar')) star(g, 44, 262, 13, '#ffd166');
  // station building
  fillRR(g, 176, 300, 248, 150, 8, '#a85a4a');
  for (let i = 0; i < 5; i++) line(g, 176, 330 + i * 28, 424, 330 + i * 28, 'rgba(120,55,40,0.45)', 3);
  poly(g, [[160, 304], [440, 304], [398, 248], [202, 248]], '#5b4636');
  poly(g, [[160, 304], [440, 304], [424, 286], [176, 286]], '#ffffff');
  // sign — difference: a letter changes (text)
  signBoard(g, 206, 316, 188, 40, v.has('sign') ? 'SNOWPEAKS' : 'SNOWPEAK', '#33415e', '#ffe9a8', 24);
  // clock — difference: the time jumps (number/direction of hands)
  if (v.has('clock')) clockFace(g, 300, 262, 27, 4, 35);
  else clockFace(g, 300, 262, 27, 10, 10);
  // windows — difference: one goes dark (colour/light)
  windowPane(g, 196, 372, 44, 52, true, '#5b4636');
  windowPane(g, 360, 372, 44, 52, !v.has('window'), '#5b4636');
  fillRR(g, 278, 380, 44, 70, 6, '#4a3226');
  circ(g, 314, 416, 4, '#ffd166');
  // platform + tracks
  fillRR(g, 0, 450, 600, 26, 0, '#b8c4d6');
  fillRR(g, 0, 476, 600, 8, 0, '#8d9ab0');
  for (let i = 0; i < 14; i++) fillRR(g, 8 + i * 44, 522, 30, 10, 3, '#7a5a42');
  line(g, 0, 520, 600, 520, '#5d6b82', 6);
  line(g, 0, 540, 600, 540, '#5d6b82', 6);
  // train — carriage colour + number are differences
  const carriage = v.has('carriage') ? '#2fa8a0' : '#c0392b';
  fillRR(g, 60, 430, 210, 76, 14, carriage);
  fillRR(g, 60, 430, 210, 18, 9, '#f6e3c5');
  for (let i = 0; i < 4; i++) windowPane(g, 78 + i * 48, 458, 34, 30, true, '#7a2d24');
  text(g, '42', 244, 442, 20, '#ffffff');
  fillRR(g, 282, 418, 150, 88, 14, '#33415e');
  poly(g, [[432, 438], [486, 470], [486, 506], [432, 506]], '#33415e');
  windowPane(g, 396, 432, 30, 28, true, '#1d2b45');
  fillRR(g, 392, 392, 26, 30, 5, '#1d2b45');
  // smoke puffs — difference: fewer puffs (count)
  const puffs = v.has('smoke') ? 2 : 4;
  for (let i = 0; i < puffs; i++) {
    cloud(g, 405 + i * 18, 370 - i * 28, 0.4 + i * 0.13, 'rgba(255,255,255,0.92)');
  }
  for (const x of [96, 150, 226, 316, 392, 462]) {
    circ(g, x, 514, 17, '#2b3245'); circ(g, x, 514, 7, '#8d9ab0');
  }
  circ(g, 478, 486, 10, '#ffe9a8'); glow(g, 478, 486, 34, 'rgba(255,220,140,0.6)');
  // signal — difference: red becomes green (colour)
  line(g, 516, 452, 516, 372, '#33415e', 7);
  fillRR(g, 498, 322, 36, 56, 9, '#1d2b45');
  circ(g, 516, 338, 10, v.has('signal') ? '#3a4a63' : '#e8452c');
  circ(g, 516, 362, 10, v.has('signal') ? '#2fe08a' : '#3a4a63');
  if (v.has('signal')) glow(g, 516, 362, 26, 'rgba(80,255,160,0.55)');
  else glow(g, 516, 338, 26, 'rgba(255,90,70,0.55)');
  // snowman — difference: its hat changes colour
  shadow(g, 54, 588, 44);
  circ(g, 54, 556, 30, '#ffffff'); circ(g, 54, 512, 21, '#ffffff'); circ(g, 54, 480, 15, '#ffffff');
  circ(g, 49, 477, 2.4, '#1d2b45'); circ(g, 59, 477, 2.4, '#1d2b45');
  poly(g, [[54, 481], [72, 486], [54, 489]], '#f2762e');
  line(g, 36, 508, 12, 488, '#7a4a30', 5); line(g, 72, 508, 98, 490, '#7a4a30', 5);
  for (const y of [504, 518, 532]) circ(g, 54, y, 3, '#1d2b45');
  fillRR(g, 36, 458, 36, 8, 3, v.has('snowhat') ? '#f2a541' : '#7d5ba6');
  fillRR(g, 42, 434, 24, 26, 4, v.has('snowhat') ? '#f2a541' : '#7d5ba6');
  // suitcases — difference: an extra case appears (extra)
  fillRR(g, 452, 548, 58, 40, 7, '#8a5a3b');
  line(g, 452, 568, 510, 568, '#6d4630', 4);
  fillRR(g, 472, 538, 18, 12, 5, 'rgba(0,0,0,0)');
  strokeRR(g, 472, 538, 18, 12, 5, '#6d4630', 4);
  if (v.has('suitcase')) {
    fillRR(g, 524, 556, 52, 34, 7, '#2fa8a0');
    line(g, 524, 573, 576, 573, '#1f7a72', 4);
    strokeRR(g, 542, 547, 16, 11, 5, '#1f7a72', 4);
  }
  person(g, 238, 588, 0.95, '#b565a7');
  lampPost(g, 574, 470, 0.9, true);
}

// ---------------------------------------------------------- 4 · glasshouse
function drawGlasshouse(g, v) {
  g.fillStyle = grad(g, 0, 0, 0, 600, [[0, '#cdeecf'], [0.55, '#eaf7dc'], [1, '#f7efce']]);
  g.fillRect(0, 0, 600, 600);
  // glass dome arcs
  for (const r of [150, 220, 290]) {
    g.beginPath(); g.arc(300, 470, r + 90, Math.PI, 0);
    g.strokeStyle = 'rgba(110,170,150,0.55)'; g.lineWidth = 5; g.stroke();
  }
  for (const a of [0.25, 0.5, 0.75]) {
    const ang = Math.PI * (1 - a);
    line(g, 300, 470, 300 + Math.cos(ang) * 380, 470 - Math.sin(ang) * 380, 'rgba(110,170,150,0.4)', 4);
  }
  glow(g, 300, 92, 90, 'rgba(255,240,180,0.75)');
  circ(g, 300, 92, 36, '#ffe9a8');
  cloud(g, 110, 84, 0.8, 'rgba(255,255,255,0.9)');
  cloud(g, 492, 70, 0.7, 'rgba(255,255,255,0.85)');
  // sign — difference: text changes
  signBoard(g, 196, 142, 208, 44, v.has('sign') ? 'FERN HOUSE!' : 'FERN HOUSE', '#2f6e4c', '#eaf7dc', 25);
  // hanging plants — difference: one pot changes colour
  for (const [x, c] of [[84, '#c96f4a'], [516, v.has('hangpot') ? '#7d5ba6' : '#c96f4a']]) {
    line(g, x, 120, x, 196, '#5b7a5e', 3);
    poly(g, [[x - 26, 196], [x + 26, 196], [x + 16, 232], [x - 16, 232]], c);
    for (const dx of [-18, -6, 6, 18]) {
      curve(g, [[x + dx, 200], [x + dx * 1.7, 238], [x + dx * 1.3, 272]], '#3e9e5f', 5);
      circ(g, x + dx * 1.3, 274, 6, '#57b877');
    }
    circ(g, x, 192, 17, '#3e9e5f'); circ(g, x - 16, 198, 12, '#57b877'); circ(g, x + 16, 198, 12, '#2f8a4c');
  }
  // ground + path
  g.fillStyle = grad(g, 0, 452, 0, 600, [[0, '#8fce7a'], [1, '#5da854']]);
  g.fillRect(0, 452, 600, 148);
  poly(g, [[262, 600], [338, 600], [318, 470], [282, 470]], '#e8d9b0');
  for (const [x, y, s] of scatter(53, 40, 10, 466, 590, 590)) {
    if (Math.abs(x - 300) < 44) continue;
    flower(g, x, y, 0.7 + s * 0.5, ['#f28bb4', '#ffd166', '#ffffff', '#b565a7'][Math.floor(s * 4) % 4]);
  }
  // fountain — difference: water jets thin out (count)
  shadow(g, 300, 486, 96);
  ell(g, 300, 468, 96, 24, '#9fc6dd');
  ell(g, 300, 462, 96, 24, '#cfe8f5');
  ell(g, 300, 462, 78, 17, '#7fb8d9');
  fillRR(g, 290, 396, 20, 62, 7, '#b8c4d6');
  ell(g, 300, 398, 40, 11, '#cfe8f5');
  circ(g, 300, 378, 11, '#9fc6dd');
  const jets = v.has('jets') ? 2 : 5;
  for (let i = 0; i < jets; i++) {
    const spread = jets === 2 ? (i === 0 ? -44 : 44) : (i - 2) * 30;
    curve(g, [[300, 376], [300 + spread * 0.7, 402], [300 + spread, 458]], 'rgba(120,190,230,0.9)', 4);
  }
  for (const [x, y] of [[252, 456], [348, 456], [300, 448]]) circ(g, x, y, 4, 'rgba(255,255,255,0.9)');
  // big monstera left, palm right
  for (const [dx, dy, r] of [[-30, -70, 34], [16, -96, 38], [44, -52, 28], [-48, -34, 26]]) {
    ell(g, 104 + dx, 452 + dy, r, r * 0.72, '#2f8a4c', dx * 0.012);
    line(g, 104, 452, 104 + dx, 452 + dy, '#2f6e4c', 5);
  }
  fillRR(g, 76, 446, 58, 46, 7, '#b56545');
  for (let i = 0; i < 6; i++) {
    const a = -0.4 - i * 0.42;
    curve(g, [[500, 400], [500 + Math.cos(a) * 62, 400 + Math.sin(a) * 62], [500 + Math.cos(a) * 96, 400 + Math.sin(a) * 84 + 26]], '#3e9e5f', 8);
  }
  line(g, 500, 486, 500, 402, '#7a5a42', 11);
  fillRR(g, 470, 480, 60, 44, 7, '#8a5a3b');
  // cactus — difference: its flower vanishes (missing)
  fillRR(g, 164, 470, 52, 44, 7, '#c96f4a');
  fillRR(g, 178, 392, 24, 84, 12, '#3e9e5f');
  fillRR(g, 152, 414, 16, 40, 8, '#57b877');
  fillRR(g, 212, 404, 16, 46, 8, '#57b877');
  line(g, 152, 448, 182, 448, '#3e9e5f', 12); line(g, 198, 442, 220, 442, '#3e9e5f', 12);
  for (const [x, y] of [[190, 420], [190, 452], [160, 430], [220, 424]]) circ(g, x, y, 2.4, '#eaf7dc');
  if (!v.has('cactusflower')) flower(g, 190, 402, 1.15, '#f28bb4');
  // butterfly — difference: wing colour + pattern
  g.save(); g.translate(404, 268); g.rotate(-0.25);
  const wing = v.has('butterfly') ? '#7d5ba6' : '#f28b4c';
  ell(g, -20, -12, 22, 14, wing, -0.6); ell(g, 20, -12, 22, 14, wing, 0.6);
  ell(g, -16, 12, 17, 11, wing, 0.5); ell(g, 16, 12, 17, 11, wing, -0.5);
  if (!v.has('butterfly')) {
    circ(g, -22, -14, 5, '#5d3a10'); circ(g, 22, -14, 5, '#5d3a10');
    circ(g, -15, 12, 3.6, '#ffe9a8'); circ(g, 15, 12, 3.6, '#ffe9a8');
  } else {
    star(g, -20, -13, 7, '#ffe9a8'); star(g, 20, -13, 7, '#ffe9a8');
  }
  ell(g, 0, 0, 5, 19, '#4a3226');
  curve(g, [[0, -18], [-12, -32], [-20, -34]], '#4a3226', 2.6);
  curve(g, [[0, -18], [12, -32], [20, -34]], '#4a3226', 2.6);
  g.restore();
  // bee — difference: an extra bee (extra)
  const bee = (x, y) => {
    ell(g, x, y, 15, 11, '#ffd166');
    line(g, x - 4, y - 10, x - 4, y + 10, '#4a3226', 5);
    line(g, x + 5, y - 10, x + 5, y + 10, '#4a3226', 5);
    ell(g, x - 2, y - 15, 11, 6, 'rgba(255,255,255,0.8)', -0.5);
    circ(g, x + 13, y - 2, 2.2, '#1d2b45');
  };
  bee(150, 286);
  if (v.has('bee')) bee(452, 356);
  // bench + book — difference: a book appears (extra)
  fillRR(g, 356, 520, 150, 14, 6, '#8a5a3b');
  fillRR(g, 356, 492, 150, 12, 6, '#a97a4a');
  for (const x of [368, 482]) fillRR(g, x, 532, 12, 40, 4, '#6d4630');
  for (const x of [366, 486]) fillRR(g, x, 492, 10, 34, 4, '#6d4630');
  if (v.has('book')) {
    fillRR(g, 408, 500, 44, 20, 4, '#c0392b');
    fillRR(g, 412, 503, 36, 14, 3, '#fff6e3');
    line(g, 430, 503, 430, 517, '#c9b896', 2.4);
  }
  // watering can — difference: it flips direction
  g.save(); g.translate(96, 548); g.scale(v.has('can') ? -1 : 1, 1);
  fillRR(g, -26, -26, 52, 44, 9, '#2fa8a0');
  poly(g, [[24, -14], [52, -34], [58, -24], [28, 2]], '#23857e');
  circ(g, 56, -30, 9, '#1f7a72');
  curve(g, [[-26, -20], [-46, -6], [-26, 12]], '#23857e', 7);
  curve(g, [[-14, -26], [0, -44], [16, -26]], '#23857e', 6);
  g.restore();
  // seedling pots row — difference: one pot fewer (count)
  const pots = v.has('pots') ? 3 : 4;
  for (let i = 0; i < pots; i++) {
    const x = 196 + i * 40;
    poly(g, [[x - 15, 556], [x + 15, 556], [x + 10, 584], [x - 10, 584]], '#c96f4a');
    ell(g, x - 7, 546, 9, 5, '#57b877', -0.6);
    ell(g, x + 7, 546, 9, 5, '#3e9e5f', 0.6);
    line(g, x, 556, x, 546, '#2f8a4c', 3.4);
  }
  person(g, 540, 588, 0.92, '#f28bb4', '#c98a5e', '#201812');
}

// ---------------------------------------------------------- 5 · treasure cove
function drawCove(g, v) {
  g.fillStyle = grad(g, 0, 0, 0, 600, [[0, '#8fd8f2'], [0.5, '#c8ecf7'], [1, '#fdf3d0']]);
  g.fillRect(0, 0, 600, 600);
  glow(g, 528, 78, 78, 'rgba(255,240,180,0.85)');
  circ(g, 528, 78, 36, '#ffe9a8');
  cloud(g, 130, 72, 0.95, 'rgba(255,255,255,0.95)');
  cloud(g, 330, 52, 0.7, 'rgba(255,255,255,0.9)');
  bird(g, 226, 116, 1, '#3c5a78'); bird(g, 276, 96, 0.8, '#3c5a78');
  // sea
  g.fillStyle = grad(g, 0, 300, 0, 480, [[0, '#3fb3c9'], [1, '#2e8fb8']]);
  g.fillRect(0, 300, 600, 180);
  for (const [x, y, s] of scatter(61, 34, 10, 318, 590, 462)) {
    curve(g, [[x, y], [x + 14 + s * 12, y - 6], [x + 30 + s * 18, y]], 'rgba(255,255,255,0.55)', 3);
  }
  // distant island + palms
  ell(g, 92, 306, 104, 20, '#e8d9a0');
  for (const x of [60, 118]) {
    curve(g, [[x, 300], [x + 8, 258], [x + 20, 232]], '#8a6a42', 8);
    for (let i = 0; i < 5; i++) {
      const a = -0.3 - i * 0.5;
      curve(g, [[x + 20, 232], [x + 20 + Math.cos(a) * 40, 232 + Math.sin(a) * 34], [x + 20 + Math.cos(a) * 62, 232 + Math.sin(a) * 44 + 18]], '#3e9e5f', 7);
    }
  }
  // ship — sail pattern + flag pattern are differences
  line(g, 356, 150, 356, 330, '#6d4630', 9);
  const sailStripes = v.has('sail');
  g.save();
  poly(g, [[366, 168], [366, 292], [452, 292]], '#fff6e3');
  g.beginPath(); g.moveTo(366, 168); g.lineTo(366, 292); g.lineTo(452, 292); g.closePath(); g.clip();
  if (sailStripes) for (let i = 0; i < 5; i++) { g.fillStyle = '#e85d4f'; g.fillRect(360, 176 + i * 26, 110, 13); }
  else { circ(g, 396, 244, 21, '#e8a33d'); star(g, 396, 244, 13, '#fff6e3'); }
  g.restore();
  poly(g, [[346, 186], [346, 292], [282, 292]], '#f6e3c5');
  circ(g, 322, 252, 13, '#7fd8c8');
  // flag: skull-ish dots vs star (pattern)
  poly(g, [[356, 150], [404, 160], [356, 174]], '#2b3245');
  if (v.has('flag')) star(g, 374, 161, 8, '#ffd166');
  else { circ(g, 372, 160, 6.5, '#ffffff'); circ(g, 370, 159, 1.8, '#2b3245'); circ(g, 375, 159, 1.8, '#2b3245'); }
  // parrot on the mast — difference: gone in B (missing)
  if (!v.has('parrot')) {
    ell(g, 336, 196, 12, 19, '#2fae5f', 0.25);
    circ(g, 330, 174, 10, '#3ecf74');
    poly(g, [[322, 172], [308, 178], [322, 184]], '#f2a541');
    circ(g, 328, 172, 2.2, '#1d2b45');
    poly(g, [[344, 208], [356, 248], [338, 244]], '#e85d4f');
    ell(g, 340, 196, 8, 13, '#f28bb4', 0.3);
  }
  poly(g, [[262, 330], [470, 330], [436, 386], [298, 386]], '#7a4a30');
  fillRR(g, 262, 322, 208, 16, 6, '#8a5a3b');
  for (let i = 0; i < 4; i++) { circ(g, 316 + i * 36, 356, 10, '#ffd98a'); ring(g, 316 + i * 36, 356, 10, '#5b4636', 3.4); }
  curve(g, [[262, 388], [360, 404], [470, 388]], 'rgba(255,255,255,0.7)', 5);
  // beach
  g.fillStyle = grad(g, 0, 452, 0, 600, [[0, '#f7e3ac'], [1, '#ecd094']]);
  g.beginPath(); g.moveTo(0, 478);
  g.quadraticCurveTo(200, 448, 400, 472); g.quadraticCurveTo(520, 486, 600, 468);
  g.lineTo(600, 600); g.lineTo(0, 600); g.closePath(); g.fill();
  curve(g, [[0, 478], [200, 448], [400, 472]], 'rgba(255,255,255,0.85)', 6);
  for (const [x, y, s] of scatter(67, 30, 10, 500, 590, 592)) ell(g, x, y, 8 + s * 10, 3 + s * 2, 'rgba(190,150,80,0.35)');
  // signpost — difference: cove number changes
  line(g, 84, 586, 84, 452, '#7a5a42', 10);
  signBoard(g, 26, 452, 118, 42, v.has('sign') ? 'COVE 8' : 'COVE 3', '#7a4a30', '#ffe9a8', 24);
  poly(g, [[84, 500], [150, 512], [84, 526]], '#a97a4a');
  text(g, 'X', 104, 513, 18, '#7c2d3e');
  // treasure chest — difference: gems change colour + count
  shadow(g, 300, 574, 86);
  fillRR(g, 228, 506, 144, 62, 10, '#7a4a30');
  g.beginPath(); g.arc(300, 508, 72, Math.PI, 0); g.closePath();
  g.fillStyle = '#8a5a3b'; g.fill();
  for (const x of [246, 300, 354]) fillRR(g, x - 8, 452, 16, 116, 5, '#e8a33d');
  circ(g, 300, 524, 14, '#ffd166'); circ(g, 300, 524, 6, '#8a5a2b');
  const gemColors = v.has('gems') ? ['#b565a7', '#7d5ba6', '#b565a7'] : ['#e8452c', '#2fe08a', '#3fb3c9', '#ffd166', '#e8452c'];
  gemColors.forEach((c, i) => {
    const x = 252 + i * (96 / Math.max(1, gemColors.length - 1 || 1));
    poly(g, [[x, 470], [x + 11, 484], [x, 498], [x - 11, 484]], c);
  });
  for (const [x, y] of [[218, 566], [388, 562], [356, 580], [244, 582]]) circ(g, x, y, 9, '#ffd166');
  // crab — difference: it scuttles the other way (direction)
  g.save(); g.translate(492, 548); g.scale(v.has('crab') ? -1 : 1, 1);
  ell(g, 0, 0, 27, 18, '#e85d4f');
  circ(g, -9, -16, 4.4, '#ffffff'); circ(g, 9, -16, 4.4, '#ffffff');
  circ(g, -9, -16, 2.2, '#1d2b45'); circ(g, 9, -16, 2.2, '#1d2b45');
  circ(g, 38, -16, 14, '#e85d4f'); poly(g, [[38, -16], [58, -26], [50, -8]], '#fdf3d0');
  circ(g, -36, -8, 10, '#d94f42');
  for (const dx of [-20, -8, 8, 20]) line(g, dx, 12, dx * 1.7, 26, '#d94f42', 5);
  curve(g, [[-8, 4], [0, 9], [8, 4]], '#8a2d24', 2.6);
  g.restore();
  // palm right — difference: coconuts change count
  curve(g, [[556, 586], [548, 500], [528, 446]], '#8a6a42', 13);
  for (let i = 0; i < 6; i++) {
    const a = -0.2 - i * 0.46;
    curve(g, [[528, 446], [528 + Math.cos(a) * 54, 446 + Math.sin(a) * 44], [528 + Math.cos(a) * 84, 446 + Math.sin(a) * 56 + 26]], '#3e9e5f', 9);
  }
  const coconuts = v.has('coconuts') ? 2 : 4;
  [[516, 458], [540, 456], [528, 470], [508, 472]].slice(0, coconuts).forEach(([x, y]) => circ(g, x, y, 10, '#7a5a42'));
  // barrels — difference: an extra barrel (extra)
  const barrel = (x, y) => {
    ell(g, x, y - 26, 24, 9, '#a97a4a');
    fillRR(g, x - 24, y - 26, 48, 52, 10, '#8a5a3b');
    line(g, x - 24, y - 10, x + 24, y - 10, '#5b4636', 5);
    line(g, x - 24, y + 12, x + 24, y + 12, '#5b4636', 5);
  };
  barrel(452, 486);
  if (v.has('barrel')) barrel(404, 492);
  // shells + starfish on sand — difference: a shell appears (extra)
  star(g, 160, 560, 16, '#f28b4c', 0.3);
  if (v.has('shell')) {
    g.beginPath(); g.arc(196, 516, 17, Math.PI, 0); g.closePath();
    g.fillStyle = '#f7c8d8'; g.fill();
    for (const a of [0.25, 0.5, 0.75]) line(g, 196, 516, 196 + Math.cos(Math.PI * a) * -16, 516 - Math.sin(Math.PI * a) * 16, '#d96a9c', 2.6);
  }
  ell(g, 120, 526, 13, 8, '#ffffff', 0.4);
}

// ---------------------------------------------------------- 6 · lunar outpost
function drawMoonbase(g, v) {
  g.fillStyle = grad(g, 0, 0, 0, 600, [[0, '#0b1030'], [0.6, '#1a2150'], [1, '#2a2f5e']]);
  g.fillRect(0, 0, 600, 600);
  for (const [x, y, s] of scatter(71, 130, 4, 4, 596, 420)) {
    circ(g, x, y, 0.9 + s * 1.9, s > 0.85 ? '#ffeeb8' : 'rgba(255,255,255,0.85)');
  }
  // Earth — difference: its continents rearrange (pattern)
  glow(g, 104, 110, 86, 'rgba(110,180,255,0.5)');
  circ(g, 104, 110, 44, '#3f8fd9');
  g.save(); g.beginPath(); g.arc(104, 110, 44, 0, Math.PI * 2); g.clip();
  if (!v.has('earth')) {
    ell(g, 86, 94, 20, 13, '#57b877', -0.4); ell(g, 120, 122, 17, 12, '#3e9e5f', 0.4);
    ell(g, 112, 84, 11, 8, '#57b877'); ell(g, 80, 130, 10, 7, '#3e9e5f');
  } else {
    ell(g, 122, 92, 19, 12, '#57b877', 0.5); ell(g, 84, 124, 18, 13, '#3e9e5f', -0.3);
    ell(g, 96, 82, 10, 7, '#57b877'); ell(g, 128, 130, 9, 7, '#3e9e5f');
  }
  ell(g, 92, 102, 26, 8, 'rgba(255,255,255,0.75)', -0.3);
  ell(g, 118, 134, 22, 7, 'rgba(255,255,255,0.65)', 0.2);
  ell(g, 136, 110, 20, 44, 'rgba(10,16,48,0.35)');
  g.restore();
  // comet — difference: an extra comet streaks by (extra)
  if (v.has('comet')) {
    line(g, 470, 64, 404, 104, 'rgba(160,220,255,0.75)', 5);
    line(g, 470, 64, 416, 112, 'rgba(160,220,255,0.45)', 3);
    glow(g, 474, 62, 30, 'rgba(180,230,255,0.8)');
    circ(g, 474, 62, 9, '#eaf7ff');
  }
  // lunar surface
  g.fillStyle = grad(g, 0, 430, 0, 600, [[0, '#c9cede'], [1, '#9aa3ba']]);
  g.beginPath(); g.moveTo(0, 462);
  g.quadraticCurveTo(180, 430, 360, 454); g.quadraticCurveTo(500, 472, 600, 452);
  g.lineTo(600, 600); g.lineTo(0, 600); g.closePath(); g.fill();
  for (const [x, y, rx] of [[86, 540, 52], [508, 566, 64], [300, 584, 44]]) {
    ell(g, x, y, rx, rx * 0.26, '#aab2c6');
    ell(g, x, y - 3, rx * 0.78, rx * 0.19, '#8d97b0');
  }
  for (const [x, y, s] of scatter(73, 36, 8, 470, 592, 594)) ell(g, x, y, 4 + s * 8, 2.4 + s * 3, 'rgba(90,100,130,0.4)');
  // habitat domes
  const dome = (x, y, r) => {
    g.beginPath(); g.arc(x, y, r, Math.PI, 0); g.closePath();
    g.fillStyle = grad(g, x, y - r, x, y, [[0, '#eef2fa'], [1, '#b9c4da']]); g.fill();
    g.beginPath(); g.arc(x, y, r * 0.72, Math.PI, 0);
    g.strokeStyle = 'rgba(120,135,170,0.6)'; g.lineWidth = 3.4; g.stroke();
    fillRR(g, x - r - 6, y - 6, r * 2 + 12, 14, 6, '#8d97b0');
  };
  dome(196, 462, 104);
  dome(420, 470, 66);
  fillRR(g, 292, 428, 66, 36, 10, '#c9d2e4');
  windowPane(g, 160, 396, 34, 30, true, '#7d8aa0');
  windowPane(g, 216, 388, 30, 28, true, '#7d8aa0');
  windowPane(g, 402, 424, 30, 26, true, '#7d8aa0');
  fillRR(g, 182, 424, 30, 38, 12, '#5d6b82');
  circ(g, 197, 438, 8, '#9fc6dd');
  // sign — difference: base number flips (number)
  signBoard(g, 226, 330, 152, 40, v.has('sign') ? 'MOON BASE 6' : 'MOON BASE 9', '#1d2b45', '#bfeaf7', 18);
  line(g, 268, 370, 268, 404, '#5d6b82', 6); line(g, 336, 370, 336, 404, '#5d6b82', 6);
  // antenna dish — difference: it swings the other way (direction)
  line(g, 496, 462, 496, 372, '#8d97b0', 9);
  g.save(); g.translate(496, 356); g.scale(v.has('dish') ? -1 : 1, 1); g.rotate(-0.5);
  g.beginPath(); g.arc(0, 0, 44, Math.PI * 0.15, Math.PI * 0.85); g.closePath();
  g.fillStyle = '#eef2fa'; g.fill();
  g.beginPath(); g.arc(0, 0, 44, Math.PI * 0.15, Math.PI * 0.85);
  g.strokeStyle = '#8d97b0'; g.lineWidth = 4; g.stroke();
  line(g, 0, 6, 0, 40, '#5d6b82', 4);
  circ(g, 0, 42, 6, '#e8452c');
  g.restore();
  circ(g, 496, 372, 8, '#5d6b82');
  // solar panels — difference: a panel is added (count)
  const panels = v.has('panels') ? 3 : 2;
  for (let i = 0; i < panels; i++) {
    const x = 44 + i * 62;
    line(g, x + 24, 486, x + 24, 462, '#5d6b82', 6);
    g.save(); g.translate(x + 24, 440); g.rotate(-0.22);
    fillRR(g, -28, -20, 56, 40, 5, '#2456a8');
    for (let k = 1; k < 4; k++) line(g, -28 + k * 14, -20, -28 + k * 14, 20, '#7fb8e8', 2.4);
    line(g, -28, 0, 28, 0, '#7fb8e8', 2.4);
    strokeRR(g, -28, -20, 56, 40, 5, '#b9c4da', 3);
    g.restore();
  }
  // rocket
  g.save(); g.translate(564, 300);
  ell(g, 0, 0, 24, 62, '#eef2fa');
  poly(g, [[-24, 34], [-44, 78], [-16, 66]], '#e8452c');
  poly(g, [[24, 34], [44, 78], [16, 66]], '#e8452c');
  circ(g, 0, -18, 13, '#9fc6dd'); ring(g, 0, -18, 13, '#8d97b0', 4);
  fillRR(g, -14, 58, 28, 14, 5, '#5d6b82');
  star(g, 0, 26, 10, '#e8a33d');
  g.restore();
  // flag — difference: stripe becomes a star (pattern/colour)
  line(g, 330, 560, 330, 470, '#d6dce9', 5);
  if (v.has('flag')) {
    fillRR(g, 330, 470, 58, 36, 4, '#2fa8a0');
    star(g, 359, 488, 12, '#ffe9a8');
  } else {
    fillRR(g, 330, 470, 58, 36, 4, '#e85d4f');
    fillRR(g, 330, 482, 58, 12, 0, '#fff6e3');
  }
  circ(g, 330, 466, 5, '#ffd166');
  // astronaut — difference: visor colour changes
  shadow(g, 432, 576, 40);
  fillRR(g, 404, 496, 20, 52, 9, '#eef2fa'); // backpack
  fillRR(g, 410, 500, 16, 30, 6, '#f2a541');
  line(g, 440, 556, 432, 580, '#eef2fa', 13); line(g, 456, 556, 464, 580, '#eef2fa', 13);
  fillRR(g, 428, 500, 34, 58, 14, '#f7f9fd');
  fillRR(g, 436, 514, 18, 20, 5, '#c9d2e4');
  circ(g, 441, 521, 3.4, '#e8452c'); circ(g, 450, 521, 3.4, '#2fe08a');
  line(g, 430, 510, 408, 534, '#f7f9fd', 12);
  line(g, 460, 510, 482, 492, '#f7f9fd', 12);
  circ(g, 484, 490, 8, '#eef2fa');
  circ(g, 446, 478, 21, '#f7f9fd');
  ell(g, 446, 480, 15, 13, v.has('visor') ? '#b565a7' : '#2e4a7a');
  ell(g, 440, 474, 6, 4, 'rgba(255,255,255,0.75)', -0.5);
  // rover — difference: its headlight goes dark / wheel colour
  shadow(g, 170, 578, 76);
  fillRR(g, 104, 520, 132, 34, 12, '#d6dce9');
  fillRR(g, 128, 496, 66, 28, 9, '#b9c4da');
  windowPane(g, 140, 502, 42, 18, true, '#5d6b82');
  line(g, 214, 520, 244, 486, '#8d97b0', 7);
  circ(g, 248, 482, 9, '#eef2fa'); circ(g, 248, 482, 4, '#1d2b45');
  for (const x of [122, 170, 218]) {
    circ(g, x, 562, 19, v.has('wheel') ? '#e8a33d' : '#3a4258');
    circ(g, x, 562, 8, '#8d97b0');
    for (let i = 0; i < 6; i++) {
      const a = i * Math.PI / 3;
      line(g, x, 562, x + Math.cos(a) * 17, 562 + Math.sin(a) * 17, 'rgba(20,26,48,0.5)', 3.4);
    }
  }
  circ(g, 238, 536, 8, '#ffe9a8'); glow(g, 246, 536, 30, 'rgba(255,220,140,0.55)');
  // moon rock — difference: an extra rock (extra)
  ell(g, 262, 540, 20, 13, '#8d97b0'); ell(g, 256, 533, 11, 8, '#aab2c6');
  if (v.has('rock')) { ell(g, 540, 520, 24, 15, '#8d97b0'); ell(g, 532, 512, 13, 9, '#aab2c6'); }
}

// ---------------------------------------------------------- 7 · book café
function drawCafe(g, v) {
  g.fillStyle = grad(g, 0, 0, 0, 600, [[0, '#f3e2c7'], [0.7, '#ecd3ae'], [1, '#dfbd8d']]);
  g.fillRect(0, 0, 600, 600);
  // wallpaper dots + floor
  for (const [x, y] of scatter(83, 46, 10, 10, 590, 440)) circ(g, x, y, 3, 'rgba(190,140,90,0.28)');
  g.fillStyle = grad(g, 0, 470, 0, 600, [[0, '#a97a4a'], [1, '#8a5f38']]);
  g.fillRect(0, 470, 600, 130);
  for (let i = 0; i < 7; i++) line(g, 0, 492 + i * 17, 600, 492 + i * 17, 'rgba(90,58,32,0.5)', 3);
  for (let i = 0; i < 8; i++) line(g, i * 86 + (i % 2) * 30, 470, i * 86 + (i % 2) * 30 - 24, 600, 'rgba(90,58,32,0.35)', 3);
  // sign — difference: the ampersand becomes a star (text/pattern)
  signBoard(g, 176, 30, 248, 48, v.has('sign') ? 'CHAPTER ★ CUP' : 'CHAPTER & CUP', '#5b4636', '#ffe9c9', 26);
  // bookshelves left — one book's spine changes colour
  const shelf = (x, y, w, rows, seed) => {
    fillRR(g, x, y, w, rows * 62 + 14, 8, '#7a5238');
    const palette = ['#c0392b', '#2fa8a0', '#e8a33d', '#7d5ba6', '#3e7d44', '#e85d8a', '#33415e'];
    for (let rI = 0; rI < rows; rI++) {
      let bx = x + 10;
      let i = 0;
      while (bx < x + w - 26) {
        const bw = 13 + ((seed + rI * 7 + i * 5) % 9);
        const bh = 40 + ((seed + i * 3 + rI) % 12);
        let c = palette[(seed + rI * 3 + i) % palette.length];
        if (x < 100 && rI === 0 && i === 3 && v.has('book')) c = '#ffd166';
        fillRR(g, bx, y + 12 + rI * 62 + (52 - bh), bw, bh, 3, c);
        line(g, bx + 3, y + 20 + rI * 62 + (52 - bh), bx + bw - 3, y + 20 + rI * 62 + (52 - bh), 'rgba(255,240,210,0.8)', 2.6);
        bx += bw + 4; i++;
      }
      fillRR(g, x + 6, y + 62 + rI * 62, w - 12, 8, 3, '#5b3d28');
    }
  };
  shelf(26, 104, 168, 3, 3);
  shelf(406, 104, 168, 2, 8);
  // window centre with bird — difference: a bird appears (extra)
  fillRR(g, 232, 104, 136, 168, 70, '#8a6a4a');
  g.save();
  g.beginPath(); g.roundRect(242, 114, 116, 148, 60); g.clip();
  g.fillStyle = grad(g, 0, 110, 0, 262, [[0, '#a8dcf5'], [1, '#e8f7e0']]);
  g.fillRect(242, 114, 116, 148);
  circ(g, 330, 146, 18, '#ffe9a8');
  cloud(g, 282, 150, 0.55, 'rgba(255,255,255,0.95)');
  ell(g, 268, 262, 70, 30, '#8fce7a'); ell(g, 344, 266, 66, 28, '#6fbf6a');
  if (v.has('bird')) {
    ell(g, 300, 206, 17, 12, '#3fb3c9', -0.2);
    circ(g, 316, 196, 9, '#5cc8dd');
    poly(g, [[324, 194], [338, 198], [324, 203]], '#f2a541');
    circ(g, 318, 194, 2, '#1d2b45');
    poly(g, [[286, 202], [264, 192], [270, 212]], '#2e8fb8');
    ell(g, 300, 204, 10, 6, '#2e8fb8', -0.4);
  }
  g.restore();
  line(g, 300, 114, 300, 262, '#8a6a4a', 6);
  line(g, 242, 192, 358, 192, '#8a6a4a', 6);
  fillRR(g, 226, 266, 148, 14, 6, '#7a5238');
  flower(g, 258, 270, 0.95, '#f28bb4'); flower(g, 342, 270, 0.95, '#e85d4f');
  // clock — difference: hands move
  if (v.has('clock')) clockFace(g, 490, 300, 30, 7, 25, '#7a5238');
  else clockFace(g, 490, 300, 30, 3, 0, '#7a5238');
  // menu board — difference: the price changes (number)
  fillRR(g, 396, 352, 178, 118, 10, '#33413a');
  strokeRR(g, 404, 360, 162, 102, 7, '#c9a86a', 2.6);
  text(g, 'MENU', 485, 380, 21, '#ffe9c9');
  text(g, 'latte ...... ' + (v.has('menu') ? '9' : '6'), 485, 410, 19, '#eaf7dc');
  text(g, 'cocoa ..... 5', 485, 438, 19, '#eaf7dc');
  // counter with cake stand — difference: cake slices change count
  fillRR(g, 36, 392, 320, 92, 10, '#8a5f38');
  fillRR(g, 28, 380, 336, 20, 8, '#a97a4a');
  for (let i = 0; i < 4; i++) fillRR(g, 56 + i * 76, 416, 56, 48, 6, 'rgba(90,58,32,0.45)');
  ell(g, 116, 378, 52, 10, '#e8e2d4');
  line(g, 116, 378, 116, 392, '#b8b0a0', 7);
  const slices = v.has('cake') ? 2 : 4;
  for (let i = 0; i < slices; i++) {
    const x = 84 + i * 24 + (slices === 2 ? 24 : 0);
    poly(g, [[x - 2, 376], [x + 22, 376], [x + 10, 348]], '#f7c8d8');
    poly(g, [[x + 2, 366], [x + 18, 366], [x + 10, 348]], '#fff6e3');
    line(g, x, 372, x + 20, 372, '#e88ca0', 3.4);
    circ(g, x + 10, 346, 5.4, '#e8452c');
  }
  g.beginPath(); g.arc(116, 378, 56, Math.PI, 0);
  g.strokeStyle = 'rgba(180,220,240,0.85)'; g.lineWidth = 4; g.stroke();
  // espresso machine + mug
  fillRR(g, 232, 316, 104, 64, 10, '#5d6b82');
  fillRR(g, 244, 330, 80, 22, 6, '#33415e');
  circ(g, 260, 341, 6, '#2fe08a'); circ(g, 282, 341, 6, '#ffd166');
  fillRR(g, 268, 356, 30, 12, 4, '#33415e');
  curve(g, [[306, 380], [300, 366], [308, 354]], 'rgba(255,255,255,0.8)', 3.4);
  const mug = (x, y, c) => {
    fillRR(g, x - 13, y - 14, 26, 26, 6, c);
    g.beginPath(); g.arc(x + 16, y - 1, 8, -1.2, 1.2);
    g.strokeStyle = c; g.lineWidth = 4.4; g.stroke();
    ell(g, x, y - 13, 11, 4, '#6d4630');
  };
  mug(206, 372, '#c0392b');
  // barista behind counter
  circ(g, 196, 322, 17, '#c98a5e');
  g.beginPath(); g.arc(196, 318, 17.5, Math.PI * 1.02, Math.PI * 1.98);
  g.fillStyle = '#201812'; g.fill();
  circ(g, 196, 300, 9, '#201812');
  fillRR(g, 176, 338, 40, 44, 12, '#2fa8a0');
  fillRR(g, 186, 344, 20, 38, 6, '#f6e3c5');
  circ(g, 190, 324, 2, '#1d2b45'); circ(g, 202, 324, 2, '#1d2b45');
  curve(g, [[190, 332], [196, 336], [202, 332]], '#8a5a3b', 2.4);
  // hanging lamps — difference: one goes dark
  for (const [x, lit] of [[110, true], [490, !v.has('lamp')]]) {
    line(g, x, 0, x, 64, '#5b4636', 3.4);
    if (lit) glow(g, x, 88, 52, 'rgba(255,214,140,0.65)');
    poly(g, [[x - 26, 92], [x + 26, 92], [x + 12, 62], [x - 12, 62]], '#33415e');
    circ(g, x, 94, 9, lit ? '#ffe3a1' : '#8d97b8');
  }
  // armchair + cat — difference: the cat vanishes (missing)
  shadow(g, 118, 578, 78);
  fillRR(g, 52, 486, 132, 88, 26, '#b5524c');
  fillRR(g, 40, 516, 34, 62, 16, '#a04741');
  fillRR(g, 162, 516, 34, 62, 16, '#a04741');
  fillRR(g, 72, 536, 92, 34, 14, '#c96a63');
  if (!v.has('cat')) {
    ell(g, 118, 538, 34, 15, '#4a3a5e');
    circ(g, 146, 530, 13, '#4a3a5e');
    poly(g, [[138, 522], [136, 510], [146, 518]], '#4a3a5e');
    poly(g, [[150, 518], [158, 508], [158, 522]], '#4a3a5e');
    curve(g, [[88, 540], [66, 532], [72, 516]], '#4a3a5e', 7);
    curve(g, [[142, 532], [146, 535], [150, 532]], '#ffe9a8', 2.2);
  }
  // round table + reader + plant — difference: plant flower colour
  shadow(g, 330, 584, 84);
  ell(g, 330, 516, 74, 17, '#a97a4a');
  ell(g, 330, 510, 74, 17, '#c99a63');
  line(g, 330, 524, 330, 580, '#7a5238', 10);
  mug(292, 500, '#7d5ba6');
  fillRR(g, 330, 488, 52, 14, 4, '#33415e');
  fillRR(g, 334, 491, 44, 8, 3, '#fff6e3');
  person(g, 452, 584, 1.0, '#e8a33d');
  poly(g, [[512, 548], [556, 548], [546, 588], [522, 588]], '#c96f4a');
  for (const dx of [-16, 0, 16]) {
    curve(g, [[534, 548], [534 + dx, 516], [534 + dx * 1.4, 492]], '#3e9e5f', 6);
    ell(g, 534 + dx * 1.4, 490, 11, 6, '#57b877', dx * 0.04);
  }
  flower(g, 534, 520, 1.1, v.has('plant') ? '#7d5ba6' : '#f28bb4');
}

// ---------------------------------------------------------- 8 · harvest farm
function drawFarm(g, v) {
  g.fillStyle = grad(g, 0, 0, 0, 600, [[0, '#aee3f7'], [0.55, '#fdeec9'], [1, '#f9dcab']]);
  g.fillRect(0, 0, 600, 600);
  // sun — difference: rays become a ring (pattern)
  glow(g, 88, 84, 86, 'rgba(255,220,130,0.85)');
  if (!v.has('sun')) {
    for (let i = 0; i < 12; i++) {
      const a = i * Math.PI / 6;
      line(g, 88 + Math.cos(a) * 44, 84 + Math.sin(a) * 44, 88 + Math.cos(a) * 60, 84 + Math.sin(a) * 60, '#f2a541', 6);
    }
  } else ring(g, 88, 84, 52, '#f2a541', 7);
  circ(g, 88, 84, 38, '#ffd166');
  circ(g, 76, 78, 4, '#b57e2e'); circ(g, 100, 78, 4, '#b57e2e');
  curve(g, [[74, 94], [88, 104], [102, 94]], '#b57e2e', 3.4);
  cloud(g, 268, 66, 0.9, 'rgba(255,255,255,0.95)');
  cloud(g, 478, 96, 0.75, 'rgba(255,255,255,0.9)');
  bird(g, 356, 118, 0.9, '#7a5a42'); bird(g, 404, 98, 0.75, '#7a5a42');
  // rolling fields
  g.fillStyle = '#a8d97a'; g.beginPath();
  g.moveTo(0, 330); g.quadraticCurveTo(200, 292, 400, 322); g.quadraticCurveTo(520, 340, 600, 322);
  g.lineTo(600, 600); g.lineTo(0, 600); g.closePath(); g.fill();
  g.fillStyle = '#f2c14e'; g.beginPath();
  g.moveTo(0, 452); g.quadraticCurveTo(220, 420, 430, 448); g.quadraticCurveTo(540, 462, 600, 450);
  g.lineTo(600, 600); g.lineTo(0, 600); g.closePath(); g.fill();
  for (let i = 0; i < 9; i++) {
    curve(g, [[-10, 478 + i * 16], [300, 452 + i * 16], [610, 476 + i * 16]], 'rgba(200,140,40,0.55)', 4);
  }
  for (const [x, y, s] of scatter(97, 44, 8, 470, 592, 594)) {
    line(g, x, y, x, y - 14 - s * 10, '#d9a83d', 3);
    ell(g, x, y - 18 - s * 10, 4.4, 8, '#f2c14e');
  }
  // barn — difference: door cross becomes a circle (pattern)
  fillRR(g, 356, 268, 196, 150, 8, '#c0392b');
  for (let i = 0; i < 6; i++) line(g, 388 + i * 30, 268, 388 + i * 30, 418, 'rgba(130,35,28,0.5)', 3.4);
  poly(g, [[342, 272], [566, 272], [514, 206], [394, 206]], '#7a4a30');
  poly(g, [[342, 272], [566, 272], [548, 252], [360, 252]], '#8a5a3b');
  windowPane(g, 430, 282, 48, 44, true, '#7a2d24');
  fillRR(g, 408, 342, 92, 76, 6, '#a93226');
  strokeRR(g, 408, 342, 92, 76, 6, '#f6e3c5', 5);
  if (v.has('barndoor')) ring(g, 454, 380, 27, '#f6e3c5', 6);
  else {
    line(g, 412, 346, 496, 414, '#f6e3c5', 6);
    line(g, 496, 346, 412, 414, '#f6e3c5', 6);
  }
  // sign — difference: the year changes (number)
  signBoard(g, 386, 158, 168, 42, v.has('sign') ? 'HARVEST 2028' : 'HARVEST 2026', '#7a4a30', '#ffe9a8', 21);
  line(g, 420, 200, 420, 222, '#7a5a42', 6); line(g, 520, 200, 520, 222, '#7a5a42', 6);
  // windmill — difference: blades rotate (direction)
  poly(g, [[128, 430], [152, 430], [146, 268], [134, 268]], '#b8c4d6');
  line(g, 132, 360, 148, 360, '#8d9ab0', 5); line(g, 130, 400, 150, 400, '#8d9ab0', 5);
  g.save(); g.translate(140, 238); g.rotate(v.has('windmill') ? Math.PI / 4 : 0);
  for (let i = 0; i < 4; i++) {
    g.save(); g.rotate(i * Math.PI / 2);
    poly(g, [[0, 0], [14, -66], [30, -62], [10, 0]], '#eef2fa');
    strokeRR(g, 12, -64, 16, 40, 3, '#b8c4d6', 2.6);
    g.restore();
  }
  g.restore();
  circ(g, 140, 238, 11, '#c0392b');
  // apple tree — difference: apples change colour
  roundTree(g, 252, 430, 1.15, '#3e8a4c', '#57b877', v.has('apples') ? '#ffd166' : '#e8452c');
  // fence + chickens — difference: an extra chicken (extra)
  for (let i = 0; i < 6; i++) {
    const x = 36 + i * 40;
    fillRR(g, x, 452, 9, 52, 3, '#a97a4a');
    poly(g, [[x - 1, 454], [x + 10, 454], [x + 4.5, 442]], '#a97a4a');
  }
  line(g, 30, 468, 272, 468, '#8a6538', 6);
  line(g, 30, 490, 272, 490, '#8a6538', 6);
  const chicken = (x, y, flip = 1) => {
    g.save(); g.translate(x, y); g.scale(flip, 1);
    ell(g, 0, 0, 19, 14, '#ffffff');
    circ(g, 16, -13, 9, '#ffffff');
    poly(g, [[24, -13], [34, -10], [24, -7]], '#f2a541');
    circ(g, 14, -23, 4.4, '#e8452c'); circ(g, 20, -22, 4, '#e8452c');
    circ(g, 18, -14, 1.9, '#1d2b45');
    poly(g, [[-16, -6], [-30, -20], [-26, 2]], '#e8e2d4');
    line(g, -4, 13, -4, 22, '#f2a541', 3.4); line(g, 6, 13, 6, 22, '#f2a541', 3.4);
    g.restore();
  };
  chicken(96, 540); chicken(168, 556, -1);
  if (v.has('chicken')) chicken(238, 534);
  // scarecrow — difference: its hat is gone (missing)
  line(g, 330, 586, 330, 470, '#7a5a42', 8);
  line(g, 282, 500, 378, 500, '#7a5a42', 7);
  fillRR(g, 306, 484, 48, 62, 12, '#3f7fbf');
  for (const x of [318, 330, 342]) line(g, x, 484, x, 546, 'rgba(255,255,255,0.5)', 3.4);
  line(g, 306, 506, 354, 506, 'rgba(255,255,255,0.5)', 3.4);
  circ(g, 330, 462, 19, '#f2d49b');
  circ(g, 323, 460, 2.4, '#1d2b45'); circ(g, 337, 460, 2.4, '#1d2b45');
  curve(g, [[321, 470], [330, 476], [339, 470]], '#8a5a3b', 2.6);
  for (const dx of [-52, 52]) for (let i = 0; i < 4; i++) line(g, 330 + dx, 500, 330 + dx + (dx > 0 ? 12 : -12), 492 + i * 6, '#f2c14e', 3.4);
  if (!v.has('scarehat')) {
    ell(g, 330, 446, 30, 8, '#e8a33d');
    fillRR(g, 314, 424, 32, 24, 7, '#f2c14e');
    fillRR(g, 314, 440, 32, 8, 3, '#c0392b');
  }
  // tractor — difference: body colour changes
  shadow(g, 486, 578, 92);
  const tractor = v.has('tractor') ? '#2fa8a0' : '#3e9e5f';
  fillRR(g, 430, 500, 104, 44, 14, tractor);
  fillRR(g, 452, 448, 62, 58, 12, tractor);
  windowPane(g, 462, 458, 42, 36, false, '#2f6e4c');
  fillRR(g, 526, 462, 12, 44, 5, '#5d6b82');
  circ(g, 532, 456, 8, '#8d97b0');
  circ(g, 462, 552, 34, '#2b3245'); circ(g, 462, 552, 17, '#ffd166'); circ(g, 462, 552, 6, '#8a6a1e');
  circ(g, 534, 562, 22, '#2b3245'); circ(g, 534, 562, 11, '#ffd166');
  circ(g, 540, 514, 8, '#ffe9a8');
  // pumpkins — difference: one more pumpkin (count)
  const pumpkin = (x, y, s) => {
    ell(g, x, y, 24 * s, 18 * s, '#f2762e');
    ell(g, x - 10 * s, y, 12 * s, 17 * s, '#e0681e');
    ell(g, x + 10 * s, y, 12 * s, 17 * s, '#e0681e');
    fillRR(g, x - 3 * s, y - 24 * s, 6 * s, 10 * s, 3, '#3e7d44');
  };
  pumpkin(66, 576, 1); pumpkin(118, 586, 0.8);
  if (v.has('pumpkins')) pumpkin(368, 576, 0.95);
  // hay bales + bunting
  for (const [x, y] of [[292, 452], [566, 452]]) {
    circ(g, x, y, 24, '#f2c14e'); ring(g, x, y, 16, '#d9a83d', 4); ring(g, x, y, 8, '#d9a83d', 3.4);
  }
  bunting(g, 196, 150, 386, 132, 34, ['#e85d4f', '#ffd166', '#2fa8a0', '#f28bb4'], 8, 0.95);
}

// ---------------------------------------------------------- level registry
export const LEVELS = [
  {
    id: 'market', name: 'Lantern Night Market', sub: 'Buns, balloons and a roof cat', time: 240, draw: drawMarket,
    diffs: [
      { id: 'moon', x: 512, y: 78, r: 42, label: 'the crescent moon filled in' },
      { id: 'biglantern', x: 96, y: 158, r: 46, label: 'the big lantern changed colour' },
      { id: 'sign', x: 300, y: 196, r: 44, label: 'the festival sign gained a letter' },
      { id: 'pattern', x: 448, y: 152, r: 40, label: 'the lantern dots became stripes' },
      { id: 'roofcat', x: 492, y: 222, r: 36, label: 'the roof cat slipped away' },
      { id: 'price', x: 154, y: 444, r: 36, label: 'the bun price flipped its digits' },
      { id: 'dumplings', x: 350, y: 442, r: 44, label: 'two dumplings vanished' },
      { id: 'balloon', x: 542, y: 318, r: 36, label: 'a balloon floated in' },
      { id: 'hat', x: 196, y: 508, r: 34, label: "the child's hat is gone" },
    ],
  },
  {
    id: 'aquarium', name: 'Coral Aquarium', sub: 'Turtles, jellyfish and treasure', time: 240, draw: drawAquarium,
    diffs: [
      { id: 'tank', x: 300, y: 62, r: 42, label: 'the tank number changed' },
      { id: 'turtle', x: 150, y: 168, r: 56, label: 'the turtle turned around' },
      { id: 'stripes', x: 452, y: 150, r: 44, label: 'the clownfish lost a stripe' },
      { id: 'jelly', x: 540, y: 428, r: 42, label: 'a jellyfish drifted in' },
      { id: 'seahorse', x: 252, y: 392, r: 44, label: 'the seahorse swam off' },
      { id: 'coral', x: 110, y: 478, r: 52, label: 'the big coral changed colour' },
      { id: 'starfish', x: 300, y: 500, r: 34, label: 'a starfish appeared' },
      { id: 'bubbles', x: 364, y: 384, r: 48, label: 'the bubble column thinned' },
      { id: 'yellowfish', x: 330, y: 238, r: 40, label: 'the yellow fish changed colour' },
    ],
  },
  {
    id: 'station', name: 'Snowpeak Station', sub: 'The 10:10 to the mountains', time: 240, draw: drawStation,
    diffs: [
      { id: 'pinestar', x: 44, y: 262, r: 32, label: 'the pine star is gone' },
      { id: 'clock', x: 300, y: 262, r: 34, label: 'the station clock jumped' },
      { id: 'sign', x: 300, y: 336, r: 40, label: 'the station sign gained a letter' },
      { id: 'window', x: 382, y: 398, r: 38, label: 'a station window went dark' },
      { id: 'carriage', x: 140, y: 468, r: 52, label: 'the carriage changed colour' },
      { id: 'smoke', x: 436, y: 300, r: 42, label: 'the smoke puffs thinned' },
      { id: 'signal', x: 516, y: 350, r: 40, label: 'the signal turned green' },
      { id: 'snowhat', x: 54, y: 448, r: 34, label: "the snowman's hat changed colour" },
      { id: 'suitcase', x: 550, y: 572, r: 38, label: 'an extra suitcase appeared' },
    ],
  },
  {
    id: 'glasshouse', name: 'Glasshouse Garden', sub: 'Ferns, fountains and butterflies', time: 240, draw: drawGlasshouse,
    diffs: [
      { id: 'sign', x: 300, y: 164, r: 44, label: 'the fern house sign changed' },
      { id: 'hangpot', x: 516, y: 214, r: 42, label: 'a hanging pot changed colour' },
      { id: 'butterfly', x: 404, y: 268, r: 44, label: 'the butterfly changed its wings' },
      { id: 'bee', x: 452, y: 356, r: 36, label: 'an extra bee arrived' },
      { id: 'jets', x: 300, y: 420, r: 52, label: 'the fountain jets thinned' },
      { id: 'cactusflower', x: 190, y: 392, r: 36, label: "the cactus flower vanished" },
      { id: 'book', x: 430, y: 510, r: 38, label: 'a book appeared on the bench' },
      { id: 'can', x: 96, y: 540, r: 44, label: 'the watering can flipped' },
      { id: 'pots', x: 316, y: 562, r: 42, label: 'a seedling pot is missing' },
    ],
  },
  {
    id: 'cove', name: 'Treasure Cove', sub: 'A ship, a chest and a crab', time: 240, draw: drawCove,
    diffs: [
      { id: 'flag', x: 376, y: 161, r: 34, label: 'the ship flag changed its mark' },
      { id: 'parrot', x: 336, y: 200, r: 40, label: 'the parrot flew off' },
      { id: 'sail', x: 404, y: 238, r: 52, label: 'the sail pattern changed' },
      { id: 'sign', x: 85, y: 473, r: 42, label: 'the cove number changed' },
      { id: 'gems', x: 300, y: 484, r: 48, label: 'the gems changed colour and count' },
      { id: 'crab', x: 492, y: 542, r: 46, label: 'the crab scuttled the other way' },
      { id: 'coconuts', x: 526, y: 462, r: 38, label: 'two coconuts vanished' },
      { id: 'barrel', x: 404, y: 486, r: 40, label: 'an extra barrel rolled in' },
      { id: 'shell', x: 196, y: 508, r: 34, label: 'a shell appeared on the sand' },
    ],
  },
  {
    id: 'moonbase', name: 'Lunar Outpost', sub: 'Domes, a rover and one small flag', time: 255, draw: drawMoonbase,
    diffs: [
      { id: 'earth', x: 104, y: 110, r: 50, label: "Earth's continents rearranged" },
      { id: 'comet', x: 448, y: 82, r: 46, label: 'a comet streaked by' },
      { id: 'sign', x: 302, y: 350, r: 44, label: 'the base number flipped' },
      { id: 'dish', x: 496, y: 352, r: 48, label: 'the dish swung the other way' },
      { id: 'panels', x: 192, y: 440, r: 44, label: 'a solar panel was added' },
      { id: 'flag', x: 359, y: 488, r: 40, label: 'the flag changed its mark' },
      { id: 'visor', x: 446, y: 480, r: 36, label: "the astronaut's visor changed colour" },
      { id: 'wheel', x: 170, y: 556, r: 52, label: "the rover wheels changed colour" },
      { id: 'rock', x: 540, y: 516, r: 38, label: 'an extra moon rock appeared' },
    ],
  },
  {
    id: 'cafe', name: 'Chapter & Cup Café', sub: 'Books, cake and a sleeping cat', time: 255, draw: drawCafe,
    diffs: [
      { id: 'sign', x: 300, y: 54, r: 44, label: 'the café sign changed its mark' },
      { id: 'book', x: 92, y: 138, r: 42, label: 'a book spine changed colour' },
      { id: 'bird', x: 302, y: 200, r: 42, label: 'a bird appeared at the window' },
      { id: 'lamp', x: 490, y: 84, r: 40, label: 'a hanging lamp went dark' },
      { id: 'clock', x: 490, y: 300, r: 42, label: 'the café clock jumped' },
      { id: 'menu', x: 485, y: 410, r: 44, label: 'the latte price changed' },
      { id: 'cake', x: 116, y: 358, r: 50, label: 'two cake slices vanished' },
      { id: 'cat', x: 118, y: 532, r: 48, label: 'the armchair cat slipped away' },
      { id: 'plant', x: 534, y: 512, r: 38, label: 'the plant flower changed colour' },
    ],
  },
  {
    id: 'farm', name: 'Harvest Fair Farm', sub: 'Windmill, scarecrow and pumpkins', time: 255, draw: drawFarm,
    diffs: [
      { id: 'sun', x: 88, y: 84, r: 56, label: "the sun's rays became a ring" },
      { id: 'windmill', x: 140, y: 238, r: 58, label: 'the windmill blades turned' },
      { id: 'sign', x: 470, y: 179, r: 44, label: 'the harvest year changed' },
      { id: 'apples', x: 252, y: 336, r: 56, label: 'the apples changed colour' },
      { id: 'barndoor', x: 454, y: 380, r: 48, label: 'the barn door mark changed' },
      { id: 'chicken', x: 238, y: 534, r: 38, label: 'an extra chicken arrived' },
      { id: 'scarehat', x: 330, y: 438, r: 40, label: "the scarecrow's hat is gone" },
      { id: 'tractor', x: 486, y: 500, r: 56, label: 'the tractor changed colour' },
      { id: 'pumpkins', x: 368, y: 570, r: 38, label: 'an extra pumpkin appeared' },
    ],
  },
];
