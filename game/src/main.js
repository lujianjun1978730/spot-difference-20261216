// Lantern & Lens — a spot-the-difference campaign of eight painted scenes.
//
// Two near-identical pictures sit side by side; click a difference in either
// one and it is ringed on both, while the big HUD counter says how many
// remain. Two modes: Timed (beat the clock, wrong clicks cost 5 seconds)
// and Zen (no clock pressure, take all the time you like). Streaks multiply
// the score, three hints pulse a hiding place, the magnifier zooms in, stars
// and achievements persist between visits, and the campaign map unlocks one
// scene at a time. Keyboard-only play works too: arrows move the ring, Tab
// switches picture, Enter guesses, H hints, L lens, P pause, M mute, ? help.
//
// Static files only: no library, no network request, no external asset.
// Progress is kept in localStorage. ?shot=cover|lens|map|victory renders the
// deterministic states the screenshots were taken from (see shots.js).

import { LEVELS } from './scenes.js';
import { SHOTS } from './shots.js';
import { Sound } from './audio.js';
import { grad, rr, fillRR, strokeRR, circ, ell, poly, line, text, star, bunting, bulbString, lantern, shadow } from './art.js';

const W = 1280, H = 800, PANEL = 600;
const PANEL_Y = 104, LEFT_X = 28, RIGHT_X = 652;
const SAVE_KEY = 'lantern-and-lens-v1';

export const ACHIEVEMENTS = [
  { id: 'first', name: 'First Find', desc: 'Spot your first difference', icon: '◎' },
  { id: 'streak5', name: 'On Fire', desc: 'Find 5 in a row without a miss', icon: '♨' },
  { id: 'sharp', name: 'Sharp Eye', desc: 'Finish a scene with no mistakes', icon: '◉' },
  { id: 'nohints', name: 'Unaided', desc: 'Finish a scene using no hints', icon: '✦' },
  { id: 'speed', name: 'Speedster', desc: 'Finish Timed with 60s+ to spare', icon: '➤' },
  { id: 'zen', name: 'Zen Master', desc: 'Finish a scene in Zen mode', icon: '☯' },
  { id: 'trail', name: 'Trailblazer', desc: 'Unlock five scenes', icon: '⚑' },
  { id: 'grand', name: 'Grand Spotter', desc: 'Finish all eight scenes', icon: '★' },
];

const canvas = document.getElementById('game');
const g = canvas.getContext('2d');
const params = new URLSearchParams(location.search);
const shotName = params.get('shot');
const shot = shotName ? SHOTS[shotName] : null;
const sound = new Sound();

// --------------------------------------------------------------- save data
function freshSave() {
  return {
    unlocked: 1, stars: LEVELS.map(() => 0), best: LEVELS.map(() => 0),
    muted: false, mode: 'timed', achievements: [],
  };
}
function loadSave() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return freshSave();
    const s = { ...freshSave(), ...JSON.parse(raw) };
    s.unlocked = Math.min(Math.max(1, s.unlocked | 0), LEVELS.length);
    if (!Array.isArray(s.achievements)) s.achievements = [];
    if (s.mode !== 'zen') s.mode = 'timed';
    return s;
  } catch { return freshSave(); }
}
const save = loadSave();
sound.muted = !!save.muted;
function persist() {
  if (shot) return; // screenshot presets never touch the player's save
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch { /* private mode */ }
}

// --------------------------------------------------------------- state
const state = {
  screen: 'map',           // map | play
  overlay: null,           // null | pause | help | complete | timeout | finale | achievements
  levelIndex: 0,
  mode: save.mode,         // timed | zen
  found: new Set(),
  foundAt: new Map(),
  score: 0, streak: 0, bestStreak: 0, mistakes: 0,
  hintsLeft: 3, hintsUsed: 0,
  timeLeft: 0, elapsed: 0, lastTickSecond: -1,
  message: '',
  hintId: null, hintUntil: 0,
  lensOn: false, lens: null,
  cursor: { side: 1, x: 300, y: 300 },
  keyboardCursor: false,
  mouse: { x: -100, y: -100 },
  flashes: [],
  floaters: [],
  toasts: [],              // achievement toasts {text, until}
  newAchievements: [],
  result: null,
};
let buttons = [];
let panelCache = [null, null];
const thumbCache = new Map();

const level = () => LEVELS[state.levelIndex];
const remaining = () => level().diffs.length - state.found.size;
const now = () => (shot ? 900 : performance.now());

function renderScene(lv, variant) {
  const c = document.createElement('canvas');
  c.width = PANEL; c.height = PANEL;
  lv.draw(c.getContext('2d'), variant);
  return c;
}
function thumbnail(i) {
  if (!thumbCache.has(i)) thumbCache.set(i, renderScene(LEVELS[i], new Set()));
  return thumbCache.get(i);
}

function award(id) {
  if (save.achievements.includes(id)) return false;
  save.achievements.push(id);
  const a = ACHIEVEMENTS.find((x) => x.id === id);
  state.newAchievements.push(id);
  state.toasts.push({ text: `Achievement unlocked — ${a.name}`, until: now() + 3400 });
  sound.achievement();
  persist();
  return true;
}

function startLevel(i) {
  state.levelIndex = i;
  state.screen = 'play';
  state.overlay = null;
  state.mode = save.mode;
  state.found = new Set();
  state.foundAt = new Map();
  state.score = 0; state.streak = 0; state.bestStreak = 0; state.mistakes = 0;
  state.hintsLeft = 3; state.hintsUsed = 0;
  state.timeLeft = level().time;
  state.elapsed = 0;
  state.lastTickSecond = -1;
  state.hintId = null;
  state.lensOn = false; state.lens = null;
  state.flashes = []; state.floaters = []; state.newAchievements = [];
  state.result = null;
  state.cursor = { side: 1, x: 300, y: 300 };
  state.message = state.mode === 'zen'
    ? `${level().diffs.length} differences hide in ${level().name}. Zen mode — no clock, just looking.`
    : `${level().diffs.length} differences hide in ${level().name}. Click one in either picture!`;
  panelCache = [renderScene(level(), new Set()), renderScene(level(), new Set(level().diffs.map((d) => d.id)))];
}

