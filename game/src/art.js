// Lantern & Lens — shared canvas painting helpers.
// Scenes are painted in a 600x600 panel space. The same painting is drawn
// twice; variant B switches each difference on, so the two pictures can
// never drift apart anywhere else.

export function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Deterministic scatter (stars, snow, bubbles...), identical on both panels.
export function scatter(seed, n, x0, y0, x1, y1) {
  const r = rng(seed);
  const pts = [];
  for (let i = 0; i < n; i++) pts.push([x0 + r() * (x1 - x0), y0 + r() * (y1 - y0), r()]);
  return pts;
}

export function grad(g, x0, y0, x1, y1, stops) {
  const gr = g.createLinearGradient(x0, y0, x1, y1);
  for (const [at, color] of stops) gr.addColorStop(at, color);
  return gr;
}

export function rr(g, x, y, w, h, r) { g.beginPath(); g.roundRect(x, y, w, h, r); }

export function fillRR(g, x, y, w, h, r, color) {
  rr(g, x, y, w, h, r); g.fillStyle = color; g.fill();
}

export function strokeRR(g, x, y, w, h, r, color, wdt = 3) {
  rr(g, x, y, w, h, r); g.strokeStyle = color; g.lineWidth = wdt; g.stroke();
}

export function circ(g, x, y, r, color) {
  g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fillStyle = color; g.fill();
}

export function ring(g, x, y, r, color, w = 3) {
  g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2);
  g.strokeStyle = color; g.lineWidth = w; g.stroke();
}

export function ell(g, x, y, rx, ry, color, rot = 0) {
  g.beginPath(); g.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  g.fillStyle = color; g.fill();
}

export function poly(g, pts, color) {
  g.beginPath();
  g.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) g.lineTo(pts[i][0], pts[i][1]);
  g.closePath(); g.fillStyle = color; g.fill();
}

export function line(g, x0, y0, x1, y1, color, w = 2, cap = 'round') {
  g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1);
  g.strokeStyle = color; g.lineWidth = w; g.lineCap = cap; g.stroke();
}

export function curve(g, pts, color, w = 2) {
  g.beginPath(); g.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i + 1 < pts.length; i += 2) {
    g.quadraticCurveTo(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1]);
  }
  g.strokeStyle = color; g.lineWidth = w; g.lineCap = 'round'; g.stroke();
}

export function text(g, str, x, y, size, color, align = 'center', weight = 700) {
  g.font = `${weight} ${size}px "Trebuchet MS","Segoe UI",system-ui,sans-serif`;
  g.textAlign = align; g.textBaseline = 'middle';
  g.fillStyle = color; g.fillText(str, x, y);
}

export function star(g, x, y, r, color, rot = -Math.PI / 2) {
  g.beginPath();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : r * 0.46;
    const a = rot + (i * Math.PI) / 5;
    const px = x + Math.cos(a) * rad, py = y + Math.sin(a) * rad;
    if (i === 0) g.moveTo(px, py); else g.lineTo(px, py);
  }
  g.closePath(); g.fillStyle = color; g.fill();
}

export function glow(g, x, y, r, inner = 'rgba(255,214,120,0.85)') {
  const gr = g.createRadialGradient(x, y, 2, x, y, r);
  gr.addColorStop(0, inner);
  gr.addColorStop(1, 'rgba(255,214,120,0)');
  g.fillStyle = gr;
  g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
}

export function cloud(g, x, y, s, color) {
  ell(g, x, y, 46 * s, 20 * s, color);
  ell(g, x - 30 * s, y + 6 * s, 32 * s, 15 * s, color);
  ell(g, x + 32 * s, y + 6 * s, 34 * s, 16 * s, color);
  ell(g, x + 2 * s, y - 13 * s, 30 * s, 18 * s, color);
}

export function bird(g, x, y, s, color) {
  curve(g, [[x - 14 * s, y], [x - 6 * s, y - 8 * s], [x, y]], color, 2.6 * s);
  curve(g, [[x, y], [x + 6 * s, y - 8 * s], [x + 14 * s, y]], color, 2.6 * s);
}

export function pine(g, x, y, s, dark, light, snow = false) {
  fillRR(g, x - 4 * s, y - 18 * s, 8 * s, 20 * s, 2 * s, '#6b4632');
  poly(g, [[x - 30 * s, y - 14 * s], [x + 30 * s, y - 14 * s], [x, y - 74 * s]], dark);
  poly(g, [[x - 24 * s, y - 48 * s], [x + 24 * s, y - 48 * s], [x, y - 102 * s]], light);
  poly(g, [[x - 17 * s, y - 80 * s], [x + 17 * s, y - 80 * s], [x, y - 126 * s]], dark);
  if (snow) {
    poly(g, [[x - 17 * s, y - 80 * s], [x + 17 * s, y - 80 * s], [x, y - 126 * s]], 'rgba(255,255,255,0.35)');
    ell(g, x, y - 118 * s, 8 * s, 5 * s, '#ffffff');
  }
}

