// Reading, practice and official links for one topic. Every site here is an
// official board, a government platform, or a well-known non-profit or publisher.
import { getBooks, getChapterUrl, searchWords } from './catalogue.js';
import { CHANNELS } from './channels.js';

const CBSE_DOC = 'https://cbseacademic.nic.in/web_material/CurriculumMain27/';
const CBSE_SYLLABUS = {
  9: { maths: 'SecPart1/Maths_SecP1IX_2026-27.pdf', science: 'SecPart1/Science_SecP1IX_2026-27_RM.pdf', social: 'SecPart1/SocialScience_SecP1IX_2026-27.pdf', english: 'SecPart1/English_LL_SecP1IX_2026-27.pdf', hindi: 'SecPart1/Hindi_SecP1IX_2026-27.pdf', computer: 'SecPart1/Computer_Applications_SecP1IX_2026-27.pdf' },
  10: { maths: 'SecPart1/Maths_SecP1X_2026-27.pdf', science: 'SecPart1/Science_SecP1_2026-27.pdf', social: 'SecPart1/SocialScience_SecP1X_2026-27.pdf', english: 'SecPart1/English_LL_SecP1_2026-27.pdf', hindi: 'SecPart1/Hindi_A_SecP1_2026-27.pdf', computer: 'SecPart1/Computer_Applications_SecP1X_2026-27.pdf' },
  senior: { maths: 'Maths', physics: 'Physics', chemistry: 'Chemistry', biology: 'Biology', accountancy: 'Accountancy', business: 'BusinessStudies', economics: 'Economics', history: 'History', geography: 'Geography', political: 'PoliticalScience', computer: 'Computer_Science', psychology: 'Psychology', sociology: 'Sociology', english: 'English_core' },
};
const ISC_DOC = 'https://cisce.org/wp-content/uploads/';
const ISC_SYLLABUS = {
  english: '2025/04/2.-ISC-English.pdf', history: '2025/04/8.-ISC-History-2.pdf', political: '2025/04/9.-ISC-Political-Science-1.pdf', geography: '2025/04/10.-ISC-Geography-1.pdf', sociology: '2025/04/11.-ISC-Sociology-1.pdf', psychology: '2025/04/12.-Psychology.pdf', economics: '2025/04/13.-ISC-Economics-1.pdf', accountancy: '2025/04/15.-ISC-Accountancy.docx.pdf', business: '2025/04/14.-ISC-Commerce.doc.pdf', maths: '2025/04/17.-ISC-Mathematics.pdf', physics: '2026/02/ISC-2027-Physics.pdf', chemistry: '2025/04/19.-ISC-Chemistry-1.pdf', biology: '2025/04/20.-ISC-Biology.pdf', computer: '2025/04/25.-ISC-Computer-Science.doc.pdf',
};

function officialSyllabus(board, cls, subject) {
  if (board.id === 'cbse') {
    const file = cls.level >= 11 ? CBSE_SYLLABUS.senior[subject.id] && `SecPart2/${CBSE_SYLLABUS.senior[subject.id]}_SecP2_2026-27.pdf` : CBSE_SYLLABUS[cls.id]?.[subject.id];
    return file ? { title: `CBSE ${subject.name} syllabus 2026-27`, url: CBSE_DOC + file, kind: 'PDF' } : { title: 'CBSE curriculum 2026-27', url: board.syllabusUrl };
  }
  if (board.id === 'cisce') {
    if (cls.level >= 11 && ISC_SYLLABUS[subject.id]) return { title: `ISC ${subject.name} syllabus 2027`, url: ISC_DOC + ISC_SYLLABUS[subject.id], kind: 'PDF' };
    if (cls.level >= 11) return { title: 'ISC syllabus 2027', url: 'https://cisce.org/regulations-and-syllabus-isc-2027/' };
    if (cls.level >= 9) return { title: 'ICSE syllabus 2027, all subjects', url: 'https://cisce.org/regulations-and-syllabus-icse-2027/' };
    return { title: 'CISCE publications', url: 'https://cisce.org/library/' };
  }
  return { title: `${board.short} official website`, url: board.url, ok: board.ok };
}

