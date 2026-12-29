// Official solved material: NCERT Exemplar chapters and answer keys, textbook answers,
// and CBSE sample papers with marking schemes. We link to it and never copy it.
const EX = 'https://ncert.nic.in/pdf/publication/exemplarproblem/';
// class > subject: [folder, file prefix, [answer files], { chapter: 'concepts it covers' }]
const EXEMPLAR = {
  6: {
    maths: ['classVI/Mathematics', 'feep1', ['an'], { 1: 'placevalue factors', 2: 'angles shapes', 3: 'integers', 4: 'fractions equivfractions decimals', 5: 'data', 6: 'perimeter area', 7: 'algebra', 8: 'ratio', 9: 'symmetry' }],
    science: ['classVI/science', 'feep2', ['an'], { 2: 'food nutrition', 5: 'separation', 6: 'reactions', 7: 'plants', 9: 'animals', 10: 'measurecurve', 11: 'reflection', 12: 'circuit', 13: 'magnets', 14: 'watercycle', 15: 'atmosphere' }],
  },
  7: {
    maths: ['classVII/Mathematics', 'gemp1', ['a1'], { 1: 'integers', 2: 'fractionops decimals', 3: 'data', 4: 'lineareq', 5: 'anglepairs', 6: 'triangles congruence pythagoras', 7: 'ratio percentage interest', 9: 'perimeter area circlearea', 10: 'algebra', 11: 'exponents', 12: 'symmetry' }],
    science: ['classVII/Science', 'geep1', ['an'], { 1: 'photosynthesis', 2: 'digestion', 4: 'heat', 5: 'acids', 6: 'reactions', 7: 'weather climate', 8: 'storms', 9: 'soil', 10: 'respiration', 11: 'heart excretion', 12: 'plantrepro', 13: 'motion', 14: 'circuit', 15: 'reflection' }],
  },
  8: {
    maths: ['classVIII/mathematics', 'heep2', ['an'], { 2: 'stats probability', 3: 'squares cubes', 4: 'lineareq', 5: 'quadrilaterals', 7: 'algebra', 8: 'exponents', 9: 'percentage interest compound', 10: 'ratio', 11: 'area volume', 13: 'factors2' }],
    science: ['classVIII/science', 'heep1', ['an'], { 2: 'microbes', 4: 'metals', 8: 'cell', 9: 'reproduction', 11: 'force pressure', 12: 'friction', 13: 'sound', 16: 'reflection lenses', 17: 'solar moon', 18: 'pollution' }],
  },
  9: {
    maths: ['classIX/mathematics', 'ieep2', ['an'], { 1: 'realnum', 2: 'polynomials algebra', 3: 'coordinate', 4: 'lineareq2', 6: 'anglepairs', 7: 'congruence', 8: 'quadrilaterals', 12: 'area', 13: 'surfacearea', 14: 'stats probability' }],
    science: ['classIX/science', 'ieep1', ['an'], { 2: 'mixtures separation', 3: 'atoms', 4: 'atomstructure', 5: 'cell', 6: 'tissues', 7: 'classification', 8: 'motion', 9: 'newton', 10: 'gravitation', 11: 'work', 12: 'sound', 13: 'immunity', 14: 'soil atmosphere' }],
  },
  10: {
    maths: ['classX/mathematics', 'jeep2', ['an'], { 1: 'realnum', 2: 'polynomials', 3: 'lineareq2', 4: 'quadratic', 5: 'ap', 6: 'similar', 7: 'coordinate', 8: 'trig', 9: 'tangents', 11: 'circlearea', 12: 'surfacearea volume', 13: 'stats probability' }],
    science: ['classX/science', 'jeep1', ['an'], { 1: 'reactions', 2: 'acids', 3: 'metals', 4: 'carbon', 5: 'periodic', 6: 'digestion respiration photosynthesis heart', 7: 'nervous', 8: 'reproduction humanrepro', 9: 'heredity evolution', 10: 'reflection lenses', 11: 'eye', 12: 'ohm', 13: 'magneticeffects', 15: 'ecosystem' }],
  },
  11: {
    maths: ['classXI/mathematics', 'keep2', ['17'], { 1: 'sets', 2: 'functions', 3: 'trig', 5: 'complex', 6: 'inequalities', 7: 'permutations', 8: 'binomial', 9: 'gp ap', 10: 'lines', 11: 'conics', 12: 'threed', 13: 'limits derivatives', 15: 'stats', 16: 'probability' }],
    physics: ['classXI/physics', 'keep3', ['16'], { 2: 'units', 3: 'motion', 4: 'projectile', 5: 'newton', 6: 'work', 7: 'rotation', 8: 'gravitation', 10: 'fluids', 11: 'heat', 12: 'thermo', 14: 'shm' }],
    biology: ['classXI/biology', 'keep4', ['23', '24'], { 2: 'classification', 4: 'phyla', 6: 'tissues', 8: 'cell', 9: 'biomolecules', 13: 'photosynthesis', 14: 'cellresp', 17: 'breathing', 18: 'heart', 19: 'excretion', 21: 'nervous' }],
    chemistry: ['classXI/chemistry', 'keep5', [], { 1: 'mole', 2: 'atomstructure', 3: 'periodic', 4: 'bonding', 6: 'thermo', 7: 'equilibrium', 8: 'redox', 12: 'carbon', 13: 'hydrocarbons' }],
  },
  12: {
    maths: ['classXII/mathematics', 'leep2', ['16'], { 1: 'functions', 2: 'invtrig', 3: 'matrices', 4: 'determinants', 5: 'continuity', 6: 'appderiv', 7: 'integrals', 8: 'areacurve', 9: 'diffeq', 10: 'vectors', 11: 'threed', 12: 'inequalities', 13: 'bayes' }],
    physics: ['classXII/physics', 'leep1', ['17'], { 1: 'charges', 2: 'capacitor', 3: 'current12 kirchhoff', 4: 'movingcharges', 5: 'magmatter', 6: 'emi', 7: 'ac', 8: 'emwaves', 9: 'lensformula', 10: 'waveoptics', 11: 'photoelectric', 12: 'atomstructure', 13: 'nuclei', 14: 'semiconductor' }],
    biology: ['classXII/biology', 'leep4', ['17', '18'], { 2: 'plantrepro', 3: 'humanrepro', 5: 'heredity', 6: 'dna', 7: 'evolution', 8: 'immunity', 10: 'microbes', 11: 'biotech', 13: 'ecology', 14: 'ecosystem' }],
    chemistry: ['classXII/chemistry', 'leep5', [], { 2: 'solutions', 3: 'electrochem', 4: 'kinetics', 9: 'coordination', 10: 'haloalkanes', 11: 'alcohols', 12: 'aldehydes', 13: 'amines', 14: 'biomolecules' }],
  },
};
// Textbooks whose answers NCERT publishes as a separate file.
const BOOK_ANSWERS = ['jemh1', 'jesc1', 'kech1', 'kech2', 'kemh1', 'keph1', 'keph2', 'lech1', 'lech2', 'lemh1', 'lemh2', 'leph1', 'leph2'];

