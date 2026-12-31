// Makes sure the game is in public/ before the site goes up.
// If the whole repo is here there is nothing to do. If not, game.json says which commit to fetch it from.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';

const NEED = ['index.html', 'art.js', 'armsart.js', 'fonts.css', 'preview.jpg', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'manifest.webmanifest', 'music/songs.json', 'music/pie/00.mp3'];
const missing = () => NEED.filter((f) => !existsSync('public/' + f));

/* every file in a .tar: a 512 byte label, then the file padded out to the next 512 */
function* untar(b) {
  for (let i = 0; i + 512 <= b.length; ) {
    const s = (a, n) => b.toString('utf8', i + a, i + a + n).split('\0')[0];
    const name = s(0, 100), size = parseInt(s(124, 12).trim() || '0', 8), type = s(156, 1), dir = s(345, 155);
    if (!name) return;
    if (type === '0' || type === '') yield { name: dir ? dir + '/' + name : name, body: b.subarray(i + 512, i + 512 + size) };
    i += 512 + Math.ceil(size / 512) * 512;
  }
}
async function download(url, tries = 5) {
  for (let i = 1; ; i++) {
    try {
      const r = await fetch(url);
      if (r.ok) return Buffer.from(await r.arrayBuffer());
      throw new Error(url + ' said ' + r.status);
    } catch (e) {
      if (i >= tries) throw e;
      console.log(String(e.message || e), 'trying again');
      await new Promise((f) => setTimeout(f, 1500 * i));
    }
  }
}

if (missing().length) {
  const { repo, commit, from } = JSON.parse(readFileSync('game.json', 'utf8'));
  if (!/^[0-9a-f]{40}$/.test(commit)) throw new Error('game.json needs the full commit id');
  for (const f of untar(gunzipSync(await download((from || 'https://codeload.github.com') + '/' + repo + '/tar.gz/' + commit)))) {
    const m = /^[^/]+\/(public\/(?:[\w-]+\/)*)([\w-][\w.-]*)$/.exec(f.name);
    if (m) { mkdirSync(m[1], { recursive: true }); writeFileSync(m[1] + m[2], f.body); }
  }
}
if (missing().length) throw new Error('Missing from public/: ' + missing().join(', '));

/* a song cuts out if one of its pieces is missing, so every piece has to be there. The pie song isn't in the list because it's built into the game */
const songs = { pie: { n: 18 }, ...JSON.parse(readFileSync('public/music/songs.json', 'utf8')) };
const pieces = Object.entries(songs).flatMap(([k, { n }]) => Array.from({ length: n }, (_, i) => `music/${k}/${String(i).padStart(2, '0')}.mp3`));
const lost = pieces.filter((f) => !existsSync('public/' + f));
if (lost.length) throw new Error('Songs with pieces missing: ' + lost.join(', '));
console.log(`Game is in public/. index.html is ${Math.round(readFileSync('public/index.html').length / 1024)} KB, with ${Object.keys(songs).length} songs in ${pieces.length} pieces`);
