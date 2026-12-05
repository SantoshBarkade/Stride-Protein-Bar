'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const http = require('node:http');
const { createApp } = require('./server');

let server;
let baseUrl;

test.before(async () => {
  const app = createApp();
  server = http.createServer(app);
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();
  baseUrl = `http://127.0.0.1:${port}`;
});

test.after(async () => {
  if (server) {
    await new Promise((resolve) => server.close(resolve));
  }
});

test('GET / serves STRIDE storefront HTML and allows iframe preview', async () => {
  const res = await fetch(`${baseUrl}/`);
  assert.equal(res.status, 200);
  assert.match(res.headers.get('content-type') || '', /text\/html/i);
  assert.equal(res.headers.get('x-frame-options'), null);
  const html = await res.text();
  assert.match(html, /STRIDE — Cold-Pressed Plant Protein Bars/);
  assert.match(html, /assets\/app-35d2c64d\.js/);
});

test('GET static JS, MJS, and webmanifest assets succeed with proper MIME types', async () => {
  const appJs = await fetch(`${baseUrl}/assets/app-35d2c64d.js`);
  assert.equal(appJs.status, 200);
  assert.match(appJs.headers.get('content-type') || '', /javascript/i);

  const lenis = await fetch(`${baseUrl}/assets/lenis-1.3.29.mjs`);
  assert.equal(lenis.status, 200);
  assert.match(lenis.headers.get('content-type') || '', /javascript/i);

  const manifest = await fetch(`${baseUrl}/site.webmanifest`);
  assert.equal(manifest.status, 200);
  assert.match(manifest.headers.get('content-type') || '', /manifest\+json/i);
});

test('GET unknown route returns 404 with STRIDE 404 page', async () => {
  const res = await fetch(`${baseUrl}/does-not-exist`);
  assert.equal(res.status, 404);
  const body = await res.text();
  assert.match(body, /Page Not Found/);
});

test('/api/lead enforces HTTP method, origin check, and payload validation', async () => {
  const getRes = await fetch(`${baseUrl}/api/lead`);
  assert.equal(getRes.status, 405);
  assert.equal(getRes.headers.get('allow'), 'POST');

  const noOriginRes = await fetch(`${baseUrl}/api/lead`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ kind: 'newsletter', email: 'test@example.com' }),
  });
  assert.equal(noOriginRes.status, 403);

  const badEmailRes = await fetch(`${baseUrl}/api/lead`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Origin: baseUrl,
    },
    body: JSON.stringify({ kind: 'newsletter', email: 'not-an-email' }),
  });
  assert.equal(badEmailRes.status, 400);
  const payload = await badEmailRes.json();
  assert.equal(payload.ok, false);
});
