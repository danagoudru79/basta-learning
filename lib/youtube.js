// Live YouTube search, limited to approved channels, with strict SafeSearch.
import { CHANNELS } from '../public/data/channels.js';
import { searchWords } from '../public/data/catalogue.js';

const DAY = 86400000;
const KEEP = 14 * DAY;       // YouTube's terms allow storing results for at most 30 days.
const DAILY_LIMIT = 90;      // A search costs 100 of the 10,000 free daily units.
const approved = new Map(CHANNELS.map((c) => [c.id, c]));
const spent = { day: '', count: 0 };
const pending = new Map();   // Two pupils opening the same topic share one search.
let saving = Promise.resolve();

export function buildQuery({ cls, subject, topic }) {
  const words = searchWords(topic, cls);
  if (cls.level <= 2) return `${words} for kids ${subject.name} Khan Academy`;
  if (['maths', 'science', 'physics', 'chemistry', 'biology'].includes(subject.id)) return `${words} class ${cls.id} ${subject.name} Khan Academy India`;
  return `${words} class ${cls.id} ${subject.name} NCERT`;
}

const decode = (s) => s.replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');

async function search(query, { key, fetchImpl, store }) {
  const now = Date.now(), today = new Date(now).toISOString().slice(0, 10);
  const saved = await store.load();
  if (saved[query] && now - saved[query].at < KEEP) return saved[query].videos;

  if (spent.day !== today) { spent.day = today; spent.count = 0; }
  if (spent.count >= DAILY_LIMIT) throw new Error('daily search limit reached');
  spent.count++;

  const params = new URLSearchParams({ part: 'snippet', type: 'video', maxResults: '50', safeSearch: 'strict', videoEmbeddable: 'true', regionCode: 'IN', q: query, key });
  const res = await fetchImpl(`https://www.googleapis.com/youtube/v3/search?${params}`, { signal: AbortSignal.timeout(10000) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);   // Never log the URL: it contains the key.
  const videos = ((await res.json()).items || [])
    .filter((i) => approved.has(i.snippet.channelId) && /^[\w-]{11}$/.test(i.id.videoId))
    .slice(0, 8)
    .map((i) => ({ id: i.id.videoId, title: decode(i.snippet.title), channel: approved.get(i.snippet.channelId).name }));

  saving = saving.catch(() => {}).then(async () => {
    const latest = await store.load();
    for (const k of Object.keys(latest)) if (now - latest[k].at >= KEEP) delete latest[k];
    latest[query] = { at: now, videos };
    await store.save(latest);
  });
  await saving.catch((e) => console.error('Could not save video cache:', e.message));
  return videos;
}

export function searchVideos(found, deps) {
  const query = buildQuery(found);
  if (!pending.has(query)) pending.set(query, search(query, deps).finally(() => pending.delete(query)));
  return pending.get(query);
}