function guess(side, x, y) {
  if (state.screen !== 'play' || state.overlay) return 'ignored';
  // nearest unfound difference within its ring wins the click
  let hit = null, hitDist = Infinity;
  for (const d of level().diffs) {
    if (state.found.has(d.id)) continue;
    const dist = Math.hypot(d.x - x, d.y - y);
    if (dist <= Math.max(d.r, 26) && dist < hitDist) { hit = d; hitDist = dist; }
  }
  if (hit) {
    state.found.add(hit.id);
    state.foundAt.set(hit.id, now());
    state.streak += 1;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    const points = 100 + (state.streak - 1) * 25;
    state.score += points;
    if (state.hintId === hit.id) state.hintId = null;
    state.floaters.push({ side, x: hit.x, y: hit.y - 14, text: `+${points}`, until: now() + 1300, color: '#2f9e63' });
    sound.found(state.streak);
    award('first');
    if (state.streak >= 5) award('streak5');
    if (remaining() === 0) { completeLevel(); return 'complete'; }
    state.message = state.streak >= 3
      ? `Streak x${state.streak}! ${remaining()} to go — ${hit.label}.`
      : `Found it — ${hit.label}. ${remaining()} to go.`;
    return 'found';
  }
  const already = level().diffs.some((d) => state.found.has(d.id)
    && Math.hypot(d.x - x, d.y - y) <= Math.max(d.r, 26));
  if (already) { state.message = 'That one is already ringed. Keep hunting!'; return 'already'; }
  state.mistakes += 1;
  state.streak = 0;
  state.score = Math.max(0, state.score - 30);
  state.flashes.push({ side, x, y, until: now() + 750 });
  if (state.mode === 'timed') {
    state.timeLeft = Math.max(0, state.timeLeft - 5);
    state.floaters.push({ side, x, y: y - 16, text: '-5s', until: now() + 1100, color: '#d64545' });
    state.message = 'Not there — minus five seconds. Look again…';
  } else {
    state.floaters.push({ side, x, y: y - 16, text: '-30', until: now() + 1100, color: '#d64545' });
    state.message = 'Not there. Breathe, and look again…';
  }
  sound.wrong();
  if (state.mode === 'timed' && state.timeLeft <= 0) timeoutLevel();
  return 'wrong';
}

function useHint() {
  if (state.screen !== 'play' || state.overlay) return false;
  if (state.hintsLeft <= 0) { state.message = 'No hints left — trust your eyes!'; return false; }
  const pool = level().diffs.filter((d) => !state.found.has(d.id));
  if (!pool.length) return false;
  const pick = pool[Math.floor(Math.random() * pool.length)];
  state.hintsLeft -= 1;
  state.hintsUsed += 1;
  state.score = Math.max(0, state.score - 50);
  state.hintId = pick.id;
  state.hintUntil = now() + 3000;
  state.message = 'Hint spent — follow the pulsing rings.';
  sound.hint();
  return true;
}

function starsFor() {
  if (state.mistakes <= 1 && state.hintsUsed <= 1) return 3;
  if (state.mistakes <= 4 && state.hintsUsed <= 2) return 2;
  return 1;
}

function completeLevel() {
  const zen = state.mode === 'zen';
  const timeBonus = zen
    ? Math.max(0, Math.round(300 - state.elapsed)) * 2
    : Math.round(state.timeLeft) * 5;
  const stars = starsFor();
  state.score += timeBonus;
  state.result = {
    stars, timeBonus, mistakes: state.mistakes, hintsUsed: state.hintsUsed,
    bestStreak: state.bestStreak, score: state.score,
    timeUsed: zen ? state.elapsed : level().time - state.timeLeft,
    mode: state.mode,
  };
  const i = state.levelIndex;
  save.stars[i] = Math.max(save.stars[i], stars);
  save.best[i] = Math.max(save.best[i], state.score);
  save.unlocked = Math.max(save.unlocked, Math.min(LEVELS.length, i + 2));
  if (state.mistakes === 0) award('sharp');
  if (state.hintsUsed === 0) award('nohints');
  if (!zen && state.timeLeft >= 60) award('speed');
  if (zen) award('zen');
  if (save.unlocked >= 5) award('trail');
  if (save.stars.every((s) => s > 0)) award('grand');
  persist();
  state.overlay = i === LEVELS.length - 1 ? 'finale' : 'complete';
  state.message = 'Every difference found!';
  sound.complete();
}

function timeoutLevel() {
  state.overlay = 'timeout';
  state.message = "Time's up!";
  sound.timeout();
}

function goMap() {
  state.screen = 'map';
  state.overlay = null;
  sound.click();
}

function setMode(mode) {
  save.mode = mode;
  state.mode = mode;
  persist();
  sound.click();
}

function toggleMute() {
  sound.muted = !sound.muted;
  save.muted = sound.muted;
  persist();
  if (!sound.muted) sound.click();
}

