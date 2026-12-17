// The drawing a news post gets when it has no photo: a small contour map in
// the Banzab style, a hill drawn as height lines with a river beside it.
//
// Every post gets its own map. The shapes are worked out from the post's
// address (its "seed"), so a post always shows the same drawing, and two
// posts never share one. Nothing is stored and nobody has to draw anything.

// Turns a piece of text into a number, and that number into a steady stream
// of "random" values. The same text always gives the same stream.
function numberFrom(text) {
  let hash = 2166136261;
  for (const letter of String(text)) {
    hash ^= letter.codePointAt(0);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function randomFrom(seed) {
  let state = seed;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let value = Math.imul(state ^ (state >>> 15), 1 | state);
    value = (value + Math.imul(value ^ (value >>> 7), 61 | value)) ^ value;
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

const WIDTH = 800;
const HEIGHT = 450;

export function newsArt(seed) {
  const random = randomFrom(numberFrom(seed || "banzab"));
  const between = (low, high) => low + (high - low) * random();
  const round = (value) => Math.round(value * 10) / 10;

  // One height line: a circle of radius 100 pushed in and out a little, and
  // wider than it is tall. Every other line is this shape at another size.
  const waves = [
    { size: between(0.05, 0.14), turns: 1, shift: between(0, 6.283) },
    { size: between(0.04, 0.1), turns: 2, shift: between(0, 6.283) },
    { size: between(0.02, 0.06), turns: 3, shift: between(0, 6.283) },
  ];
  const squash = between(0.72, 0.95);
  const steps = 40;
  const points = [];
  for (let step = 0; step < steps; step += 1) {
    const angle = (step / steps) * Math.PI * 2;
    const radius =
      100 * (1 + waves.reduce((sum, wave) => sum + wave.size * Math.sin(wave.turns * angle + wave.shift), 0));
    points.push([radius * Math.cos(angle), radius * Math.sin(angle) * squash]);
  }
  // A smooth closed curve through the points.
  const middle = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const start = middle(points[steps - 1], points[0]);
  let shape = `M${round(start[0])} ${round(start[1])}`;
  for (let step = 0; step < steps; step += 1) {
    const point = points[step];
    const next = middle(point, points[(step + 1) % steps]);
    shape += `Q${round(point[0])} ${round(point[1])} ${round(next[0])} ${round(next[1])}`;
  }
  shape += "Z";

  // The summit sits in the upper far corner, away from the words on the card.
  const summit = { x: round(between(500, 640)), y: round(between(120, 215)) };
  const spacing = between(24, 31);
  const drift = { angle: between(0, 6.283), size: between(2, 5.5) };
  const turn = between(-1.5, 1.5);
  const count = Math.ceil(780 / spacing);
  const rings = [];
  for (let index = 0; index < count; index += 1) {
    const x = round(summit.x + Math.cos(drift.angle) * drift.size * index);
    const y = round(summit.y + Math.sin(drift.angle) * drift.size * index);
    const scale = round((spacing * (index + 0.55)) / 100);
    rings.push({
      index,
      transform: `translate(${x} ${y}) rotate(${round(turn * index)}) scale(${scale})`,
      // As on a real map, every fifth line is drawn stronger.
      strong: index % 5 === 4,
    });
  }

  // The river runs through the lower far corner, below the hill.
  const from = { x: between(380, 540), y: HEIGHT + 20 };
  const to = { x: WIDTH + 20, y: between(290, 400) };
  const river =
    `M${round(from.x)} ${from.y}` +
    `C${round(from.x + between(-30, 60))} ${round(between(360, 410))} ` +
    `${round(between(600, 700))} ${round(to.y + between(10, 70))} ${to.x} ${round(to.y)}`;

  return { id: `map-${numberFrom(seed || "banzab").toString(36)}`, shape, rings, river, summit };
}

// Colours for the drawing, one set per kind of card.
export const newsArtThemes = {
  dark: { background: "#020000", line: "#ffffff", soft: 0.17, strong: 0.42, accent: "#e2a13d" },
  slate: { background: "#334155", line: "#ffffff", soft: 0.18, strong: 0.45, accent: "#e2a13d" },
  stone: { background: "#e7e5e4", line: "#020000", soft: 0.13, strong: 0.34, accent: "#d18f2b" },
  light: { background: "#f5f5f4", line: "#020000", soft: 0.11, strong: 0.3, accent: "#d18f2b" },
};
