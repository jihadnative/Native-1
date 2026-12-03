"""Build the site for native.works. Cloudflare uses this via wrangler.jsonc;
netlify.toml retains the same build for the previous host.

It copies only the site's own files, then makes the published home page
public: grid.html (and an index.html copy, the home page) lose their
noindex and gain Google Analytics and the link-preview tags. The preview
description is the site's first line (LINES[0] in grid.js), so it follows
the opening copy. The repo's own grid.html keeps its noindex, for previews.

usage: python3 tools/build_site.py [out]   (default dist)
"""
import html
import json
import os
import re
import shutil
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, sys.argv[1] if len(sys.argv) > 1 else 'dist')

# What the site is made of; nothing else is published (not tools/, the
# README, the PDF or the repo's own files).
FILES = ['grid.html', 'grid.css', 'grid.js', 'styles.css', 'article.js', '_redirects', 'favicon.ico']
FOLDERS = ['articles', 'assets']

GA_ID = 'G-67FH26N2ZW'
TITLE = 'NATIVE - A Creative Studio for Technology Founders'
CARD = 'https://native.works/assets/brand/og/native-og'
CARD_ALT = 'The Native tree, and the line: Native is a writing and design studio that helps technology companies find their believers'


def first_line():
    """The site's tagline: the first of the opening sentences, as plain text."""
    js = open(os.path.join(ROOT, 'grid.js'), encoding='utf-8').read()
    m = re.search(r"const LINES = \[\s*(?://[^\n]*\n\s*)*'((?:[^'\\]|\\.)*)'", js)
    if not m:
        sys.exit('build_site: the first line (LINES[0]) was not found in grid.js')
    return m.group(1).replace("\\'", "'").replace('*', '')


def head_tags():
    return analytics() + card_tags(TITLE, first_line(), CARD_ALT)


def analytics():
    return f'''  <script async src="https://www.googletagmanager.com/gtag/js?id={GA_ID}"></script>
  <script>window.dataLayer = window.dataLayer || []; function gtag(){{dataLayer.push(arguments);}} gtag('js', new Date()); gtag('config', '{GA_ID}');</script>
'''


def card_tags(title, line, alt):
    d = html.escape(line, quote=True)
    t = html.escape(title, quote=True)
    a = html.escape(alt, quote=True)
    return f'''  <meta name="description" content="{d}">
  <meta property="og:title" content="{t}">
  <meta property="og:description" content="{d}">
  <meta property="og:type" content="website">
  <meta property="og:image" content="{CARD}.gif">
  <meta property="og:image:type" content="image/gif">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="{a}">
  <meta property="og:video" content="{CARD}.mp4">
  <meta property="og:video:secure_url" content="{CARD}.mp4">
  <meta property="og:video:type" content="video/mp4">
  <meta property="og:video:width" content="1200">
  <meta property="og:video:height" content="630">
  <meta property="og:site_name" content="NATIVE">
  <meta property="og:locale" content="en_US">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="{t}">
  <meta name="twitter:description" content="{d}">
  <meta name="twitter:image" content="{CARD}.png">
  <meta name="twitter:image:alt" content="{a}">
'''


def main():
    if os.path.exists(OUT):
        shutil.rmtree(OUT)
    os.makedirs(OUT)
    for f in FILES:
        shutil.copy2(os.path.join(ROOT, f), os.path.join(OUT, f))
    for d in FOLDERS:
        shutil.copytree(os.path.join(ROOT, d), os.path.join(OUT, d))
    page = open(os.path.join(ROOT, 'grid.html'), encoding='utf-8').read()
    page = page.replace('  <meta name="robots" content="noindex">\n', '')
    if 'noindex' in page:
        sys.exit('build_site: grid.html still says noindex')
    page, n = re.subn(r'(  <base href="/">\n)', lambda m: m.group(1) + head_tags(), page, count=1)
    if n != 1:
        sys.exit('build_site: <base href="/"> not found in grid.html')
    for name in ('grid.html', 'index.html'):
        open(os.path.join(OUT, name), 'w', encoding='utf-8').write(page)
    pieces(page)
    print(f'built {os.path.relpath(OUT, ROOT)}/')


def piece_tags(w, slug):
    """A piece's own link preview: its title and line, and its picture when it
    names one ("share" in the Writing list), else the site's card."""
    t = html.escape(f"{w['title']} — Native", quote=True)
    d = html.escape(re.sub(r'<[^>]+>', '', w.get('dek', '')), quote=True)
    url = f'https://native.works/writing/{slug}'
    if not w.get('share'):
        return analytics() + card_tags(f"{w['title']} — Native", re.sub(r'<[^>]+>', '', w.get('dek', '')), CARD_ALT).replace('content="website"', 'content="article"') + f'  <meta property="og:url" content="{url}">\n'
    from struct import unpack
    img = os.path.join(ROOT, w['share'])
    with open(img, 'rb') as f:
        head = f.read(24)
    width, height = unpack('>II', head[16:24]) if head[:8] == b'\x89PNG\r\n\x1a\n' else (1200, 630)
    src = 'https://native.works/' + w['share']
    a = html.escape(w.get('shareAlt', w['title']), quote=True)
    return analytics() + f'''  <meta name="description" content="{d}">
  <meta property="og:title" content="{t}">
  <meta property="og:description" content="{d}">
  <meta property="og:type" content="article">
  <meta property="og:url" content="{url}">
  <meta property="og:image" content="{src}">
  <meta property="og:image:type" content="image/png">
  <meta property="og:image:width" content="{width}">
  <meta property="og:image:height" content="{height}">
  <meta property="og:image:alt" content="{a}">
  <meta property="og:site_name" content="NATIVE">
  <meta property="og:locale" content="en_US">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="{t}">
  <meta name="twitter:description" content="{d}">
  <meta name="twitter:image" content="{src}">
  <meta name="twitter:image:alt" content="{a}">
'''


def pieces(page):
    """Each piece in the Writing list gets a page of its own at
    /writing/<name>: the site's page with that piece's title and link
    preview, so a shared link shows the piece. _redirects sends each
    address to its page ahead of the catch-all."""
    m = re.search(r'<script id="writing" type="application/json">(.*?)</script>', page, re.S)
    if not m:
        sys.exit('build_site: the Writing list was not found in grid.html')
    base = re.sub(r'  <script async src="https://www.googletagmanager.com.*?<meta name="twitter:image:alt"[^>]*>\n', '', page, count=1, flags=re.S)
    os.makedirs(os.path.join(OUT, 'writing'), exist_ok=True)
    rules = []
    for w in json.loads(m.group(1))['pieces']:
        slug = os.path.splitext(os.path.basename(w['href']))[0]
        p = base.replace('  <base href="/">\n', '  <base href="/">\n' + piece_tags(w, slug), 1)
        p = re.sub(r'<title>.*?</title>', f"<title>{html.escape(w['title'])} — Native</title>", p, count=1, flags=re.S)
        open(os.path.join(OUT, 'writing', slug + '.html'), 'w', encoding='utf-8').write(p)
        rules.append(f'/writing/{slug}  /writing/{slug}.html  200')
    r = os.path.join(OUT, '_redirects')
    text = open(r, encoding='utf-8').read()
    if '/writing/*' not in text:
        sys.exit('build_site: the /writing/* rule was not found in _redirects')
    text = text.replace('/writing/*', '\n'.join(rules) + '\n/writing/*', 1)
    open(r, 'w', encoding='utf-8').write(text)


if __name__ == '__main__':
    main()