const SQP = 'https://cbseacademic.nic.in/web_material/SQP/';
const PAPERS = {
  10: { folder: 'ClassX_2026_27/', maths: 'MathsStandard', science: 'Science', social: 'SocialScience', english: 'EnglishL', hindi: 'HindiCourseA', computer: 'ComputerApplication' },
  12: { folder: 'ClassXII_2026_27/', maths: 'Maths', physics: 'Physics', chemistry: 'Chemistry', biology: 'Biology', accountancy: 'Accountancy', business: 'BusinessStudies', economics: 'Economics', history: 'History', geography: 'Geography', political: 'PolSci', computer: 'ComputerScience', psychology: 'Psychology', sociology: 'Sociology', english: 'EnglishCore', hindi: 'HindiCore' },
};

export function getOfficialAnswers({ board, cls, subject, topic }) {
  const out = [], byClass = EXEMPLAR[cls.level] || {};
  const book = topic.chapter?.book;
  if (BOOK_ANSWERS.includes(book)) out.push({ title: 'Answers to the NCERT textbook exercises', note: 'NCERT’s own answers to the numbered exercises in its book', url: `https://ncert.nic.in/textbook/pdf/${book}an.pdf`, kind: 'PDF' });
  const set = byClass[subject.id] || (['physics', 'chemistry', 'biology'].includes(subject.id) && byClass.science);
  if (set && board.group !== 'international') {
    const [folder, prefix, answers, chapters] = set;
    const file = (n) => `${EX}${folder}/${prefix}${String(n).padStart(2, '0')}.pdf`;
    const found = Object.keys(chapters).filter((n) => chapters[n].split(' ').some((c) => topic.concepts.includes(c))).slice(0, 2);
    for (const n of found) out.push({ title: `NCERT Exemplar, Class ${cls.id}, unit ${n}`, note: answers.length ? 'Solved examples, then more questions to try' : 'Questions to try, with answers at the end', url: file(n), kind: 'PDF' });
    if (found.length) answers.forEach((a, i) => out.push({ title: i ? 'Exemplar model answers' : 'Exemplar answers', note: 'Check your work here', url: file(a), kind: 'PDF' }));
  }
  const papers = board.id === 'cbse' && PAPERS[cls.level];
  if (papers?.[subject.id]) {
    const at = SQP + papers.folder + papers[subject.id];
    out.push({ title: `CBSE sample paper, Class ${cls.id} ${subject.name}`, note: 'Official paper for 2026-27', url: `${at}-SQP.pdf`, kind: 'PDF' }, { title: 'Marking scheme for that paper', note: 'CBSE’s own answers, and how marks are given', url: `${at}-MS.pdf`, kind: 'PDF' });
  }
  return out;
}
