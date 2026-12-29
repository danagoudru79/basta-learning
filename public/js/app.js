import { BOARDS, CLASSES, STATE_CODES, resolve, getPublishers, getSubjects, getTopics, getVideos as allVideos } from '../data/catalogue.js';
import { getResources, getChannelSearches } from '../data/resources.js';
import { getSolved } from '../data/solved.js';
import { getOfficialAnswers } from '../data/official-answers.js';
import { play, closePlayer } from './player.js';
import { icon, pic, topicPic, SUBJECT_LOOK, STAGE_PIC, BOARD_PIC, CLASS_PIC, BOOK_PICS } from './icons.js';
import { CHANNELS } from '../data/channels.js';
import { live, refresh, loadLiveLinks } from './live.js';
import { FREE_SITES, isOfficial, siteName } from '../data/sources.js';

/** Videos for a topic, without any that YouTube has since removed. */
const getVideos = (topic) => allVideos(topic).filter((v) => !live.goneVideos.includes(v.id));

const page = document.getElementById('page');
const banner = document.getElementById('banner');

function h(tag, props = {}, ...children) {
  const el = document.createElement(tag);
  for (const [k, val] of Object.entries(props)) {
    if (val == null || val === false) continue;
    if (k.startsWith('on')) el.addEventListener(k.slice(2), val);
    else el.setAttribute(k, val === true ? '' : val);
  }
  el.append(...children.flat().filter((c) => c != null && c !== false));
  return el;
}
const link = (...parts) => '#/' + parts.map(encodeURIComponent).join('/');
const outside = { target: '_blank', rel: 'noopener' };
/** A choice card. `mark` is a picture or a short code shown on its left. */
const tile = (href, title, note, mark, cls = '') => h('li', {}, h('a', { class: `tile ${cls}`, href },
  mark && h('span', { class: 'mark' }, mark), h('span', { class: 'words' }, h('strong', {}, title), note && h('small', {}, note)), icon('right', 'icon go')));
/** A 3D name plate with a state's two letters on it. */
const plaque = (code) => h('span', { class: 'plaque' }, pic('plaque'), h('b', {}, code));
const section = (title, name) => h('h2', {}, name && pic(name), title);

