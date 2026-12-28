// Builds the chalk-drawing backgrounds in public/img from the site's own icons.
import { writeFile } from 'node:fs/promises';
import { ICONS } from '../public/js/icons.js';

const THEMES = {
  school: ['openbook', 'pencil', 'globe', 'atom', 'setsquare', 'letters', 'flask', 'cap', 'compass', 'monument', 'leaf', 'calculator'],
  maths: ['setsquare', 'compass', 'calculator', 'ruler', 'chart', '=a² + b² = c²', '=π', '=x²', '=½ + ¼', '=∑', 'blocks', '=√16 = 4'],
  science: ['atom', 'flask', 'leaf', 'magnet', 'microscope', 'sun', '=H₂O', '=E = mc²', 'flask', '=CO₂', 'atom', 'leaf'],
  language: ['letters', 'pencil', 'openbook', 'speech', '=अ', '=क ख ग', '=A B C', '=“ ”', 'book', '=आ', 'pencil', '=?'],
  social: ['globe', 'monument', 'map', 'scales', 'people', 'school', '=1947', 'mind', 'monument', 'globe', 'map', 'scales'],
  commerce: ['coins', 'chart', 'briefcase', '=₹', '=%', 'calculator', 'chart', '=₹', 'file', 'coins', 'briefcase', '=+'],
  computing: ['monitor', '=0101', '={ }', 'monitor', '=<html>', 'puzzle', 'file', '=if…', '=1010', 'monitor', '=print( )', 'puzzle'],
};
// Hand-placed so the tile looks scattered but nothing touches: x, y, size, turn.
const SPOTS = [[70, 62, 74, -12], [215, 70, 62, 14], [360, 58, 78, 6], [520, 72, 66, -10], [142, 170, 66, 10], [292, 172, 74, -8], [446, 168, 62, 16], [590, 176, 70, -6], [66, 282, 66, 8], [220, 284, 70, -14], [370, 280, 66, 10], [522, 286, 74, 12]];

for (const [name, motifs] of Object.entries(THEMES)) {
  const art = motifs.map((m, i) => {
    const [x, y, size, turn] = SPOTS[i], k = size / 24;
    return m[0] === '='
      ? `<text x="${x}" y="${y}" transform="rotate(${turn} ${x} ${y})" font-size="${m.length > 6 ? 27 : 44}">${m.slice(1).replace(/&/g, '&amp;').replace(/</g, '&lt;')}</text>`
      : `<path transform="translate(${x} ${y}) rotate(${turn}) scale(${k.toFixed(2)}) translate(-12 -12)" d="${ICONS[m]}"/>`;
  }).join('');
  await writeFile(new URL(`../public/img/${name}.svg`, import.meta.url),
    `<svg xmlns="http://www.w3.org/2000/svg" width="660" height="350" viewBox="0 0 660 350"><g fill="none" stroke="#fff" stroke-width=".75" stroke-linecap="round" stroke-linejoin="round" opacity=".34">${art.replace(/<text/g, '<text fill="#fff" stroke="none" text-anchor="middle" dominant-baseline="middle" font-family="Nirmala UI, Noto Sans, Segoe UI, sans-serif"')}</g></svg>\n`);
}
console.log(`${Object.keys(THEMES).length} backgrounds written to public/img`);
