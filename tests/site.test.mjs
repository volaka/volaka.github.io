import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const read = (p) => (existsSync(p) ? readFileSync(p, 'utf8') : '');
const html = read('dist/index.html');
const all = existsSync('dist')
  ? readdirSync('dist', { recursive: true })
      .filter((f) => /\.(html|css|js|svg|txt|xml|json)$/.test(f))
      .map((f) => read(join('dist', f)))
      .join('\n')
  : '';

test('shows identity and contact', () => {
  for (const s of ['Hasan Can Volaka', 'Senior Site Reliability Engineer', 'mailto:hasancanvolaka@gmail.com', 'https://www.linkedin.com/in/hasancanvolaka', 'https://github.com/volaka'])
    assert.ok(html.includes(s), s);
});

test('leaks no phone or certification', () => {
  assert.ok(html, 'site is built');
  assert.doesNotMatch(all, /\+34|687\s?16|tel:|certifi|CKAD|calendly/i);
});

test('confidential role has no detail', () => {
  const li = html.match(/<li[^>]*data-confidential[^>]*>([\s\S]*?)<\/li>/)?.[1];
  assert.ok(li, 'confidential entry exists');
  assert.match(li, /confidential company/);
  assert.doesNotMatch(li, /<ul|class="tags/);
});

test('links project docs without shadowing them', () => {
  for (const p of ['macos-homebrew-plugin', 'notekeeper', 'macos-stats-utility']) {
    assert.ok(html.includes(`href="/${p}/"`), p);
    assert.ok(!existsSync(`dist/${p}`));
  }
});

test('no scripts or third-party assets', () => {
  assert.ok(html, 'site is built');
  assert.doesNotMatch(html, /<script|@import|<(img|iframe|source)[^>]+src="https?:|<link[^>]+rel="(stylesheet|preconnect|preload)"[^>]+href="https?:/i);
});

test('about text says nothing about the current stack', () => {
  const about = html.match(/<section id="about"[\s\S]*?<\/section>/)?.[0];
  assert.ok(about, 'about section exists');
  assert.doesNotMatch(about, /\bI(’m| am)? ?(currently )?work(ing)? (on|with)\b/);
});

test('shows current languages and instruments', () => {
  assert.ok(html.includes('French (conversational)'));
  assert.ok(html.includes('Spanish (conversational)'));
  assert.match(html, /learning (to play )?(the )?guitar/);
});
