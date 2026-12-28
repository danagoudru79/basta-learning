// What the site tells students about where a link goes and how it was checked.
import { BOARDS } from './boards.js';

// Results of the last full run of scripts/check-videos.js and scripts/check-links.js.
export const CHECKED = { date: '29 December 2026', videos: 469, links: 819, unconfirmed: 11 };

export const FREE_SITES = [
  ['Khan Academy', 'https://www.khanacademy.org/'], ['PhET, University of Colorado Boulder', 'https://phet.colorado.edu/'],
  ['GeoGebra', 'https://www.geogebra.org/'], ['StoryWeaver, by Pratham Books', 'https://storyweaver.org.in/'],
];

export const siteName = (url) => new URL(url).hostname.replace(/^www\./, '');
const boardSites = new Set(BOARDS.map((b) => siteName(b.url)));
/** True for Indian government websites and the boards' own websites. */
export const isOfficial = (url) => /\.(gov|nic)\.in$/.test(siteName(url)) || boardSites.has(siteName(url));