function readPath() {
  return location.hash.replace(/^#\/?/, '').split('/').filter(Boolean).map((p) => { try { return decodeURIComponent(p); } catch { return ''; } });
}

/* ---------- The five steps ----------
   Each step returns what the banner says and what goes below it. */

function boardStep() {
  const last = store.get();
  const group = (title, id, name, cls, note) => h('section', { id }, section(title, name), note && h('p', { class: 'note' }, note), h('ul', { class: `grid ${cls}` },
    BOARDS.filter((b) => b.group === id).map((b) => tile(link(b.id), b.short, b.name, BOARD_PIC[b.id] ? pic(BOARD_PIC[b.id]) : plaque(STATE_CODES[b.id]), cls))));
  const promise = (name, title, text) => h('li', {}, pic(name), h('div', {}, h('strong', {}, title), h('p', {}, text)));
  const select = (name, first, options) => h('label', {}, name, h('select', { name: name.toLowerCase(), required: true }, h('option', { value: '' }, first), options));
  const boards = [['national', 'National'], ['state', 'State'], ['international', 'International']].map(([id, text]) => h('optgroup', { label: text }, BOARDS.filter((b) => b.group === id).map((b) => h('option', { value: b.id }, b.short))));
  const finder = h('form', { class: 'finder', onsubmit: (e) => { e.preventDefault(); const f = e.target.elements; location.hash = link(f.board.value, f.class.value); } },
    select('Board', 'Choose board', boards), select('Class', 'Choose class', CLASSES.map((c) => h('option', { value: c.id }, c.name))), h('button', { class: 'button' }, 'Find books'));
  return {
    home: true, title: 'Every board, every class, every subject', lead: 'Lessons, solved exercises and official textbooks from Nursery to Class 12, from sources you can trust.',
    extra: [finder, last && h('a', { class: 'carry', href: last.href }, pic('clock'), h('span', {}, `Carry on with ${last.name}`))],
    body: [
      h('ul', { class: 'promises' }, promise('play', 'Watch', 'Lessons from approved channels, played right here'), promise('openbook', 'Read', 'Official textbooks and board syllabuses'), promise('target', 'Solve', 'Worked examples with every step, and official answers'), promise('shield', 'Trust', 'Every link shows the website it leads to')),
      group('National boards', 'national', 'award', 'big'), group('State boards', 'state', 'map', 'states'), group('International boards', 'international', 'globe', 'big'),
    ],
  };
}

function sourcesPage() {
  const list = (items) => h('ul', { class: 'links columns' }, refresh(items.map(([title, url]) => ({ title, url })), live).map(({ title, url }) => h('li', {}, h('a', { href: url, ...outside }, pic(isOfficial(url) ? 'shield' : 'globe'), h('span', {}, h('strong', {}, title), h('small', {}, siteName(url)))))));
  return { title: 'Sources and credits', lead: 'Lessons, books and videos come from school boards, government sites and established education organisations. The worked examples are our own.', pic: 'shield', body: [
    h('section', {}, section('Official national sources', 'award'), list([['NCERT textbooks', 'https://ncert.nic.in/textbook.php'], ['CBSE Academic', 'https://cbseacademic.nic.in/'], ['DIKSHA, Government of India', 'https://diksha.gov.in/'], ...BOARDS.filter((b) => b.group === 'national').map((b) => [b.name, b.url])])),
    h('section', {}, section('State and international boards', 'map'), list(BOARDS.filter((b) => b.group !== 'national').map((b) => [b.name, b.url]))),
    h('section', {}, section('Free learning sites', 'openbook'), list(FREE_SITES)),
    h('section', {}, section('Approved video channels', 'play'), h('p', { class: 'note' }, 'No other channel can appear on this site.'), list(CHANNELS.map((c) => [c.name, `https://www.youtube.com/@${c.handle}`]))),
    h('section', { class: 'prose' }, section('Solved exercises', 'pencil'),
      h('p', {}, 'Each publisher owns the questions and solutions in its books, so we do not copy them or link to copied solutions. Instead, Basta has its own worked examples for the same topics, which you can use beside any book.'),
      h('p', {}, 'These examples were written with the help of an AI assistant. A computer check recalculates the answers to most of the sums, but no teacher has reviewed them yet. If an answer looks wrong to you, ask your teacher and trust your textbook.'),
      h('p', {}, 'Links under “Official answers” open NCERT’s and CBSE’s own answer keys and marking schemes.')),
    h('section', { class: 'prose' }, section('How we check', 'shield'),
      h('p', {}, `On ${live.date} we checked all ${live.videos} videos: each one exists, can be played here and belongs to an approved channel. We also opened ${live.links} reading, practice, board and publisher links. ${live.unconfirmed} of them could not be confirmed that day, because the website blocks automatic checks or was not responding.`),
      h('p', {}, 'The check repeats by itself, and its results reach this site without anyone editing it. A page or video that has been removed is hidden, and new school-year papers and syllabuses from CBSE replace the old ones when they appear.'),
      h('p', {}, 'For state and international boards we list the core topics most boards teach. Always follow your own school and your board’s official syllabus.'),
      h('p', {}, 'Basta is an independent guide. It is not run or approved by any board, publisher or channel named here.')),
    h('section', { class: 'prose' }, section('Credits', 'award'),
      h('p', {}, 'Videos belong to the channels named beside them and play through YouTube. Books, papers and answer keys belong to the boards and publishers that made them. Board and publisher names belong to their owners.'),
      h('p', {}, 'The 3D pictures were made for Basta. The lettering is Baloo 2 and Mukta by Ek Type, used under the SIL Open Font License.')),
  ] };
}

function classStep({ board }) {
  const stages = [...new Set(CLASSES.map((c) => c.stage))];
  return { title: 'Which class are you in?', lead: board.name, pic: 'school', body: [h('div', { class: 'stages' }, stages.map((s) => h('section', { class: 'stage' }, section(s, STAGE_PIC[s]),
    h('ul', { class: 'numbers' }, CLASSES.filter((c) => c.stage === s).map((c) => h('li', {}, h('a', { href: link(board.id, c.id), 'aria-label': c.name }, pic(CLASS_PIC[c.id] || `n${c.id}`), CLASS_PIC[c.id] && c.name)))))))] };
}

function publisherStep({ board, cls }) {
  return { title: 'Whose books do you use?', lead: 'Look for the name on the cover. Schools choose their own books, so pick the closest match if yours is missing.', pic: 'book',
    body: [h('ul', { class: 'grid' }, getPublishers(board, cls).map((p, i) => tile(link(board.id, cls.id, p.id), p.name, p.note, pic(p.official ? 'award' : BOOK_PICS[i % BOOK_PICS.length]), p.official ? 'official' : '')))] };
}

function subjectStep({ board, cls, publisher }) {
  return { title: 'Which subject?', lead: `${publisher.name}, ${cls.name}`, pic: 'openbook',
    body: [h('ul', { class: 'grid covers' }, getSubjects(board, cls, publisher).map((s) => {
      const n = getTopics(board, cls, s.id).length, look = SUBJECT_LOOK[s.id];
      return tile(link(board.id, cls.id, publisher.id, s.id), s.name, `${n} topics`, pic(look.pic), `cover t-${look.theme}`);
    }))] };
}

function topicStep({ board, cls, publisher, subject }) {
  const topics = getTopics(board, cls, subject.id);
  const items = topics.map((t, i) => {
    const n = getVideos(t).length;
    const solved = getSolved(t, cls).length;
    const el = h('li', {}, h('a', { href: link(board.id, cls.id, publisher.id, subject.id, t.slug) },
      pic(topicPic(t, subject.id)), h('span', { class: 't' }, h('span', { class: 'n' }, `${i + 1}. `), t.name), h('span', { class: 'has' }, n > 0 && h('span', {}, icon('play'), `${n} video${n > 1 ? 's' : ''}`), solved > 0 && h('span', {}, icon('check'), `${solved} solved`), !n && !solved && h('span', {}, icon('openbook'), 'Reading and practice'))));
    return [el, t.name.toLowerCase()];
  });
  const none = h('p', { class: 'lead', hidden: true, role: 'status' }, 'No topic matches that. Try a shorter word.');
  const filter = topics.length > 12 && h('label', { class: 'filter' }, 'Find a topic', icon('search'), h('input', { type: 'search', autocomplete: 'off', oninput: (e) => {
    const q = e.target.value.trim().toLowerCase();
    let shown = 0;
    for (const [el, name] of items) { el.hidden = !name.includes(q); shown += !el.hidden; }
    none.hidden = shown > 0;
  } }));
  const note = board.syllabus === 'common' && cls.level > 0 ? `These are the core topics most boards teach. Check ${board.short}'s own syllabus for the exact chapters.`
    : publisher.id !== 'ncert' && cls.level > 0 ? `Topics follow the ${board.short} syllabus. Your ${publisher.name} book may name or order its chapters differently.` : null;
  return { title: subject.name, lead: note || 'Pick a topic to start.', ...SUBJECT_LOOK[subject.id], body: [filter, none, h('ol', { class: 'contents' }, items.map(([el]) => el))] };
}

/* ---------- Topic page ---------- */

const videoCard = (v) => h('li', {}, h('button', { type: 'button', class: 'video', onclick: () => play(v) },
  h('span', { class: 'thumb' }, h('img', { src: `https://i.ytimg.com/vi/${v.id}/mqdefault.jpg`, alt: '', loading: 'lazy', width: 320, height: 180 })),
  h('strong', {}, v.title), h('small', {}, v.channel)));

/** Every link says which website it opens, and official sites carry a badge. */
const linkList = (list) => h('ul', { class: 'links' }, refresh(list, live).map((r) => h('li', {}, h('a', { href: r.url, ...outside },
  pic(r.pic || (r.kind === 'PDF' ? 'file' : 'monitor')), h('span', {}, h('strong', {}, r.title),
    h('small', {}, [r.note, r.ok === false && 'This site was not responding when we last checked.'].filter(Boolean).join('. ')),
    h('span', { class: 'from' }, siteName(r.url), isOfficial(r.url) && h('b', {}, icon('shield'), 'Official'), r.kind && h('b', { class: 'kind' }, r.kind))), icon('external', 'icon go')))));

/** One worked example. The steps stay hidden until the student has had a try. */
const solvedCard = (x, i) => h('li', {}, h('details', { class: 'solved' },
  h('summary', {}, h('span', { class: 'n' }, String(i + 1)), h('span', { class: 'q' }, x.question), h('span', { class: 'show' }, h('span', { class: 'closed' }, 'Show steps'), h('span', { class: 'opened' }, 'Hide steps'))),
  h('ol', { class: 'steps' }, x.steps.map((s) => h('li', {}, s))),
  h('p', { class: 'answer' }, h('strong', {}, 'Answer: '), x.answer)));

function topicPage(r) {
  const { board, cls, publisher, subject, topic } = r;
  const videos = getVideos(topic), { read, practise } = getResources(r);
  const solved = getSolved(topic, cls), answers = getOfficialAnswers(r);
  const topics = getTopics(board, cls, subject.id), at = topics.indexOf(topic);
  const step = (t, text, name) => t ? h('a', { class: name, href: link(board.id, cls.id, publisher.id, subject.id, t.slug) }, icon(name), pic(topicPic(t, subject.id)), h('span', {}, h('small', {}, text), t.name)) : h('span');
  const searches = getChannelSearches(r);
  const live = h('div', { 'aria-live': 'polite' });
  loadLive(live, [board.id, cls.id, publisher.id, subject.id, topic.slug], videos);
  const ownBook = publisher.id !== 'ncert' && publisher.id !== 'official';
  return { title: topic.name, lead: `${board.short}, ${cls.name}, ${subject.name}`, ...SUBJECT_LOOK[subject.id], body: [
    h('div', { class: 'lesson' },
      h('div', {},
        section('Watch', 'play'),
        videos.length ? h('ul', { class: 'videos' }, videos.map(videoCard)) : h('p', {}, 'We have not picked a video for this topic yet. Search one of these trusted channels instead.'),
        live,
        h('p', { class: 'more' }, videos.length ? 'Find more on ' : 'Search ', searches.flatMap((s, i) => [i > 0 && ' or ', h('a', { href: s.url, ...outside }, s.title)]), ' (opens YouTube)'),
        solved.length > 0 && h('section', { id: 'solved' }, section('Solved exercises', 'pencil'),
          h('p', { class: 'note' }, ownBook ? `Try each one, then check your steps. These are our own examples on this topic, to use beside your ${publisher.name} book. They are not copied from it.` : 'Try each one, then check your steps. These are our own examples, not questions from a textbook.'),
          h('ul', {}, solved.map(solvedCard)))),
      h('div', { class: 'side' },
        answers.length > 0 && h('section', {}, section('Official answers', 'award'), linkList(answers)),
        h('section', {}, section('Read', 'openbook'), linkList(read)),
        h('section', {}, section('Practise and explore', 'target'), linkList(practise)),
        ownBook && h('section', {}, section('Your book', 'book'), publisher.url
          ? linkList([{ title: publisher.name, note: 'The publisher’s own site, for its books and any solutions it offers', url: publisher.url, ok: publisher.ok, pic: 'book' }])
          : h('p', {}, `Look for this topic in the index of your ${publisher.name} book. We could not confirm an official website for this publisher, so there is no link.`)))),
    h('nav', { class: 'next', 'aria-label': 'Nearby topics' }, step(topics[at - 1], 'Previous topic', 'left'), step(topics[at + 1], 'Next topic', 'right')),
  ] };
}

async function loadLive(box, parts, already) {
  try {
    const res = await fetch(`api/videos?path=${encodeURIComponent(parts.join('/'))}`);
    if (!res.ok) return;
    const have = new Set(already.map((v) => v.id));
    const fresh = (await res.json()).videos.filter((v) => !have.has(v.id));
    if (fresh.length) box.replaceChildren(section('More videos from approved channels', 'play'), h('ul', { class: 'videos' }, fresh.map(videoCard)));
  } catch { /* The hand-picked videos and links still work without live search. */ }
}

/* ---------- Label, history and rendering ---------- */

const store = {
  get() { try { const s = JSON.parse(localStorage.getItem('basta:last')); return s && s.href.startsWith('#/') ? s : null; } catch { return null; } },
  set(v) { try { localStorage.setItem('basta:last', JSON.stringify(v)); } catch { /* private mode */ } },
};

/** The name label: shows every choice so far, and each one can be changed. */
function drawLabel(r) {
  const rows = [['Board', r.board?.short, r.board?.id], ['Class', r.cls?.name, r.cls?.id], ['Publisher', r.publisher?.name, r.publisher?.id], ['Subject', r.subject?.name, r.subject?.id], ['Topic', r.topic?.name]];
  const ids = rows.map((x) => x[2]);
  return h('nav', { class: 'label', 'aria-label': 'Your choices' }, h('ol', {}, rows.map(([field, value], i) => h('li', { class: value ? '' : 'empty' },
    h('span', { class: 'field' }, field),
    value ? h('a', { class: 'value', href: link(...ids.slice(0, i)), title: `Change ${field.toLowerCase()}` }, value)
      : h('span', { class: 'value', 'aria-label': 'not chosen yet' })))));
}

const sceneImage = (name, width, height) => h('img', { class: 'scene', src: `img/icons/${name}.png`, alt: '', width, height });
function drawBanner(view, r) {
  const words = h('div', { class: 'banner-words' }, h('h1', { tabindex: '-1' }, view.title), h('p', { class: 'lead' }, view.lead), view.extra);
  const label = drawLabel(r);
  banner.className = `banner t-${view.theme || 'school'}${view.home ? ' home' : ''}`;
  banner.replaceChildren(h('div', { class: 'wrap' }, view.home
    ? [words, sceneImage('hero', 1120, 720)]
    : [words, sceneImage(view.theme || 'school', 1000, 580), r.board && label]));
}

const jump = (id) => document.getElementById(id)?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });

