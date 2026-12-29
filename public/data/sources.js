// What the site tells students about where a link goes and how it was checked.
import { BOARDS } from './boards.js';

export const FREE_SITES = [
  ['Khan Academy', 'https://www.khanacademy.org/'], ['PhET, University of Colorado Boulder', 'https://phet.colorado.edu/'],
  ['GeoGebra', 'https://www.geogebra.org/'], ['National Digital Library of India', 'https://ndl.education.gov.in/'],
  ['SWAYAM, Government of India courses', 'https://swayam.gov.in/'], ['OpenStax, Rice University', 'https://openstax.org/subjects'], ['NASA Space Place', 'https://spaceplace.nasa.gov/'], ['StoryWeaver, by Pratham Books', 'https://storyweaver.org.in/'],
];

export const siteName = (url) => new URL(url).hostname.replace(/^www\./, '');
const boardSites = new Set(BOARDS.map((b) => siteName(b.url)));
/** True for Indian government websites and the boards' own websites. */
export const isOfficial = (url) => /\.(gov|nic)\.in$/.test(siteName(url)) || boardSites.has(siteName(url));
