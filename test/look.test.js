import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import { SUBJECTS, CLASSES, BOARDS, STATE_CODES, getPublishers, getSubjects, getTopics } from '../public/data/catalogue.js';
import { ICONS, SUBJECT_LOOK, STAGE_PIC, BOARD_PIC, CLASS_PIC, BOOK_PICS, topicPic } from '../public/js/icons.js';
import { SCENES } from '../scripts/models.js';
import { isOfficial } from '../public/data/sources.js';

const file = (path) => new URL(`../public/${path}`, import.meta.url);
const picture = (name, why) => assert.doesNotReject(access(file(`img/icons/${name}.png`)), `${why}: no picture called ${name}`);

test('every subject, stage and board has its picture, colour and background', async () => {
  const css = await readFile(file('css/style.css'), 'utf8');
  for (const id of Object.keys(SUBJECTS)) {
    const look = SUBJECT_LOOK[id];
    assert.ok(look, `${id} has no look`);
    await picture(look.pic, id);
    assert.match(css, new RegExp(`\\.t-${look.theme} \\{`));
    assert.ok(SCENES[look.theme], look.theme); await picture(look.theme, id);
  }
  for (const c of CLASSES) await picture(STAGE_PIC[c.stage], c.stage);
  for (const b of BOARDS) {
    if (b.group === 'state') assert.match(STATE_CODES[b.id] || '', /^[A-Z]{2}$/, b.id);
    else await picture(BOARD_PIC[b.id], b.id);
  }
});

test('every icon and picture named in the page code exists', async () => {
  const js = await readFile(file('js/app.js'), 'utf8');
  for (const [, name] of js.matchAll(/\bicon\('(\w+)'/g)) assert.ok(ICONS[name], name);
  for (const [, a, b, c] of js.matchAll(/\b(?:pic|promise)\('(\w+)'|\bpic: '(\w+)'|section\('[^']*', '(\w+)'/g)) await picture(a || b || c, 'app.js');
});

test('only government and board websites are marked official', () => {
  for (const url of ['https://ncert.nic.in/textbook.php', 'https://diksha.gov.in/', 'https://cisce.org/library/']) assert.ok(isOfficial(url), url);
  for (const url of ['https://www.khanacademy.org/', 'https://nic.in.example.com/', 'https://notcisce.org/', 'https://www.schandpublishing.com/']) assert.ok(!isOfficial(url), url);
});

test('every class, book and topic has a 3D picture', async () => {
  const names = new Set([...BOOK_PICS, 'plaque', 'file', 'clock']);
  for (const c of CLASSES) names.add(CLASS_PIC[c.id] || `n${c.id}`);
  for (const b of BOARDS) for (const c of CLASSES) for (const p of getPublishers(b, c)) for (const s of getSubjects(b, c, p)) for (const topic of getTopics(b, c, s.id)) names.add(topicPic(topic, s.id));
  for (const name of names) await picture(name, 'page');
});
