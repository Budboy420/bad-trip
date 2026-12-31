// The rules for the scoreboard. Storage is passed in, so this can be tested without the internet.
import { createHash } from 'node:crypto';

const KEEP = 200; // people remembered
const SHOW = 60; // people sent back
const NAMES = 12; // people who can share one phone
const CARS = new Set(['ss', 'mower', 'van', 'hearse', 'racer']);
const hash = (s) => createHash('sha256').update(String(s)).digest('hex').slice(0, 32);
const num = (v, lo, hi, d = 0) => { v = Number(v); return Number.isFinite(v) ? Math.min(hi, Math.max(lo, v)) : d; };
export const text = (v, n) => String(v ?? '').replace(/[^\p{L}\p{N} .,'\u2019!?&+-]/gu, '').replace(/\s+/g, ' ').trim().slice(0, n);

/* one run, with anything odd trimmed off */
export function cleanRun(r) {
  if (!r || typeof r !== 'object') return null;
  const km = Math.round(num(r.km, 0, 99) * 10) / 10;
  if (km < 0.3 || !CARS.has(r.k)) return null;
  const g = r.g || {};
  return { km, k: r.k, c: Math.round(num(r.c, 1, 99999, 1)), t: Math.round(num(r.t, 1, 99, 1)), kills: Math.round(num(r.n, 0, 1e6)), by: text(r.by, 40), pie: r.pie ? 1 : 0,
    w: text(r.w, 48), s: Math.round(num(r.s, 0, 100)), p: Math.round(num(r.p, 0, 1e12)), g: { g: Math.round(num(g.g, 0, 4)), b: Math.round(num(g.b, 0, 4)), w: Math.round(num(g.w, 0, 4)) } };
}
/* the same person however they type it. Each one has a row of their own: the phone's id, then the name */
const same = (n) => n.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '') || n.toLowerCase();
const row = (id, n) => id + '~' + same(n);
/* scores saved before names had their own rows sit under the phone's id alone */
const everyone = (d) => Object.entries(d.p || {}).map(([k, q]) => [k.includes('~') ? k : row(k, q.n), q]);
const furthest = (a, b) => b[1].km - a[1].km;

/* what everybody gets to see: no keys in here */
export function list(d, blocked = []) {
  const hidden = (k, q) => blocked.some((b) => b === k || b === k.split('~')[0] || same(b) === same(q.n));
  return everyone(d).filter(([k, q]) => q.km > 0 && !hidden(k, q)).sort(furthest).slice(0, SHOW).map(([id, { h, ...q }]) => ({ id, ...q }));
}
/* puts a run on the board. `from` is the old name when somebody is correcting one. Returns true if there is something new to save */
export function add(d, body, now = Date.now()) {
  const id = String(body?.id || ''), key = String(body?.key || ''), n = text(body?.n, 14), run = cleanRun(body?.run);
  if (!/^[a-z0-9]{8,16}$/.test(id) || !/^[a-z0-9]{16,40}$/.test(key) || !n || !run) throw Object.assign(new Error('That run does not look right'), { status: 400 });
  const h = hash(key), all = everyone(d), mine = ([k]) => k.startsWith(id + '~');
  if (all.some((e) => mine(e) && e[1].h !== h)) throw Object.assign(new Error('That name belongs to another phone'), { status: 403 });
  d.p = Object.fromEntries(all);
  const who = row(id, n), was = text(body.from, 14), from = was ? row(id, was) : who, moved = from !== who && d.p[from];
  const best = [d.p[who], d.p[from]].filter(Boolean).sort((a, b) => b.km - a.km)[0], keep = best && best.km >= run.km;
  if (keep && best.n === n && !moved) return false;
  if (moved) delete d.p[from];
  d.p[who] = keep ? { ...best, n } : { h, n, ...run, at: now };
  for (const [k] of Object.entries(d.p).filter(mine).sort(furthest).slice(NAMES)) delete d.p[k];
  const left = Object.entries(d.p);
  if (left.length > KEEP) d.p = Object.fromEntries(left.sort(furthest).slice(0, KEEP));
  return true;
}
/* load, change, save. If somebody else saved in between, start again from what they saved */
export async function post(store, body, tries = 5) {
  for (let i = 0; i < tries; i++) {
    const { d, tag } = await store.load();
    if (!add(d, body)) return d;
    if (await store.save(d, tag)) return d;
    await new Promise((r) => setTimeout(r, 60 + Math.random() * 140 * (i + 1)));
  }
  throw Object.assign(new Error('Busy. Try again in a second'), { status: 503 });
}

/* The game got a lot harder at version 2, so distances from before then have a board of their own.
   A page that was opened before the change says nothing about versions and keeps using the old one */
const RULES = '2', OLD = 'scores.json', NEW = 'scores-2.json';
const fileFor = (v) => (String(v ?? '') === RULES ? NEW : OLD);
/* `open` turns a file name into a store. Both of these say what to send back */
export async function submit(open, body, blocked = []) {
  return { list: list(await post(open(fileFor(body?.v)), body), blocked) };
}
export async function answer(open, v, blocked = []) {
  const show = async (file) => list((await open(file).load()).d, blocked);
  if (fileFor(v) === OLD) return { list: await show(OLD) };
  const [now, old] = await Promise.all([show(NEW), show(OLD)]);
  return { list: now, old };
}
