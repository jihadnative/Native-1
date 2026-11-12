"""Build the site for native.works: Netlify runs this on every push to main
(see netlify.toml) and publishes the folder it writes.

It copies only the site's own files, then makes the published home page
public: grid.html (and an index.html copy, the home page) lose their
noindex and gain Google Analytics and the link-preview tags. The preview
description is the site's first line (LINES[0] in grid.js), so it follows
the opening copy. The repo's own grid.html keeps its noindex, for previews.

usage: python3 tools/build_site.py [out]   (default dist)
"""
import html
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
    d = html.escape(first_line(), quote=True)
    t = html.escape(TITLE, quote=True)
    a = html.escape(CARD_ALT, quote=True)
    return f'''  <script async src="https://www.googletagmanager.com/gtag/js?id={GA_ID}"></script>
  <script>window.dataLayer = window.dataLayer || []; function gtag(){{dataLayer.push(arguments);}} gtag('js', new Date()); gtag('config', '{GA_ID}');</script>
  <meta name="description" content="{d}">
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
    print(f'built {os.path.relpath(OUT, ROOT)}/')


if __name__ == '__main__':
    main()
