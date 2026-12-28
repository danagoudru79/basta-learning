// The 3D models behind the icons. Each model is a list of solid parts; every part is
// a signed distance function plus a colour. x is right, y is up, z is towards you.
const { abs, max, min, hypot, sqrt, sin, cos, PI } = Math;
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);

/* ---------- Solids ---------- */
const box = (cx, cy, cz, hx, hy, hz, r = .03) => (x, y, z) => {
  const a = abs(x - cx) - hx + r, b = abs(y - cy) - hy + r, c = abs(z - cz) - hz + r;
  return hypot(max(a, 0), max(b, 0), max(c, 0)) + min(max(a, b, c), 0) - r;
};
const ball = (cx, cy, cz, r) => (x, y, z) => hypot(x - cx, y - cy, z - cz) - r;
const rod = (ax, ay, az, bx, by, bz, r1, r2 = r1) => {
  const dx = bx - ax, dy = by - ay, dz = bz - az, L = dx * dx + dy * dy + dz * dz;
  return (x, y, z) => { const t = clamp(((x - ax) * dx + (y - ay) * dy + (z - az) * dz) / L, 0, 1); return (hypot(x - ax - dx * t, y - ay - dy * t, z - az - dz * t) - r1 - (r2 - r1) * t) * .9; };
};
const flat = (q, h, half, r) => { const a = q + r, b = abs(h) - half + r; return hypot(max(a, 0), max(b, 0)) + min(max(a, b), 0) - r; };
const discY = (cx, cy, cz, R, half, r = .02) => (x, y, z) => flat(hypot(x - cx, z - cz) - R, y - cy, half, r);
const discZ = (cx, cy, cz, R, half, r = .02) => (x, y, z) => flat(hypot(x - cx, y - cy) - R, z - cz, half, r);
const discX = (cx, cy, cz, R, half, r = .02) => (x, y, z) => flat(hypot(z - cz, y - cy) - R, x - cx, half, r);
const ringZ = (cx, cy, cz, R, r) => (x, y, z) => hypot(hypot(x - cx, y - cy) - R, z - cz) - r;
const ringY = (cx, cy, cz, R, r) => (x, y, z) => hypot(hypot(x - cx, z - cz) - R, y - cy) - r;
const poly2 = (p) => (x, y) => {
  let d = 1e9, s = 1;
  for (let i = 0, j = p.length - 1; i < p.length; j = i++) {
    const ex = p[j][0] - p[i][0], ey = p[j][1] - p[i][1], wx = x - p[i][0], wy = y - p[i][1];
    const t = clamp((wx * ex + wy * ey) / (ex * ex + ey * ey), 0, 1), bx = wx - ex * t, by = wy - ey * t;
    d = min(d, bx * bx + by * by);
    const a = y >= p[i][1], b = y < p[j][1], c = ex * wy > ey * wx;
    if ((a && b && c) || (!a && !b && !c)) s = -s;
  }
  return s * sqrt(d);
};
const slab = (pts, cz, half, r = .03) => { const f = poly2(pts); return (x, y, z) => flat(f(x, y), z - cz, half, r); };
// A solid turned on a lathe: the outline is [radius, height] pairs.
const lathe = (pts, r = 0) => { const f = poly2(pts); return (x, y, z) => f(hypot(x, z), y) - r; };
const stroke = (pts, half, w) => (x, y, z) => {
  let d = 1e9;
  for (let i = 1; i < pts.length; i++) {
    const [ax, ay] = pts[i - 1], ex = pts[i][0] - ax, ey = pts[i][1] - ay, t = clamp(((x - ax) * ex + (y - ay) * ey) / (ex * ex + ey * ey), 0, 1);
    d = min(d, hypot(x - ax - ex * t, y - ay - ey * t));
  }
  return flat(d - w, z, half, .035);
};
const cut = (a, b) => (x, y, z) => max(a(x, y, z), -b(x, y, z));
const both = (a, b) => (x, y, z) => max(a(x, y, z), b(x, y, z));
const arc = (cx, cy, rx, ry, a0, a1, n = 14) => Array.from({ length: n + 1 }, (_, i) => { const a = (a0 + (a1 - a0) * i / n) * PI / 180; return [cx + rx * cos(a), cy + ry * sin(a)]; });