// --------------------------------------------------------------- drawing
function fmtTime(s) {
  s = Math.max(0, Math.ceil(s));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

function button(x, y, w, h, label, action, style = {}) {
  buttons.push({ x, y, w, h, label, action });
  const hover = state.mouse.x >= x && state.mouse.x <= x + w && state.mouse.y >= y && state.mouse.y <= y + h;
  fillRR(g, x, y + 3, w, h, 12, 'rgba(10,12,34,0.45)');
  fillRR(g, x, y, w, h, 12, style.bg || (hover ? '#4a5aa8' : '#39477f'));
  if (style.ring) strokeRR(g, x, y, w, h, 12, style.ring, 2.5);
  text(g, label, x + w / 2, y + h / 2 + 1, style.size || 16, style.fg || '#f2f4ff');
}

function drawBackground() {
  g.fillStyle = grad(g, 0, 0, 0, H, [[0, '#262e5e'], [0.6, '#1a2048'], [1, '#121736']]);
  g.fillRect(0, 0, W, H);
  for (let i = 0; i < 80; i++) {
    circ(g, (i * 173) % W, (i * 97) % 130, 1.4, 'rgba(255,244,200,0.32)');
  }
}

function drawHUD() {
  const lv = level();
  const zen = state.mode === 'zen';
  text(g, 'LANTERN & LENS', 30, 28, 21, '#ffd98a', 'left');
  text(g, `Scene ${state.levelIndex + 1} of ${LEVELS.length} · ${lv.name}`, 30, 58, 19, '#f2f4ff', 'left');
  text(g, lv.sub, 30, 82, 13.5, '#aab4e8', 'left', 600);
  // the remaining counter — big, central, impossible to miss
  const cx = W / 2;
  fillRR(g, cx - 122, 10, 244, 70, 18, '#ffd166');
  strokeRR(g, cx - 122, 10, 244, 70, 18, '#e8a33d', 3);
  text(g, String(remaining()), cx - 56, 46, 48, '#5d3a10');
  text(g, remaining() === 1 ? 'DIFFERENCE' : 'DIFFERENCES', cx + 44, 33, 15, '#7a4d14');
  text(g, 'LEFT TO FIND', cx + 44, 56, 15, '#7a4d14');
  // clock / zen elapsed + score
  const urgent = !zen && state.timeLeft <= 30;
  text(g, zen ? fmtTime(state.elapsed) : fmtTime(state.timeLeft), 806, 34, 30, urgent ? '#ff8a7a' : '#f2f4ff', 'left');
  text(g, zen ? 'ZEN · NO CLOCK' : 'TIME LEFT', 806, 62, 12, zen ? '#7fd8c8' : '#aab4e8', 'left', 700);
  const frac = zen ? 1 : Math.max(0, Math.min(1, state.timeLeft / lv.time));
  fillRR(g, 806, 72, 150, 9, 5, '#39477f');
  fillRR(g, 806, 72, 150 * frac, 9, 5, urgent ? '#ff8a7a' : '#7fd8c8');
  text(g, state.score.toLocaleString('en-US'), 980, 34, 30, '#ffd98a', 'left');
  text(g, state.streak >= 2 ? `STREAK x${state.streak}` : 'SCORE', 980, 62, 12, state.streak >= 2 ? '#ffb35c' : '#aab4e8', 'left', 700);
  button(1096, 12, 74, 34, `HINT ${state.hintsLeft}`, () => useHint(), { bg: state.hintsLeft ? '#2f6d63' : '#4a4d6e', size: 15 });
  button(1178, 12, 74, 34, 'LENS', () => { state.lensOn = !state.lensOn; sound.click(); }, { bg: state.lensOn ? '#b57e2e' : '#39477f', size: 15 });
  button(1096, 54, 74, 34, 'PAUSE', () => { state.overlay = 'pause'; sound.click(); }, { size: 15 });
  button(1178, 54, 74, 34, sound.muted ? 'MUTED' : 'SOUND', toggleMute, { size: 15 });
}

function drawMarker(cx, cy, r, pop) {
  const scale = pop < 1 ? 0.4 + 0.6 * (1 - Math.pow(1 - pop, 3)) : 1;
  const rad = Math.max(21, r * 0.64) * scale;
  g.beginPath(); g.arc(cx, cy, rad + 5, 0, Math.PI * 2);
  g.strokeStyle = 'rgba(20,40,30,0.45)'; g.lineWidth = 7; g.stroke();
  g.beginPath(); g.arc(cx, cy, rad, 0, Math.PI * 2);
  g.strokeStyle = '#2fe08a'; g.lineWidth = 5; g.stroke();
  g.beginPath(); g.arc(cx, cy, rad, 0, Math.PI * 2);
  g.strokeStyle = 'rgba(255,255,255,0.9)'; g.lineWidth = 2; g.stroke();
  circ(g, cx + rad * 0.72, cy - rad * 0.72, 11, '#2f9e63');
  g.beginPath(); g.arc(cx + rad * 0.72, cy - rad * 0.72, 11, 0, Math.PI * 2);
  g.strokeStyle = '#ffffff'; g.lineWidth = 2.4; g.stroke();
  line(g, cx + rad * 0.72 - 5, cy - rad * 0.72, cx + rad * 0.72 - 1.5, cy - rad * 0.72 + 4, '#ffffff', 3);
  line(g, cx + rad * 0.72 - 1.5, cy - rad * 0.72 + 4, cx + rad * 0.72 + 5.5, cy - rad * 0.72 - 4.5, '#ffffff', 3);
}

function drawPanels(t) {
  const lv = level();
  [LEFT_X, RIGHT_X].forEach((px, side) => {
    fillRR(g, px - 5, PANEL_Y - 5, PANEL + 10, PANEL + 10, 18, 'rgba(8,10,28,0.65)');
    g.save();
    rr(g, px, PANEL_Y, PANEL, PANEL, 14);
    g.clip();
    g.drawImage(panelCache[side], px, PANEL_Y);
    for (const d of lv.diffs) {
      if (!state.found.has(d.id)) continue;
      const pop = Math.min(1, (t - (state.foundAt.get(d.id) || 0)) / 380);
      drawMarker(px + d.x, PANEL_Y + d.y, d.r, pop);
    }
    if (state.hintId && t < state.hintUntil) {
      const d = lv.diffs.find((x) => x.id === state.hintId);
      if (d) {
        for (let i = 0; i < 3; i++) {
          const phase = ((t / 650) + i / 3) % 1;
          g.beginPath();
          g.arc(px + d.x, PANEL_Y + d.y, 18 + phase * 46, 0, Math.PI * 2);
          g.strokeStyle = `rgba(255,190,60,${0.95 - phase * 0.85})`;
          g.lineWidth = 5 - phase * 3;
          g.stroke();
        }
        circ(g, px + d.x, PANEL_Y + d.y, 6, '#ffbe3c');
      }
    }
    state.flashes = state.flashes.filter((f) => f.until > t);
    for (const f of state.flashes) {
      if (f.side !== side) continue;
      const a = Math.max(0, (f.until - t) / 750);
      line(g, px + f.x - 15, PANEL_Y + f.y - 15, px + f.x + 15, PANEL_Y + f.y + 15, `rgba(230,60,60,${a})`, 6);
      line(g, px + f.x + 15, PANEL_Y + f.y - 15, px + f.x - 15, PANEL_Y + f.y + 15, `rgba(230,60,60,${a})`, 6);
    }
    if (state.keyboardCursor && state.cursor.side === side && !state.overlay) {
      const cxp = px + state.cursor.x, cyp = PANEL_Y + state.cursor.y;
      g.beginPath(); g.arc(cxp, cyp, 24, 0, Math.PI * 2);
      g.strokeStyle = '#ffffff'; g.lineWidth = 3.4; g.stroke();
      g.beginPath(); g.arc(cxp, cyp, 24, 0, Math.PI * 2);
      g.strokeStyle = 'rgba(35,42,85,0.8)'; g.lineWidth = 1.4; g.stroke();
      circ(g, cxp, cyp, 3.4, '#ffffff');
      for (const [dx, dy] of [[0, -32], [0, 32], [-32, 0], [32, 0]]) {
        line(g, cxp + dx * 0.78, cyp + dy * 0.78, cxp + dx, cyp + dy, '#ffffff', 3.4);
      }
    }
    g.restore();
    fillRR(g, px + 14, PANEL_Y + 14, side === 0 ? 118 : 168, 30, 15, 'rgba(20,26,56,0.78)');
    text(g, side === 0 ? 'A · ORIGINAL' : 'B · SPOT IT HERE', px + (side === 0 ? 73 : 98), PANEL_Y + 30, 14, '#f2f4ff');
  });
  if (state.lensOn && state.lens && !state.overlay) drawLens(state.lens);
  state.floaters = state.floaters.filter((f) => f.until > t);
  for (const f of state.floaters) {
    const px = f.side === 0 ? LEFT_X : RIGHT_X;
    const rise = (1300 - (f.until - t)) / 1300;
    g.globalAlpha = Math.max(0, 1 - rise * 0.9);
    text(g, f.text, px + f.x, PANEL_Y + f.y - rise * 42, 25, f.color);
    g.globalAlpha = 1;
  }
  // achievement toasts
  state.toasts = state.toasts.filter((x) => x.until > t);
  state.toasts.slice(-2).forEach((toast, i) => {
    const w = 470, x = (W - w) / 2, y = 116 + i * 46;
    fillRR(g, x, y, w, 38, 19, 'rgba(20,26,56,0.92)');
    strokeRR(g, x, y, w, 38, 19, '#ffd166', 2.4);
    star(g, x + 28, y + 19, 12, '#ffd166');
    text(g, toast.text, x + w / 2 + 14, y + 20, 16.5, '#ffe9a8');
  });
}

function drawLens(lens) {
  const px = lens.side === 0 ? LEFT_X : RIGHT_X;
  const cx = px + lens.x, cy = PANEL_Y + lens.y;
  const R = 96, zoom = 1.8, src = (R * 2) / zoom;
  g.save();
  g.beginPath(); g.arc(cx, cy, R, 0, Math.PI * 2); g.clip();
  g.drawImage(panelCache[lens.side],
    lens.x - src / 2, lens.y - src / 2, src, src,
    cx - R, cy - R, R * 2, R * 2);
  for (const d of level().diffs) {
    if (!state.found.has(d.id)) continue;
    const mx = cx + (d.x - lens.x) * zoom, my = cy + (d.y - lens.y) * zoom;
    if (Math.hypot(mx - cx, my - cy) < R + 30) drawMarker(mx, my, d.r * zoom * 0.8, 1);
  }
  const sheen = g.createLinearGradient(cx - R, cy - R, cx + R, cy + R);
  sheen.addColorStop(0, 'rgba(255,255,255,0.20)');
  sheen.addColorStop(0.45, 'rgba(255,255,255,0)');
  g.fillStyle = sheen;
  g.fillRect(cx - R, cy - R, R * 2, R * 2);
  g.restore();
  g.beginPath(); g.arc(cx, cy, R, 0, Math.PI * 2);
  g.strokeStyle = '#ffd166'; g.lineWidth = 7; g.stroke();
  g.beginPath(); g.arc(cx, cy, R + 5, 0, Math.PI * 2);
  g.strokeStyle = 'rgba(20,26,56,0.85)'; g.lineWidth = 3; g.stroke();
  line(g, cx + R * 0.72, cy + R * 0.72, cx + R * 0.72 + 44, cy + R * 0.72 + 44, '#8a5a3b', 17);
  line(g, cx + R * 0.72, cy + R * 0.72, cx + R * 0.72 + 44, cy + R * 0.72 + 44, '#a97a4a', 11);
  fillRR(g, cx - 56, cy - R - 34, 112, 26, 13, 'rgba(20,26,56,0.85)');
  text(g, 'MAGNIFIER x1.8', cx, cy - R - 20, 13, '#ffd98a');
}

function drawFooter() {
  const lv = level();
  const total = lv.diffs.length;
  text(g, `FOUND ${state.found.size}/${total}`, 30, 726, 14, '#aab4e8', 'left');
  for (let i = 0; i < total; i++) {
    const x = 46 + i * 30, y = 756;
    if (i < state.found.size) {
      circ(g, x, y, 11, '#2f9e63');
      line(g, x - 5, y, x - 1.5, y + 4, '#ffffff', 3);
      line(g, x - 1.5, y + 4, x + 5.5, y - 4.5, '#ffffff', 3);
    } else {
      g.beginPath(); g.arc(x, y, 11, 0, Math.PI * 2);
      g.strokeStyle = '#5d6bb5'; g.lineWidth = 2.6; g.stroke();
      text(g, '?', x, y + 1, 14, '#8d97c8');
    }
  }
  text(g, state.message, W / 2 + 70, 740, 17.5, '#f2f4ff');
  text(g, 'Click either picture · H hint · L lens · Arrows+Enter · P pause · M mute', W - 30, 774, 13.5, '#8d97c8', 'right', 600);
  button(W - 150, 712, 120, 38, 'CAMPAIGN MAP', goMap, { size: 14 });
}

function drawMap(t) {
  drawBackground();
  bulbString(g, 24, 30, 470, 12, 36, 10, ['#ffd166', '#f28bb4', '#7fd8c8', '#ffb35c']);
  bulbString(g, 810, 12, 1256, 30, 36, 10, ['#7fd8c8', '#ffd166', '#f28bb4', '#ffb35c']);
  lantern(g, 64, 92, 30, '#e85d4f', 'dots');
  lantern(g, 1216, 92, 30, '#2fa8a0', 'stripes');
  text(g, 'LANTERN & LENS', W / 2, 54, 50, '#ffd98a');
  text(g, 'Eight painted places, nine sneaky changes in each — 72 differences to spot.', W / 2, 92, 17.5, '#cdd6ff', 'center', 600);
  const totalStars = save.stars.reduce((a, b) => a + b, 0);
  const totalBest = save.best.reduce((a, b) => a + b, 0);
  fillRR(g, 300, 112, 430, 38, 19, 'rgba(57,71,127,0.8)');
  star(g, 336, 132, 12, '#ffd166');
  text(g, `${totalStars} / ${LEVELS.length * 3} stars    Best total ${totalBest.toLocaleString('en-US')}    ★ ${save.achievements.length}/${ACHIEVEMENTS.length}`, 528, 132, 16, '#f2f4ff');
  // mode toggle: Timed vs Zen
  const timed = save.mode === 'timed';
  button(756, 112, 132, 38, timed ? '● TIMED' : 'TIMED', () => setMode('timed'),
    { bg: timed ? '#b57e2e' : '#39477f', size: 15, ring: timed ? '#ffd166' : null });
  button(896, 112, 132, 38, !timed ? '● ZEN' : 'ZEN', () => setMode('zen'),
    { bg: !timed ? '#2f6d63' : '#39477f', size: 15, ring: !timed ? '#7fd8c8' : null });
  text(g, timed ? 'beat the clock · wrong click -5s' : 'no clock · just looking', 892, 162, 13, '#8d97c8', 'center', 600);
  const cardW = 292, cardH = 196, gapX = 20, gapY = 16;
  const x0 = (W - cardW * 4 - gapX * 3) / 2, y0 = 182;
  LEVELS.forEach((lv, i) => {
    const x = x0 + (i % 4) * (cardW + gapX);
    const y = y0 + Math.floor(i / 4) * (cardH + gapY);
    const unlocked = i < save.unlocked;
    const hover = unlocked && state.mouse.x >= x && state.mouse.x <= x + cardW && state.mouse.y >= y && state.mouse.y <= y + cardH;
    shadow(g, x + cardW / 2, y + cardH + 7, cardW / 2 - 14, 11);
    fillRR(g, x, y, cardW, cardH, 16, hover ? '#39477f' : '#2a3468');
    strokeRR(g, x, y, cardW, cardH, 16, hover ? '#ffd166' : '#46538f', hover ? 3.4 : 2);
    g.save();
    rr(g, x + 10, y + 10, cardW - 20, 104, 11); g.clip();
    g.drawImage(thumbnail(i), 0, 140, PANEL, 320, x + 10, y + 10, cardW - 20, 104);
    if (!unlocked) { g.fillStyle = 'rgba(16,20,46,0.74)'; g.fillRect(x + 10, y + 10, cardW - 20, 104); }
    g.restore();
    fillRR(g, x + 20, y + 20, 84, 27, 13, 'rgba(20,26,56,0.85)');
    text(g, `SCENE ${i + 1}`, x + 62, y + 34, 13.5, '#ffd98a');
    if (!unlocked) {
      circ(g, x + cardW / 2, y + 56, 22, 'rgba(20,26,56,0.92)');
      strokeRR(g, x + cardW / 2 - 12, y + 54, 24, 18, 4, '#ffd98a', 3.6);
      g.beginPath(); g.arc(x + cardW / 2, y + 54, 9, Math.PI, 0);
      g.strokeStyle = '#ffd98a'; g.lineWidth = 3.6; g.stroke();
      circ(g, x + cardW / 2, y + 63, 3.4, '#ffd98a');
      text(g, 'Finish the scene before to unlock', x + cardW / 2, y + 96, 13.5, '#cdd6ff');
    }
    text(g, lv.name, x + 18, y + 138, lv.name.length > 16 ? 16.5 : 20, '#f2f4ff', 'left');
    text(g, `${lv.diffs.length} differences · ${fmtTime(lv.time)}`, x + 18, y + 164, 14, '#aab4e8', 'left', 600);
    for (let s = 0; s < 3; s++) star(g, x + cardW - 78 + s * 30, y + 140, 13, s < save.stars[i] ? '#ffd166' : '#46538f');
    text(g, save.best[i] ? `Best ${save.best[i].toLocaleString('en-US')}` : 'Not played yet', x + cardW - 18, y + 166, 13.5, '#ffd98a', 'right', 700);
    if (unlocked) buttons.push({ x, y, w: cardW, h: cardH, label: lv.name, action: () => { sound.click(); startLevel(i); } });
  });
  // achievements strip
  const ay = 606;
  fillRR(g, 26, ay, W - 52, 76, 16, 'rgba(42,52,104,0.85)');
  strokeRR(g, 26, ay, W - 52, 76, 16, '#46538f', 2);
  text(g, 'ACHIEVEMENTS', 48, ay + 24, 14, '#ffd98a', 'left');
  text(g, `${save.achievements.length} of ${ACHIEVEMENTS.length} unlocked — press A for details`, 48, ay + 50, 13.5, '#aab4e8', 'left', 600);
  ACHIEVEMENTS.forEach((a, i) => {
    const x = 420 + i * 98, got = save.achievements.includes(a.id);
    circ(g, x, ay + 32, 21, got ? '#ffd166' : '#39477f');
    if (got) { g.beginPath(); g.arc(x, ay + 32, 21, 0, Math.PI * 2); g.strokeStyle = '#fff3d6'; g.lineWidth = 2.4; g.stroke(); }
    text(g, a.icon, x, ay + 33, 19, got ? '#5d3a10' : '#7d8ac0');
    text(g, got ? a.name : '???', x, ay + 64, 11.5, got ? '#f2f4ff' : '#7d8ac0', 'center', 700);
  });
  text(g, 'Click a scene to play · Keys 1-8 jump straight in · T switches Timed/Zen · Click a difference in either picture — it rings on both', W / 2, 716, 15.5, '#cdd6ff', 'center', 600);
  text(g, 'Hints pulse the hiding place · L opens the magnifier · Streaks multiply your score · Wrong clicks cost 5 seconds in Timed', W / 2, 744, 14.5, '#8d97c8', 'center', 600);
  button(W - 150, 754, 120, 34, sound.muted ? 'MUTED' : 'SOUND', toggleMute, { size: 14 });
  button(30, 754, 140, 34, 'HOW TO PLAY', () => { state.overlay = 'help'; sound.click(); }, { size: 14 });
}

function overlayPanel(w, h) {
  g.fillStyle = 'rgba(10,13,34,0.66)';
  g.fillRect(0, 0, W, H);
  const x = (W - w) / 2, y = (H - h) / 2;
  shadow(g, W / 2, y + h + 12, w / 2 - 20, 14);
  fillRR(g, x, y, w, h, 24, '#f7efdd');
  strokeRR(g, x, y, w, h, 24, '#e8a33d', 4);
  return { x, y };
}

function drawConfetti(t) {
  const colors = ['#e85d4f', '#ffd166', '#2fa8a0', '#f28bb4', '#7d5ba6'];
  for (let i = 0; i < 90; i++) {
    const x = (i * 149) % W;
    const speed = 26 + (i % 5) * 9;
    const y = shot ? (i * 83) % 620 : ((i * 83 + t / 1000 * speed) % 700);
    g.save(); g.translate(x, y); g.rotate(i * 1.7 + (shot ? 0 : t / 700));
    g.fillStyle = colors[i % colors.length];
    g.fillRect(-6, -3, 12, 6);
    g.restore();
  }
}

function drawOverlay(t) {
  if (!state.overlay) return;
  if (state.overlay === 'achievements') {
    const { y } = overlayPanel(640, 560);
    text(g, 'ACHIEVEMENTS', W / 2, y + 50, 34, '#5d3a10');
    text(g, `${save.achievements.length} of ${ACHIEVEMENTS.length} unlocked`, W / 2, y + 86, 16, '#7a6a52', 'center', 600);
    ACHIEVEMENTS.forEach((a, i) => {
      const ry = y + 128 + i * 44, got = save.achievements.includes(a.id);
      circ(g, W / 2 - 252, ry, 17, got ? '#ffd166' : '#d9cdb2');
      text(g, a.icon, W / 2 - 252, ry + 1, 16, got ? '#5d3a10' : '#a89878');
      text(g, a.name, W / 2 - 220, ry - 8, 17, got ? '#4a3a28' : '#a89878', 'left');
      text(g, a.desc, W / 2 - 220, ry + 12, 13.5, '#7a6a52', 'left', 600);
      text(g, got ? 'UNLOCKED' : 'LOCKED', W / 2 + 252, ry, 13, got ? '#2f9e63' : '#a89878', 'right');
    });
    button(W / 2 - 110, y + 488, 220, 48, 'BACK', () => { state.overlay = null; sound.click(); }, { bg: '#2f9e63', size: 18 });
    return;
  }
  if (state.overlay === 'pause' || state.overlay === 'help') {
    if (state.overlay === 'pause' && state.screen === 'play') {
      fillRR(g, LEFT_X, PANEL_Y, PANEL, PANEL, 14, '#232a55');
      fillRR(g, RIGHT_X, PANEL_Y, PANEL, PANEL, 14, '#232a55');
      text(g, 'PAUSED', LEFT_X + PANEL / 2, PANEL_Y + PANEL / 2, 44, '#46538f');
      text(g, 'PAUSED', RIGHT_X + PANEL / 2, PANEL_Y + PANEL / 2, 44, '#46538f');
    }
    const { y } = overlayPanel(580, state.overlay === 'help' ? 500 : 370);
    text(g, state.overlay === 'help' ? 'HOW TO PLAY' : 'PAUSED', W / 2, y + 52, 36, '#5d3a10');
    if (state.overlay === 'help') {
      const lines = [
        'Two pictures, nine sneaky changes in each scene.',
        'Click a difference in EITHER picture —',
        'it is ringed on both, and the counter drops.',
        '',
        'TIMED: beat the clock. Wrong click: -5 seconds.',
        'ZEN: no clock at all. Just looking.',
        'Hint (H): pulses a hiding place, costs 50. Three per scene.',
        'Magnifier (L): zoom in x1.8 while you hunt.',
        'Streaks: each find in a row is worth more.',
        'Arrows + Tab + Enter play by keyboard. A: achievements.',
        'Finish fast and clean for three stars.',
      ];
      lines.forEach((ln, i) => text(g, ln, W / 2, y + 102 + i * 27, 17, '#4a3a28', 'center', 600));
      button(W / 2 - 110, y + 424, 220, 48, 'BACK TO IT', () => { state.overlay = null; sound.click(); }, { bg: '#2f9e63', size: 18 });
    } else {
      text(g, `${level().name} is waiting. The pictures are covered — no peeking!`, W / 2, y + 104, 16.5, '#4a3a28', 'center', 600);
      text(g, state.mode === 'zen'
        ? `${remaining()} differences left · Zen mode, ${fmtTime(state.elapsed)} so far`
        : `${remaining()} differences left · ${fmtTime(state.timeLeft)} on the clock`, W / 2, y + 134, 16.5, '#4a3a28', 'center', 600);
      button(W / 2 - 230, y + 196, 210, 52, 'RESUME', () => { state.overlay = null; sound.click(); }, { bg: '#2f9e63', size: 18 });
      button(W / 2 + 20, y + 196, 210, 52, 'RESTART', () => startLevel(state.levelIndex), { size: 18 });
      button(W / 2 - 110, y + 268, 220, 48, 'CAMPAIGN MAP', goMap, { size: 17 });
    }
    return;
  }
  if (state.overlay === 'timeout') {
    const { y } = overlayPanel(580, 400);
    text(g, "TIME'S UP", W / 2, y + 58, 42, '#b5524c');
    text(g, `You found ${state.found.size} of ${level().diffs.length} in ${level().name}.`, W / 2, y + 116, 19, '#4a3a28', 'center', 600);
    text(g, 'Still hiding:', W / 2, y + 150, 16.5, '#7a6a52', 'center', 600);
    level().diffs.filter((d) => !state.found.has(d.id)).slice(0, 3)
      .forEach((d, i) => text(g, `· ${d.label}`, W / 2, y + 184 + i * 26, 16, '#7a6a52', 'center', 600));
    button(W / 2 - 240, y + 292, 220, 52, 'TRY AGAIN', () => startLevel(state.levelIndex), { bg: '#2f9e63', size: 18 });
    button(W / 2 + 20, y + 292, 220, 52, 'ZEN MODE', () => { setMode('zen'); startLevel(state.levelIndex); }, { bg: '#2f6d63', size: 18 });
    button(W / 2 - 110, y + 352 - 8, 220, 44, 'CAMPAIGN MAP', goMap, { size: 16 });
    return;
  }
  // complete / finale
  const r = state.result;
  const finale = state.overlay === 'finale';
  drawConfetti(t);
  const { y } = overlayPanel(640, finale ? 560 : 510);
  text(g, finale ? 'ALL 72 FOUND!' : 'SCENE COMPLETE!', W / 2, y + 52, 40, '#5d3a10');
  text(g, finale
    ? 'Every painted place, every sneaky change — spotted.'
    : `${level().name} — every difference found${r.mode === 'zen' ? ' in Zen mode' : ''}.`,
  W / 2, y + 92, 17, '#7a6a52', 'center', 600);
  for (let s = 0; s < 3; s++) {
    const pop = shot ? 1 : Math.min(1, Math.max(0, (t - (state.foundAt.get(level().diffs[level().diffs.length - 1].id) || 0) - s * 260) / 320));
    star(g, W / 2 - 76 + s * 76, y + 140, 34 * (0.3 + 0.7 * pop), s < r.stars ? '#ffb52e' : '#d9cdb2');
  }
  const rows = [
    ['Differences found', `${level().diffs.length} / ${level().diffs.length}`],
    ['Time', fmtTime(r.timeUsed)],
    ['Mistakes', String(r.mistakes)],
    ['Hints used', String(r.hintsUsed)],
    ['Best streak', `x${r.bestStreak}`],
    [r.mode === 'zen' ? 'Zen bonus' : 'Time bonus', `+${r.timeBonus}`],
  ];
  if (finale) {
    rows.push(['Campaign stars', `${save.stars.reduce((a, b) => a + b, 0)} / ${LEVELS.length * 3}`]);
    rows.push(['Best campaign score', save.best.reduce((a, b) => a + b, 0).toLocaleString('en-US')]);
  }
  rows.forEach(([k, val], i) => {
    const ry = y + 192 + i * 27;
    text(g, k, W / 2 - 180, ry, 17, '#7a6a52', 'left', 600);
    text(g, val, W / 2 + 180, ry, 17, '#4a3a28', 'right', 700);
  });
  let cursorY = y + 192 + rows.length * 27 + 8;
  if (state.newAchievements.length) {
    const names = state.newAchievements
      .map((id) => ACHIEVEMENTS.find((a) => a.id === id).name).join(' · ');
    fillRR(g, W / 2 - 260, cursorY - 17, 520, 36, 18, '#fff3d6');
    strokeRR(g, W / 2 - 260, cursorY - 17, 520, 36, 18, '#e8a33d', 2.2);
    star(g, W / 2 - 232, cursorY + 1, 11, '#ffb52e');
    text(g, `Achievement unlocked: ${names}`, W / 2 + 12, cursorY + 2, 15.5, '#7a4d14');
    cursorY += 44;
  }
  text(g, `SCORE  ${r.score.toLocaleString('en-US')}`, W / 2, cursorY + 12, 30, '#b57e2e');
  const btnY = cursorY + 40;
  if (!finale) {
    button(W / 2 - 300, btnY, 190, 52, 'NEXT SCENE', () => startLevel(state.levelIndex + 1), { bg: '#2f9e63', size: 17 });
    button(W / 2 - 95, btnY, 190, 52, 'REPLAY', () => startLevel(state.levelIndex), { size: 17 });
    button(W / 2 + 110, btnY, 190, 52, 'CAMPAIGN MAP', goMap, { size: 16 });
  } else {
    button(W / 2 - 240, btnY, 220, 52, 'PLAY AGAIN', () => startLevel(0), { bg: '#2f9e63', size: 18 });
    button(W / 2 + 20, btnY, 220, 52, 'CAMPAIGN MAP', goMap, { size: 17 });
  }
}

// --------------------------------------------------------------- input
function toGameCoords(ev) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((ev.clientX - rect.left) / rect.width) * W,
    y: ((ev.clientY - rect.top) / rect.height) * H,
  };
}

