// `syllabus` picks a topic list: cbse, cisce, or common (shared core topics).
// `ok: false` means the official site did not answer when last checked.
const state = (id, short, name, region, url, textbook, extra = {}) =>
  ({ id, short, name, region, url, textbook, syllabus: 'common', group: 'state', ...extra });

export const BOARDS = [
  { id: 'cbse', short: 'CBSE', name: 'Central Board of Secondary Education', group: 'national', syllabus: 'cbse', url: 'https://www.cbse.gov.in/', syllabusUrl: 'https://cbseacademic.nic.in/curriculum_2027.html' },
  { id: 'cisce', short: 'ICSE / ISC', name: 'Council for the Indian School Certificate Examinations', group: 'national', syllabus: 'cisce', url: 'https://cisce.org/' },
  { id: 'nios', short: 'NIOS', name: 'National Institute of Open Schooling', group: 'national', syllabus: 'common', url: 'https://www.nios.ac.in/', textbook: ['NIOS study material', 'https://www.nios.ac.in/online-course-material.aspx'] },
  { id: 'ib', short: 'IB', name: 'International Baccalaureate', group: 'international', syllabus: 'common', url: 'https://www.ibo.org/' },
  { id: 'cambridge', short: 'Cambridge', name: 'Cambridge International (IGCSE, AS and A Level)', group: 'international', syllabus: 'common', url: 'https://www.cambridgeinternational.org/' },

  state('ap', 'Andhra Pradesh', 'Board of Secondary Education, Andhra Pradesh', 'South', 'https://bse.ap.gov.in/', ['Andhra Pradesh state textbooks', 'https://bse.ap.gov.in/']),
  state('assam', 'Assam', 'Assam State School Education Board (ASSEB)', 'North-East', 'https://asseb.in/', ['SCERT Assam', 'https://scert.assam.gov.in/']),
  state('bihar', 'Bihar', 'Bihar School Examination Board (BSEB)', 'East', 'https://biharboardonline.bihar.gov.in/', ['Bihar Board textbooks', 'https://biharboardonline.bihar.gov.in/'], { ok: false }),
  state('cg', 'Chhattisgarh', 'Chhattisgarh Board of Secondary Education (CGBSE)', 'Central', 'https://cgbse.nic.in/', ['Chhattisgarh Board textbooks', 'https://cgbse.nic.in/']),
  state('goa', 'Goa', 'Goa Board of Secondary and Higher Secondary Education', 'West', 'https://www.gbshse.in/', ['Goa Board textbooks', 'https://www.gbshse.in/']),
  state('gujarat', 'Gujarat', 'Gujarat Secondary and Higher Secondary Education Board (GSEB)', 'West', 'https://www.gseb.org/', ['Gujarat State School Textbook Board', 'https://gsbstb.online/']),
  state('haryana', 'Haryana', 'Board of School Education Haryana (BSEH)', 'North', 'https://bseh.org.in/', ['Haryana Board textbooks', 'https://bseh.org.in/']),
  state('hp', 'Himachal Pradesh', 'Himachal Pradesh Board of School Education (HPBOSE)', 'North', 'https://www.hpbose.org/', ['HPBOSE textbooks', 'https://www.hpbose.org/']),
  state('jk', 'Jammu & Kashmir', 'J&K Board of School Education (JKBOSE)', 'North', 'https://jkbose.jk.gov.in/', ['JKBOSE textbooks', 'https://jkbose.jk.gov.in/']),
  state('jharkhand', 'Jharkhand', 'Jharkhand Academic Council (JAC)', 'East', 'https://jac.jharkhand.gov.in/jac/', ['Jharkhand state textbooks', 'https://jac.jharkhand.gov.in/jac/']),
  state('karnataka', 'Karnataka', 'Karnataka School Examination and Assessment Board (KSEAB)', 'South', 'https://kseab.karnataka.gov.in/', ['Karnataka Textbook Society', 'https://textbooks.karnataka.gov.in/']),
  state('kerala', 'Kerala', 'Kerala State Education Board', 'South', 'https://scert.kerala.gov.in/', ['SCERT Kerala (Samagra)', 'https://samagra.kite.kerala.gov.in/']),
  state('mp', 'Madhya Pradesh', 'Madhya Pradesh Board of Secondary Education (MPBSE)', 'Central', 'https://mpbse.nic.in/', ['Madhya Pradesh state textbooks', 'https://mpbse.nic.in/'], { ok: false }),
  state('maharashtra', 'Maharashtra', 'Maharashtra State Board (MSBSHSE)', 'West', 'https://mahahsscboard.in/', ['Balbharati', 'https://ebalbharati.in/']),
  state('manipur', 'Manipur', 'Board of Secondary Education Manipur and COHSEM', 'North-East', 'https://bosem.in/', ['Manipur state textbooks', 'https://cohsem.nic.in/']),
  state('meghalaya', 'Meghalaya', 'Meghalaya Board of School Education (MBOSE)', 'North-East', 'https://www.mbose.in/', ['MBOSE textbooks', 'https://www.mbose.in/']),
  state('mizoram', 'Mizoram', 'Mizoram Board of School Education (MBSE)', 'North-East', 'https://www.mbse.edu.in/', ['MBSE textbooks', 'https://www.mbse.edu.in/']),
  state('nagaland', 'Nagaland', 'Nagaland Board of School Education (NBSE)', 'North-East', 'https://nbsenl.edu.in/', ['NBSE textbooks', 'https://nbsenl.edu.in/']),
  state('odisha', 'Odisha', 'Board of Secondary Education, Odisha', 'East', 'https://www.bseodisha.ac.in/', ['Odisha state textbooks', 'https://www.bseodisha.ac.in/']),
  state('punjab', 'Punjab', 'Punjab School Education Board (PSEB)', 'North', 'https://www.pseb.ac.in/', ['PSEB textbooks', 'https://www.pseb.ac.in/']),
  state('rajasthan', 'Rajasthan', 'Board of Secondary Education, Rajasthan (RBSE)', 'North', 'https://rajeduboard.rajasthan.gov.in/', ['Rajasthan state textbooks', 'https://rajeduboard.rajasthan.gov.in/']),
  state('tn', 'Tamil Nadu', 'Tamil Nadu State Board', 'South', 'https://www.tntextbooks.in/', ['Tamil Nadu Textbook Corporation', 'https://www.tntextbooks.in/']),
  state('telangana', 'Telangana', 'Board of Secondary Education, Telangana', 'South', 'https://bse.telangana.gov.in/', ['SCERT Telangana', 'https://scert.telangana.gov.in/']),
  state('tripura', 'Tripura', 'Tripura Board of Secondary Education (TBSE)', 'North-East', 'https://tbse.tripura.gov.in/', ['Tripura state textbooks', 'https://tbse.tripura.gov.in/']),
  state('up', 'Uttar Pradesh', 'Uttar Pradesh Madhyamik Shiksha Parishad (UPMSP)', 'North', 'https://upmsp.edu.in/', ['UP Board textbooks', 'https://upmsp.edu.in/']),
  state('uttarakhand', 'Uttarakhand', 'Uttarakhand Board of School Education (UBSE)', 'North', 'https://ubse.uk.gov.in/', ['Uttarakhand Board textbooks', 'https://ubse.uk.gov.in/']),
  state('wb', 'West Bengal', 'West Bengal Board of Secondary Education (WBBSE)', 'East', 'https://wbbse.wb.gov.in/', ['West Bengal Board textbooks', 'https://wbbse.wb.gov.in/']),
];

