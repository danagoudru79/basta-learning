// Opens every distinct reading, practice, board and publisher link and reports the
// ones that fail. Run with: node --use-system-ca scripts/check-links.js [part/parts]
// Example: "1/3" checks the first third, so parts can run side by side.
import { BOARDS, CLASSES, getPublishers, getSubjects, getTopics } from '../public/data/catalogue.js';
import { getResources } from '../public/data/resources.js';

const urls = new Set();
for (const board of BOARDS) {
  urls.add(board.url);
  for (const cls of CLASSES) for (const publisher of getPublishers(board, cls)) {
    if (publisher.url) urls.add(publisher.url);
    for (const subject of getSubjects(board, cls, publisher)) for (const topic of getTopics(board, cls, subject.id)) {
      const { read, practise } = getResources({ board, cls, publisher, subject, topic });
      // Search pages differ only by the search word; they are not checked one by one.
      for (const r of [...read, ...practise]) if (!/search/.test(r.url)) urls.add(r.url);
    }
  }
}
const [part, parts] = (process.argv[2] || '1/1').split('/').map(Number);
const byHost = {};
[...urls].sort().filter((_, i) => i % parts === part - 1).forEach((u) => (byHost[new URL(u).host] ??= []).push(u));
const failed = []; let count = 0;
async function check(url) {
  let why;
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const res = await fetch(url, { headers: { range: 'bytes=0-0', 'user-agent': 'Mozilla/5.0 link check' }, signal: AbortSignal.timeout(12000) });
      await res.body?.cancel();
      if (res.ok) return;
      why = `HTTP ${res.status}`;
      if (res.status === 404) break;
    } catch (e) { why = e.cause?.code || e.name; }
  }
  failed.push(`${why}  ${url}`);
}
// One or two requests at a time per site, however many sites run together.
await Promise.all(Object.values(byHost).map((list) => Promise.all([0, 1].map(async () => { while (list.length) { count++; await check(list.shift()); } }))));
console.log(`part ${part}/${parts}: ${count} links checked, ${failed.length} need a look`);
failed.sort().forEach((f) => console.log('  ' + f));
