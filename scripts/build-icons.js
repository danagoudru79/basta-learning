// Renders the 3D models in models.js to transparent pictures in public/img/icons.
// Run "npm run build:icons" for all of them, or add names: "npm run build:icons book globe hero".
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import { writeFile, mkdir } from 'node:fs/promises';
import { availableParallelism } from 'node:os';
import { deflateSync, crc32 } from 'node:zlib';
import { MODELS, SCENES, place } from './models.js';
import { LOOKS } from './looks.js';

const LOOK = LOOKS[process.env.LOOK || 'chosen'], OUT = process.env.OUT ? new URL(`file:///${process.env.OUT}/`) : new URL('../public/img/icons/', import.meta.url), HALF_SIZE = process.env.DRAFT ? .5 : 1;

const lin = (hex) => [1, 3, 5].map((i) => (parseInt(hex.slice(i, i + 2), 16) / 255) ** 2.2);
const memo = {}; const rgb = (hex) => (memo[hex] ??= lin(hex));
const norm = (v) => { const l = Math.hypot(...v); return v.map((c) => c / l); };
const KEY = norm([-.55, .85, .75]), FILL = norm([.8, .25, .6]), HALF = norm([KEY[0], KEY[1], KEY[2] + 1]);

function renderRows({ parts, w, h, span, cy, ground, y0, y1 }) {
  let hit = null, near = parts;
  const one = (p, x, y, z) => { const m = p.m; return p.sdf(m[0] * x + m[1] * y + m[2] * z + m[3], m[4] * x + m[5] * y + m[6] * z + m[7], m[8] * x + m[9] * y + m[10] * z + m[11]) * p.s; };
  // Which parts can the rays of one small square touch? Distances never overstate, so
  // a part farther away than the sample's reach at every depth can be left out safely.
  const TILE = 20, tiles = {}, unit = span / w;
  const tileOf = (i, j) => (tiles[(i / TILE | 0) + ',' + (j / TILE | 0)] ??= (() => {
    const x = (((i / TILE | 0) + .5) * TILE / w - .5) * span, y = (.5 - ((j / TILE | 0) + .5) * TILE / h) * span * h / w + cy, reach = Math.hypot(TILE * unit * .75, .1) + .01;
    return parts.filter((p) => { for (let z = 3; z > -3.1; z -= .2) if (one(p, x, y, z) < reach) return true; return false; });
  })());
  const dist = (x, y, z, list = parts) => {
    let d = 1e9;
    for (const p of list) {
      const m = p.m, v = p.sdf(m[0] * x + m[1] * y + m[2] * z + m[3], m[4] * x + m[5] * y + m[6] * z + m[7], m[8] * x + m[9] * y + m[10] * z + m[11]) * p.s;
      if (v < d) { d = v; hit = p; }
    }
    return d;
  };
  const shade = (x, y, z, dir, out, far) => { let s = 1, t = .03; for (let i = 0; i < 28 && t < far; i++) { const d = dist(x + dir[0] * t, y + dir[1] * t, z + dir[2] * t); s = Math.min(s, out * d / t); if (s < .02) return 0; t += Math.max(.025, d * .8); } return s; };
  const px = new Float64Array(w * (y1 - y0) * 4), AA = 2;
  for (let j = y0; j < y1; j++) for (let i = 0; i < w; i++) for (let a = 0; a < AA * AA; a++) {
    const x = ((i + (a % AA + .5) / AA) / w - .5) * span, y = (.5 - (j + ((a >> 1) + .5) / AA) / h) * span * h / w + cy;
    let z = 3, d = 0, found = false;
    near = tileOf(i, j);
    for (let n = 0; n < 130 && z > -3 && near.length; n++) { d = dist(x, y, z, near); if (d < .0018) { found = true; break; } z -= d * .92; }
    const o = ((j - y0) * w + i) * 4;
    if (!found) {
      // A soft shadow on the invisible table, seen slightly from above.
      if (ground) {
        const ease = (v) => { const t = Math.max(0, Math.min(1, v / .14)); return t * t * (3 - 2 * t); }, edge = ease(i / w) * ease(1 - i / w) * ease(1 - j / h);
        const [nx, ny, nz, level] = ground, gz = (level - nx * x - ny * y) / nz;
        if (gz > -2.5 && gz < 2.5) px[o + 3] += edge * (1 - shade(x + nx * .01, y + ny * .01, gz + nz * .01, KEY, 4, 4)) * LOOK.shadow;
      }
      continue;
    }
    const p = hit, m = p.m, e = .0015;
    const a1 = dist(x + e, y - e, z - e), a2 = dist(x - e, y - e, z + e), a3 = dist(x - e, y + e, z - e), a4 = dist(x + e, y + e, z + e);
    const N = norm([a1 - a2 - a3 + a4, -a1 - a2 + a3 + a4, -a1 + a2 - a3 + a4]);
    const col = [...rgb(typeof p.color === 'function' ? p.color(m[0] * x + m[1] * y + m[2] * z + m[3], m[4] * x + m[5] * y + m[6] * z + m[7], m[8] * x + m[9] * y + m[10] * z + m[11]) : p.color)];
    const X = x + N[0] * .01, Y = y + N[1] * .01, Z = z + N[2] * .01, dot = (v) => N[0] * v[0] + N[1] * v[1] + N[2] * v[2];
    let ao = 0; for (let k = 1; k < 5; k++) { const r = k * .06; ao += (r - dist(X + N[0] * r, Y + N[1] * r, Z + N[2] * r)) / 2 ** k; }
    ao = Math.max(.25, 1 - 3.2 * Math.max(0, ao));
    const at = [m[0] * x + m[1] * y + m[2] * z + m[3], m[4] * x + m[5] * y + m[6] * z + m[7], m[8] * x + m[9] * y + m[10] * z + m[11]];
    LOOK.paint(col, p, at);
    const key = Math.max(0, dot(KEY)), sun = key > 0 ? key * (.25 + .75 * shade(X, Y, Z, KEY, 7, 2.5)) : 0;
    const sky = .5 + .5 * N[1], rim = (1 - Math.max(0, N[2])) ** 3;
    const g = LOOK.gloss(p.gloss), gloss = Math.max(0, dot(HALF)) ** LOOK.sharp * g * .8 * (sun > .05 ? 1 : .2), fill = LOOK.fill * Math.max(0, dot(FILL));
    const light = [LOOK.key * sun + (.36 + .3 * sky) * LOOK.sky * ao + fill, LOOK.key * .96 * sun + (.37 + .32 * sky) * LOOK.sky * ao + fill, LOOK.key * .885 * sun + (.42 + .4 * sky) * LOOK.sky * ao + fill];
    // Reflections of two studio light panels, stronger at grazing angles.
    const ry = 2 * N[2] * N[1], rx = 2 * N[2] * N[0], ramp = (v, lo, hi) => { const t = Math.max(0, Math.min(1, (v - lo) / (hi - lo))); return t * t * (3 - 2 * t); };
    const mirror = LOOK.mirror * g * ao * (.25 + .75 * rim) * (ramp(ry, .28, .4) * (1 - ramp(ry, .8, .92)) * ramp(-rx, -.55, -.35) + .5 * ramp(rx, .55, .7));
    for (let c = 0; c < 3; c++) px[o + c] += Math.min(1, col[c] * light[c] * .72 + gloss + mirror + rim * LOOK.rim * ao);
    px[o + 3] += 1;
  }
  const out = new Uint8Array(px.length);
  for (let i = 0; i < px.length; i += 4) {
    const al = px[i + 3] / 4; if (!al) continue;
    for (let c = 0; c < 3; c++) out[i + c] = Math.round(255 * Math.min(1, px[i + c] / px[i + 3]) ** (1 / 2.2));
    out[i + 3] = Math.round(al * 255);
  }
  return out;
}

