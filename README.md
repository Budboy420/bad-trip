# Bad Trip

All you wanted was a pie. A 2D car roguelite that runs in a phone browser: five cars, five bosses, eight hitchhikers and one scoreboard shared by everyone who plays.

## What's where

| Folder or file | What it is |
| --- | --- |
| `src/` | The game. Plain JavaScript, no framework |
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

## Hosting

It runs on Vercel. The scoreboard is one private file in a Vercel Blob store connected to the project, so there are no keys to look after. If the site is put up without the whole repo, `build.mjs` fetches `public/` from the commit named in `game.json`.

## The scoreboard

At the end of every run the game asks whose it was, with the last name already typed in. Each name gets one line with its best run on it, so several people can share a phone. The other runs stay on the phone they were driven on.

Each phone makes up its own id and secret key the first time somebody saves a run. The board keeps the names, the best runs and a hash of the key, and never sends the hash back out. Scores come from the player's own phone, so somebody who knows their way around a browser could fake one. To take a name down, add it to `blocked.js` and put the site up again.

## Fonts

Londrina Solid and Rubik Wet Paint, both under the SIL Open Font License 1.1.
