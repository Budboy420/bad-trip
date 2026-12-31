// node test.mjs : the scoreboard's rules, and what has to be there before the site goes up
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { add, answer, cleanRun, list, post, submit, text } from './lib/board.js';

const K = 'k'.repeat(24), A = 'aaaaaaaaaa', B = 'bbbbbbbbbb';
const run = (km, o) => ({ km, k: 'ss', c: 3, t: 2, n: 400, by: 'a possum', w: 'Twin guns', s: 40, p: 900, g: { g: 1, b: 0, w: 2 }, ...o });
const put = (d, n, km, o) => add(d, { id: A, key: K, n, run: run(km), ...o });
const board = (d, blocked) => list(d, blocked).map((q) => q.n + ' ' + q.km);
const fresh = () => ({ p: {} });

test('a run goes on the board', () => { const d = fresh(); assert.equal(put(d, 'Dave', 3.2), true); assert.deepEqual(board(d), ['Dave 3.2']); });
test('a worse run under the same name changes nothing', () => { const d = fresh(); put(d, 'Dave', 3.2); assert.equal(put(d, 'Dave', 2), false); assert.deepEqual(board(d), ['Dave 3.2']); });
test('a better run replaces the old one', () => { const d = fresh(); put(d, 'Dave', 3.2); assert.equal(put(d, 'Dave', 4), true); assert.deepEqual(board(d), ['Dave 4']); });
test('two people can share a phone', () => { const d = fresh(); put(d, 'Mike', 3); put(d, 'Dave', 1.2); assert.deepEqual(board(d), ['Mike 3', 'Dave 1.2']); });
test('everybody on the board has a different id', () => { const d = fresh(); put(d, 'Mike', 3); put(d, 'Dave', 1.2); assert.equal(new Set(list(d).map((q) => q.id)).size, 2); assert.ok(list(d).every((q) => q.id.split('~')[0] === A)); });
test('capitals and spaces do not make a new person', () => { const d = fresh(); put(d, 'Big Trev', 3); put(d, 'big trev', 4); assert.deepEqual(board(d), ['big trev 4']); });
test('fixing the capitals alone is saved', () => { const d = fresh(); put(d, 'mike', 3); assert.equal(put(d, 'Mike', 2), true); assert.deepEqual(board(d), ['Mike 3']); });
test('two phones can both have a Dave', () => { const d = fresh(); put(d, 'Dave', 3); put(d, 'Dave', 2, { id: B }); assert.deepEqual(board(d), ['Dave 3', 'Dave 2']); });
test('a name can be corrected', () => { const d = fresh(); put(d, 'Mkie', 3); assert.equal(put(d, 'Mike', 3, { from: 'Mkie' }), true); assert.deepEqual(board(d), ['Mike 3']); });
test('correcting a name keeps the best run of the two', () => { const d = fresh(); put(d, 'Mkie', 5); put(d, 'Mike', 3); put(d, 'Mike', 1, { from: 'Mkie' }); assert.deepEqual(board(d), ['Mike 5']); });
test('correcting a name leaves everybody else on the phone alone', () => { const d = fresh(); put(d, 'Mkie', 5); put(d, 'Dave', 2); put(d, 'Mike', 5, { from: 'Mkie' }); assert.deepEqual(board(d), ['Mike 5', 'Dave 2']); });
test('another phone cannot post as this one', () => { const d = fresh(); put(d, 'Mike', 3); for (const n of ['Mike', 'Thief']) assert.throws(() => put(d, n, 9, { key: 'z'.repeat(24) }), (e) => e.status === 403); assert.deepEqual(board(d), ['Mike 3']); });
test('scores saved before names had their own rows still count', () => {
  const now = fresh(); put(now, 'Mike', 3); const row = Object.values(now.p)[0], d = { p: { [A]: row } };
  assert.deepEqual(board(d), ['Mike 3']); assert.equal(put(d, 'Mike', 2), false, 'still Mike, still 3 km'); assert.equal(put(d, 'Dave', 1), true); assert.deepEqual(board(d), ['Mike 3', 'Dave 1']);
  assert.throws(() => put({ p: { [A]: row } }, 'Dave', 9, { key: 'z'.repeat(24) }), (e) => e.status === 403);
});
test('one phone cannot fill the board', () => { const d = fresh(); for (let i = 0; i < 30; i++) put(d, 'Name ' + i, 1 + i / 10); const L = list(d); assert.equal(L.length, 12); assert.equal(L[0].n, 'Name 29'); });
test('names that are only symbols still work', () => { const d = fresh(); put(d, '!!!', 2); put(d, '???', 1); assert.deepEqual(board(d), ['!!! 2', '??? 1']); });
test('nonsense is refused', () => {
  const d = fresh(), ok = { id: B, key: K, n: 'B', run: run(1) };
  for (const bad of [null, {}, { ...ok, id: 'x' }, { ...ok, n: '<>' }, { ...ok, run: run(0.1) }, { ...ok, run: run(1, { k: 'tank' }) }, { ...ok, id: '__proto__' }, { ...ok, key: 'short' }]) assert.throws(() => add(d, bad), (e) => e.status === 400);
  assert.deepEqual(board(d), []); assert.equal(cleanRun(run(1e9)).km, 99); assert.equal(cleanRun(run('NaN')), null);
});
test('names and killers are cleaned up', () => { assert.equal(text('<img src=x onerror=alert(1)>', 40), 'img srcx onerroralert1'); assert.equal(text('a\u2019tall  fella!', 40), 'a\u2019tall fella!'); assert.equal(text('M\u0101ori', 9), 'M\u0101ori'); });
test('keys never leave the server', () => { const d = fresh(); put(d, 'Mike', 3); const s = JSON.stringify(list(d)); assert.ok(!s.includes(K) && !('h' in list(d)[0]) && !s.includes(Object.values(d.p)[0].h)); });
test('a name or a whole phone can be hidden', () => { const d = fresh(); put(d, 'Rude', 3); put(d, 'Mike', 2); put(d, 'Dave', 1, { id: B }); assert.deepEqual(board(d, ['rude']), ['Mike 2', 'Dave 1']); assert.deepEqual(board(d, [A]), ['Dave 1']); });
test('the board keeps 200 people and sends 60', () => { const d = fresh(); for (let i = 0; i < 260; i++) put(d, 'M' + i, 1 + i / 100, { id: 'many' + String(i).padStart(6, '0') }); assert.equal(Object.keys(d.p).length, 200); assert.equal(list(d).length, 60); });
test('twenty people finish at once and nobody gets lost', async () => {
  let file = null, ver = 0; const nap = () => new Promise((r) => setTimeout(r, Math.random() * 6));
  const store = { async load() { await nap(); return { d: file ? JSON.parse(file) : fresh(), tag: file ? ver : null }; }, async save(x, tag) { await nap(); if (tag !== (file ? ver : null)) return false; file = JSON.stringify(x); ver++; return true; } };
  await Promise.all([...Array(20)].map((_, i) => post(store, { id: 'player' + String(i).padStart(4, '0'), key: K, n: 'P' + i, run: run(1 + i / 10) }, 40)));
  assert.equal(list(JSON.parse(file)).length, 20); assert.equal(list(JSON.parse(file))[0].n, 'P19');
});