function panelAt(x, y) {
  if (y < PANEL_Y || y > PANEL_Y + PANEL) return null;
  if (x >= LEFT_X && x <= LEFT_X + PANEL) return { side: 0, x: x - LEFT_X, y: y - PANEL_Y };
  if (x >= RIGHT_X && x <= RIGHT_X + PANEL) return { side: 1, x: x - RIGHT_X, y: y - PANEL_Y };
  return null;
}

canvas.addEventListener('pointermove', (ev) => {
  const p = toGameCoords(ev);
  state.mouse = p;
  const panel = panelAt(p.x, p.y);
  if (panel && state.screen === 'play') {
    state.lens = panel;
    state.cursor = { side: panel.side, x: panel.x, y: panel.y };
  }
});

canvas.addEventListener('pointerdown', (ev) => {
  sound.ensure();
  const p = toGameCoords(ev);
  state.mouse = p;
  for (let i = buttons.length - 1; i >= 0; i--) {
    const b = buttons[i];
    if (p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h) {
      b.action();
      return;
    }
  }
  if (state.screen === 'play' && !state.overlay) {
    const panel = panelAt(p.x, p.y);
    if (panel) {
      state.keyboardCursor = false;
      state.lens = panel;
      guess(panel.side, panel.x, panel.y);
    }
  }
});

