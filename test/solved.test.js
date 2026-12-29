import test from 'node:test';
import assert from 'node:assert/strict';
import { BOARDS, CLASSES, getSubjects, getTopics } from '../public/data/catalogue.js';
import { GROUPS, getSolved } from '../public/data/solved.js';
import { VIDEOS } from '../public/data/videos.js';

const near = (a, b, by = 1e-9) => Math.abs(a - b) <= by * Math.max(1, by < .01 ? Math.abs(b) : 1);
const gcd = (a, b) => (b ? gcd(b, a % b) : a);
const nCr = (n, r) => (r ? nCr(n - 1, r - 1) * n / r : 1);
/** Is `want` the slope of f at x? */
const slope = (f, x, want) => near((f(x + 1e-5) - f(x - 1e-5)) / 2e-5, want, 1e-6);
const area = (f, a, b, n = 2000) => { let s = f(a) + f(b); const h = (b - a) / n; for (let i = 1; i < n; i++) s += f(a + i * h) * (i % 2 ? 4 : 2); return s * h / 3; };
const items = [...new Set(GROUPS.flatMap((g) => g.items))];

test('every worked example is complete, and every sum works out', () => {
  let sums = 0;
  for (const { question, steps, answer, sum } of items) {
    assert.ok(question && answer && steps.length && steps.every(Boolean), question);
    if (!sum) continue;
    sums++;
    assert.equal(new Function('near', 'gcd', 'nCr', 'slope', 'area', `return ${sum}`)(near, gcd, nCr, slope, area), true, `${question}\n${sum}`);
  }
  assert.ok(sums > 180, `only ${sums} sums`);
});

test('every group of examples is used by some topic, and no question is repeated in one', () => {
  const used = new Set();
  for (const board of BOARDS) for (const cls of CLASSES) for (const s of getSubjects(board, cls, {})) for (const t of getTopics(board, cls, s.id)) {
    const got = getSolved(t, cls);
    assert.equal(new Set(got.map((x) => x.question)).size, got.length, t.name);
    for (const x of got) used.add(x);
  }
  assert.deepEqual(items.filter((x) => !used.has(x)).map((x) => x.question), []);
  assert.deepEqual([...new Set(GROUPS.map((g) => g.key))].filter((k) => k[0] !== '/' && !VIDEOS[k]), []);
});
