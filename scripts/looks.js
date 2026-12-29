// How the 3D pictures are lit and what they seem to be made of.
const mix = (col, to, t) => { for (let c = 0; c < 3; c++) col[c] += (to[c] - col[c]) * t; };
/** Recolour by brightness, along a list of [brightness, colour] stops. */
const ramp = (col, stops) => {
  const v = Math.min(1, col[0] * .3 + col[1] * .55 + col[2] * .15); let i = 1;
  while (i < stops.length - 1 && stops[i][0] < v) i++;
  const [a, from] = stops[i - 1], [b, to] = stops[i], t = Math.max(0, Math.min(1, (v - a) / (b - a)));
  for (let c = 0; c < 3; c++) col[c] = from[c] + (to[c] - from[c]) * t;
};
export const LOOKS = {
  // Soft matte modelling clay under a big cloudy sky.
  clay: { key: 1.35, sky: 1.35, fill: .34, rim: .1, shadow: .22, sharp: 12, mirror: 0, gloss: () => .06,
    paint(col) { const grey = (col[0] + col[1] + col[2]) / 3; mix(col, [grey, grey, grey], .1); mix(col, [.92, .93, 1], .17); } },
  // Polished enamel and metal under studio lights.
  gloss: { key: 1.75, sky: .95, fill: .4, rim: .3, shadow: .5, sharp: 90, mirror: .75, gloss: (g) => .35 + g * .75, paint(col) { for (let c = 0; c < 3; c++) col[c] *= .92; } },
  // Lacquered wood, like the turned toys of Channapatna.
  wood: { key: 1.7, sky: 1, fill: .3, rim: .08, shadow: .36, sharp: 26, mirror: .16, gloss: (g) => .12 + g * .35,
    paint(col, p, [x, y, z]) {
      const wave = Math.sin(x * 2.1 + z * 1.7) * .9 + Math.sin(y * 1.3 + x * 3.1) * .5, grain = Math.sin(y * 46 + wave * 7) * .5 + Math.sin(y * 97 + wave * 15 + x * 6) * .5;
      const warm = [col[0] * .96 + .035, col[1] * .9 + .012, col[2] * .72]; mix(col, warm, .75);
      const k = 1 + grain * .085; for (let c = 0; c < 3; c++) col[c] = Math.min(1, col[c] * k);
    } },
  // White porcelain painted in cobalt blue.
  porcelain: { key: 1.5, sky: 1.2, fill: .3, rim: .16, shadow: .26, sharp: 70, mirror: .5, gloss: (g) => .45 + g * .4, paint(col) { ramp(col, [[0, [.012, .045, .24]], [.2, [.03, .13, .62]], [.42, [.2, .42, .95]], [.62, [.86, .9, .97]], [1, [.96, .97, 1]]]); } },
  // Brushed gold with ivory and slate.
  gold: { key: 1.75, sky: .85, fill: .4, rim: .26, shadow: .5, sharp: 60, mirror: .95, gloss: (g) => .5 + g * .6, paint(col) {
    const warm = col[0] > col[2] * 1.35;
    if (warm) ramp(col, [[0, [.3, .15, .03]], [.2, [.62, .34, .07]], [.5, [.95, .62, .2]], [.8, [1, .9, .7]]]);
    else ramp(col, [[0, [.05, .07, .13]], [.16, [.16, .21, .33]], [.4, [.4, .47, .6]], [.65, [.85, .87, .9]], [1, [.95, .95, .95]]]);
  } },
  // Deep teal and white with one coral accent.
  coral: { key: 1.6, sky: 1.05, fill: .35, rim: .18, shadow: .34, sharp: 45, mirror: .4, gloss: (g) => .3 + g * .5, paint(col) {
    if (col[0] > col[2] * 1.35 && col[0] > col[1] * 2.2) ramp(col, [[0, [.6, .1, .06]], [.4, [.95, .2, .12]]]);
    else if (col[0] > col[2] * 1.35) ramp(col, [[0, [.75, .3, .16]], [.5, [1, .56, .34]], [.85, [1, .93, .86]]]);
    else ramp(col, [[0, [.004, .07, .09]], [.15, [.01, .2, .23]], [.4, [.1, .52, .52]], [.65, [.86, .94, .94]], [1, [.97, .99, .99]]]);
  } },
  // White and graphite plaster with signal red as the only colour.
  graphite: { key: 1.6, sky: 1.15, fill: .32, rim: .12, shadow: .3, sharp: 30, mirror: .18, gloss: (g) => .15 + g * .4, paint(col) {
    if (col[0] > col[2] * 1.6 && col[0] > col[1] * 2.2) ramp(col, [[0, [.5, .02, .02]], [.4, [.9, .05, .04]]]);
    else ramp(col, [[0, [.02, .02, .025]], [.12, [.07, .07, .08]], [.3, [.3, .31, .33]], [.5, [.72, .73, .75]], [1, [.96, .96, .96]]]);
  } },
  // Matte cut paper in forest green, cream and marigold.
  paper: { key: 1.35, sky: 1.3, fill: .34, rim: .06, shadow: .26, sharp: 10, mirror: 0, gloss: () => .03, paint(col) {
    if (col[0] > col[2] * 1.35 && col[0] > col[1] * 2.2) ramp(col, [[0, [.5, .12, .05]], [.4, [.8, .25, .1]]]);
    else if (col[0] > col[2] * 1.35) ramp(col, [[0, [.5, .25, .04]], [.5, [.93, .58, .1]], [.85, [.97, .9, .74]]]);
    else ramp(col, [[0, [.015, .07, .04]], [.15, [.03, .2, .11]], [.4, [.25, .48, .3]], [.65, [.9, .87, .77]], [1, [.98, .95, .87]]]);
  } },
  // Satin violet with mint and pale lilac.
  violet: { key: 1.55, sky: 1.15, fill: .36, rim: .2, shadow: .3, sharp: 40, mirror: .35, gloss: (g) => .3 + g * .45, paint(col) {
    if (col[0] > col[2] * 1.35 && col[0] <= col[1] * 2.2) ramp(col, [[0, [.05, .4, .3]], [.5, [.25, .85, .62]], [.85, [.9, 1, .95]]]);
    else ramp(col, [[0, [.05, .02, .2]], [.18, [.22, .09, .72]], [.42, [.5, .36, .95]], [.65, [.9, .87, .99]], [1, [.98, .97, 1]]]);
  } },
};
LOOKS.chosen = LOOKS.gloss;
