import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { clean, refresh } from '../public/js/live.js';
import { laterEdition, findMoved, findGone, checkVideos } from '../scripts/update-links.js';
import { checkLink } from '../scripts/links.js';
import { CHANNELS } from '../public/data/channels.js';

const SQP = 'https://cbseacademic.nic.in/web_material/SQP/ClassX_2026_27/Science-SQP.pdf';
const reply = (status, type = 'application/pdf') => ({ ok: status < 400, status, headers: new Headers({ 'content-type': type }), body: null, json: async () => ({ author_name: CHANNELS[0].name }) });

test('live.json has the right shape', async () => {
  const data = JSON.parse(await readFile(new URL('../public/data/live.json', import.meta.url), 'utf8'));
  assert.ok(clean(data)); assert.deepEqual(clean(data).moved, data.moved);
});

test('a replacement link must be https and on the same website', () => {
  const base = { checked: '2027-01-01' }, a = 'https://ncert.nic.in/a.pdf';
  assert.deepEqual(clean({ ...base, moved: { [a]: 'https://evil.example/a.pdf' } }).moved, {});
  assert.deepEqual(clean({ ...base, moved: { [a]: 'http://ncert.nic.in/b.pdf' } }).moved, {});
  assert.deepEqual(clean({ ...base, moved: { [a]: 'https://ncert.nic.in/b.pdf' } }).moved, { [a]: 'https://ncert.nic.in/b.pdf' });
  assert.equal(clean({ checked: 'soon' }), null); assert.equal(clean(null), null);
});

test('missing links are hidden and newer editions change the link and the year', () => {
  const live = { gone: ['https://a.in/x'], moved: { [SQP]: laterEdition(SQP, 1) } };
  const out = refresh([{ title: 'X', url: 'https://a.in/x' }, { title: 'Paper', note: 'Official paper for 2026-27', url: SQP }], live);
  assert.equal(out.length, 1);
  assert.match(out[0].url, /ClassX_2027_28/); assert.equal(out[0].note, 'Official paper for 2027-28');
});

test('later editions are worked out for every kind of CBSE address, and only for CBSE', () => {
  assert.equal(laterEdition('https://cbseacademic.nic.in/web_material/CurriculumMain27/SecPart1/Maths_SecP1X_2026-27.pdf', 1), 'https://cbseacademic.nic.in/web_material/CurriculumMain28/SecPart1/Maths_SecP1X_2027-28.pdf');
  assert.equal(laterEdition('https://cbseacademic.nic.in/curriculum_2027.html', 2), 'https://cbseacademic.nic.in/curriculum_2029.html');
  assert.equal(laterEdition('https://ncert.nic.in/textbook/pdf/jemh101.pdf', 1), null);
});

test('a paper moves only when its marking scheme is out too', async () => {
  const has = (list) => async (url) => reply(list.some((x) => url.endsWith(x)) ? 200 : 404);
  assert.deepEqual(await findMoved([SQP], {}, has(['2027_28/Science-SQP.pdf'])), {});
  assert.match((await findMoved([SQP], {}, has(['2027_28/Science-SQP.pdf', '2027_28/Science-MS.pdf'])))[SQP], /2027_28/);
});

test('slow or blocked sites never cause a link to be hidden', async () => {
  assert.equal((await checkLink('https://a.in/x', async () => { throw new Error('timeout'); })).state, 'unknown');
  assert.equal((await checkLink('https://a.in/x', async () => reply(403))).state, 'unknown');
  assert.equal((await checkLink('https://a.in/x.pdf', async () => reply(200, 'text/html'))).state, 'unknown');
  assert.equal((await checkLink('https://a.in/x', async () => reply(404))).state, 'gone');
  const many = new Map(Array.from({ length: 20 }, (_, i) => [`https://a.in/${i}`, { state: i < 10 ? 'gone' : 'ok' }]));
  assert.deepEqual(findGone(many), []);
  assert.deepEqual(findGone(new Map([['https://a.in/1', { state: 'gone' }], ['https://a.in/2', { state: 'unknown' }]])), ['https://a.in/1']);
});

test('removed videos are found, but a refusing YouTube hides nothing', async () => {
  const ids = Array.from({ length: 20 }, (_, i) => `v${i}`);
  assert.deepEqual((await checkVideos(ids, [], async (u) => reply(u.endsWith('v3') ? 404 : 200))).gone, ['v3']);
  assert.deepEqual((await checkVideos(ids, [], async () => reply(403))).gone, []);
});
