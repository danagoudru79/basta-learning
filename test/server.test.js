import test from 'node:test';
import assert from 'node:assert/strict';
import os from 'node:os';
import path from 'node:path';
import { request } from 'node:http';
import { mkdtemp, rm } from 'node:fs/promises';
import { createApp } from '../server.js';

async function withApp(options, run) {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'basta-'));
  const app = createApp({ cacheFile: path.join(dir, 'videos.json'), ...options });
  await new Promise((r) => app.listen(0, '127.0.0.1', r));
  try { await run(`http://127.0.0.1:${app.address().port}`, app.address().port); }
  finally { app.closeAllConnections(); await new Promise((r) => app.close(r)); await rm(dir, { recursive: true, force: true }); }
}
const item = (id, channelId, title) => ({ id: { videoId: id }, snippet: { channelId, title } });
const TOPIC = '/api/videos?path=cbse/10/ncert/maths/polynomials';

test('serves the site with security headers', () => withApp({ key: '' }, async (base) => {
  const res = await fetch(base + '/');
  assert.equal(res.status, 200);
  assert.match(await res.text(), /<title>Basta/);
  assert.match(res.headers.get('content-security-policy'), /frame-src https:\/\/www\.youtube-nocookie\.com/);
}));

test('does not serve files outside public/', () => withApp({ key: '' }, async (base, port) => {
  for (const p of ['/../package.json', '/..%2fpackage.json', '/..%5c.env.example', '/%2e%2e/server.js']) {
    const status = await new Promise((ok, no) => request({ port, path: p, host: '127.0.0.1' }, (r) => { r.resume(); ok(r.statusCode); }).on('error', no).end());
    assert.ok([403, 404].includes(status), `${p} gave ${status}`);
  }
}));

test('live search is off without a key and refuses unknown topics', () => withApp({ key: '' }, async (base) => {
  assert.deepEqual(await (await fetch(base + TOPIC)).json(), { enabled: false, videos: [] });
  assert.equal((await fetch(base + '/api/videos?path=anything')).status, 404);
}));

test('live search keeps only approved channels and caches the answer', async () => {
  let calls = 0, asked;
  const fetchImpl = async (url) => { calls++; asked = new URL(url); return Response.json({ items: [
    item('aaaaaaaaaaa', 'UC4a-Gbdw7vOaccHmFo40b9g', 'Zeros &amp; roots'), item('bbbbbbbbbbb', 'UCunknown', 'Not approved')] }); };
  await withApp({ key: 'secret', fetchImpl }, async (base) => {
    const one = await (await fetch(base + TOPIC)).json();
    assert.deepEqual(one.videos, [{ id: 'aaaaaaaaaaa', title: 'Zeros & roots', channel: 'Khan Academy' }]);
    await fetch(base + TOPIC);
    assert.equal(calls, 1);
    assert.equal(asked.searchParams.get('safeSearch'), 'strict');
    assert.equal(asked.searchParams.get('videoEmbeddable'), 'true');
  });
});

test('a YouTube failure is reported without leaking the key', async () => {
  await withApp({ key: 'secret', fetchImpl: async () => new Response('', { status: 403 }) }, async (base) => {
    const res = await fetch(base + '/api/videos?path=cbse/10/ncert/maths/probability');
    assert.equal(res.status, 502);
    assert.doesNotMatch(await res.text(), /secret/);
  });
});
