import { BOARDS, CLASSES, STATE_CODES, resolve, getPublishers, getSubjects, getTopics, getVideos } from '../data/catalogue.js';
import { getResources, getChannelSearches } from '../data/resources.js';
import { play, closePlayer } from './player.js';
import { icon, SUBJECT_LOOK, STAGE_ICON } from './icons.js';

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
/** A choice card. `mark` is an icon element or a short code shown on its left. */
const tile = (href, title, note, mark, cls = '') => h('li', {}, h('a', { class: `tile ${cls}`, href },
  mark && h('span', { class: 'mark' }, mark), h('span', { class: 'words' }, h('strong', {}, title), note && h('small', {}, note)), icon('right', 'icon go')));
const initials = (name) => name.replace(/\(.*?\)|[^A-Za-z ]/g, '').trim().split(/\s+/).filter((w) => !/^(and|of)$/i.test(w)).slice(0, 2).map((w) => w[0]).join('').toUpperCase();
const section = (title, name) => h('h2', {}, icon(name), title);

function readPath() {
  return location.hash.replace(/^#\/?/, '').split('/').filter(Boolean).map((p) => { try { return decodeURIComponent(p); } catch { return ''; } });
}

/* ---------- The five steps ----------
   Each step returns what the banner says and what goes below it. */

function boardStep() {
  const last = store.get();
  const marks = { cbse: 'award', cisce: 'cap', nios: 'openbook', ib: 'globe', cambridge: 'school' };
  const group = (title, id, name, cls) => h('section', { id }, section(title, name), h('ul', { class: `grid ${cls}` },
    BOARDS.filter((b) => b.group === id).map((b) => tile(link(b.id), b.short, b.name, marks[b.id] ? icon(marks[b.id]) : STATE_CODES[b.id], cls))));
  const promise = (name, title, text) => h('li', {}, icon(name), h('div', {}, h('strong', {}, title), h('p', {}, text)));
  return {
    home: true, title: 'Every board, every class, every subject', lead: 'Choose your board to find lessons, videos and official books, from Nursery to Class 12.',
    extra: h('p', { class: 'actions' }, h('a', { class: 'button', href: '#/', 'data-jump': 'national' }, 'Choose your board'),
      last && h('a', { class: 'button quiet', href: last.href }, icon('clock'), h('span', {}, `Carry on with ${last.name}`))),
    body: [
      h('ul', { class: 'promises' }, promise('play', 'Watch', 'Lessons from trusted channels, played right here'), promise('openbook', 'Read', 'Official textbooks and syllabuses'), promise('puzzle', 'Practise', 'Questions, sample papers and experiments')),
      group('National boards', 'national', 'award', 'big'), group('State boards', 'state', 'map', ''), group('International boards', 'international', 'globe', 'big'),
    ],
  };
}

function classStep({ board }) {
  const stages = [...new Set(CLASSES.map((c) => c.stage))];
  return { title: 'Which class are you in?', lead: board.name, icon: 'school', body: [h('div', { class: 'stages' }, stages.map((s) => h('section', { class: 'stage' }, section(s, STAGE_ICON[s]),
    h('ul', { class: 'numbers' }, CLASSES.filter((c) => c.stage === s).map((c) => h('li', {}, h('a', { href: link(board.id, c.id), 'aria-label': c.name }, c.name.replace('Class ', ''))))))))] };
}

function publisherStep({ board, cls }) {
  return { title: 'Whose books do you use?', lead: 'Look for the name on the cover. Schools choose their own books, so pick the closest match if yours is missing.', icon: 'book',
    body: [h('ul', { class: 'grid' }, getPublishers(board, cls).map((p) => tile(link(board.id, cls.id, p.id), p.name, p.note, p.official ? icon('award') : initials(p.name), p.official ? 'official' : '')))] };
}

function subjectStep({ board, cls, publisher }) {
  return { title: 'Which subject?', lead: `${publisher.name}, ${cls.name}`, icon: 'openbook',
    body: [h('ul', { class: 'grid covers' }, getSubjects(board, cls, publisher).map((s) => {
      const n = getTopics(board, cls, s.id).length, look = SUBJECT_LOOK[s.id];
      return tile(link(board.id, cls.id, publisher.id, s.id), s.name, `${n} topics`, icon(look.icon), `cover t-${look.theme}`);
    }))] };
}

function topicStep({ board, cls, publisher, subject }) {
  const topics = getTopics(board, cls, subject.id);
  const items = topics.map((t, i) => {
    const n = getVideos(t).length;
    const el = h('li', {}, h('a', { href: link(board.id, cls.id, publisher.id, subject.id, t.slug) },
      h('span', { class: 'n' }, String(i + 1)), h('span', { class: 't' }, t.name), h('span', { class: 'has' }, icon(n ? 'play' : 'openbook'), n ? `${n} video${n > 1 ? 's' : ''}` : 'Reading and practice')));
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

const linkList = (list, name) => h('ul', { class: 'links' }, list.map((r) => h('li', {}, h('a', { href: r.url, ...outside },
  icon(r.kind === 'PDF' ? 'file' : name), h('span', {}, h('strong', {}, r.title), r.kind && h('span', { class: 'kind' }, r.kind),
    h('small', {}, [r.note, r.ok === false && 'This site was not responding when we last checked.'].filter(Boolean).join('. '))), icon('external', 'icon go')))));

function topicPage(r) {
  const { board, cls, publisher, subject, topic } = r;
  const videos = getVideos(topic), { read, practise } = getResources(r);
  const topics = getTopics(board, cls, subject.id), at = topics.indexOf(topic);
  const step = (t, text, name) => t ? h('a', { class: name, href: link(board.id, cls.id, publisher.id, subject.id, t.slug) }, icon(name), h('span', {}, h('small', {}, text), t.name)) : h('span');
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
        h('p', { class: 'more' }, videos.length ? 'Find more on ' : 'Search ', searches.flatMap((s, i) => [i > 0 && ' or ', h('a', { href: s.url, ...outside }, s.title)]), ' (opens YouTube)')),
      h('div', { class: 'side' },
        h('section', {}, section('Read', 'openbook'), linkList(read, 'book')),
        h('section', {}, section('Practise and explore', 'puzzle'), linkList(practise, 'pencil')),
        ownBook && h('section', {}, section('Your book', 'book'), publisher.url
          ? linkList([{ title: publisher.name, note: 'Books, and any online extras the publisher offers', url: publisher.url, ok: publisher.ok }], 'book')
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
    if (fresh.length) box.replaceChildren(section('More videos from approved channels', 'shield'), h('ul', { class: 'videos' }, fresh.map(videoCard)));
  } catch { /* The hand-picked videos and links still work without live search. */ }
}

/* ---------- Label, history and rendering ---------- */

const store = {
  get() { try { const s = JSON.parse(localStorage.getItem('basta:last')); return s && s.href.startsWith('#/') ? s : null; } catch { return null; } },
  set(v) { try { localStorage.setItem('basta:last', JSON.stringify(v)); } catch { /* private mode */ } },
};

/** The notebook name label: shows every choice so far, and each one can be changed. */
function drawLabel(r) {
  const rows = [['Board', r.board?.short, r.board?.id], ['Class', r.cls?.name, r.cls?.id], ['Publisher', r.publisher?.name, r.publisher?.id], ['Subject', r.subject?.name, r.subject?.id], ['Topic', r.topic?.name]];
  const ids = rows.map((x) => x[2]);
  return h('nav', { class: 'label', 'aria-label': 'Your choices' }, h('ol', {}, rows.map(([field, value], i) => h('li', { class: value ? '' : 'empty' },
    h('span', { class: 'field' }, field),
    value ? h('a', { class: 'value', href: link(...ids.slice(0, i)), title: `Change ${field.toLowerCase()}` }, value)
      : h('span', { class: 'value', 'aria-label': 'not chosen yet' })))));
}

function drawBanner(view, r) {
  const words = h('div', { class: 'banner-words' }, h('h1', { tabindex: '-1' }, view.title), h('p', { class: 'lead' }, view.lead), view.extra);
  const label = drawLabel(r);
  banner.className = `banner t-${view.theme || 'school'}${view.home ? ' home' : ''}`;
  banner.replaceChildren(h('div', { class: 'wrap' }, view.home
    ? [words, h('img', { class: 'desk', src: 'img/desk.svg', alt: '', width: 780, height: 460 })]
    : [icon(view.icon, 'icon badge'), words, label]));
}

const jump = (id) => document.getElementById(id)?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });

let first = true, jumpTo = null;
function render() {
  closePlayer();
  const parts = readPath(), r = resolve(parts);
  const valid = [r.board, r.cls, r.publisher, r.subject, r.topic].filter(Boolean).length;
  if (parts.length > valid) { location.replace(link(...parts.slice(0, valid))); return; }
  const view = (r.topic ? topicPage : r.subject ? topicStep : r.publisher ? subjectStep : r.cls ? publisherStep : r.board ? classStep : boardStep)(r);
  drawBanner(view, r);
  page.className = `wrap t-${view.theme || 'school'}`;
  page.replaceChildren(...view.body.filter(Boolean));
  document.title = [r.topic?.name, r.subject?.name, r.cls?.name, r.board?.short, 'Basta'].filter(Boolean).slice(0, 3).join(', ');
  if (r.topic) store.set({ href: location.hash, name: `${r.topic.name} (${r.cls.name} ${r.subject.name})` });
  if (!first) { banner.querySelector('h1').focus({ preventScroll: true }); window.scrollTo(0, 0); }
  if (jumpTo) { jump(jumpTo); jumpTo = null; }
  first = false;
}

// Header links and the main button scroll to a group of boards on the first page.
document.addEventListener('click', (e) => {
  const id = e.target.closest?.('[data-jump]')?.dataset.jump;
  if (!id) return;
  e.preventDefault();
  if (document.getElementById(id)) jump(id);
  else { jumpTo = id; location.hash = '#/'; }
});
// "Skip to choices" must not be mistaken for a page address.
document.querySelector('.skip').addEventListener('click', (e) => { e.preventDefault(); page.focus(); });
addEventListener('hashchange', render);
render();
