#!/usr/bin/env python3
"""Turns src/ into the website in public/. Run it after changing anything in src/: python3 make.py"""
import json, os, shutil

HERE = os.path.dirname(os.path.abspath(__file__))
SRC, OUT = os.path.join(HERE, 'src'), os.path.join(HERE, 'public')
URL = 'https://bad-trip-game.vercel.app'
ABOUT = 'All you wanted was a pie. A free car game about demons, space wizards and a very long Thursday.'
# The order matters: everything ends up in one script
PARTS = '''data sound fx tunes sprites cars rigs ground game weapons arsenal trips toys dragon art2 art3 art4 beings titans
riders moves draw draw2 arms riderart ui shop story home crew'''.split()


def read(name):
    with open(os.path.join(SRC, name), encoding='utf-8') as f:
        return f.read()


page = read('shell.html').replace('/*SCRIPT*/', '\n'.join(read(p + '.js').rstrip() for p in PARTS)).replace('/*DEV*/', '')


def swap(old, new):
    global page
    if page.count(old) != 1:
        raise SystemExit(f'Expected to find this once: {old[:60]}')
    page = page.replace(old, new)


# Claude reads this tag. Nobody else needs it
at = page.index('<meta name="claude:search"')
page = page[:at] + page[page.index('>', at) + 2:]
swap('<title>Bad Trip prototype</title>', f'''<title>Bad Trip</title>
<meta name="description" content="{ABOUT}">
<meta property="og:type" content="website"><meta property="og:title" content="Bad Trip"><meta property="og:description" content="{ABOUT}"><meta property="og:url" content="{URL}/"><meta property="og:image" content="{URL}/preview.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#14162a"><link rel="icon" type="image/png" sizes="192x192" href="icon-192.png"><link rel="apple-touch-icon" href="icon-180.png"><link rel="manifest" href="manifest.webmanifest"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-status-bar-style" content="black"><meta name="apple-mobile-web-app-title" content="Bad Trip">''')
# This line is what switches the shared scoreboard on
swap('<script src="art.js"></script>', f"<script>window.BT_SITE={{api:'/api/board',url:'{URL}'}}</script>\n<script src=\"art.js\"></script>\n<script src=\"armsart.js\"></script>")

os.makedirs(OUT, exist_ok=True)
with open(os.path.join(OUT, 'index.html'), 'w', encoding='utf-8') as f:
    f.write(page)
for name in ('art.js', 'armsart.js', 'fonts.css'):
    shutil.copy(os.path.join(SRC, name), os.path.join(OUT, name))
with open(os.path.join(OUT, 'manifest.webmanifest'), 'w', encoding='utf-8') as f:
    icon = lambda n, **k: {'src': f'icon-{n}.png', 'sizes': f'{n}x{n}', 'type': 'image/png', **k}
    json.dump({'name': 'Bad Trip', 'short_name': 'Bad Trip', 'description': ABOUT, 'start_url': '/', 'display': 'fullscreen',
               'background_color': '#14162a', 'theme_color': '#14162a', 'icons': [icon(192), icon(512), icon(512, purpose='maskable')]}, f, indent=1)
print({f: os.path.getsize(os.path.join(OUT, f)) for f in sorted(os.listdir(OUT))})
