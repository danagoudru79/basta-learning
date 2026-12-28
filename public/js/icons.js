// Two families. pic() shows the 3D pictures in public/img/icons, which are rendered from
// scripts/models.js (npm run build:icons). icon() draws the small flat signs used inside
// buttons and links, where a 3D picture would be too small to read.
const c = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`;
export const ICONS = {
  play: `${c(12, 12, 9)}M10 8.200v7.600l6-3.800z`,
  openbook: 'M12 6.500C10 4.800 6.500 4 3 4v14c3.500 0 7 .8 9 2.500 2-1.700 5.500-2.500 9-2.500V4c-3.500 0-7 .8-9 2.500zM12 6.500v14',
  file: 'M6 2.500h8L19 7.500v14H6zM14 2.500v5h5M9 12.500h7M9 16.500h5',
  external: 'M14 4h6v6M20 4l-9 9M18 14v6H4V6h6',
  right: 'M9 5l7 7-7 7',
  left: 'M15 5l-7 7 7 7',
  search: `${c(10.5, 10.5, 6.5)}M15.500 15.500L21 21`,
  clock: `${c(12, 12, 9)}M12 7v5.500l3.500 2`,
  shield: 'M12 2.500l8 3v6c0 5-3.500 8.500-8 10-4.500-1.500-8-5-8-10v-6zM8.500 12l2.500 2.500 4.500-5',
};

const NS = 'http://www.w3.org/2000/svg';
export function icon(name, cls = 'icon') {
  const svg = document.createElementNS(NS, 'svg'), path = document.createElementNS(NS, 'path');
  svg.setAttribute('viewBox', '0 0 24 24'); svg.setAttribute('class', cls); svg.setAttribute('aria-hidden', 'true');
  path.setAttribute('d', ICONS[name]); svg.append(path);
  return svg;
}
export function pic(name, cls = 'pic') {
  const img = new Image(192, 192);
  img.alt = ''; img.className = cls; img.src = `img/icons/${name}.png`;
  return img;
}

// theme = the colour and background drawing used for a subject; pic = its 3D picture.
const look = (theme, name) => ({ theme, pic: name });
export const SUBJECT_LOOK = {
  'early-maths': look('maths', 'blocks'), maths: look('maths', 'calculator'),
  english: look('language', 'letters'), hindi: look('language', 'devanagari'),
  world: look('science', 'sun'), evs: look('science', 'leaf'), science: look('science', 'atom'),
  physics: look('science', 'magnet'), chemistry: look('science', 'chemistry'), biology: look('science', 'microscope'),
  social: look('social', 'globe'), 'history-civics': look('social', 'monument'), history: look('social', 'monument'),
  geography: look('social', 'map'), political: look('social', 'scales'), psychology: look('social', 'bulb'), sociology: look('social', 'people'),
  economics: look('commerce', 'chart'), commerce: look('commerce', 'briefcase'), accountancy: look('commerce', 'coins'), business: look('commerce', 'target'),
  computer: look('computing', 'monitor'),
};
export const STAGE_PIC = { 'Pre-primary': 'blocks', Primary: 'pencil', Middle: 'compass', Secondary: 'flask', 'Senior secondary (10+2)': 'cap' };
export const BOARD_PIC = { cbse: 'award', cisce: 'cap', nios: 'openbook', ib: 'globe', cambridge: 'school' };