window.addEventListener('keydown', (ev) => {
  const key = ev.key.toLowerCase();
  if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' ', 'tab'].includes(key)) ev.preventDefault();
  sound.ensure();
  if (key === 'm') { toggleMute(); return; }
  if (key === 'a') {
    state.overlay = state.overlay === 'achievements' ? null : 'achievements';
    return;
  }
  if (state.screen === 'map') {
    if (state.overlay) {
      if (key === 'escape' || key === 'enter') state.overlay = null;
      return;
    }
    if (key === 't') { setMode(save.mode === 'timed' ? 'zen' : 'timed'); return; }
    if (key === '?') { state.overlay = 'help'; return; }
    const n = Number(key);
    if (n >= 1 && n <= LEVELS.length && n <= save.unlocked) startLevel(n - 1);
    return;
  }
  if (key === 'p' || key === 'escape') {
    if (state.overlay === 'pause' || state.overlay === 'help' || state.overlay === 'achievements') state.overlay = null;
    else if (!state.overlay) state.overlay = 'pause';
    return;
  }
  if (key === '?') { state.overlay = state.overlay === 'help' ? null : 'help'; return; }
  if (state.overlay) {
    if (key === 'enter' && state.overlay === 'complete') startLevel(state.levelIndex + 1);
    else if (key === 'enter' && state.overlay === 'timeout') startLevel(state.levelIndex);
    else if (key === 'enter' && state.overlay === 'finale') goMap();
    return;
  }
  const step = ev.shiftKey ? 4 : 15;
  const move = (dx, dy) => {
    state.keyboardCursor = true;
    state.cursor.x = Math.max(8, Math.min(PANEL - 8, state.cursor.x + dx));
    state.cursor.y = Math.max(8, Math.min(PANEL - 8, state.cursor.y + dy));
    state.lens = { ...state.cursor };
  };
  if (key === 'arrowleft') move(-step, 0);
  else if (key === 'arrowright') move(step, 0);
  else if (key === 'arrowup') move(0, -step);
  else if (key === 'arrowdown') move(0, step);
  else if (key === 'tab') { state.keyboardCursor = true; state.cursor.side = 1 - state.cursor.side; state.lens = { ...state.cursor }; }
  else if (key === 'enter' || key === ' ') guess(state.cursor.side, state.cursor.x, state.cursor.y);
  else if (key === 'h') useHint();
  else if (key === 'l') { state.lensOn = !state.lensOn; state.lens = { ...state.cursor }; }
});

