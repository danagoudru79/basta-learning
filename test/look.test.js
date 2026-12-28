import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { SUBJECTS, CLASSES, BOARDS, STATE_CODES } from '../public/data/catalogue.js';
import { ICONS, SUBJECT_LOOK, STAGE_ICON } from '../public/js/icons.js';

test('every subject, stage and state has its icon, colour and background', async () => {
  const css = await readFile(new URL('../public/css/style.css', import.meta.url), 'utf8');
  for (const id of Object.keys(SUBJECTS)) {
    const look = SUBJECT_LOOK[id];
    assert.ok(look && ICONS[look.icon], `${id} has no icon`);
    assert.match(css, new RegExp(`\\.t-${look.theme} \\{`));
    assert.match(await readFile(new URL(`../public/img/${look.theme}.svg`, import.meta.url), 'utf8'), /^<svg/);
  }
  for (const c of CLASSES) assert.ok(ICONS[STAGE_ICON[c.stage]], c.stage);
  for (const b of BOARDS.filter((x) => x.group === 'state')) assert.match(STATE_CODES[b.id] || '', /^[A-Z]{2}$/, b.id);
});

test('every icon named in the page code exists', async () => {
  const js = await readFile(new URL('../public/js/app.js', import.meta.url), 'utf8');
  for (const [, name] of js.matchAll(/\bicon\('(\w+)'/g)) assert.ok(ICONS[name], name);
});