function png(data, w, h) {
  const raw = Buffer.alloc((w * 4 + 1) * h);
  for (let y = 0; y < h; y++) {
    const at = y * (w * 4 + 1); raw[at] = 4;
    for (let x = 0; x < w * 4; x++) {
      const i = y * w * 4 + x, A = x > 3 ? data[i - 4] : 0, B = y ? data[i - w * 4] : 0, D = x > 3 && y ? data[i - w * 4 - 4] : 0, p = A + B - D, pa = Math.abs(p - A), pb = Math.abs(p - B), pc = Math.abs(p - D);
      raw[at + 1 + x] = data[i] - (pa <= pb && pa <= pc ? A : pb <= pc ? B : D);
    }
  }
  const chunk = (type, body) => { const b = Buffer.concat([Buffer.from(type), body]), n = Buffer.alloc(4), c = Buffer.alloc(4); n.writeUInt32BE(body.length); c.writeUInt32BE(crc32(b)); return Buffer.concat([n, b, c]); };
  const head = Buffer.alloc(13); head.writeUInt32BE(w, 0); head.writeUInt32BE(h, 4); head.set([8, 6, 0, 0, 0], 8);
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', head), chunk('IDAT', deflateSync(raw, { level: 9 })), chunk('IEND', Buffer.alloc(0))]);
}

const SIZE = 192, TILT = 14 * Math.PI / 180, TURN = -8 * Math.PI / 180;
const scaled = (v) => Math.round(v * HALF_SIZE);
const ground = [Math.sin(TILT) * Math.sin(TURN), Math.cos(TILT), Math.sin(TILT) * Math.cos(TURN), -1.05];
const sceneOf = (name) => (SCENES[name]
  ? { parts: place(SCENES[name].parts, { rx: 14, ry: -8 }), w: scaled(SCENES[name].w), h: scaled(SCENES[name].h), span: SCENES[name].span, cy: SCENES[name].cy, ground }
  : { parts: MODELS[name], w: SIZE, h: SIZE, span: 2.55, cy: 0 });

if (!isMainThread) {
  for (const job of workerData) parentPort.postMessage({ ...job, rows: renderRows({ ...sceneOf(job.name), ...job }) });
} else {
  const names = process.argv.slice(2).length ? process.argv.slice(2) : [...Object.keys(MODELS), ...Object.keys(SCENES)];
  await mkdir(OUT, { recursive: true });
  const jobs = names.flatMap((name) => { const { h } = sceneOf(name), step = SCENES[name] ? 20 : h; return Array.from({ length: Math.ceil(h / step) }, (_, i) => ({ name, y0: i * step, y1: Math.min(h, (i + 1) * step) })); });
  const n = Math.max(1, Math.min(6, availableParallelism() - 2)), pics = {};
  await Promise.all(Array.from({ length: n }, (_, k) => new Promise((done, fail) => {
    const w = new Worker(new URL(import.meta.url), { workerData: jobs.filter((_, i) => i % n === k) });
    w.on('message', ({ name, y0, rows }) => { const s = sceneOf(name); (pics[name] ??= new Uint8Array(s.w * s.h * 4)).set(rows, y0 * s.w * 4); }).on('error', fail).on('exit', done);
  })));
  let total = 0;
  for (const name of names) { const s = sceneOf(name), file = png(pics[name], s.w, s.h); total += file.length; await writeFile(new URL(`${name}.png`, OUT), file); }
  console.log(`${names.length} pictures, ${Math.round(total / 1024)} KB`);
}
