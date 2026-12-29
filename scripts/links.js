// Shared by check-links.js and update-links.js: which links the site has, and does one work?
import { BOARDS, CLASSES, getPublishers, getSubjects, getTopics } from '../public/data/catalogue.js';
import { getResources } from '../public/data/resources.js';
import { getOfficialAnswers } from '../public/data/official-answers.js';
import { FREE_SITES } from '../public/data/sources.js';

/** Every distinct reading, practice, answer, board and publisher link. */
export function allLinks() {
  const urls = new Set(FREE_SITES.map((s) => s[1]));
  for (const board of BOARDS) {
    urls.add(board.url);
    for (const cls of CLASSES) for (const publisher of getPublishers(board, cls)) {
      if (publisher.url) urls.add(publisher.url);
      for (const subject of getSubjects(board, cls, publisher)) for (const topic of getTopics(board, cls, subject.id)) {
        const { read, practise } = getResources({ board, cls, publisher, subject, topic });
        // Search pages differ only by the search word; they are not checked one by one.
        for (const r of [...read, ...practise, ...getOfficialAnswers({ board, cls, subject, topic })]) if (!/search/.test(r.url)) urls.add(r.url);
      }
    }
  }
  return [...urls].sort();
}

/** state: "ok", "gone" (the site says the page does not exist) or "unknown" (blocked, slow or odd). */
export async function checkLink(url, fetchImpl = fetch) {
  let why = '';
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const res = await fetchImpl(url, { headers: { range: 'bytes=0-0', 'user-agent': 'Mozilla/5.0 link check' }, signal: AbortSignal.timeout(12000) });
      await res.body?.cancel();
      // NCERT sometimes answers with its home page instead of the file.
      const wrong = /\.pdf$/.test(url) && !/pdf|octet/.test(res.headers.get('content-type') || '');
      if (res.ok && !wrong) return { state: 'ok' };
      why = res.ok ? 'not a PDF' : `HTTP ${res.status}`;
      if (res.status === 404 || res.status === 410) return { state: 'gone', why };
    } catch (e) { why = e.cause?.code || e.name; }
  }
  return { state: 'unknown', why };
}

/** Two requests at a time per site. NCERT slows down visitors who ask for hundreds of
 *  files quickly, so it gets one at a time with a pause. */
export async function checkAll(urls, fetchImpl = fetch, pause = 400) {
  const byHost = {}, results = new Map();
  for (const u of urls) (byHost[new URL(u).host] ??= []).push(u);
  await Promise.all(Object.entries(byHost).map(([host, list]) => {
    const gentle = host === 'ncert.nic.in'; let silent = 0;
    return Promise.all((gentle ? [0] : [0, 1]).map(async () => {
      while (list.length) {
        const url = list.shift();
        // A site that has not answered 8 times in a row is down or blocking us: stop knocking.
        if (silent >= 8) { results.set(url, { state: 'unknown', why: 'site not answering' }); continue; }
        const r = await checkLink(url, fetchImpl);
        silent = r.state === 'unknown' && !/^HTTP|PDF/.test(r.why) ? silent + 1 : 0;
        results.set(url, r);
        if (gentle) await new Promise((done) => setTimeout(done, pause));
      }
    }));
  }));
  return results;
}
