// boards: which boards a publisher is listed under ('*' = every board).
// from/to: class levels (Nursery = -2 ... UKG = 0, Class 1 = 1 ... Class 12 = 12).
// subjects: limits the subjects shown; omit for all. url: null = no working official site found.
const ALL_INDIA = ['cbse', 'cisce', 'state'];
const MATHS = ['maths', 'early-maths'];
const SCI = ['science', 'physics', 'chemistry', 'biology'];

export const PUBLISHERS = [
  { id: 'ncert', name: 'NCERT', url: 'https://ncert.nic.in/textbook.php', boards: ['cbse', 'state', 'nios'], from: 1, to: 12, official: true, note: 'Free national textbooks' },
  { id: 'schand', name: 'S. Chand', url: 'https://www.schandpublishing.com/', boards: ALL_INDIA, from: -2, to: 12 },
  { id: 'oxford', name: 'Oxford University Press', url: 'https://india.oup.com/', boards: [...ALL_INDIA, 'ib', 'cambridge'], from: -2, to: 12 },
  { id: 'cup', name: 'Cambridge University Press', url: 'https://www.cambridge.org/in/education', boards: ['cbse', 'cisce', 'ib', 'cambridge'], from: -2, to: 12 },
  { id: 'pearson', name: 'Pearson', url: 'https://in.pearson.com/', boards: ['cbse', 'cisce', 'ib', 'cambridge'], from: -2, to: 12 },
  { id: 'collins', name: 'Collins', url: 'https://collins.in/', boards: ['cbse', 'cisce', 'cambridge'], from: -2, to: 12 },
  { id: 'ratnasagar', name: 'Ratna Sagar', url: 'https://www.ratnasagar.com/', boards: ['cbse', 'cisce'], from: -2, to: 10 },
  { id: 'orient', name: 'Orient BlackSwan', url: 'https://orientblackswan.com/', boards: ALL_INDIA, from: -2, to: 10 },
  { id: 'macmillan', name: 'Macmillan Education', url: 'https://macmillaneducation.in/', ok: false, boards: ['cbse', 'cisce'], from: -2, to: 10 },
  { id: 'viva', name: 'Viva Education', url: 'https://www.vivadigital.in/', boards: ['cbse', 'cisce'], from: -2, to: 10 },
  { id: 'madhubun', name: 'Madhubun', url: 'https://www.madhubunbooks.com/', boards: ['cbse', 'cisce'], from: -2, to: 10 },
  { id: 'saraswati', name: 'New Saraswati House', url: 'https://www.saraswatihouse.com/', boards: ['cbse', 'cisce'], from: -2, to: 12 },
  { id: 'cordova', name: 'Cordova', url: 'https://www.cordova.co.in/', boards: ['cbse', 'cisce'], from: -2, to: 8 },
  { id: 'apc', name: 'APC (Avichal Publishing)', url: 'https://apcbooks.co.in/', boards: ['cbse', 'cisce'], from: 1, to: 12, note: 'Includes M.L. Aggarwal maths' },
  { id: 'goyal', name: 'Goyal Brothers Prakashan', url: 'https://goyalbrothers.com/', boards: ['cbse', 'cisce'], from: -2, to: 12 },
  { id: 'selina', name: 'Selina Publishers', url: 'https://www.selinapublishers.com/', boards: ['cisce'], from: 6, to: 10, subjects: ['maths', 'physics', 'chemistry', 'biology'], note: 'The Concise series' },
  { id: 'nageen', name: 'Nageen Prakashan', url: 'https://nageenprakashan.in/', boards: ['cisce', 'cbse', 'up'], from: 9, to: 12, subjects: ['maths', ...SCI], note: 'The Nootan series' },
  { id: 'frank', name: 'Frank Bros.', url: null, boards: ['cbse', 'cisce'], from: -2, to: 10 },
  { id: 'evergreen', name: 'Evergreen Publications', url: null, boards: ['cisce'], from: 6, to: 12 },
  { id: 'morningstar', name: 'Morning Star', url: null, boards: ['cisce'], from: 6, to: 12, subjects: ['english', 'history-civics', 'geography', 'hindi'] },
  { id: 'bharati', name: 'Bharati Bhawan', url: 'https://www.bharatibhawan.org/', boards: ['cbse', 'state'], from: 1, to: 12, subjects: ['maths', ...SCI], note: 'R.S. Aggarwal maths, H.C. Verma physics' },
  { id: 'dhanpat', name: 'Dhanpat Rai', url: null, boards: ['cbse', 'state'], from: 6, to: 12, subjects: MATHS, note: 'R.D. Sharma maths' },
  { id: 'arihant', name: 'Arihant', url: null, boards: ['cbse', 'cisce'], from: 6, to: 12, note: 'Practice and exam books' },
  { id: 'oswaal', name: 'Oswaal Books', url: 'https://oswaalbooks.com/', boards: ['cbse', 'cisce', 'karnataka'], from: 6, to: 12, note: 'Question banks and sample papers' },
  { id: 'oswal', name: 'Oswal Publishers', url: 'https://oswalpublishers.com/', boards: ['cbse', 'cisce'], from: 9, to: 12, note: 'Practice and exam books' },
  { id: 'rachna', name: 'Rachna Sagar', url: 'https://www.rachnasagar.in/', boards: ['cbse'], from: -2, to: 12, note: 'The Together with series' },
  { id: 'educart', name: 'Educart', url: 'https://www.educart.co/', boards: ['cbse', 'cisce'], from: 9, to: 12, note: 'Practice and exam books' },
  { id: 'mtg', name: 'MTG', url: 'https://mtg.in/', boards: ['cbse', 'state'], from: 1, to: 12, subjects: ['maths', ...SCI], note: 'Olympiad and exam practice' },
  { id: 'navneet', name: 'Navneet', url: 'https://navneet.com/', boards: ['maharashtra', 'gujarat'], from: -2, to: 12, note: 'Digests and workbooks' },
  { id: 'haese', name: 'Haese Mathematics', url: 'https://www.haesemathematics.com/', boards: ['ib', 'cambridge'], from: 6, to: 12, subjects: ['maths'] },
  { id: 'hodder', name: 'Hodder Education (Hachette Learning)', url: 'https://www.hachettelearning.com/', boards: ['ib', 'cambridge'], from: 1, to: 12 },
];