export function roundTree(g, x, y, s, dark, light, fruit) {
  fillRR(g, x - 5 * s, y - 52 * s, 10 * s, 54 * s, 4 * s, '#7a4a30');
  line(g, x, y - 44 * s, x - 22 * s, y - 68 * s, '#7a4a30', 6 * s);
  line(g, x, y - 48 * s, x + 24 * s, y - 72 * s, '#7a4a30', 6 * s);
  circ(g, x, y - 92 * s, 42 * s, dark);
  circ(g, x - 34 * s, y - 70 * s, 30 * s, dark);
  circ(g, x + 34 * s, y - 70 * s, 30 * s, light);
  circ(g, x - 12 * s, y - 104 * s, 26 * s, light);
  circ(g, x + 16 * s, y - 96 * s, 22 * s, light);
  if (fruit) {
    const spots = [[-28, -84], [8, -118], [34, -72], [-6, -76], [22, -100], [-38, -62]];
    for (const [dx, dy] of spots) circ(g, x + dx * s, y + dy * s, 5 * s, fruit);
  }
}

export function flower(g, x, y, s, petal, center = '#ffd166') {
  line(g, x, y, x, y - 14 * s, '#3e7d44', 2.4 * s);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
    circ(g, x + Math.cos(a) * 6 * s, y - 18 * s + Math.sin(a) * 6 * s, 5 * s, petal);
  }
  circ(g, x, y - 18 * s, 4 * s, center);
}

export function lampPost(g, x, y, s, lit = true) {
  line(g, x, y, x, y - 92 * s, '#333a52', 6 * s);
  fillRR(g, x - 13 * s, y - 4 * s, 26 * s, 6 * s, 3 * s, '#333a52');
  if (lit) glow(g, x, y - 104 * s, 44 * s);
  fillRR(g, x - 11 * s, y - 118 * s, 22 * s, 26 * s, 5 * s, lit ? '#ffe3a1' : '#8d97b8');
  poly(g, [[x - 15 * s, y - 118 * s], [x + 15 * s, y - 118 * s], [x, y - 134 * s]], '#333a52');
  circ(g, x, y - 136 * s, 3.4 * s, '#333a52');
}

// Sitting cat silhouette; flip mirrors it.
export function cat(g, x, y, s, color, flip = 1) {
  g.save(); g.translate(x, y); g.scale(flip * s, s);
  ell(g, 0, -14, 17, 20, color);
  circ(g, 2, -40, 13, color);
  poly(g, [[-9, -48], [-11, -62], [0, -52]], color);
  poly(g, [[8, -52], [15, -63], [15, -47]], color);
  curve(g, [[-14, -4], [-34, -2], [-30, -22]], color, 6);
  ell(g, 4, -3, 15, 5, color);
  circ(g, -2, -42, 2, '#ffe9a8'); circ(g, 7, -42, 2, '#ffe9a8');
  g.restore();
}

export function person(g, x, y, s, shirt, skin = '#f2c49b', hair = '#4a3226') {
  line(g, x - 6 * s, y, x - 4 * s, y - 30 * s, '#3c4666', 7 * s);
  line(g, x + 7 * s, y, x + 4 * s, y - 30 * s, '#3c4666', 7 * s);
  fillRR(g, x - 11 * s, y - 58 * s, 22 * s, 32 * s, 8 * s, shirt);
  line(g, x - 10 * s, y - 52 * s, x - 20 * s, y - 32 * s, shirt, 7 * s);
  line(g, x + 10 * s, y - 52 * s, x + 19 * s, y - 34 * s, shirt, 7 * s);
  circ(g, x, y - 70 * s, 12 * s, skin);
  g.beginPath();
  g.arc(x, y - 73 * s, 12.5 * s, Math.PI * 1.02, Math.PI * 1.98);
  g.fillStyle = hair; g.fill();
  circ(g, x - 4 * s, y - 69 * s, 1.6 * s, '#33304d');
  circ(g, x + 4 * s, y - 69 * s, 1.6 * s, '#33304d');
}

export function windowPane(g, x, y, w, h, lit, frame = '#5b4636') {
  fillRR(g, x - 3, y - 3, w + 6, h + 6, 4, frame);
  fillRR(g, x, y, w, h, 2, lit ? '#ffd98a' : '#9fc6dd');
  if (lit) glow(g, x + w / 2, y + h / 2, w * 0.9, 'rgba(255,190,90,0.5)');
  else poly(g, [[x + 4, y + h - 4], [x + w * 0.45, y + 4], [x + w * 0.65, y + 4], [x + w * 0.25, y + h - 4]], 'rgba(255,255,255,0.35)');
  line(g, x + w / 2, y, x + w / 2, y + h, frame, 3);
  line(g, x, y + h / 2, x + w, y + h / 2, frame, 3);
}

