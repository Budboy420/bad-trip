# Bad Trip

All you wanted was a pie. A 2D car roguelite that runs in a phone browser: five cars, five bosses, eight hitchhikers and one scoreboard shared by everyone who plays.

## What's where

| Folder or file | What it is |
| --- | --- |
| `src/` | The game. Plain JavaScript, no framework |
| `src/armsart.js` | Pictures of every weapon part, photographed from the 3D models |
| `models/` | Those 3D models, written in Python for Blender |
| `make.py` | Joins `src/` into one page in `public/` |
| `public/` | The finished site |
| `public/music/` | The songs, cut into 15 second files. `songs.json` lists the ones that belong to a single trip |
| `api/board.js` | The scoreboard. `GET` reads it, `POST` adds a run |
| `lib/board.js` | The scoreboard's rules, tested by `test.mjs` |
| `blocked.js` | Names or phones to keep off the board |

## Changing the game

1. Edit something in `src/`.
2. Run `python3 make.py`.
3. Open `public/index.html` in a browser. The scoreboard and the songs need the real site, and everything else works.
4. Commit `src/` and `public/` together, then put the site up again.

## Changing how a weapon looks

Every weapon is a small 3D model, photographed from above. You need Python with `bpy` (Blender as a Python module), `numpy` and `pillow`.

1. Find it in `models/`. `w1.py` has the guns and the saws, `w5.py` the cat, the jandals and the bins, and so on. Each part is one short function.
2. Run its file with the part's name, such as `python3 w5.py cat0`. The picture lands in `models/out/`.
3. Run `python3 pack.py` to put the pictures in `src/armsart.js`, then `python3 make.py`.

`src/arms.js` decides where each part sits on the car and how it moves.

## Hosting

It runs on Vercel. The scoreboard is one private file in a Vercel Blob store connected to the project, so there are no keys to look after. If the site is put up without the whole repo, `build.mjs` fetches `public/` from the commit named in `game.json`. It stops before anything goes live if a piece of a song is missing.

## The scoreboard

There are two. The game got a lot harder on 31 December 2026, so distances from before then stay on a board of their own (`scores.json`) and everything since goes on the new one (`scores-2.json`). The game shows the old one on its own page. A tab that was opened before the change still adds to the old board.

At the end of every run the game asks whose it was, with the last name already typed in. Each name gets one line with its best run on it, so several people can share a phone. The other runs stay on the phone they were driven on.

Each phone makes up its own id and secret key the first time somebody saves a run. The board keeps the names, the best runs and a hash of the key, and never sends the hash back out. Scores come from the player's own phone, so somebody who knows their way around a browser could fake one. To take a name down, add it to `blocked.js` and put the site up again.

## Fonts

Londrina Solid and Rubik Wet Paint, both under the SIL Open Font License 1.1.
