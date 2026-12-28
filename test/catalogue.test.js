import test from 'node:test';
import assert from 'node:assert/strict';
import { BOARDS, CLASSES, SUBJECTS, resolve, getPublishers, getSubjects, getTopics, getVideos } from '../public/data/catalogue.js';
import { getResources, getChannelSearches } from '../public/data/resources.js';
import { SYLLABUS } from '../public/data/syllabus.js';
import { VIDEOS } from '../public/data/videos.js';
import { VIDEO_META } from '../public/data/video-meta.js';
import { CHANNELS } from '../public/data/channels.js';
import { NCERT_BOOKS } from '../public/data/ncert-books.js';

test('every board, class, publisher and subject leads to working topics', () => {
  let paths = 0;
  for (const board of BOARDS) for (const cls of CLASSES) {
    const pubs = getPublishers(board, cls);
    assert.ok(pubs.length, `${board.id}/${cls.id} has no publisher`);
    for (const publisher of pubs) {
      const subjects = getSubjects(board, cls, publisher);
      assert.ok(subjects.length, `${board.id}/${cls.id}/${publisher.id} has no subject`);
      for (const subject of subjects) {
        assert.ok(subject.name, `${subject.id} has no display name`);
        const topics = getTopics(board, cls, subject.id);
        assert.equal(new Set(topics.map((t) => t.slug)).size, topics.length, `duplicate topic in ${board.id}/${cls.id}/${subject.id}`);
        for (const topic of topics) {
          assert.ok(topic.slug && topic.name);
          const found = resolve([board.id, cls.id, publisher.id, subject.id, topic.slug]);
          assert.equal(found.topic, topic);
          const { read, practise } = getResources(found);
          assert.ok(read.length && practise.length);
          for (const r of [...read, ...practise, ...getChannelSearches(found)]) assert.ok(r.title && r.url.startsWith('https://'), JSON.stringify(r));
          paths++;
        }
      }
    }
  }
  assert.ok(paths > 10000);
});

test('every @concept has videos, and every concept is used', () => {
  const used = new Set();
  for (const s of Object.values(SYLLABUS)) for (const text of Object.values(s)) for (const m of text.matchAll(/@([\w,]+)/g)) m[1].split(',').forEach((c) => used.add(c));
  assert.deepEqual([...used].filter((c) => !VIDEOS[c]), []);
  assert.deepEqual(Object.keys(VIDEOS).filter((c) => !used.has(c)), []);
});

test('every video is confirmed and from an approved channel', () => {
  const approved = new Set(CHANNELS.map((c) => c.name));
  for (const id of Object.values(VIDEOS).flat()) {
    assert.match(id, /^[\w-]{11}$/);
    assert.ok(VIDEO_META[id], `${id} was never checked`);
    assert.ok(approved.has(VIDEO_META[id][1]));
  }
});

test('NCERT chapter counts match the official index', () => {
  const official = {};
  for (const s of Object.values(NCERT_BOOKS)) for (const books of Object.values(s)) for (const [code, , n] of books) official[code] = n;
  const cbse = BOARDS.find((b) => b.id === 'cbse');
  const last = {};
  for (const cls of CLASSES) for (const id of Object.keys(SUBJECTS)) for (const t of getTopics(cbse, cls, id)) if (t.chapter) last[t.chapter.book] = t.chapter.number;
  assert.ok(Object.keys(last).length > 50);
  for (const [code, n] of Object.entries(last)) assert.equal(n, official[code], code);
});

test('unknown paths stop at the last valid step', () => {
  assert.equal(resolve(['nope']).board, undefined);
  const r = resolve(['cbse', '10', 'selina']);
  assert.ok(r.cls); assert.equal(r.publisher, undefined);
});

test('10+2 science topics have videos', () => {
  const r = resolve(['cbse', '12', 'ncert', 'physics', 'wave-optics']);
  assert.ok(getVideos(r.topic).length >= 2);
});
