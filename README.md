# Basta

*Basta* is Hindi for school bag. Students from Nursery to Class 12 pick their
**board, class, publisher, subject and topic**, then get videos that play in a
pop-up, solved exercises with every step, official answers, books and syllabuses,
and practice links.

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
| `solved-maths.js`, `solved-science.js`, `solved-other.js` | Our own worked examples. The top of `solved-maths.js` explains the format |
| `official-answers.js` | Links to NCERT Exemplar chapters and answers, and CBSE marking schemes |
| `resources.js` | Reading, practice and official links |

After changing videos, run `npm run check:videos -- --write`.

## Change the look

Colours and subject themes are at the top of `public/css/style.css`. All artwork was
made for this site, so there is nothing to license:

- 3D pictures: edit the models or the page scenes in `scripts/models.js`, then run
  `npm run build:icons` (one to two minutes), or name a few: `npm run build:icons book maths hero`.
- Lighting and materials: `scripts/looks.js` holds nine looks: `gloss` (in use), `clay`,
  `wood`, `porcelain`, `gold`, `coral`, `graphite`, `paper` and `violet`. To switch, change the last line and build again.
- Small flat signs such as arrows are in `public/js/icons.js`.

After running the link and video checks, update the date and counts in
`public/data/sources.js`; the "Sources" page shows them.

## Checks

    npm test                 # every path through the site, plus the server
    npm run check:videos     # every video exists, can be embedded, is from an approved channel
    npm run check:links      # every official and practice link (NCERT alone takes several minutes)

`scripts/check-chapters.js` compares NCERT chapter titles with the real books.
Run it, the video check and the link check at the start of each school year.

## Good to know

- ICSE/ISC topic lists have not been compared line by line with the CISCE PDFs.
  Each topic page links to the official syllabus.
- Publisher books are copyrighted, so the site links to publishers and does not copy
  their pages, questions or solutions, or link to sites that do. The worked examples
  are original. They were written with AI help, and the tests recalculate every sum
  that has a check, but a teacher should review them.
  Publisher class ranges are approximate.
- The site is for children. Before putting it online, read YouTube's rules for
  child-directed sites and India's data protection rules for children.
- Fonts are Baloo 2 and Mukta by Ek Type, under the SIL Open Font License.

## Links that update themselves

`public/data/live.json` holds the latest link check. The site reads it on every visit,
hides pages and videos that no longer exist, and swaps in newer CBSE papers and
syllabuses. `scripts/update-links.js` writes it:

- GitHub runs it every Monday (`.github/workflows/update-links.yml`) and publishes the
  result. You can also start it from the repository's Actions tab.
- By hand: `npm run update:links` (about ten minutes).

A link is hidden only when its site clearly says the page does not exist. Sites that are
slow or block checks are left alone. A replacement must be on the same website. New
topics, new NCERT books and new videos are still added by hand.

The weekly job commits to `main`, so run `git pull` before you change anything. Copies on
other hosts, such as Cloudflare, read the file from GitHub Pages. If that address
changes, update it in `public/js/live.js` and in the four `connect-src` settings.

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