/* ---------- Placing parts ---------- */
const part = (sdf, color, gloss = .45) => ({ sdf, color, gloss, m: [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0], s: 1 });
/** Turn (degrees, about x then y then z), scale and move a group of parts. */
export function place(parts, { rx = 0, ry = 0, rz = 0, s = 1, x = 0, y = 0, z = 0 }) {
  const [a, b, c] = [rx, ry, rz].map((v) => v * PI / 180);
  const X = [[1, 0, 0], [0, cos(a), -sin(a)], [0, sin(a), cos(a)]], Y = [[cos(b), 0, sin(b)], [0, 1, 0], [-sin(b), 0, cos(b)]], Z = [[cos(c), -sin(c), 0], [sin(c), cos(c), 0], [0, 0, 1]];
  const mul = (p, q) => p.map((row) => [0, 1, 2].map((j) => row[0] * q[0][j] + row[1] * q[1][j] + row[2] * q[2][j]));
  const R = mul(Y, mul(X, Z)), t = [x, y, z], inv = [];
  for (let i = 0; i < 3; i++) { const row = [0, 1, 2].map((j) => R[j][i] / s); inv.push(...row, -(row[0] * t[0] + row[1] * t[1] + row[2] * t[2])); }
  return parts.map((p) => {
    const m = [];
    for (let i = 0; i < 3; i++) { for (let j = 0; j < 4; j++) m.push(p.m[i * 4] * inv[j] + p.m[i * 4 + 1] * inv[4 + j] + p.m[i * 4 + 2] * inv[8 + j] + (j === 3 ? p.m[i * 4 + 3] : 0)); }
    return { ...p, m, s: p.s * s };
  });
}

const C = { red: '#d92f3c', blue: '#2a66d9', green: '#23a065', gold: '#f6b02c', cream: '#fff1d6', purple: '#7950c9', teal: '#13a0a6', orange: '#f07a32', ink: '#26397f', white: '#f6f8ff', grey: '#a9b4cc', wood: '#b9793f', sand: '#e9bd86', sky: '#4fa3ee', leaf: '#46b85a', dark: '#2b3350', pink: '#f3a59a', skin: '#c98a5c' };