export function bunting(g, x0, y0, x1, y1, sag, colors, n = 9, size = 1) {
  g.beginPath();
  for (let i = 0; i <= 24; i++) {
    const t = i / 24;
    const px = x0 + (x1 - x0) * t, py = y0 + (y1 - y0) * t + Math.sin(t * Math.PI) * sag;
    if (i === 0) g.moveTo(px, py); else g.lineTo(px, py);
  }
  g.strokeStyle = 'rgba(60,50,70,0.75)'; g.lineWidth = 2; g.stroke();
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n;
    const x = x0 + (x1 - x0) * t;
    const y = y0 + (y1 - y0) * t + Math.sin(t * Math.PI) * sag;
    const w = 15 * size, h = 20 * size;
    poly(g, [[x - w / 2, y], [x + w / 2, y], [x, y + h]], colors[i % colors.length]);
  }
}

// String of glowing bulbs sagging between two points.
export function bulbString(g, x0, y0, x1, y1, sag, n, colors) {
  g.beginPath();
  for (let i = 0; i <= 24; i++) {
    const t = i / 24;
    const px = x0 + (x1 - x0) * t, py = y0 + (y1 - y0) * t + Math.sin(t * Math.PI) * sag;
    if (i === 0) g.moveTo(px, py); else g.lineTo(px, py);
  }
  g.strokeStyle = 'rgba(30,26,50,0.85)'; g.lineWidth = 2; g.stroke();
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n;
    const x = x0 + (x1 - x0) * t;
    const y = y0 + (y1 - y0) * t + Math.sin(t * Math.PI) * sag;
    const c = colors[i % colors.length];
    line(g, x, y, x, y + 7, 'rgba(30,26,50,0.9)', 2);
    glow(g, x, y + 13, 17, 'rgba(255,205,110,0.55)');
    circ(g, x, y + 13, 5.5, c);
    circ(g, x - 1.6, y + 11, 1.8, 'rgba(255,255,255,0.9)');
  }
}

// Paper lantern with ribs; pattern: 'dots' | 'stripes' | 'plain'.
export function lantern(g, x, y, r, body, pattern = 'plain', trim = '#8a5a2b') {
  glow(g, x, y, r * 2.1, 'rgba(255,190,100,0.5)');
  ell(g, x, y, r * 0.86, r, body);
  g.save();
  g.beginPath(); g.ellipse(x, y, r * 0.86, r, 0, 0, Math.PI * 2); g.clip();
  for (const f of [-0.55, -0.28, 0, 0.28, 0.55]) {
    g.beginPath();
    g.ellipse(x + f * r * 0.86, y, r * 0.3, r, 0, 0, Math.PI * 2);
    g.strokeStyle = 'rgba(120,40,30,0.35)'; g.lineWidth = 2; g.stroke();
  }
  if (pattern === 'dots') {
    for (const [dx, dy] of [[-0.35, -0.4], [0.3, -0.25], [-0.15, 0.15], [0.38, 0.35], [-0.4, 0.45], [0.05, -0.62]]) {
      circ(g, x + dx * r, y + dy * r, r * 0.13, '#ffe9a8');
    }
  } else if (pattern === 'stripes') {
    for (const f of [-0.55, -0.2, 0.18, 0.55]) {
      g.fillStyle = '#ffe9a8';
      g.fillRect(x - r, y + f * r - r * 0.09, r * 2, r * 0.18);
    }
  }
  ell(g, x - r * 0.3, y - r * 0.35, r * 0.22, r * 0.34, 'rgba(255,255,255,0.35)', -0.4);
  g.restore();
  fillRR(g, x - r * 0.34, y - r - 7, r * 0.68, 9, 3, trim);
  fillRR(g, x - r * 0.34, y + r - 2, r * 0.68, 9, 3, trim);
  line(g, x, y + r + 7, x, y + r + 22, '#c0392b', 3);
  poly(g, [[x - 5, y + r + 22], [x + 5, y + r + 22], [x, y + r + 40]], '#e8a33d');
}

export function clockFace(g, x, y, r, hour, minute, rim = '#5b4636') {
  circ(g, x, y, r + 4, rim);
  circ(g, x, y, r, '#fff7e6');
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    circ(g, x + Math.sin(a) * (r - 6), y - Math.cos(a) * (r - 6), i % 3 === 0 ? 2.6 : 1.6, '#8a6a4a');
  }
  const ha = ((hour % 12) + minute / 60) / 12 * Math.PI * 2;
  const ma = minute / 60 * Math.PI * 2;
  line(g, x, y, x + Math.sin(ha) * r * 0.52, y - Math.cos(ha) * r * 0.52, '#33304d', 4.5);
  line(g, x, y, x + Math.sin(ma) * r * 0.78, y - Math.cos(ma) * r * 0.78, '#33304d', 3);
  circ(g, x, y, 3.6, '#c0392b');
}

export function shadow(g, x, y, rx, ry = rx * 0.22) {
  ell(g, x, y, rx, ry, 'rgba(30,25,55,0.18)');
}

export function signBoard(g, x, y, w, h, label, bg, fg, size = 24) {
  shadow(g, x + w / 2, y + h + 8, w / 2 - 8, 8);
  fillRR(g, x, y, w, h, 10, bg);
  strokeRR(g, x + 4, y + 4, w - 8, h - 8, 7, fg, 2);
  text(g, label, x + w / 2, y + h / 2 + 1, size, fg);
}