/* ---------- Top menu ----------
   Marks the group of boards being looked at: by scrolling on the first page, and by
   the chosen board on every page after it. */
const menu = [...document.querySelectorAll('.top nav a')];
const GROUPS = ['national', 'state', 'international'];
let picked = null; // The group just clicked. It stays marked until the reader scrolls on.
function markMenu(group) {
  for (const a of menu) {
    if (group && (a.dataset.jump === group || a.classList.contains('narrow'))) a.setAttribute('aria-current', 'true');
    else a.removeAttribute('aria-current');
  }
}
function markFromScroll() {
  const found = GROUPS.map((id) => document.getElementById(id));
  if (!found[0]) return;
  const line = innerHeight * .4, atEnd = scrollY > 0 && innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
  const passed = found.filter((el) => el.getBoundingClientRect().top <= line);
  markMenu(picked || (atEnd ? GROUPS.at(-1) : passed.at(-1)?.id));
}
let waiting = false;
addEventListener('scroll', () => { if (!waiting) { waiting = true; requestAnimationFrame(() => { waiting = false; markFromScroll(); }); } }, { passive: true });
addEventListener('resize', markFromScroll);
for (const type of ['wheel', 'touchmove', 'keydown', 'pointerdown']) addEventListener(type, () => { picked = null; }, { passive: true });