/* ---------- Models ---------- */
const book = (color, band = C.gold) => [
  part(box(.03, 0, .2, .64, .86, .04), color), part(box(.03, 0, -.2, .64, .86, .04), color), part(box(-.6, 0, 0, .05, .86, .24, .045), color),
  part(box(.02, 0, 0, .58, .79, .17, .01), (x, y, z) => (Math.floor(z * 34) & 1 ? C.cream : '#ecd9b4'), .1),
  part(box(.08, .3, .235, .36, .2, .02, .015), C.white, .2), part(box(.08, -.5, .235, .56, .045, .018, .01), band),
  part(box(.08, .36, .252, .24, .025, .01, .005), C.ink), part(box(.0, .25, .252, .16, .02, .01, .005), C.grey),
];
const pencil = (color) => [
  part(slab(arc(0, 0, .19, .19, 0, 360, 6).slice(0, 6), 0, .72, .02), color),
  part((x, y, z) => { const t = clamp((z + 1.12) / .4, 0, 1); return max(hypot(x, y) - .185 * t, -z - 1.12, z + .72) * .85; }, (x, y, z) => (z < -.98 ? C.dark : C.sand), .15),
  part((x, y, z) => flat(hypot(x, y) - .185, z - .78, .08, .02), C.grey, .9), part((x, y, z) => flat(hypot(x, y) - .175, z - .95, .11, .06), C.pink, .15),
];
const inPoly = (p, x, y) => { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if ((p[i][1] > y) !== (p[j][1] > y) && x < (p[j][0] - p[i][0]) * (y - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) c = !c; return c; };
// Very rough land shapes in degrees (longitude, latitude); no borders are shown.
const LAND = [
  [[-17, 15], [-9, 31], [10, 37], [32, 31], [43, 11], [51, 11], [40, -5], [40, -16], [32, -28], [19, -35], [12, -17], [9, 4], [-8, 4]],
  [[-9, 37], [-9, 43], [0, 48], [8, 55], [6, 60], [15, 69], [30, 71], [60, 69], [100, 77], [140, 72], [179, 68], [160, 60], [142, 54], [130, 42], [122, 38], [121, 28], [108, 20], [109, 11], [104, 2], [98, 9], [94, 17], [89, 22], [80, 14], [77, 8], [73, 18], [67, 25], [57, 26], [58, 20], [44, 13], [35, 29], [36, 36], [27, 37], [22, 37], [13, 45], [16, 39], [8, 44], [-2, 36]],
  [[114, -22], [122, -17], [131, -12], [142, -11], [153, -26], [148, -38], [138, -34], [116, -34]], [[95, 5], [104, -5], [118, -3], [119, 6], [110, 1], [100, 0]], [[44, -16], [50, -15], [47, -25], [44, -23]],
];
const globe = [
  part(ball(0, .12, 0, .72), (x, y, z) => { const lat = Math.asin(clamp((y - .12) / .72, -1, 1)) * 57.3, lon = Math.atan2(x, z) * 57.3 + 72; return LAND.some((p) => inPoly(p, lon, lat)) ? C.leaf : lat > 78 || lat < -68 ? C.white : '#2f86e4'; }, .8),
  ...place([part(both(ringZ(0, 0, 0, .86, .045), (x) => -x - .12), C.gold, .8), part(rod(0, .7, 0, 0, .88, 0, .04), C.gold, .8), part(rod(0, -.7, 0, 0, -.88, 0, .04), C.gold, .8)], { rz: -20, y: .12 }),
  part(rod(.2, -.72, 0, .06, -.98, 0, .05), C.gold, .8), part(discY(0, -1.02, 0, .42, .06, .04), C.wood, .5),
];
const flaskOf = (color) => [
  part(lathe([[0, -.88], [.72, -.88], [.8, -.74], [.24, .22], [.24, .66], [0, .66]], .03), (x, y) => (y > -.18 ? '#dcecff' : y > -.215 ? '#ffffff' : color), 1),
  part(ringY(0, .7, 0, .235, .065), C.white, .9), part(ball(-.18, -.5, .5, .075), C.white, .9), part(ball(.2, -.34, .4, .055), C.white, .9), part(ball(.05, .95, .05, .09), color, .9), part(ball(.2, 1.12, .0, .06), color, .9),
];
const cap = [
  part(lathe([[0, -.42], [.5, -.42], [.52, -.02], [0, .06]], .03), C.ink), ...place([part(box(0, 0, 0, .8, .045, .8, .03), '#30479b', .5)], { ry: 45, y: .12 }),
  part(discY(0, .19, 0, .08, .035), C.gold, .8), part(rod(0, .19, 0, .72, .17, .34, .025), C.gold, .7), part(rod(.72, .17, .34, .74, -.3, .36, .025), C.gold, .7), part(rod(.74, -.3, .36, .75, -.56, .37, .06, .1), C.gold, .4),
];
const person = (shirt, skin, hair) => [part(rod(0, -.62, 0, 0, -.18, 0, .4, .3), shirt), part(ball(0, .42, 0, .32), skin, .3), part(both(ball(0, .47, -.03, .345), (x, y, z) => -(y - .5 + z * .5)), hair, .3)];
const star = (r1, r2) => Array.from({ length: 10 }, (_, i) => { const a = PI / 2 + i * PI / 5, r = i & 1 ? r2 : r1; return [r * cos(a), r * sin(a)]; });
const T = { ry: -28, rx: 8 };

export const MODELS = {
  bag: place([
    part(box(0, -.12, -.05, .72, .82, .36, .26), C.red), part(box(0, .3, .06, .74, .42, .36, .24), '#b9202e'), part(box(0, -.5, .36, .5, .3, .14, .1), '#e8505b'), part(box(0, -.52, .5, .3, .15, .02, .015), C.white),
    part(box(-.02, -.48, .522, .2, .022, .01, .005), C.ink), part(box(-.08, -.57, .522, .14, .022, .01, .005), C.grey),
    ...[-.38, .38].flatMap((x) => [part(box(x, .06, .42, .07, .3, .03, .02), C.wood), part(box(x, -.1, .46, .11, .08, .03, .02), C.gold, .9)]), part(both(ringZ(0, .68, -.05, .2, .055), (x, y) => .66 - y), C.wood),
  ], { ry: -26, rx: 12, y: .04, s: 1.08 }),
  book: place(book(C.red), { ry: 32, rx: 14 }),
  openbook: place([
    part(box(0, -.12, 0, 1.06, .035, .78, .03), C.blue),
    ...[1, -1].map((k) => part(slab([[0, -.08], [0, .06], [.14, .16], [.38, .2], [.7, .14], [1, .04], [1, -.08]].map(([x, y]) => [x * k, y]), 0, .72, .02),
      (x, y, z) => (y > .02 && abs(x) > .16 && abs(x) < .88 && abs(z) < .56 && ((z + 2) * 5.5) % 1 < .3 && !(k > 0 && z < -.05) ? '#8fa0c4' : k > 0 && abs(x - .52) < .3 && z > -.52 && z < -.12 && y > .02 ? C.gold : C.cream), .15)),
    part(box(.12, .1, .5, .05, .1, .34, .01), C.red),
  ], { rx: 48, ry: -22 }),
  calculator: place([
    part(box(0, 0, 0, .66, .92, .14, .1), C.blue), part(box(0, .56, .13, .5, .2, .04, .03), '#cfe8d2', .9),
    ...[0, 1, 2, 3].flatMap((c) => [0, 1, 2, 3].map((r) => part(box(-.375 + c * .25, .15 - r * .26, .16, .095, .09, .06, .04), c === 3 ? (r === 3 ? C.red : C.gold) : C.white))),
  ], T),
  blocks: place([part(box(-.46, -.45, 0, .42, .42, .42, .06), C.red), part(box(.46, -.45, 0, .42, .42, .42, .06), C.blue), part(box(0, .41, 0, .42, .42, .42, .06), C.gold),
    part(stroke([[-.56, -.2], [-.46, -.14], [-.46, -.68]], .04, .055), C.white), part(stroke([[-.62, -.68], [-.3, -.68]], .04, .055), C.white),
  ].map((p, i) => (i > 2 ? place([p], { z: .42 })[0] : p)).concat(
    place([part(stroke([...arc(0, .12, .15, .13, 160, -30, 10), [-.17, -.24], [.17, -.24]], .04, .055), C.white)], { x: .46, y: -.41, z: .42 }),
    place([part(stroke([...arc(0, .12, .13, .12, 150, -80, 10), ...arc(0, -.12, .15, .13, 80, -150, 10)], .04, .055), C.white)], { y: .41, z: .42 })), { ry: -26, rx: 16, s: .92 }),
  letters: place([part(stroke([[-.58, -.78], [0, .78], [.58, -.78]], .2, .17), C.red), part(stroke([[-.36, -.24], [.36, -.24]], .19, .15), C.red)], { ry: -30, rx: 10, s: .98 }),
  devanagari: place([
    part(stroke([...arc(-.42, .3, .3, .25, 150, -80, 12), ...arc(-.42, -.24, .36, .3, 85, -160, 14)], .19, .12), C.orange), part(stroke([[-.34, .05], [.5, .05]], .19, .12), C.orange),
    part(stroke([[.52, .74], [.52, -.78]], .19, .12), C.orange), part(stroke([[.1, .74], [.9, .74]], .19, .12), C.orange),
  ], { ry: -28, rx: 10 }),
  sun: place([part(ball(0, 0, 0, .52), C.gold, .6), ...Array.from({ length: 10 }, (_, i) => { const a = i * PI / 5; return part(rod(.74 * cos(a), .74 * sin(a), 0, .98 * cos(a), .98 * sin(a), 0, .09, .055), C.orange); })], { ry: -22, rx: 12 }),
  leaf: place([
    part((x, y, z) => { const w = hypot(x + .5, y) - 1.1, v = hypot(x - .5, y) - 1.1; return flat(max(w, v), z - .14 * abs(x), .055, .05) * .85; }, (x, y) => (abs(((y - abs(x) * .8 + 3) * 4) % 1 - .5) < .07 || abs(x) < .025 ? '#c4ecb4' : C.leaf), .5),
    part(rod(0, -.9, .0, .1, -1.28, .08, .05), '#2f7d3f'),
  ], { rz: -32, ry: -26, rx: 6, y: .1 }),
  flask: place(flaskOf(C.green), { rx: 14, y: -.12 }), chemistry: place(flaskOf(C.purple), { rx: 14, y: -.12, rz: -10 }),
  atom: place([part(ball(0, 0, 0, .27), C.red, .8), ...[0, 60, 120].flatMap((a, i) => place([part((x, y, z) => { const k = .4; const l = hypot(x, y / k), d = (l - .98) * (l < 1e-6 ? 1 : hypot(x, y / k) / hypot(x, y / k / k)); return hypot(d, z) * .8 - .042; }, C.sky, .8), part(ball(.98 * cos(.7 + i), .39 * sin(.7 + i), 0, .115), C.gold, .8)], { rz: a }))], { ry: -20, rx: 10 }),
  magnet: place([part((x, y, z) => flat(y > 0 ? abs(abs(x) - .5) - .25 : abs(hypot(x, y) - .5) - .25, z, .2, .05), C.red, .7), ...[-.5, .5].map((x) => part(box(x, .36, 0, .255, .22, .205, .04), '#dfe5f1', .9))].map((p, i) => i ? p : { ...p, sdf: both(p.sdf, (x, y) => y - .3) }), { ry: -30, rx: 12, rz: -14, y: .1, s: 1.12 }),
  microscope: place([
    part(box(.05, -.92, 0, .62, .08, .42, .06), C.ink), part(box(-.08, -.42, 0, .42, .045, .3, .03), C.dark),
    part(both((x, y, z) => flat(abs(hypot(x + .02, y + .12) - .66) - .1, z, .13, .05), (x) => -x + .12), C.blue), part(box(.3, -.78, 0, .13, .14, .14, .04), C.blue),
    ...place([part(rod(0, -.42, 0, 0, .5, 0, .15), C.white, .8), part(discY(0, .72, 0, .13, .14), C.dark), part(discY(0, -.5, 0, .1, .13), C.gold, .9), part(discY(0, .2, 0, .19, .05), C.gold, .9)], { rz: 14, x: .02, y: .34 }),
    part(discZ(.52, -.36, .16, .12, .07), C.gold, .9), part(box(-.1, -.36, .02, .2, .012, .1, .005), C.sky, 1),
  ], { ry: 30, rx: 10 }),
  globe: place(globe, { rx: 8, y: .06, s: .95 }),
  map: place([
    ...[[-.66, 26], [-.22, -26], [.22, 26], [.66, -26]].flatMap(([x, a]) => place([part(box(0, 0, 0, .25, .68, .025, .02), (u, v) => (hypot(u + x * .4, v - .28 + x * .5) < .2 ? C.sky : abs(v + .1 - .22 * sin((u + x) * 4)) < .045 ? C.gold : abs(u - v * .35 + .04) < .025 ? C.white : '#8fd39a'), .15)], { ry: a, x, y: -.22 })),
    part((x, y, z) => { const X = x - .15, Y = y - .55, Z = z - .22; const h = hypot(X, Z); return Y > -.12 ? hypot(X, Y, Z) - .34 : max(h - max(0, .33 * (Y + .85) / .73), -Y - .85) * .75; }, C.red, .8), part(ball(.15, .57, .46, .15), C.white, .6),
  ], { ry: -18, rx: 20, y: -.05, s: .98 }),
  monument: place([
    part(cut(box(0, -.12, 0, .72, .66, .3, .02), (x, y, z) => min(max(abs(x) - .28, y - .0), hypot(x, y) - .28)), C.sand, .15), part(box(0, .58, 0, .8, .06, .37, .02), '#d59f63', .2), part(box(0, .73, 0, .6, .1, .28, .02), C.sand, .15), part(box(0, .88, 0, .42, .06, .2, .02), '#d59f63', .2),
    part(box(0, .36, .29, .56, .025, .03, .01), '#d59f63', .2), part(box(0, -.83, 0, .86, .06, .44, .02), '#cf9a5f', .2), part(box(0, -.95, 0, 1, .06, .56, .02), C.sand, .2), ...[-.5, .5].map((x) => part(box(x, -.02, .29, .1, .22, .03, .01), '#d59f63', .2)),
  ], { ry: -28, rx: 14 }),
  scales: place([
    part(rod(0, -.8, 0, 0, .72, 0, .06), C.gold, .9), part(ball(0, .82, 0, .1), C.gold, .9), part(discY(0, -.86, 0, .42, .07, .04), C.wood), part(rod(-.76, .56, 0, .76, .56, 0, .05), C.gold, .9),
    ...[-.74, .74].flatMap((x) => [part(rod(x, .56, 0, x - .3, -.12, 0, .016), C.grey, .9), part(rod(x, .56, 0, x + .3, -.12, 0, .016), C.grey, .9), part(cut(both(ball(x, .02, 0, .4), (a, y) => y + .12), ball(x, .06, 0, .35)), C.gold, .9)]),
  ], { ry: -20, rx: 10 }),
  bulb: place([part(lathe([[0, -.34], [.24, -.34], [.3, -.12], [.52, .1], [.6, .38], [.5, .68], [.28, .86], [0, .92]], .02), C.gold, 1), ...[-.44, -.57, -.7].map((y) => part(ringY(0, y, 0, .2, .065), C.grey, .9)), part(discY(0, -.57, 0, .2, .17), C.grey, .9), part(ball(0, -.78, 0, .13), C.dark)], { rz: -14, rx: 6 }),
  people: [...place(person(C.blue, C.skin, C.dark), { x: -.52, y: .06, z: -.35, s: .84 }), ...place(person(C.green, '#e0a676', '#4a2f22'), { x: .52, y: .06, z: -.35, s: .84 }), ...place(person(C.red, '#a86b43', '#201a1a'), { y: -.14, z: .35, s: .98 })],
  chart: place([part(box(0, -.84, 0, .98, .06, .36, .03), C.ink), ...[[-.66, .3, C.sky], [-.22, .52, C.green], [.22, .7, C.gold], [.66, .92, C.red]].map(([x, h, c]) => part(box(x, -.78 + h, 0, .17, h, .2, .04), c))], { ry: -30, rx: 16, y: -.02 }),
  briefcase: place([part(box(0, -.14, 0, .92, .6, .26, .1), C.wood), part(box(0, .06, 0, .935, .035, .275, .02), '#7d4b22'), part(box(0, .02, .27, .13, .12, .03, .02), C.gold, .9), part(both((x, y, z) => flat(abs(max(abs(x) - .3, abs(y - .5) - .16) - 0) - .055, z, .07, .03), (x, y) => -y + .44), '#7d4b22')], { ry: -28, rx: 14 }),
  coins: [...[-.78, -.6, -.42, -.24].map((y, i) => part(discY(-.3 + (i % 2) * .05, y, -.05, .56, .08, .03), (x, v, z) => (Math.floor(Math.atan2(x + .3, z) * 12) & 1 ? C.gold : '#e79c1c'), .9)),
    ...place([part(discZ(0, 0, 0, .6, .09, .04), C.gold, .9), part(ringZ(0, 0, .09, .5, .035), '#e79c1c', .9), part(stroke([[-.22, .3], [.24, .3]], .05, .035), '#b86f0c'), part(stroke([[-.22, .13], [.24, .13]], .05, .035), '#b86f0c'), part(stroke([[-.22, .3], [-.05, .3], ...arc(-.05, .13, .16, .17, 90, -90, 10), [-.22, -.04], [.14, -.34]], .05, .035), '#b86f0c')].map((p, i) => (i > 1 ? place([p], { z: .08 })[0] : p)), { ry: -24, rx: -6, x: .36, y: .28, z: .42 })],
  monitor: place([part(box(0, .16, 0, 1, .66, .07, .06), C.dark), part(box(0, .2, .065, .9, .53, .02, .015), '#1b63c9', .9), ...[[-.5, C.white, .34], [-.2, C.gold, .2], [.06, '#7fe0a8', .3]].map(([w, c, l], i) => part(box(-.62 + l / 2 + (i % 2) * .16, .5 - i * .2, .09, l, .04, .02, .015), c)), part(stroke([[.36, .2], [.56, .02], [.36, -.16]], .03, .045), C.white), part(box(0, -.62, -.03, .12, .16, .05, .02), C.grey, .8), part(box(0, -.8, .04, .46, .045, .26, .04), C.grey, .8)].map((p, i) => (i === 5 ? place([p], { z: .09 })[0] : p)), { ry: -26, rx: 12 }),
  target: place([...[[.95, C.red], [.72, C.white], [.49, C.red], [.24, C.gold]].map(([r, c], i) => part(discZ(0, 0, i * .05, r, .08, .03), c)), part(rod(0, 0, .2, .62, .5, .95, .035), C.ink), part(rod(.5, .4, .8, .72, .58, 1.06, .09, .05), C.sky)], { ry: -30, rx: 10, s: .98 }),
  pencil: place(pencil(C.gold), { ry: 58, rx: 0, s: .98 }).map((p) => place([p], { rz: 45 })[0]),
  compass: place([part(cut(slab([[-.85, -.8], [.9, -.8], [-.85, .95]], 0, .1, .04), slab([[-.5, -.45], [.12, -.45], [-.5, .17]], 0, .3, .02)), (x, y) => (x < -.7 && ((y + 2) * 7) % 1 < .22 ? C.white : C.teal), .7), ...place(pencil(C.red), { ry: 90, s: .72 }).map((p) => place([p], { rz: -52, x: .3, y: .16, z: .32 })[0])], { ry: -24, rx: 12 }),
  cap: place(cap, { rx: 24, ry: 6, y: .1, s: 1.12 }),
  award: place([part(slab([[-.42, .0], [-.02, .0], [-.12, -1], [-.34, -.82], [-.6, -.92]], -.08, .04, .02), C.red), part(slab([[.42, .0], [.02, .0], [.12, -1], [.34, -.82], [.6, -.92]], -.08, .04, .02), C.red), part((x, y, z) => { const a = Math.atan2(y - .28, x); return flat(hypot(x, y - .28) - .64 - .035 * cos(a * 14), z, .1, .04) * .85; }, C.gold, .9), part(discZ(0, .28, .09, .47, .04, .02), '#ffd166', .9), ...place([part(slab(star(.36, .16), 0, .06, .03), C.white, .7)], { y: .28, z: .15 })], { ry: -22, rx: 8, s: 1.02 }),
  school: place([
    part(box(0, -.38, 0, .98, .42, .34, .02), C.cream, .2), part(box(0, -.2, .1, .36, .62, .34, .02), '#ffe3b0', .2), part(slab([[-.48, .4], [.48, .4], [0, .82]], .1, .4, .02), C.red), part(box(0, .07, -.0, 1.05, .05, .4, .03), C.red),
    part(box(0, -.58, .43, .14, .22, .03, .01), C.wood), part(discZ(0, .14, .44, .15, .03), C.white), part(rod(0, .14, .48, 0, .23, .48, .014), C.dark), part(rod(0, .14, .48, .07, .14, .48, .014), C.dark),
    ...[-.8, -.55, .55, .8].map((x) => part(box(x, -.34, .33, .08, .14, .03, .01), C.sky, .9)), part(rod(0, .8, .1, 0, 1.12, .1, .022), C.grey), part(box(.15, 1.04, .1, .14, .08, .015, .01), C.orange), part(box(0, -.84, .1, 1.08, .05, .56, .02), C.leaf, .1),
  ], { ry: -26, rx: 14, y: -.06, s: .95 }),
  play: place([part(box(0, 0, 0, .98, .7, .14, .13), C.red, .7), part(slab([[-.24, .36], [-.24, -.36], [.4, 0]], .14, .06, .04), C.white, .5)], { ry: -26, rx: 12 }),
  shield: place([part(slab([[0, .98], [.76, .7], [.74, 0], [.5, -.5], [0, -.95], [-.5, -.5], [-.74, 0], [-.76, .7]], 0, .12, .07), C.green, .7), ...place([part(stroke([[-.32, .04], [-.08, -.22], [.36, .32]], .06, .08), C.white)], { z: .15 })], { ry: -26, rx: 10 }),
};

/** The home page picture: books, a globe and a flask standing on a table. */
export const HERO = [
  ...place(book(C.blue), { rx: -90, rz: 90, s: .95, x: -.1, y: -.77 }), ...place(book(C.green), { rx: -90, rz: 84, s: .9, x: -.05, y: -.31 }), ...place(book(C.red), { rx: -90, rz: 97, s: .84, x: -.12, y: .11 }),
  ...place(cap, { y: .76, x: -.1, s: .86, ry: 14 }), ...place(globe, { x: 1.42, y: .07, z: .1, s: .98 }), ...place(flaskOf(C.purple), { x: -1.42, y: -.46, z: .35, s: .56 }),
  ...place([...pencil(C.gold)], { ry: 72, s: .62, x: .72, y: -.89, z: 1.05 }), ...place(MODELS.blocks, { ry: 14, rx: -16, x: -1.02, y: -.78, z: 1.12, s: .24 }),
];