// --------------------------------------------------------------- loop
let lastFrame = performance.now();
function frame(tms) {
  const dt = Math.min(0.1, (tms - lastFrame) / 1000);
  lastFrame = tms;
  const t = shot ? 900 : tms;
  if (!shot && state.screen === 'play' && !state.overlay) {
    state.elapsed += dt;
    if (state.mode === 'timed') {
      state.timeLeft -= dt;
      const sec = Math.ceil(state.timeLeft);
      if (sec !== state.lastTickSecond) {
        state.lastTickSecond = sec;
        if (sec <= 10 && sec > 0) sound.tick();
      }
      if (state.timeLeft <= 0) { state.timeLeft = 0; timeoutLevel(); }
    }
  }
  buttons = [];
  if (state.screen === 'map') {
    drawMap(t);
    drawOverlay(t);
  } else {
    drawBackground();
    drawHUD();
    drawPanels(t);
    drawFooter();
    drawOverlay(t);
  }
  requestAnimationFrame(frame);
}

// --------------------------------------------------------------- boot
if (shot) {
  if (shot.mode) { save.mode = shot.mode; state.mode = shot.mode; }
  if (shot.achievements) save.achievements = [...shot.achievements];
  if (shot.stars) save.stars = [...shot.stars];
  if (shot.best) save.best = [...shot.best];
  if (shot.screen === 'map') {
    save.unlocked = shot.unlocked;
    save.stars = [...shot.stars];
    save.best = [...shot.best];
    state.screen = 'map';
  } else {
    startLevel(shot.level);
    for (const id of shot.found) { state.found.add(id); state.foundAt.set(id, 0); }
    state.score = shot.score;
    state.streak = shot.streak;
    state.bestStreak = shot.streak;
    state.mistakes = shot.mistakes;
    state.hintsLeft = shot.hintsLeft;
    state.hintsUsed = 3 - shot.hintsLeft;
    state.timeLeft = shot.timeLeft;
    state.elapsed = shot.elapsed || 0;
    state.message = shot.message;
    if (shot.cursor) { state.cursor = { ...shot.cursor }; state.keyboardCursor = true; }
    if (shot.hintId) { state.hintId = shot.hintId; state.hintUntil = 100000; }
    if (shot.lens) { state.lensOn = true; state.lens = { ...shot.lens }; }
    if (shot.overlay) {
      state.overlay = shot.overlay;
      state.result = { ...shot.result };
      state.newAchievements = [...(shot.newAchievements || [])];
    }
  }
} else {
  const startParam = Number(params.get('level'));
  if (startParam >= 1 && startParam <= LEVELS.length) startLevel(startParam - 1);
}
document.getElementById('fallback').remove();
requestAnimationFrame(frame);

// Small test hook: lets a scripted playthrough drive the real game logic.
window.__lanternLens = {
  snapshot: () => ({
    screen: state.screen, overlay: state.overlay, level: state.levelIndex,
    mode: state.mode, found: [...state.found],
    remaining: state.screen === 'play' ? remaining() : null,
    score: state.score, streak: state.streak, mistakes: state.mistakes,
    hintsLeft: state.hintsLeft, timeLeft: Math.round(state.timeLeft),
    elapsed: Math.round(state.elapsed),
    unlocked: save.unlocked, stars: [...save.stars], best: [...save.best],
    achievements: [...save.achievements],
  }),
  diffs: () => level().diffs.map((d) => ({ ...d })),
  startLevel: (i) => startLevel(i),
  setMode: (m) => setMode(m),
  guess: (side, x, y) => guess(side, x, y),
  hint: () => useHint(),
  levels: () => LEVELS.map((l) => ({ name: l.name, diffs: l.diffs.length, time: l.time })),
};