export function getResources({ board, cls, publisher, subject, topic }) {
  const read = [], practise = [];
  const q = encodeURIComponent(searchWords(topic, cls));
  const has = (...ids) => ids.includes(subject.id);
  const maths = has('maths', 'early-maths'), sci = has('science', 'physics', 'chemistry', 'biology', 'evs');

  // NCERT chapters are CBSE's own books; the other boards see them as extra reading.
  const chapter = getChapterUrl(topic);
  if (chapter) read.push({ title: `NCERT chapter ${topic.chapter.number}: ${topic.name}`, note: 'The full chapter, free from NCERT', url: chapter, kind: 'PDF' });
  if (board.id !== 'ib' && board.id !== 'cambridge') {
    for (const b of getBooks(cls, subject.id)) read.push({ title: `${b.title} (NCERT Class ${cls.id})`, note: 'All chapters of the national textbook', url: b.url });
  }
  read.push({ note: 'What your board says you should learn', ...officialSyllabus(board, cls, subject) });
  if (board.textbook && publisher.id !== 'official') read.push({ title: board.textbook[0], note: 'Official books for your board', url: board.textbook[1], ok: board.ok });

  if (!has('hindi')) practise.push({ title: 'Khan Academy', note: 'Free lessons and practice questions on this topic', url: `https://www.khanacademy.org/search?page_search_query=${q}` });
  if (cls.level >= 3 && (maths || sci)) practise.push({ title: 'PhET simulations', note: 'Try experiments on screen, from the University of Colorado', url: `https://phet.colorado.edu/en/simulations/filter?type=html&subjects=${{ physics: 'physics', chemistry: 'chemistry', biology: 'biology' }[subject.id] || (maths ? 'math-and-statistics' : 'physics,chemistry,biology')}` });
  if (cls.level >= 3 && maths) practise.push({ title: 'GeoGebra', note: 'Move and explore graphs and shapes', url: `https://www.geogebra.org/search/${q}` });
  if (cls.level <= 5 && has('english', 'hindi', 'world')) practise.push({ title: 'StoryWeaver', note: 'Free picture books in many Indian languages', url: 'https://storyweaver.org.in/en/stories' });
  if (board.id === 'cbse' && (cls.level === 10 || cls.level === 12)) practise.push({ title: `All CBSE Class ${cls.id} sample papers`, note: 'Every subject, with marking schemes, 2026-27', url: `https://cbseacademic.nic.in/SQP_CLASSX${cls.level === 12 ? 'II' : ''}_2026-27.html` });
  if (board.id === 'cisce' && cls.level >= 9) practise.push({ title: 'CISCE specimen papers', note: 'Official practice question papers', url: 'https://cisce.org/specimen-question-papers' });
  if (cls.level >= 6 && (maths || sci) && !has('evs')) practise.push({ title: 'NCERT Exemplar problems', note: 'Harder questions with answers', url: 'https://ncert.nic.in/exemplar-problems.php' });
  if (cls.level >= 6 && (maths || sci)) practise.push({ title: 'NCERT laboratory manuals', note: 'Experiments and activities to do yourself', url: 'https://ncert.nic.in/science-laboratory-manual.php' });
  if (cls.level >= 11 && !has('hindi', 'english', 'geography')) practise.push({ title: 'OpenStax', note: 'Free textbooks from Rice University, for reading further', url: 'https://openstax.org/subjects' });
  if (cls.level >= 1 && cls.level <= 8 && topic.concepts.some((c) => ['solar', 'moon', 'weather', 'climate', 'volcano', 'storms', 'atmosphere', 'gravitation'].includes(c))) practise.push({ title: 'NASA Space Place', note: 'Short explanations and activities about Earth and space', url: 'https://spaceplace.nasa.gov/' });
  if (cls.level >= 9) practise.push({ title: 'NIOS study material', note: 'Clear self-study lessons for secondary and senior secondary', url: 'https://www.nios.ac.in/online-course-material.aspx' });
  practise.push({ title: 'DIKSHA', note: 'Government of India lessons by board and class', url: 'https://diksha.gov.in/' });
  return { read, practise };
}

/** Links that search inside one approved channel, so results stay on trusted ground. */
export function getChannelSearches({ cls, subject, topic }) {
  const q = encodeURIComponent(`${searchWords(topic, cls)}${cls.level >= 6 ? ` class ${cls.id}` : ''}`);
  const names = cls.level <= 2 ? ['khanacademy', 'NCERTOFFICIAL']
    : subject.id === 'hindi' ? ['NCERTOFFICIAL', 'MagnetBrainsEducation']
    : ['maths', 'science', 'physics', 'chemistry', 'biology', 'evs'].includes(subject.id) ? ['KhanAcademyIndiaEnglish', 'NCERTOFFICIAL'] : ['NCERTOFFICIAL', 'crashcourse'];
  return names.map((h) => ({ title: CHANNELS.find((c) => c.handle === h).name, url: `https://www.youtube.com/@${h}/search?query=${q}` }));
}
