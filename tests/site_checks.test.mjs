import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawn } from 'node:child_process';
import { existsSync, readFileSync, rmSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve('.');

function wait(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

test('all JavaScript files pass syntax validation', () => {
  const jsFiles = [
    'js/3d-portfolio.js',
    'js/animations.js',
    'js/cursor.js',
    'js/threejs-hero.js',
    'scripts/build.mjs',
    'scripts/dev-server.mjs',
  ];

  for (const file of jsFiles) {
    execFileSync(process.execPath, ['--check', file], { cwd: root });
  }
});

test('static build produces allowlisted dist/ output without repo metadata', () => {
  execFileSync(process.execPath, ['scripts/build.mjs'], { cwd: root });

  try {
    const required = [
      'dist/index.html',
      'dist/404.html',
      'dist/privacy.html',
      'dist/terms.html',
      'dist/robots.txt',
      'dist/sitemap.xml',
      'dist/llms.txt',
      'dist/css/global.css',
      'dist/js/3d-portfolio.js',
    ];
    for (const file of required) {
      assert.ok(existsSync(resolve(root, file)), `Expected ${file} to exist`);
    }

    assert.equal(existsSync(resolve(root, 'dist/package.json')), false);
    assert.equal(existsSync(resolve(root, 'dist/README.md')), false);
    assert.equal(existsSync(resolve(root, 'dist/scripts')), false);
  } finally {
    rmSync(resolve(root, 'dist'), { recursive: true, force: true });
  }
});

test('Web3Forms access_key is blank and synchronized between index.html and sections/contact.html', () => {
  const indexHtml = readFileSync(resolve(root, 'index.html'), 'utf8');
  const contactHtml = readFileSync(resolve(root, 'sections/contact.html'), 'utf8');

  const keyPattern = /<input\s+type="hidden"\s+name="access_key"\s+value=""\s*>/;
  assert.match(indexHtml, keyPattern, 'index.html must keep access_key blank');
  assert.match(contactHtml, keyPattern, 'sections/contact.html must keep access_key blank');
});

test('all cdnjs assets in index.html include verified SRI integrity and crossorigin attributes', () => {
  const indexHtml = readFileSync(resolve(root, 'index.html'), 'utf8');
  const cdnTags = indexHtml.match(/<(?:script|link)\b[^>]*cdnjs\.cloudflare\.com[^>]*>/g) || [];

  assert.equal(cdnTags.length, 3, 'Expected 3 cdnjs tags in index.html');
  for (const tag of cdnTags) {
    assert.match(tag, /integrity="sha512-[A-Za-z0-9+/=]+"/, `Missing SHA-512 SRI on: ${tag}`);
    assert.match(tag, /crossorigin="anonymous"/, `Missing crossorigin on: ${tag}`);
    assert.match(tag, /referrerpolicy="no-referrer"/, `Missing referrerpolicy on: ${tag}`);
  }
});

test('dev-server serves static routes, returns 404 for unknown paths, and survives malformed percent-encoding', async () => {
  const port = 41891;
  const child = spawn(process.execPath, ['scripts/dev-server.mjs'], {
    cwd: root,
    env: { ...process.env, PORT: String(port) },
    stdio: 'ignore',
  });

  try {
    await wait(500);

    const home = await fetch(`http://127.0.0.1:${port}/`);
    assert.equal(home.status, 200);
    assert.match(home.headers.get('content-type') || '', /text\/html/);

    const privacy = await fetch(`http://127.0.0.1:${port}/privacy.html`);
    assert.equal(privacy.status, 200);

    const missing = await fetch(`http://127.0.0.1:${port}/nonexistent-route`);
    assert.equal(missing.status, 404);

    const malformed = await fetch(`http://127.0.0.1:${port}/%E0%A4%A`);
    assert.equal(malformed.status, 404);

    const stillHealthy = await fetch(`http://127.0.0.1:${port}/`);
    assert.equal(stillHealthy.status, 200);
  } finally {
    child.kill('SIGTERM');
  }
});
