// Trees for the picture of Orchard: wood, leaves and apples as a few paths, the same at every build. Lit from the upper left.
const SIZE = 240, GROUND = 212;
const dice = seed => () => { seed = seed + 0x6d2b79f5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 2 ** 32; };
const at = value => +value.toFixed(1);

/** One branch and everything that grows from it. Where a branch ends, there is room for leaves. */
function branch(wood, ends, roll, x, y, angle, long, wide, forks) {
  const bend = angle + (roll() - .5) * .5, [mx, my] = [x + Math.cos(angle) * long * .5, y + Math.sin(angle) * long * .5], [ex, ey] = [mx + Math.cos(bend) * long * .5, my + Math.sin(bend) * long * .5];
  wood.push([wide, `M${at(x)} ${at(y)}Q${at(mx)} ${at(my)} ${at(ex)} ${at(ey)}`]);
  if (forks < 3) ends.push([ex, ey]);
  if (!forks) return;
  const many = forks > 2 ? 3 : 2, open = 1.25 + roll() * .3;
  for (let n = 0; n < many; n++) {
    const side = many === 1 ? 0 : n / (many - 1) * 2 - 1, up = (-Math.PI / 2 - bend) * .12;
    branch(wood, ends, roll, ex, ey, bend + up + side * open * .5 + (roll() - .5) * .25, long * (.72 + roll() * .12), wide * .62, forks - 1);
  }
}

/** `size` from 0 to 1, `leaves` from dark to light, `petals` for a tree in bloom, `apples` how many. */
export function tree(seed, { size, forks, leaves, petals, apples = 0 }) {
  const roll = dice(seed), wood = [], ends = [], tall = 40 + 34 * size, wide = 5 + 17 * size, x = SIZE / 2;
  branch(wood, ends, roll, x, GROUND - wide * .4, -Math.PI / 2 + (roll() - .5) * .12, tall * .8, wide * .8, forks);
  const middle = [ends.reduce((sum, [ex]) => sum + ex, 0) / ends.length, ends.reduce((sum, [, ey]) => sum + ey, 0) / ends.length];
  const room = 8 + 11 * size, shapes = new Map(), put = (color, shape) => shapes.set(color, (shapes.get(color) ?? "") + shape);
  const colors = [...leaves, ...(petals ?? [])];
  for (const [ex, ey] of ends) for (let n = 0; n < 16 + 20 * size; n++) {
    const turn = roll() * 2 * Math.PI, far = Math.sqrt(roll()) * room * 1.45, [lx, ly] = [ex + Math.cos(turn) * far, ey + Math.sin(turn) * far * .9];
    const light = .56 - (lx - middle[0]) / 260 - (ly - middle[1]) / 130 + (roll() - .5) * .62, of = petals && roll() < .62 ? petals : leaves;
    const color = of[Math.max(0, Math.min(of.length - 1, Math.floor(light * of.length)))];
    if (of === petals) { const r = 2.3 + roll() * 1.5; put(color, `M${at(lx - r)} ${at(ly)}a${at(r)} ${at(r)} 0 1 0 ${at(2 * r)} 0a${at(r)} ${at(r)} 0 1 0 ${at(-2 * r)} 0`); }
    else { const lean = roll() * Math.PI, long = 7.5 + roll() * 3.5, [dx, dy] = [Math.cos(lean) * long, Math.sin(lean) * long]; put(color, `M${at(lx)} ${at(ly)}q${at(dx / 2 - dy * .36)} ${at(dy / 2 + dx * .36)} ${at(dx)} ${at(dy)}q${at(-dx / 2 + dy * .36)} ${at(-dy / 2 - dx * .36)} ${at(-dx)} ${at(-dy)}`); }
  }
  const hang = [...ends].filter(([, ey]) => ey > middle[1] - 22).sort(() => roll() - .5).slice(0, apples).map(([ax, ay]) => [at(ax), at(ay + room * .5)]);
  const foot = at(wide * .5);
  return `<svg viewBox="0 0 ${SIZE} ${SIZE}" aria-hidden="true"><path fill="#8cc56b" d="M0 196q60-7 120-4t120 4v44H0z"/><ellipse cx="120" cy="${GROUND + 1}" rx="${at(26 + 52 * size)}" ry="${at(4 + 5 * size)}" fill="#3d7a35" opacity=".4"/>
<g fill="${leaves[0]}">${ends.map(([ex, ey]) => `<circle cx="${at(ex)}" cy="${at(ey)}" r="${at(room * .8)}"/>`).join("")}</g><g fill="none" stroke="#5a3b28" stroke-linecap="round">${wood.map(([thick, d]) => `<path stroke-width="${at(Math.max(1.4, thick))}" d="${d}"/>`).join("")}</g>
<path fill="#5a3b28" d="M${at(x - foot * 1.9)} ${GROUND + 2}q${at(foot)}-2 ${at(foot * 1.05)}-${at(foot * 2.2)}h${at(foot * 1.7)}q0 ${at(foot * 1.9)} ${at(foot * 1.05)} ${at(foot * 2.2)}z"/>${colors.map(color => shapes.has(color) ? `<path fill="${color}" d="${shapes.get(color)}"/>` : "").join("")}
${hang.map(([ax, ay]) => `<circle cx="${ax}" cy="${ay}" r="5.4" fill="#d9263c"/><circle cx="${at(ax - 1.7)}" cy="${at(ay - 1.8)}" r="1.5" fill="#ffc9c4"/>`).join("")}</svg>`;
}
