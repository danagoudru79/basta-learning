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
  check: `${c(12, 12, 9)}M8 12.300l2.800 2.800L16.200 9.300`,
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
  img.loading = 'lazy';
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
export const CLASS_PIC = { nursery: 'sun', lkg: 'letters', ukg: 'openbook' }; // Classes 1 to 12 use n1 to n12.
export const BOOK_PICS = ['book', 'bookblue', 'bookgreen', 'bookpurple', 'bookorange', 'bookteal'];

// Topics get the picture of what they are about; the rest use their subject's picture.
const TOPIC_PICS = {
  clock: 'time motion projectile shm kinetics', coins: 'money interest compound gst shares moneycredit inflation accounting journal journal2 partnership',
  chart: 'data stats elasticity demand nationalincome gdp lineareq2 coordinate areacurve probability bayes', compass: 'angles anglepairs triangles circlearea quadrilaterals congruence similar tangents trig invtrig symmetry pythagoras conics lines maps',
  blocks: 'counting shapes placevalue area volume surfacearea matrices permutations threed datastruct', thermometer: 'heat thermo calorimetry fluids pressure',
  battery: 'circuit ohm current12 kirchhoff electrochem heatingeffect household capacitor ac charges', magnet: 'magnets magneticeffects movingcharges magmatter emi',
  gear: 'force friction newton work simplemachines pulleys rotation industrial algorithms python java organising management', planet: 'solar gravitation moon earthlayers',
  sun: 'weather climate storms atmosphere volcano watercycle water3', leaf: 'plants photosynthesis soil recycle ecosystem ecology agriculture farmworld plantrepro pollination transpiration resources pollution crops',
  heart: 'body heart digestion respiration breathing hygiene nervous excretion senses family family3 immunity food nutrition humanrepro', dna: 'heredity dna evolution biotech biomolecules reproduction',
  microscope: 'cell tissues microbes cellresp classification phyla animals', atom: 'atoms atomstructure nuclei bonding periodic photoelectric semiconductor states', chemistry: 'reactions acids solutions redox equilibrium alcohols aldehydes amines haloalkanes hydrocarbons carbon coordination', flask: 'mixtures separation metals mole',
  bulb: 'reflection lenses eye lensformula waveoptics emwaves psychology', scales: 'constitution rights judiciary law gst equality inequalities lineareq', people: 'democracy elections parliament population sociology humangeo unity federalism', monument: 'indus buddha mughal sultanate marathas colonial mesopotamia renaissance mongols',
  globe: 'globalisation continents ww1 ww2 coldwar decolonisation french russian nazism', map: 'physicalindia landforms tectonics states minerals resourcesdev nationalismindia revolt1857', monitor: 'networks html sql binary', shield: 'cyber',
  briefcase: 'business businessforms mgmtprinciples planning retirement', pencil: 'writing letter punctuation comprehension', openbook: 'stories poetry reading', letters: 'phonics blending nouns verbs adjectives pronouns tenses voice reported agreement',
};
const PIC_OF = {}; for (const [name, list] of Object.entries(TOPIC_PICS)) for (const c of list.split(' ')) PIC_OF[c] ??= name;
export const topicPic = (topic, subjectId) => topic.concepts.map((c) => PIC_OF[c]).find(Boolean) || SUBJECT_LOOK[subjectId].pic;
export const BOARD_PIC = { cbse: 'award', cisce: 'cap', nios: 'openbook', ib: 'globe', cambridge: 'school' };