export const CLASSES = [
  { id: 'nursery', name: 'Nursery', level: -2, stage: 'Pre-primary' }, { id: 'lkg', name: 'LKG', level: -1, stage: 'Pre-primary' }, { id: 'ukg', name: 'UKG', level: 0, stage: 'Pre-primary' },
  ...Array.from({ length: 12 }, (_, i) => ({
    id: String(i + 1), name: `Class ${i + 1}`, level: i + 1,
    stage: i < 5 ? 'Primary' : i < 8 ? 'Middle' : i < 10 ? 'Secondary' : 'Senior secondary (10+2)',
  })),
];

// Two-letter codes, as on vehicle number plates, shown beside each state.
export const STATE_CODES = { ap: 'AP', assam: 'AS', bihar: 'BR', cg: 'CG', goa: 'GA', gujarat: 'GJ', haryana: 'HR', hp: 'HP', jk: 'JK', jharkhand: 'JH', karnataka: 'KA', kerala: 'KL', mp: 'MP', maharashtra: 'MH', manipur: 'MN', meghalaya: 'ML', mizoram: 'MZ', nagaland: 'NL', odisha: 'OD', punjab: 'PB', rajasthan: 'RJ', tn: 'TN', telangana: 'TG', tripura: 'TR', up: 'UP', uttarakhand: 'UK', wb: 'WB' };
