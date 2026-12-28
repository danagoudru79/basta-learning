import { BOARDS, CLASSES, resolve, getPublishers, getSubjects, getTopics, getVideos } from '../data/catalogue.js';
import { getResources, getChannelSearches } from '../data/resources.js';
import { play, closePlayer } from './player.js';

const page = document.getElementById('page');
const label = document.getElementById('label');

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
const tile = (href, title, note, cls = '') => h('li', {}, h('a', { class: `tile ${cls}`, href }, h('strong', {}, title), note && h('small', {}, note)));
const heading = (text, lead) => [h('h1', { tabindex: '-1' }, text), lead && h('p', { class: 'lead' }, lead)];

function readPath() {
  return location.hash.replace(/^#\/?/, '').split('/').filter(Boolean).map((p) => { try { return decodeURIComponent(p); } catch { return ''; } });
}

/* ---------- The five steps ---------- */

function boardStep() {
  const last = store.get();
  const group = (title, id, cls) => [h('h2', {}, title), h('ul', { class: 'grid' + (cls ? ' wide' : '') }, BOARDS.filter((b) => b.group === id).map((b) => tile(link(b.id), b.short, b.name, cls)))];
  return [
    ...heading('Which board is your school in?', 'Pick your board, class, publisher, subject and topic. Then watch, read and practise.'),
    last && h('a', { class: 'resume', href: last.href }, `Carry on with ${last.name}`),
    ...group('National boards', 'national', 'big'), ...group('State boards', 'state'), ...group('International boards', 'international'),
  ];
}

function classStep({ board }) {
  const stages = [...new Set(CLASSES.map((c) => c.stage))];
  return [...heading('Which class are you in?'), ...stages.flatMap((s) => [
    h('h2', {}, s),
    h('ul', { class: 'numbers' }, CLASSES.filter((c) => c.stage === s).map((c) => h('li', {}, h('a', { class: 'tile', href: link(board.id, c.id), 'aria-label': c.name }, h('strong', {}, c.name.replace('Class ', '')))))),
  ])];
}

function publisherStep({ board, cls }) {
  return [...heading('Whose books do you use?', 'Look for the name on the front or back cover. Schools choose their own books, so pick the closest match if yours is missing.'),
    h('h2', {}, `Publishers for ${board.short}, ${cls.name}`),
    h('ul', { class: 'grid' }, getPublishers(board, cls).map((p) => tile(link(board.id, cls.id, p.id), p.name, p.note, p.official ? 'official' : '')))];
}

function subjectStep({ board, cls, publisher }) {
  return [...heading('Which subject?'), h('h2', {}, `${publisher.name}, ${cls.name}`),
    h('ul', { class: 'grid' }, getSubjects(board, cls, publisher).map((s) => {
      const n = getTopics(board, cls, s.id).length;
      return tile(link(board.id, cls.id, publisher.id, s.id), s.name, `${n} topics`);
    }))];
}

function topicStep({ board, cls, publisher, subject }) {
  const topics = getTopics(board, cls, subject.id);
  const items = topics.map((t, i) => {
    const n = getVideos(t).length;
    const el = h('li', {}, h('a', { href: link(board.id, cls.id, publisher.id, subject.id, t.slug) },
      h('span', { class: 'n' }, String(i + 1)), h('span', { class: 't' }, t.name), h('span', { class: 'has' }, n ? `${n} video${n > 1 ? 's' : ''}` : 'Reading and practice')));
    return [el, t.name.toLowerCase()];
  });
  const none = h('p', { class: 'lead', hidden: true, role: 'status' }, 'No topic matches that. Try a shorter word.');
  const filter = topics.length > 12 && h('label', { class: 'filter' }, 'Find a topic', h('input', { type: 'search', autocomplete: 'off', oninput: (e) => {
    const q = e.target.value.trim().toLowerCase();
    let shown = 0;
    for (const [el, name] of items) { el.hidden = !name.includes(q); shown += !el.hidden; }
    none.hidden = shown > 0;
  } }));
  const note = board.syllabus === 'common' && cls.level > 0 ? `These are the core topics most boards teach. Check ${board.short}'s own syllabus for the exact chapters.`
    : publisher.id !== 'ncert' && cls.level > 0 ? `Topics follow the ${board.short} syllabus. Your ${publisher.name} book may name or order its chapters differently.` : null;
  return [...heading(`${subject.name}: pick a topic`, note), filter, none, h('ol', { class: 'contents' }, items.map(([el]) => el))];
}

/* ---------- Topic page ---------- */

const videoCard = (v) => h('li', {}, h('button', { type: 'button', class: 'video', onclick: () => play(v) },
  h('span', { class: 'thumb' }, h('img', { src: `https://i.ytimg.com/vi/${v.id}/mqdefault.jpg`, alt: '', loading: 'lazy', width: 320, height: 180 })),
  h('strong', {}, v.title), h('small', {}, v.channel)));

const linkList = (list) => h('ul', { class: 'links' }, list.map((r) => h('li', {}, h('a', { href: r.url, ...outside },
  h('strong', {}, r.title), r.kind && h('span', { class: 'kind' }, r.kind),
  h('small', {}, [r.note, r.ok === false && 'This site was not responding when we last checked.'].filter(Boolean).join('. '))))));

function topicPage(r) {
  const { board, cls, publisher, subject, topic } = r;
  const videos = getVideos(topic), { read, practise } = getResources(r);
  const topics = getTopics(board, cls, subject.id), at = topics.indexOf(topic);
  const step = (t, text) => t ? h('a', { href: link(board.id, cls.id, publisher.id, subject.id, t.slug) }, `${text}: ${t.name}`) : h('span');
  const searches = getChannelSearches(r);
  const live = h('div', { 'aria-live': 'polite' });
  loadLive(live, [board.id, cls.id, publisher.id, subject.id, topic.slug], videos);
  return [
    ...heading(topic.name, `${board.short}, ${cls.name}, ${subject.name}`),
    h('h2', {}, 'Watch'),
    videos.length ? h('ul', { class: 'videos' }, videos.map(videoCard)) : h('p', {}, 'We have not picked a video for this topic yet. Search one of these trusted channels instead.'),
    live,
    h('p', { class: 'more' }, videos.length ? 'Find more on ' : 'Search ', searches.flatMap((s, i) => [i > 0 && ' or ', h('a', { href: s.url, ...outside }, s.title)]), ' (opens YouTube)'),
    h('h2', {}, 'Read'), linkList(read),
    h('h2', {}, 'Practise and explore'), linkList(practise),
    publisher.id !== 'ncert' && publisher.id !== 'official' && h('h2', {}, 'Your book'),
    publisher.id !== 'ncert' && publisher.id !== 'official' && (publisher.url
      ? linkList([{ title: publisher.name, note: 'Books, and any online extras the publisher offers', url: publisher.url, ok: publisher.ok }])
      : h('p', {}, `Look for this topic in the index of your ${publisher.name} book. We could not confirm an official website for this publisher, so there is no link.`)),
    h('nav', { class: 'next', 'aria-label': 'Nearby topics' }, step(topics[at - 1], 'Back'), step(topics[at + 1], 'Next')),
  ];
}

async function loadLive(box, parts, already) {
  try {
    const res = await fetch(`api/videos?path=${encodeURIComponent(parts.join('/'))}`);
    if (!res.ok) return;
    const have = new Set(already.map((v) => v.id));
    const fresh = (await res.json()).videos.filter((v) => !have.has(v.id));
    if (fresh.length) box.replaceChildren(h('h2', {}, 'More videos from approved channels'), h('ul', { class: 'videos' }, fresh.map(videoCard)));
  } catch { /* The hand-picked videos and links still work without live search. */ }
}

/* ---------- Label, history and rendering ---------- */

const store = {
  get() { try { const s = JSON.parse(localStorage.getItem('basta:last')); return s && s.href.startsWith('#/') ? s : null; } catch { return null; } },
  set(v) { try { localStorage.setItem('basta:last', JSON.stringify(v)); } catch { /* private mode */ } },
};

let shownBefore = [];
function drawLabel(r) {
  const rows = [['Board', r.board?.short, r.board?.id], ['Class', r.cls?.name, r.cls?.id], ['Publisher', r.publisher?.name, r.publisher?.id], ['Subject', r.subject?.name, r.subject?.id], ['Topic', r.topic?.name]];
  const ids = rows.map((x) => x[2]);
  const current = rows.findIndex((x) => !x[1]);
  label.replaceChildren(...rows.map(([field, value], i) => h('li', { class: value ? '' : i === current ? 'empty current' : 'empty' },
    h('span', { class: 'field' }, field),
    value ? h('a', { class: `value${shownBefore[i] === value ? '' : ' fresh'}`, href: link(...ids.slice(0, i)), title: `Change ${field.toLowerCase()}` }, value)
      : h('span', { class: 'value', 'aria-label': 'not chosen yet' }))));
  shownBefore = rows.map((x) => x[1]);
}

let first = true;
function render() {
  closePlayer();
  const parts = readPath(), r = resolve(parts);
  const valid = [r.board, r.cls, r.publisher, r.subject, r.topic].filter(Boolean).length;
  if (parts.length > valid) { location.replace(link(...parts.slice(0, valid))); return; }
  const view = r.topic ? topicPage : r.subject ? topicStep : r.publisher ? subjectStep : r.cls ? publisherStep : r.board ? classStep : boardStep;
  page.replaceChildren(...view(r).filter(Boolean));
  drawLabel(r);
  document.title = [r.topic?.name, r.subject?.name, r.cls?.name, r.board?.short, 'Basta'].filter(Boolean).slice(0, 3).join(', ');
  if (r.topic) store.set({ href: location.hash, name: `${r.topic.name} (${r.cls.name} ${r.subject.name})` });
  if (!first) { page.querySelector('h1').focus({ preventScroll: true }); window.scrollTo(0, matchMedia('(max-width: 52rem)').matches ? page.offsetTop : 0); }
  first = false;
}
addEventListener('hashchange', render);
render();
