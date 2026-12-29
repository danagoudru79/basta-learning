// Small web server with no dependencies: serves public/ and one API route that
// keeps the YouTube key out of the browser.
import { createServer } from 'node:http';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { resolve } from './public/data/catalogue.js';
import { searchVideos } from './lib/youtube.js';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC = path.join(ROOT, 'public');
if (existsSync(path.join(ROOT, '.env'))) process.loadEnvFile(path.join(ROOT, '.env'));

const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json; charset=utf-8', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.txt': 'text/plain; charset=utf-8' };
const HEADERS = {
  'Content-Security-Policy': "default-src 'self'; img-src 'self' https://i.ytimg.com data:; connect-src 'self' https://danagoudru79.github.io; frame-src https://www.youtube-nocookie.com; object-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'",
  // YouTube's player needs to know the site it is embedded in, so not "no-referrer".
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'X-Content-Type-Options': 'nosniff',
};

export function createApp({ key = process.env.YOUTUBE_API_KEY, fetchImpl = fetch, cacheFile = path.join(ROOT, '.cache', 'videos.json') } = {}) {
  const store = {
    async load() { try { return JSON.parse(await readFile(cacheFile, 'utf8')); } catch { return {}; } },
    async save(data) { await mkdir(path.dirname(cacheFile), { recursive: true }); await writeFile(cacheFile, JSON.stringify(data)); },
  };
  const json = (res, status, body) => { res.writeHead(status, { ...HEADERS, 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }); res.end(JSON.stringify(body)); };

  return createServer(async (req, res) => {
    try {
      if (req.method !== 'GET' && req.method !== 'HEAD') { res.writeHead(405, HEADERS).end(); return; }
      const url = new URL(req.url, 'http://localhost');
      if (url.pathname === '/api/videos') {
        // The path must be a real topic, so nobody can use this route (and your quota) for other searches.
        const found = resolve((url.searchParams.get('path') || '').split('/'));
        if (!found.topic) return json(res, 404, { error: 'Unknown topic' });
        if (!key) return json(res, 200, { enabled: false, videos: [] });
        try {
          return json(res, 200, { enabled: true, videos: await searchVideos(found, { key, fetchImpl, store }) });
        } catch (err) {
          console.error('YouTube search failed:', err.message);
          return json(res, 502, { enabled: true, error: 'YouTube search is not available right now', videos: [] });
        }
      }
      let file;
      try { file = path.normalize(path.join(PUBLIC, decodeURIComponent(url.pathname))); } catch { res.writeHead(400, HEADERS).end(); return; }
      if (file !== PUBLIC + path.sep && !file.startsWith(PUBLIC + path.sep)) { res.writeHead(403, HEADERS).end(); return; }
      if (file.endsWith(path.sep)) file += 'index.html';
      const body = await readFile(file).catch(() => null);
      if (!body) { res.writeHead(404, { ...HEADERS, 'Content-Type': 'text/plain' }).end('Not found'); return; }
      const ext = path.extname(file);
      res.writeHead(200, { ...HEADERS, 'Content-Type': TYPES[ext] || 'application/octet-stream', 'Cache-Control': ext === '.woff2' ? 'public, max-age=31536000' : 'no-cache' });
      res.end(req.method === 'HEAD' ? undefined : body);
    } catch (err) {
      console.error(err);
      if (!res.headersSent) res.writeHead(500, HEADERS);
      res.end();
    }
  });
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const port = Number(process.env.PORT) || 3000, host = process.env.HOST || '127.0.0.1';
  createApp().listen(port, host, () => {
    console.log(`Basta is running at http://localhost:${port}`);
    console.log(process.env.YOUTUBE_API_KEY ? 'Live YouTube search: on' : 'Live YouTube search: off (add YOUTUBE_API_KEY to .env)');
  });
}
