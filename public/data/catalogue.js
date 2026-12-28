// Turns the data files into board > class > publisher > subject > topic.
import { BOARDS, CLASSES, STATE_CODES } from './boards.js';
import { PUBLISHERS } from './publishers.js';
import { SYLLABUS } from './syllabus.js';
import { NCERT_BOOKS } from './ncert-books.js';
import { VIDEOS } from './videos.js';
import { VIDEO_META } from './video-meta.js';

export { BOARDS, CLASSES, STATE_CODES };

export const SUBJECTS = {
  'early-maths': 'Early Maths', maths: 'Mathematics', english: 'English', hindi: 'Hindi', world: 'World Around Me',
  evs: 'World Around Us (EVS)', science: 'Science', physics: 'Physics', chemistry: 'Chemistry', biology: 'Biology',
  social: 'Social Science', 'history-civics': 'History and Civics', history: 'History', geography: 'Geography',
  political: 'Political Science', economics: 'Economics', commerce: 'Commercial Studies', accountancy: 'Accountancy',
  business: 'Business Studies / Commerce', computer: 'Computer Science', psychology: 'Psychology', sociology: 'Sociology',
};

export const slugify = (s) => s.toLowerCase().normalize('NFC').replace(/['’]/g, '').replace(/[^\p{L}\p{M}\p{N}]+/gu, '-').replace(/^-|-$/g, '');

function parse(text) {
  const subjects = {};
  for (const line of text.split('\n')) {
    const at = line.indexOf(':');
    if (at < 0) continue;
    let book = null, chapter = 0;
    subjects[line.slice(0, at).trim()] = line.slice(at + 1).split(';').map((raw) => {
      let item = raw.trim();
      const mark = item.match(/^\[(\w*)\]\s*/);
      if (mark) { book = mark[1] || null; chapter = 0; item = item.slice(mark[0].length); }
      const [name, concepts] = item.split('@');
      const topic = { slug: slugify(name), name: name.trim().replace(/--/g, '\u2013'), concepts: concepts ? concepts.split(',') : [] };
      if (book) topic.chapter = { book, number: ++chapter };
      return topic;
    });
    // Two chapters can share a name (e.g. "Rights"); keep links distinct.
    const seen = {};
    for (const t of subjects[line.slice(0, at).trim()]) {
      seen[t.slug] = (seen[t.slug] || 0) + 1;
      if (seen[t.slug] > 1) t.slug += `-${seen[t.slug]}`;
    }
  }
  return subjects;
}

const cache = new Map();
function syllabus(board, cls) {
  const key = `${board.syllabus}/${cls.id}`;
  if (!cache.has(key)) cache.set(key, parse(SYLLABUS[board.syllabus][cls.id]));
  return cache.get(key);
}

export const getBoard = (id) => BOARDS.find((b) => b.id === id);
export const getClass = (id) => CLASSES.find((c) => c.id === id);

const covers = (pub, subject) => !pub.subjects || pub.subjects.includes(subject);

export function getPublishers(board, cls) {
  const all = Object.keys(syllabus(board, cls));
  const list = PUBLISHERS.filter((p) => p.from <= cls.level && cls.level <= p.to
    && (p.boards.includes(board.id) || p.boards.includes(board.group)) && all.some((s) => covers(p, s)));
  if (board.textbook) {
    const [name, url] = board.textbook;
    list.unshift({ id: 'official', name, url, official: true, ok: board.ok, note: 'Official board textbooks' });
  }
  return list;
}

export function getSubjects(board, cls, pub) {
  return Object.keys(syllabus(board, cls)).filter((s) => covers(pub, s)).map((id) => ({ id, name: SUBJECTS[id] }));
}

export const getTopics = (board, cls, subjectId) => syllabus(board, cls)[subjectId] || [];

export function getVideos(topic) {
  const ids = [...new Set(topic.concepts.flatMap((c) => VIDEOS[c] || []))];
  return ids.map((id) => ({ id, title: VIDEO_META[id][0], channel: VIDEO_META[id][1] }));
}

export const getBooks = (cls, subjectId) => (NCERT_BOOKS[cls.id]?.[subjectId] || []).map(([code, title, chapters]) => ({
  code, title, chapters, url: `https://ncert.nic.in/textbook.php?${code}=0-${chapters}`,
}));

export function getChapterUrl(topic) {
  if (!topic.chapter) return null;
  return `https://ncert.nic.in/textbook/pdf/${topic.chapter.book}${String(topic.chapter.number).padStart(2, '0')}.pdf`;
}

// Words that work in a search box. Playful primary chapter names carry the real
// idea in brackets ("Fair Share (fractions)"), so prefer that.
export function searchWords(topic, cls) {
  const inner = topic.name.match(/\(([^)]+)\)/);
  if (inner && cls.level <= 5) return inner[1];
  return topic.name.replace(/\s*\([^)]*\)/g, '').replace(/[-–:?]+/g, ' ').replace(/\s+/g, ' ').trim();
}

/** Resolve a path such as ['cbse','10','ncert','maths','polynomials'] as far as it is valid. */
export function resolve(parts) {
  const r = {};
  r.board = getBoard(parts[0]);
  if (r.board) r.cls = getClass(parts[1]);
  if (r.cls) r.publisher = getPublishers(r.board, r.cls).find((p) => p.id === parts[2]);
  if (r.publisher) r.subject = getSubjects(r.board, r.cls, r.publisher).find((s) => s.id === parts[3]);
  if (r.subject) r.topic = getTopics(r.board, r.cls, r.subject.id).find((t) => t.slug === parts[4]);
  return r;
}
