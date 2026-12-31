// GET gives you the scoreboard. POST puts your best run on it. ?v=2, or v: 2 in the run, means the harder game.
import { get, put, BlobPreconditionFailedError } from '@vercel/blob';
import { answer, submit } from '../lib/board.js';
import blocked from '../blocked.js';

const open = (FILE) => ({
  async load() {
    const r = await get(FILE, { access: 'private', useCache: false });
    if (!r || r.statusCode !== 200) return { d: { p: {} }, tag: null };
    return { d: await new Response(r.stream).json(), tag: r.blob.etag };
  },
  /* only saves over the copy it was given, so two people finishing at once can't wipe each other */
  async save(d, tag) {
    try {
      await put(FILE, JSON.stringify(d), { access: 'private', contentType: 'application/json', cacheControlMaxAge: 60, ...(tag ? { ifMatch: tag } : { allowOverwrite: false }) });
      return true;
    } catch (e) {
      if (e instanceof BlobPreconditionFailedError || !tag && /already exists/i.test(e.message)) return false;
      throw e;
    }
  },
});
const reply = (body, status = 200, cache = 'no-store') => Response.json(body, { status, headers: { 'cache-control': cache, 'x-content-type-options': 'nosniff' } });
const seen = new Map();
const tooFast = (ip) => { const now = Date.now(), L = (seen.get(ip) || []).filter((t) => now - t < 60000); L.push(now); seen.set(ip, L); if (seen.size > 500) seen.clear(); return L.length > 12; };

export async function GET(request) {
  try { return reply(await answer(open, new URL(request.url, 'http://localhost').searchParams.get('v'), blocked), 200, 'public, max-age=0, s-maxage=60, stale-while-revalidate=60'); }
  catch (e) { console.error(e); return reply({ error: 'The board is having a lie down' }, 500); }
}
export async function POST(request) {
  try {
    if (tooFast(request.headers.get('x-forwarded-for') || '')) return reply({ error: 'Slow down' }, 429);
    const raw = await request.text();
    if (raw.length > 4000) return reply({ error: 'Too big' }, 413);
    let body; try { body = JSON.parse(raw); } catch { return reply({ error: 'That is not a run' }, 400); }
    return reply(await submit(open, body, blocked));
  } catch (e) { if (!e.status) console.error(e); return reply({ error: e.status ? e.message : 'The board is having a lie down' }, e.status || 500); }
}
