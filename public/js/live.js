// The latest link check. scripts/update-links.js rewrites data/live.json every week, so
// links are replaced or hidden without anyone editing the site's code.
// The second address lets copies of the site hosted elsewhere pick up the same file.
const SOURCES = ['data/live.json', 'https://danagoudru79.github.io/basta-learning/data/live.json'];
const KEY = 'basta:live';
const EMPTY = { checked: '', date: '', videos: 0, links: 0, unconfirmed: 0, gone: [], goneVideos: [], moved: {} };

/** Keep only what has the right shape. A replacement must stay on the same website. */
export function clean(raw) {
  const list = (v) => (Array.isArray(v) ? v.filter((x) => typeof x === 'string') : []);
  const count = (v) => (Number.isInteger(v) && v >= 0 ? v : 0);
  if (!raw || !/^\d{4}-\d\d-\d\d$/.test(raw.checked)) return null;
  const moved = Object.fromEntries(Object.entries(raw.moved || {}).filter(([from, to]) => {
    try { return new URL(to).protocol === 'https:' && new URL(from).host === new URL(to).host; } catch { return false; }
  }));
  return { checked: raw.checked, date: String(raw.date || raw.checked), videos: count(raw.videos), links: count(raw.links), unconfirmed: count(raw.unconfirmed), gone: list(raw.gone), goneVideos: list(raw.goneVideos), moved };
}

const YEAR = /(?<!\d)(20\d\d)[-_](\d\d)(?!\d)/;
const schoolYear = (url) => { const m = url.match(YEAR); return m && `${m[1]}-${m[2]}`; };
/** Drop links that no longer exist, and swap in newer editions along with the year in their text. */
export function refresh(list, live) {
  return list.filter((r) => live.moved[r.url] || !live.gone.includes(r.url)).map((r) => {
    const url = live.moved[r.url];
    if (!url) return r;
    const was = schoolYear(r.url), now = schoolYear(url);
    const text = (s) => (s && was && now ? s.replaceAll(was, now) : s);
    return { ...r, url, title: text(r.title), note: text(r.note) };
  });
}

export let live = EMPTY;
const take = (raw) => { const next = clean(raw); if (!next || next.checked <= live.checked) return false; live = next; return true; };

/** Use the copy saved on this device at once, then look for a newer one. */
export async function loadLiveLinks(onNews) {
  try { take(JSON.parse(localStorage.getItem(KEY))); } catch { /* nothing saved yet */ }
  await Promise.all(SOURCES.map(async (url) => {
    try {
      const res = await fetch(url, { cache: 'no-cache', credentials: 'omit', referrerPolicy: 'no-referrer', signal: AbortSignal.timeout(8000) });
      if (!res.ok || !take(await res.json())) return;
      try { localStorage.setItem(KEY, JSON.stringify(live)); } catch { /* private mode */ }
      onNews();
    } catch { /* offline: the links built into the site still work */ }
  }));
}
