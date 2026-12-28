// Compares every NCERT chapter title in syllabus.js with the contents page of the
// real book. Needs `pdftotext` (ships with Git for Windows). Usage:
//   node scripts/check-chapters.js <empty temp folder> [class number or book code ...]
import { execFileSync } from 'node:child_process';
import { writeFile } from 'node:fs/promises';
import path from 'node:path';
import { getBoard, getClass, getTopics, getPublishers, getSubjects } from '../public/data/catalogue.js';

const [dir, ...args] = process.argv.slice(2);
const only = args.filter((a) => /^\d+$/.test(a)), codes = args.filter((a) => !/^\d+$/.test(a));
const cbse = getBoard('cbse'), books = {};
for (const id of only.length ? only : Array.from({ length: 12 }, (_, i) => String(i + 1))) {
  const cls = getClass(id), ncert = getPublishers(cbse, cls)[0];
  for (const s of getSubjects(cbse, cls, ncert)) for (const t of getTopics(cbse, cls, s.id)) if (t.chapter) (books[t.chapter.book] ??= []).push(t.name);
}
const squash = (s) => s.toLowerCase().replace(/&/g, 'and').replace(/\([^)]*\)/g, '').replace(/[^a-z0-9]/g, '');
const queue = Object.entries(books).filter(([code]) => !codes.length || codes.includes(code)); let bad = 0, unread = 0;
const total = queue.length;
await Promise.all(Array.from({ length: 4 }, async () => {
  while (queue.length) {
    const [code, names] = queue.shift();
    try {
      const res = await fetch(`https://ncert.nic.in/textbook/pdf/${code}ps.pdf`, { signal: AbortSignal.timeout(25000) });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const pdf = path.join(dir, `${code}.pdf`);
      await writeFile(pdf, Buffer.from(await res.arrayBuffer()));
      const text = squash(execFileSync('pdftotext', [pdf, '-'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }));
      names.forEach((n, i) => {
        const at = text.indexOf(squash(n));
        if (at < 0) { bad++; console.log(`${code} ch ${i + 1}: not found: ${n}`); }
      });
    } catch (e) { unread++; console.log(`${code}: could not read (${e.cause?.code || e.message.split('\n')[0]})`); }
  }
}));
console.log(`${total} books, ${bad} title(s) not found, ${unread} book(s) unreadable`);
