// Opens every distinct link and reports the ones that fail. Changes nothing.
// Run with: node --use-system-ca scripts/check-links.js [part/parts] [site]
// "1/3" checks the first third, so parts can run side by side.
// A site limits the check ("1/1 ncert.nic.in") or is left out ("1/1 -ncert.nic.in").
import { allLinks, checkAll } from './links.js';

const [part, parts] = (process.argv[2] || '1/1').split('/').map(Number), site = process.argv[3] || '';
const wanted = (u) => !site || (site[0] === '-' ? !u.includes(site.slice(1)) : u.includes(site));
const results = await checkAll(allLinks().filter(wanted).filter((_, i) => i % parts === part - 1));
const failed = [...results].filter(([, r]) => r.state !== 'ok');
console.log(`part ${part}/${parts}: ${results.size} links checked, ${failed.length} need a look`);
failed.map(([url, r]) => `  ${r.why}  ${url}`).sort().forEach((line) => console.log(line));