let first = true, jumpTo = null;
function render() {
  closePlayer();
  const parts = readPath(), sources = parts[0] === 'sources', r = resolve(sources ? [] : parts);
  const valid = [r.board, r.cls, r.publisher, r.subject, r.topic].filter(Boolean).length;
  if (!sources && parts.length > valid) { location.replace(link(...parts.slice(0, valid))); return; }
  const view = (sources ? sourcesPage : r.topic ? topicPage : r.subject ? topicStep : r.publisher ? subjectStep : r.cls ? publisherStep : r.board ? classStep : boardStep)(r);
  drawBanner(view, r);
  page.className = `wrap t-${view.theme || 'school'}`;
  page.replaceChildren(...view.body.filter(Boolean));
  document.title = [sources && 'Sources and credits', r.topic?.name, r.subject?.name, r.cls?.name, r.board?.short, 'Basta'].filter(Boolean).slice(0, 3).join(', ');
  if (r.topic) store.set({ href: location.hash, name: `${r.topic.name} (${r.cls.name} ${r.subject.name})` });
  if (!first) { banner.querySelector('h1').focus({ preventScroll: true }); window.scrollTo(0, 0); }
  if (r.board) picked = null;
  markMenu(r.board?.group);
  if (jumpTo) { jump(jumpTo); jumpTo = null; }
  markFromScroll();
  first = false;
}

// Header links and the main button scroll to a group of boards on the first page.
document.addEventListener('click', (e) => {
  const id = e.target.closest?.('[data-jump]')?.dataset.jump;
  if (!id) return;
  e.preventDefault();
  picked = GROUPS.includes(id) ? id : null;
  if (document.getElementById(id)) { jump(id); markFromScroll(); }
  else { jumpTo = id; location.hash = '#/'; }
});
// "Skip to choices" must not be mistaken for a page address.
document.querySelector('.skip').addEventListener('click', (e) => { e.preventDefault(); page.focus(); });
addEventListener('hashchange', render);
let touched = false;
for (const type of ['pointerdown', 'keydown']) addEventListener(type, () => { touched = true; }, { once: true });
const ready = loadLiveLinks(() => { if (!touched && scrollY === 0) { first = true; render(); } }); // Otherwise the next page uses the news.
render();
await ready;
