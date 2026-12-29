// Checks every link and video, looks for the next school year's CBSE papers and syllabuses,
// and writes what it finds to public/data/live.json, which the site reads.
// GitHub runs this every week (.github/workflows/update-links.yml). By hand: npm run update:links
import { readFile, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { allLinks, checkAll, checkLink } from './links.js';
import { VIDEOS } from '../public/data/videos.js';
import { CHANNELS } from '../public/data/channels.js';

const FILE = new URL('../public/data/live.json', import.meta.url);

/** The address the same CBSE document would have `n` school years later, or null. */
export function laterEdition(url, n) {
  if (!url.startsWith('https://cbseacademic.nic.in/')) return null;
  const two = (y) => String(y % 100).padStart(2, '0');
  const next = url
    .replace(/(20\d\d)([-_])(\d\d)(?!\d)/g, (_, y, sep, z) => `${+y + n}${sep}${two(+z + n)}`)
    .replace(/CurriculumMain(\d\d)/, (_, y) => `CurriculumMain${two(+y + n)}`)
    .replace(/curriculum_(20\d\d)\./, (_, y) => `curriculum_${+y + n}.`);
  return next === url ? null : next;
}
const partner = (url) => (url.endsWith('-SQP.pdf') ? url.replace('-SQP.pdf', '-MS.pdf') : url.endsWith('-MS.pdf') ? url.replace('-MS.pdf', '-SQP.pdf') : null);

/** Find newer editions. A paper moves only together with its marking scheme. */
export async function findMoved(urls, before, fetchImpl = fetch) {
  const moved = {}, seen = new Map();
  const works = (u) => { if (!seen.has(u)) seen.set(u, checkLink(u, fetchImpl).then((r) => r.state)); return seen.get(u); };
  const queue = urls.filter((u) => laterEdition(u, 1));
  await Promise.all([0, 1].map(async () => {
    while (queue.length) {
      const url = queue.shift();
      for (const n of [3, 2, 1]) {
        const next = laterEdition(url, n), pair = partner(next);
        const states = [await works(next), pair ? await works(pair) : 'ok'];
        // Keep an edition found earlier if the site is merely not answering today.
        if (states.every((s) => s === 'ok') || (before[url] === next && !states.includes('gone'))) { moved[url] = next; break; }
      }
    }
  }));
  return moved;
}

/** Which links to hide. Only a clear "does not exist" counts, never a slow or blocked site. */
export function findGone(results, before = []) {
  const hosts = {};
  for (const [url, r] of results) { const h = (hosts[new URL(url).host] ??= { all: 0, gone: 0 }); h.all++; if (r.state === 'gone') h.gone++; }
  return [...results].filter(([url, r]) => {
    const h = hosts[new URL(url).host];
    // Many missing pages at once means the site is being rebuilt or is refusing us; wait for a person.
    const trouble = h.gone > 5 && h.gone > h.all / 10;
    return (r.state === 'gone' && !trouble) || (r.state !== 'ok' && before.includes(url));
  }).map(([url]) => url).sort();
}

export async function checkVideos(ids, before = [], fetchImpl = fetch) {
  const allowed = new Set(CHANNELS.map((c) => c.name)), gone = [], queue = [...ids]; let unknown = 0;
  await Promise.all(Array.from({ length: 6 }, async () => {
    while (queue.length) {
      const id = queue.shift();
      try {
        const res = await fetchImpl(`https://www.youtube.com/oembed?format=json&url=${encodeURIComponent(`https://www.youtube.com/watch?v=${id}`)}`, { signal: AbortSignal.timeout(12000) });
        // 400 and 404: removed. 401 and 403: private, or may no longer be shown on other sites.
        if ([400, 401, 403, 404].includes(res.status)) gone.push(id);
        else if (!res.ok) throw new Error(`HTTP ${res.status}`);
        else if (!allowed.has((await res.json()).author_name)) gone.push(id);
      } catch { unknown++; if (before.includes(id)) gone.push(id); }
    }
  }));
  // YouTube refusing everything is not the same as every video being deleted.
  return gone.length > ids.length / 10 ? { gone: before, unknown: ids.length } : { gone: gone.sort(), unknown };
}

async function main() {
  const before = JSON.parse(await readFile(FILE, 'utf8')), ids = [...new Set(Object.values(VIDEOS).flat())], urls = allLinks();
  const [results, videos] = await Promise.all([checkAll(urls), checkVideos(ids, before.goneVideos)]);
  const moved = await findMoved(urls, before.moved), gone = findGone(results, before.gone);
  const ok = [...results.values()].filter((r) => r.state === 'ok').length, unconfirmed = urls.length - ok;
  console.log(`${urls.length} links: ${ok} work, ${gone.length} gone, ${Object.keys(moved).length} have a newer edition. ${ids.length} videos: ${videos.gone.length} gone, ${videos.unknown} not confirmed.`);
  for (const [url, r] of results) if (r.state !== 'ok') console.log(`  ${r.why}  ${url}`);
  for (const [a, b] of Object.entries(moved)) console.log(`  newer  ${a} -> ${b}`);
  videos.gone.forEach((id) => console.log(`  video gone  ${id}`));
  // From some networks the Indian sites do not answer. A poor view must not replace a good one.
  if (ok < urls.length / 2 || videos.unknown > ids.length / 2) { console.log('Too little could be confirmed from here, so live.json was left alone.'); return; }
  const now = new Date(), opts = { timeZone: 'Asia/Kolkata' };
  const data = { checked: now.toLocaleDateString('en-CA', opts), date: now.toLocaleDateString('en-GB', { ...opts, day: 'numeric', month: 'long', year: 'numeric' }), videos: ids.length - videos.unknown, links: urls.length, unconfirmed, gone, goneVideos: videos.gone, moved };
  await writeFile(FILE, JSON.stringify(data, null, 1) + '\n');
  console.log('live.json written');
}
if (import.meta.url === pathToFileURL(process.argv[1] || '').href) await main();
