// One icon family, drawn on a 24 x 24 grid as single outlines. The background
// artwork in public/img is built from the same shapes (npm run build:art).
const c = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`;

export const ICONS = {
  book: 'M5 4.500A2.500 2.500 0 0 1 7.500 2H19v17H7.500A2.500 2.500 0 0 0 5 21.500zM5 21.500A2.500 2.500 0 0 0 7.500 22H19v-3M9 7h6M9 10.500h4',
  openbook: 'M12 6.500C10 4.800 6.500 4 3 4v14c3.500 0 7 .8 9 2.500 2-1.700 5.500-2.500 9-2.500V4c-3.500 0-7 .8-9 2.500zM12 6.500v14',
  calculator: 'M6 2.500h12a1.500 1.500 0 0 1 1.500 1.500v16a1.500 1.500 0 0 1-1.500 1.500H6A1.500 1.500 0 0 1 4.500 20V4A1.500 1.500 0 0 1 6 2.500zM8 6h8v3.500H8zM8.500 13.500h.01M12 13.500h.01M15.500 13.500h.01M8.500 17.500h.01M12 17.500h.01M15.500 17.500h.01',
  setsquare: 'M4 20V4l16 16zM8 16v-3.500l3.500 3.500zM4 8.500h1.800M4 12h1.800',
  ruler: 'M3 16.500L16.500 3 21 7.500 7.500 21zM6.500 13l2 2M9.500 10l2.500 2.500M12.500 7l2 2',
  compass: `${c(12, 5, 2)}M11 6.800L6 21M13 6.800L18 21M7.800 16c2.600 1.600 5.800 1.600 8.400 0`,
  flask: 'M9 2.500h6M10 2.500V9L4.500 18.500A2 2 0 0 0 6.300 21.500h11.400a2 2 0 0 0 1.800-3L14 9V2.500M7.200 14.500h9.600',
  atom: `${c(12, 12, 1.2)}M12 7.500c5.500 0 10 2 10 4.500s-4.500 4.500-10 4.500-10-2-10-4.500 4.500-4.500 10-4.500M8.100 9.750C10.850 5 14.850 2.100 17 3.340s1.650 6.160-1.100 10.910S9.150 21.900 7 20.660s-1.650-6.160 1.100-10.910M15.900 9.750C13.150 5 9.150 2.100 7 3.340S5.350 9.500 8.100 14.250 14.850 21.900 17 20.660s1.650-6.160-1.100-10.910`,
  magnet: 'M4 3h5v9a3 3 0 0 0 6 0V3h5v9a8 8 0 0 1-16 0zM4 7.500h5M15 7.500h5',
  leaf: 'M4 20C3 9 9 3.500 21 3c.5 12-5 18-14 17M4 21c2-6 6-9.500 11-12',
  microscope: 'M10 3l4 1.500-3.500 9-4-1.500zM12.500 8.500A6.500 6.500 0 0 1 14 21M4 21h16M5 16.500h7',
  globe: `${c(12, 12, 9)}M3 12h18M12 3c3 2.500 4 5.500 4 9s-1 6.500-4 9c-3-2.500-4-5.500-4-9s1-6.500 4-9`,
  map: 'M3 5.500l6-2.500 6 2.500 6-2.500v15.500L15 21l-6-2.500L3 21zM9 3v15.500M15 5.500V21',
  monument: 'M4 21h16M5.500 21V9M18.500 21V9M4 9h16M6 6h12v3H6zM8 3.500h8V6H8zM9 21v-6a3 3 0 0 1 6 0v6',
  scales: 'M12 3v18M7 21h10M4 6.500h16M4 6.500L1.500 13a3 3 0 0 0 5.500 0zM20 6.500L17.500 13a3 3 0 0 0 5.500 0z',
  letters: 'M2.500 18L7 6l4.500 12M4 14h6M14 9.500c4-2 7-.5 7 2.500v6M21 13c-4 0-7.500.5-7.500 3s4.500 3 7.500 0',
  pencil: 'M4 20l1-5L16.500 3.500l4 4L9 19zM14 6l4 4',
  speech: 'M4 4h16a1.500 1.500 0 0 1 1.500 1.500v10A1.500 1.500 0 0 1 20 17h-8l-5 4v-4H4a1.500 1.500 0 0 1-1.500-1.500v-10A1.500 1.500 0 0 1 4 4zM7 8.500h10M7 12.500h6',
  coins: `${c(9, 9, 6)}M15.500 9.200A6 6 0 1 1 9.200 15.500M7 7h4M7 9h4M7 7c4 0 4 3.500 0 3.500L10 12.500`,
  briefcase: 'M4 7.500h16A1.500 1.500 0 0 1 21.500 9v10a1.500 1.500 0 0 1-1.500 1.500H4A1.500 1.500 0 0 1 2.500 19V9A1.500 1.500 0 0 1 4 7.500zM8.500 7.500V4h7v3.500M2.500 13h19M12 12v2.500',
  chart: 'M3 3v18h18M7.500 17v-5M12 17V7M16.500 17v-7.500',
  monitor: 'M4 4h16a1.500 1.500 0 0 1 1.500 1.500v10A1.500 1.500 0 0 1 20 17H4a1.500 1.500 0 0 1-1.500-1.500v-10A1.500 1.500 0 0 1 4 4zM8 21h8M12 17v4M9 8l-2 2.500L9 13M15 8l2 2.500-2 2.500',
  people: `${c(9, 8, 3.5)}M2.500 20.500a6.500 6.500 0 0 1 13 0M16 4.800a3.500 3.500 0 0 1 0 6.400M18 14.500a6.500 6.500 0 0 1 3.500 6`,
  mind: 'M9 21v-3H6.500A1.500 1.500 0 0 1 5 16.500V14l-2-1 2-3.500C5 5.500 8 3 12 3a8 8 0 0 1 8 8c0 3-1.500 5-3.500 6.500V21M10 9.500a2 2 0 1 1 2.500 2L12 13M12 15.500h.01',
  sun: `${c(12, 12, 4)}M12 2v2.500M12 19.500V22M2 12h2.500M19.500 12H22M4.900 4.900l1.800 1.800M17.300 17.300l1.800 1.800M4.900 19.100l1.800-1.800M17.300 6.700l1.800-1.800`,
  blocks: `M3 13h8v8H3zM13 13h8v8h-8zM7 3h10v7H7z`,
  cap: 'M12 4L1.500 9.500 12 15l10.500-5.500zM6 12v5c3 2.500 9 2.500 12 0v-5M22.500 9.500V16',
  award: `${c(12, 9, 6)}M8.500 14L7 22l5-2.500L17 22l-1.500-8M12 6.500l.9 1.700 1.900.3-1.400 1.300.3 1.900-1.700-.9-1.700.9.3-1.900L9.200 8.500l1.900-.3z`,
  school: 'M3 21h18M5 21V10l7-5 7 5v11M10 21v-5h4v5M12 5V2h4v2h-4M8.500 12.500h.01M12 12.500h.01M15.500 12.500h.01',
  play: `${c(12, 12, 9)}M10 8.200v7.600l6-3.800z`,
  puzzle: 'M4 7h4.500a2.500 2.500 0 1 1 5 0H18v4.500a2.500 2.500 0 1 1 0 5V21H4v-4.500a2.500 2.500 0 1 0 0-5z',
  file: 'M6 2.500h8L19 7.500v14H6zM14 2.500v5h5M9 12.500h7M9 16.500h5',
  external: 'M14 4h6v6M20 4l-9 9M18 14v6H4V6h6',
  right: 'M9 5l7 7-7 7', left: 'M15 5l-7 7 7 7', close: 'M5 5l14 14M19 5L5 19',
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

// theme = the colour and background picture used for a subject.
const look = (theme, name) => ({ theme, icon: name });
export const SUBJECT_LOOK = {
  'early-maths': look('maths', 'blocks'), maths: look('maths', 'calculator'),
  english: look('language', 'letters'), hindi: look('language', 'speech'),
  world: look('science', 'sun'), evs: look('science', 'leaf'), science: look('science', 'flask'),
  physics: look('science', 'magnet'), chemistry: look('science', 'flask'), biology: look('science', 'microscope'),
  social: look('social', 'globe'), 'history-civics': look('social', 'monument'), history: look('social', 'monument'),
  geography: look('social', 'map'), political: look('social', 'scales'), psychology: look('social', 'mind'), sociology: look('social', 'people'),
  economics: look('commerce', 'chart'), commerce: look('commerce', 'briefcase'), accountancy: look('commerce', 'coins'), business: look('commerce', 'briefcase'),
  computer: look('computing', 'monitor'),
};
export const STAGE_ICON = { 'Pre-primary': 'blocks', Primary: 'pencil', Middle: 'compass', Secondary: 'flask', 'Senior secondary (10+2)': 'cap' };
