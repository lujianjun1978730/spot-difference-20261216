// Lantern & Lens — deterministic screenshot presets (?shot=cover&seed=7).
// A preset freezes the clock and animation phase, pre-finds some differences
// and sets the HUD, so screenshots/ are exact renders of real game states:
// two near-identical pictures, markers on what is found, several differences
// still hiding, and the remaining counter in the HUD.

export const SHOTS = {
  // Cover: Lantern Night Market mid-play — 3 found and ringed on both
  // panels, 6 still hiding, big remaining counter in the HUD.
  cover: {
    screen: 'play', level: 0, mode: 'timed',
    found: ['biglantern', 'price', 'dumplings'],
    score: 840, streak: 3, mistakes: 0, hintsLeft: 3, timeLeft: 186, elapsed: 54,
    message: 'Nice eye! Six differences still hide in the lantern light.',
    achievements: ['first'],
  },
  // Coral Aquarium with a hint pulsing on the seahorse and the magnifier open.
  lens: {
    screen: 'play', level: 1, mode: 'timed',
    found: ['turtle', 'coral', 'tank'],
    score: 920, streak: 3, mistakes: 1, hintsLeft: 2, timeLeft: 201, elapsed: 39,
    hintId: 'seahorse', lens: { side: 0, x: 252, y: 392 },
    cursor: { side: 0, x: 252, y: 392 },
    message: 'Hint spent — follow the pulsing rings, zoom with the lens.',
    achievements: ['first', 'streak5'],
  },
  // The campaign map: eight scenes, stars earned, two still locked,
  // Timed/Zen toggle and the achievements strip on show.
  map: {
    screen: 'map', mode: 'timed', unlocked: 6,
    stars: [3, 3, 2, 3, 2, 1, 0, 0],
    best: [2310, 2180, 1960, 2240, 2010, 1740, 0, 0],
    achievements: ['first', 'streak5', 'sharp', 'nohints', 'trail'],
  },
  // Victory: Harvest Fair Farm finished, all 9 ringed on both panels,
  // three stars, confetti and a fresh achievement in the panel.
  victory: {
    screen: 'play', level: 7, mode: 'timed',
    found: ['sun', 'windmill', 'sign', 'apples', 'barndoor', 'chicken', 'scarehat', 'tractor', 'pumpkins'],
    score: 2680, streak: 9, mistakes: 0, hintsLeft: 3, timeLeft: 132, elapsed: 123,
    message: 'Every difference found!',
    overlay: 'finale',
    result: {
      stars: 3, timeBonus: 660, mistakes: 0, hintsUsed: 0,
      bestStreak: 9, score: 2680, timeUsed: 123, mode: 'timed',
    },
    stars: [3, 3, 2, 3, 2, 3, 3, 3],
    best: [2310, 2180, 1960, 2240, 2010, 2380, 2450, 2680],
    newAchievements: ['sharp', 'grand'],
    achievements: ['first', 'streak5', 'sharp', 'nohints', 'speed', 'zen', 'trail', 'grand'],
  },
};
