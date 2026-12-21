const test = require('node:test');
const assert = require('node:assert/strict');
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { server, safeResolve } = require('../server.js');

const ROOT = path.resolve(__dirname, '..');

function request(port, reqPath, headers = {}) {
  return new Promise((resolve, reject) => {
    const req = http.request({ hostname: '127.0.0.1', port, path: reqPath, method: 'GET', headers }, (res) => {
      const chunks = [];
      res.on('data', (c) => chunks.push(c));
      res.on('end', () => resolve({
        status: res.statusCode,
        headers: res.headers,
        body: Buffer.concat(chunks)
      }));
    });
    req.on('error', reject);
    req.end();
  });
}

test('safeResolve blocks path traversal and null bytes', () => {
  assert.equal(safeResolve(ROOT, '../../etc/passwd'), null);
  assert.equal(safeResolve(ROOT, 'native_audio/../../package.json'), null);
  assert.equal(safeResolve(ROOT, 'foo\0bar'), null);
  assert.ok(safeResolve(ROOT, 'Peace_Corps/Peace_Corps_Buku_1.pdf'));
});

test('server.js routes, Range requests, and security headers', async (t) => {
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();
  t.after(() => server.close());

  const home = await request(port, '/');
  assert.equal(home.status, 200);
  assert.match(home.headers['content-type'], /text\/html/);
  assert.equal(home.headers['x-content-type-options'], 'nosniff');

  for (const asset of ['/curriculum_data.js', '/pimsleur_suite_data.js', '/gaul_data.js', '/audio_manifest.json', '/manifest.json', '/sw.js']) {
    const res = await request(port, asset);
    assert.equal(res.status, 200, `Expected 200 for ${asset}`);
  }

  const sampleAudio = fs.readdirSync(path.join(ROOT, 'native_audio')).find((f) => f.endsWith('.mp3'));
  assert.ok(sampleAudio, 'Expected at least one mp3 in native_audio/');

  const audioUnderscore = await request(port, `/native_audio/${encodeURIComponent(sampleAudio)}`);
  assert.equal(audioUnderscore.status, 200);
  assert.equal(audioUnderscore.headers['accept-ranges'], 'bytes');

  const audioHyphen = await request(port, `/native-audio/${encodeURIComponent(sampleAudio)}`);
  assert.equal(audioHyphen.status, 200);

  const partial = await request(port, `/native_audio/${encodeURIComponent(sampleAudio)}`, { Range: 'bytes=0-99' });
  assert.equal(partial.status, 206);
  assert.match(partial.headers['content-range'], /^bytes 0-99\/\d+$/);
  assert.equal(partial.body.length, 100);

  const outOfRange = await request(port, `/native_audio/${encodeURIComponent(sampleAudio)}`, { Range: 'bytes=99999999-' });
  assert.equal(outOfRange.status, 416);

  const traversalPdf = await request(port, '/pdf/../../package.json');
  assert.equal(traversalPdf.status, 403);

  const traversalAudio = await request(port, '/native_audio/../../package.json');
  assert.equal(traversalAudio.status, 403);

  const ttsMissingQ = await request(port, '/tts');
  assert.equal(ttsMissingQ.status, 400);

  const notFound = await request(port, '/definitely-does-not-exist');
  assert.equal(notFound.status, 404);
});
