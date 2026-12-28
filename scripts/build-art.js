// Draws the subject backgrounds in public/img: one precise line drawing per theme,
// in white on transparent. The style sheet tints them. Run with "npm run build:art".
import { writeFile } from 'node:fs/promises';
const W = 1200, H = 480, { sin, cos, PI, exp } = Math, n = (v) => +v.toFixed(1);
const range = (k) => Array.from({ length: k }, (_, i) => i);
const line = (pts, w = 1.5, o = 1, extra = '') => `<path d="M${pts.map(([x, y]) => n(x) + ' ' + n(y)).join('L')}${extra}" stroke-width="${w}" opacity="${o}"/>`;
const dot = (x, y, r, o = 1) => `<circle cx="${n(x)}" cy="${n(y)}" r="${r}" fill="#fff" stroke="none" opacity="${o}"/>`;
const ring = (x, y, r, w = 1.5, o = 1) => `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" stroke-width="${w}" opacity="${o}"/>`;
const plot = (f, x0, x1, w, o) => line(range(81).map((i) => { const x = x0 + (x1 - x0) * i / 80; return [x, f(x)]; }), w, o);
// Repeatable "random" numbers, so the drawings come out the same every time.
const seeded = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;

const ART = {
  // The fanned pages of an open book.
  school: () => range(26).map((i) => { const t = i / 25, k = 1 - t; return [1, -1].map((d) => `<path d="M800 470C${n(800 + d * 60)} ${n(330 - 300 * k)} ${n(800 + d * (180 + 150 * t))} ${n(230 - 230 * k)} ${n(800 + d * (430 - 60 * k))} ${n(330 - 330 * k + 60 * t)}" stroke-width="1.4" opacity="${n(.35 + .65 * (i % 5 === 0))}"/>`).join(''); }).join(''),
  // Graph paper with plotted curves and a circle construction.
  maths: () => range(31).map((i) => line([[i * 40, 0], [i * 40, H]], 1, i % 5 ? .3 : .6)).join('') + range(13).map((i) => line([[0, i * 40], [W, i * 40]], 1, i % 5 ? .3 : .6)).join('')
    + line([[0, 280], [W, 280]], 2.5) + line([[600, 0], [600, H]], 2.5) + plot((x) => 280 - 130 * sin((x - 600) / 64), 0, W, 3) + plot((x) => 440 - (x - 600) ** 2 / 130, 370, 830, 2, .8)
    + ring(980, 160, 120, 2.5) + line([[980, 40], [1083.900, 220], [876.100, 220]], 2.5, 1, 'Z') + line([[980, 40], [980, 220]], 1.5, .8) + dot(980, 160, 5) + dot(980, 40, 5) + dot(1083.9, 220, 5) + dot(876.1, 220, 5),
  // A carbon lattice.
  science: () => { let s = ''; const R = 52, dx = R * 3 ** .5; range(8).forEach((r) => range(15).forEach((c) => { const x = c * dx + (r % 2) * dx / 2, y = r * R * 1.5, pts = range(6).map((k) => [x + R * sin(k * PI / 3), y - R * cos(k * PI / 3)]), on = (r * 7 + c * 5) % 4; s += line(pts.slice(0, 4), 2, .75); if (on === 0) s += line(pts.slice(0, 2).map(([a, b]) => [x + (a - x) * .8, y + (b - y) * .8]), 2, .75) + line(pts.slice(2, 4).map(([a, b]) => [x + (a - x) * .8, y + (b - y) * .8]), 2, .75); s += dot(...pts[0], on === 1 ? 9 : 5) + dot(...pts[1], on === 2 ? 9 : 5); })); return s; },
  // Ruled handwriting lines with letters from several scripts.
  language: () => range(4).map((r) => [0, 34, 68, 102].map((d, i) => line([[0, 24 + r * 118 + d], [W, 24 + r * 118 + d]], i === 0 || i === 3 ? 1.6 : 1, i === 0 || i === 3 ? .7 : .35)).join('')).join('') + [['A', 80, 0], ['अ', 330, 0], ['g', 620, 0], ['அ', 860, 0], ['ਕ', 1110, 0], ['ಕ', 200, 1], ['B', 460, 1], ['আ', 740, 1], ['क', 1000, 1], ['త', 90, 2], ['ক', 340, 2], ['R', 600, 2], ['ગ', 850, 2], ['മ', 1090, 2], ['e', 220, 3], ['ह', 480, 3], ['ଓ', 740, 3], ['Q', 1000, 3]].map(([t, x, r]) => `<text x="${x}" y="${24 + r * 118 + 68}" font-size="92">${t}</text>`).join(''),
  // Height lines from a map, with a survey grid.
  social: () => { const r = seeded(11), peak = (cx, cy, base, count, sx) => { const p = range(4).map(() => r() * 6.28); return range(count).map((i) => { const R = base * (i + 1) / count; return line(range(72).map((k) => { const a = k * PI / 36, q = R * (1 + .16 * sin(2 * a + p[0]) + .1 * sin(3 * a + p[1] + i * .08) + .05 * sin(5 * a + p[2])); return [cx + sx * q * cos(a), cy + q * sin(a)]; }), i % 4 === 3 ? 2.6 : 1.4, i % 4 === 3 ? 1 : .65, 'Z'); }).join(''); };
    return range(9).map((i) => line([[i * 150, 0], [i * 150, H]], 1, .3)).join('') + range(4).map((i) => line([[0, i * 150 + 15], [W, i * 150 + 15]], 1, .3)).join('') + peak(860, 220, 330, 14, 1.25) + peak(230, 260, 250, 10, 1.05); },
  // A bar chart with a trend line.
  commerce: () => range(9).map((i) => line([[0, 40 + i * 50], [W, 40 + i * 50]], 1, .4)).join('') + (() => { const hs = range(20).map((i) => 70 + i * 13 + 46 * sin(i * 1.3)); return hs.map((h, i) => `<path d="M${20 + i * 60} 440V${n(440 - h)}h34V440z" fill="#fff" fill-opacity=".28" stroke-width="1.6"/>`).join('') + line(hs.map((h, i) => [37 + i * 60, 400 - h - 18 * cos(i)]), 3) + hs.map((h, i) => dot(37 + i * 60, 400 - h - 18 * cos(i), 5)).join(''); })(),
  // Circuit-board tracks.
  computing: () => { const r = seeded(5); return range(30).map((i) => { const y = 14 + i * 16, a = 60 + r() * 380, b = 640 + r() * 420, k = (r() > .5 ? 1 : -1) * (16 + 32 * Math.floor(r() * 2)); return line([[r() * 40, y], [a, y], [a + Math.abs(k), y + k], [b, y + k]], i % 3 ? 1.6 : 2.6, i % 3 ? .6 : 1) + ring(b + 7, y + k, 6, 2) + (i % 4 ? '' : dot(a, y, 5)); }).join('') + [[700, 130], [980, 290]].map(([x, y]) => `<rect x="${x}" y="${y}" width="120" height="120" rx="8" stroke-width="3"/><rect x="${x + 30}" y="${y + 30}" width="60" height="60" rx="4" stroke-width="2"/>`).join(''); },
};
let total = 0;
for (const [name, draw] of Object.entries(ART)) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMaxYMid slice"><g fill="none" stroke="#fff" stroke-linecap="round" stroke-linejoin="round">${draw().replace(/<text/g, '<text fill="#fff" stroke="none" text-anchor="middle" font-family="Nirmala UI, Noto Sans, Segoe UI, sans-serif"')}</g></svg>\n`;
  total += svg.length; await writeFile(new URL(`../public/img/${name}.svg`, import.meta.url), svg);
}
console.log(`${Object.keys(ART).length} backgrounds, ${Math.round(total / 1024)} KB`);