/* the harder game has a board of its own. Two pretend files stand in for the two real ones */
const files = () => { const f = {}; return { f, open: (name) => ({ async load() { return { d: f[name] ? JSON.parse(f[name].s) : fresh(), tag: f[name] ? f[name].v : null }; }, async save(x, tag) { const v = f[name] ? f[name].v : null; if (tag !== v) return false; f[name] = { s: JSON.stringify(x), v: (v || 0) + 1 }; return true; } }) }; };
const names = (L) => L.map((q) => q.n + ' ' + q.km);
const body = (n, km, o) => ({ id: A, key: K, n, run: run(km), ...o });
test('a run from the harder game goes on the new board and leaves the old one alone', async () => {
  const { f, open } = files(); await submit(open, body('Mike', 10.7)); const before = f['scores.json'].s;
  assert.deepEqual(names((await submit(open, body('Mike', 4.2, { v: 2 }))).list), ['Mike 4.2']); assert.equal(f['scores.json'].s, before);
});
test('a run from a page opened before the change still goes on the old board', async () => {
  const { f, open } = files(); await submit(open, body('Cory', 2.7)); assert.deepEqual(Object.keys(f), ['scores.json']);
});
test('the new game is sent both boards, an old page only gets the one it knows', async () => {
  const { open } = files(); await submit(open, body('Mike', 10.7)); await submit(open, body('Cory', 2.7, { id: B })); await submit(open, body('Cory', 3.1, { id: B, v: 2 }));
  const now = await answer(open, '2'), then = await answer(open, null);
  assert.deepEqual(names(now.list), ['Cory 3.1']); assert.deepEqual(names(now.old), ['Mike 10.7', 'Cory 2.7']); assert.deepEqual(names(then.list), ['Mike 10.7', 'Cory 2.7']); assert.ok(!('old' in then));
});
test('hidden names are hidden on both boards', async () => {
  const { open } = files(); await submit(open, body('Rude', 9)); await submit(open, body('Rude', 9, { v: 2 })); const q = await answer(open, '2', ['rude']); assert.deepEqual([q.list, q.old], [[], []]);
});
test('a made-up version is treated as the old game', async () => { const { f, open } = files(); await submit(open, body('Mike', 1, { v: '../x' })); assert.deepEqual(Object.keys(f), ['scores.json']); });

/* a pretend site with whole songs in it, less any files named in `lose`. Then the real build is run on it */
const buildWith = (songs, ...lose) => {
  const home = mkdtempSync(join(tmpdir(), 'bt-')), add = (f, s = 'x') => { const p = join(home, 'public', f); mkdirSync(dirname(p), { recursive: true }); writeFileSync(p, s); };
  for (const f of ['index.html', 'art.js', 'armsart.js', 'fonts.css', 'preview.jpg', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'manifest.webmanifest']) add(f);
  add('music/songs.json', JSON.stringify(songs));
  for (const [k, { n }] of Object.entries({ pie: { n: 18 }, ...songs })) for (let i = 0; i < n; i++) add(`music/${k}/${String(i).padStart(2, '0')}.mp3`);
  for (const f of lose) rmSync(join(home, 'public', f));
  try { return spawnSync(process.execPath, [fileURLToPath(new URL('./build.mjs', import.meta.url))], { cwd: home, encoding: 'utf8' }); } finally { rmSync(home, { recursive: true }); }
};
test('the site goes up when every song is whole', () => { const r = buildWith({ power: { n: 13 }, ego: { n: 12 } }); assert.equal(r.status, 0, r.stderr); assert.match(r.stdout, /3 songs/); });
test('the site stays as it was if a piece of a song is missing', () => { const r = buildWith({ power: { n: 13 }, ego: { n: 12 } }, 'music/ego/11.mp3'); assert.notEqual(r.status, 0); assert.match(r.stderr, /music\/ego\/11\.mp3/); });
test('the pie song has to be whole too', () => { const r = buildWith({}, 'music/pie/17.mp3'); assert.notEqual(r.status, 0); assert.match(r.stderr, /music\/pie\/17\.mp3/); });
