// The rules for the scoreboard. Storage is passed in, so this can be tested without the internet.
import { createHash } from 'node:crypto';

const KEEP = 200; // players remembered
const SHOW = 60; // players sent back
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
/* what everybody gets to see: no keys in here */
export function list(d, blocked = []) {
  return Object.entries(d.p || {}).filter(([id, q]) => q.km > 0 && !blocked.includes(id) && !blocked.includes(q.n))
    .map(([id, { h, ...q }]) => ({ id, ...q })).sort((a, b) => b.km - a.km).slice(0, SHOW);
}
/* puts a run on the board. Returns true if there is something new to save */
export function add(d, body, now = Date.now()) {
  const id = String(body?.id || ''), key = String(body?.key || ''), n = text(body?.n, 14), run = cleanRun(body?.run);
  if (!/^[a-z0-9]{8,16}$/.test(id) || !/^[a-z0-9]{16,40}$/.test(key) || !n || !run) throw Object.assign(new Error('That run does not look right'), { status: 400 });
  d.p ||= {};
  const was = d.p[id], h = hash(key);
  if (was && was.h !== h) throw Object.assign(new Error('That name belongs to another phone'), { status: 403 });
  if (was && was.n === n && was.km >= run.km) return false;
  d.p[id] = was && was.km >= run.km ? { ...was, n } : { h, n, ...run, at: now };
  const all = Object.entries(d.p);
  if (all.length > KEEP) d.p = Object.fromEntries(all.sort((a, b) => b[1].km - a[1].km).slice(0, KEEP));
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
