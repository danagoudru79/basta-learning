# Basta

*Basta* is Hindi for school bag. Students from Nursery to Class 12 pick their
**board, class, publisher, subject and topic**, then get videos that play in a
pop-up, official books and syllabuses, and practice links.

## Run it

Needs Node.js 22 or newer. There is nothing to install.

    npm start

Then open http://localhost:3000.

### Live YouTube search (optional)

The hand-picked videos need no key. To add live results as well:

1. In Google Cloud Console, enable **YouTube Data API v3** and create an API key.
2. Copy `.env.example` to `.env` and paste the key after `YOUTUBE_API_KEY=`.
3. Restart the site.

The key stays on the server. Results are limited to the channels in
`public/data/channels.js`, use strict SafeSearch, and are cached for 14 days.
The site stops at 90 new searches a day to stay inside the free quota.

## What is covered

| Boards | Topic lists |
| --- | --- |
| CBSE | Detailed. Classes 3-12 follow the NCERT 2026-27 chapters in most subjects, with links to each chapter PDF |
| ICSE / ISC | Detailed, by subject |
| 27 state boards, NIOS, IB, Cambridge | Core topics most boards share, plus official links |

## Change the content

Everything is plain text in `public/data/`:

| File | Holds |
| --- | --- |
| `boards.js`, `publishers.js` | Boards, state textbook bodies, publishers and their websites |
| `syllabus.js` | Topics, one line per subject |
| `videos.js` | Hand-picked videos for each concept |
| `channels.js` | The only YouTube channels allowed on the site |
| `resources.js` | Reading, practice and official links |

After changing videos, run `npm run check:videos -- --write`.

## Change the look

Colours and subject themes are at the top of `public/css/style.css`. All artwork was
made for this site, so there is nothing to license:

- 3D pictures: edit the models in `scripts/models.js`, then run
  `npm run build:icons` (about a minute), or name a few: `npm run build:icons book globe`.
- Subject backgrounds: edit `scripts/build-art.js`, then run `npm run build:art`.
- Small flat signs such as arrows are in `public/js/icons.js`.

After running the link and video checks, update the date and counts in
`public/data/sources.js`; the "Sources" page shows them.

## Checks

    npm test                 # every path through the site, plus the server
    npm run check:videos     # every video exists, can be embedded, is from an approved channel
    npm run check:links      # every official and practice link

`scripts/check-chapters.js` compares NCERT chapter titles with the real books.
Run it, the video check and the link check at the start of each school year.

## Good to know

- ICSE/ISC topic lists have not been compared line by line with the CISCE PDFs.
  Each topic page links to the official syllabus.
- Publisher books are copyrighted, so the site links to publishers and does not
  copy their pages. Publisher class ranges are approximate.
- The site is for children. Before putting it online, read YouTube's rules for
  child-directed sites and India's data protection rules for children.
- Fonts are Baloo 2 and Mukta by Ek Type, under the SIL Open Font License.

## Hosting

GitHub Pages serves the `gh-pages` branch, which holds only the contents of
`public/`. To publish a new version after committing to `main`:

    git push origin main
    git subtree split --prefix public -b gh-pages
    git push origin gh-pages

`netlify.toml` does the same job on Netlify. Everything works on both except live
YouTube search, which needs `server.js`. To use live search online, run
`npm start` on a host that supports Node.js, with `YOUTUBE_API_KEY` and
`HOST=0.0.0.0` set.

Cloudflare Pages also works on its free plan. `public/_headers` and
`public/_redirects` hold its settings. To publish there:

    npx wrangler login
    npx wrangler pages deploy public --project-name basta-learning --branch main
