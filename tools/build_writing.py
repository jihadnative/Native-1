"""Build a page for each piece of writing, from native.works.

Each page: the main title, then a short list of the piece's sections on the
left that stays in view and jumps smoothly to each one, beside the text.

Articles are read from tools/cache/<slug>.html (a saved copy of the page on
native.works); delete a cached file to fetch it again. Their images are
copied, untouched, into assets/writing/ the first time they're needed.
Titles, standfirsts, dates and bylines come from the tiles on writing.html.

usage: python3 tools/build_writing.py
"""
import html
import re
import subprocess
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CACHE = ROOT / 'tools' / 'cache'
IMAGES = ROOT / 'assets' / 'writing'
SITE = 'https://native.works'
CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
CSS_VERSION = 54


def fetch(slug):
    path = CACHE / f'{slug}.html'
    if not path.exists():
        CACHE.mkdir(parents=True, exist_ok=True)
        dom = subprocess.run([CHROME, '--headless=new', '--disable-gpu', '--virtual-time-budget=6000',
                              '--dump-dom', f'{SITE}/{slug}'], capture_output=True, text=True).stdout
        path.write_text(dom)
    return path.read_text()


def tiles():
    """The pieces as listed on writing.html, in order."""
    page = (ROOT / 'writing.html').read_text()
    out = []
    for m in re.finditer(r'<a class="writing-card [a-z]+" href="([^"]+)">\s*<div>\s*<h2>(.*?)</h2>\s*<p>(.*?)</p>\s*</div>\s*'
                         r'<div class="writing-meta"><small>(.*?)</small><small>(.*?)</small></div>', page, re.S):
        href, title, dek, date, byline = m.groups()
        slug = href.rstrip('/').split('/')[-1].replace('writing-', '').replace('.html', '')
        out.append(dict(slug=slug, title=title, dek=dek, date=date, byline=byline))
    return out


def local(src):
    """A native.works image, copied once into assets/writing/ as it is."""
    path = src.split('native.works/', 1)[-1].lstrip('/')
    name = path.split('/')[-1]
    dest = IMAGES / name
    if not dest.exists():
        IMAGES.mkdir(parents=True, exist_ok=True)
        with urllib.request.urlopen(f'{SITE}/{path}') as r:
            dest.write_bytes(r.read())
    return f'../assets/writing/{name}'


def body_of(dom):
    """The article's text, with the site's own markup cleaned away."""
    start = None
    for marker in ('<div class="writing-text">', '<div class="philosophy-body">'):
        i = dom.find(marker)
        if i != -1:
            start = i + len(marker)
            break
    end = min(x for x in (dom.find('</section>', start), dom.find('</article>', start)) if x != -1)
    body = dom[start:end]
    body = re.sub(r'(\s*</div>)+\s*$', '', body)
    return body


def clean(body, slugs):
    # Upright type throughout: no italics.
    body = re.sub(r'</?(em|i)>', '', body)
    # Short muted lines under images are captions.
    body = body.replace('<p class="text-muted">', '<p class="caption">')
    body = re.sub(r'<p class="[^"]*text-muted[^"]*">', '<p class="caption">', body)
    # Images from native.works are copied into the site; others stay linked.
    body = re.sub(r'<img src="(?!https?:)/?([^"]+)"', lambda m: f'<img src="{local(m.group(1))}"', body)
    body = re.sub(r'<img src="https?://native\.works/([^"]+)"', lambda m: f'<img src="{local(m.group(1))}"', body)
    body = re.sub(r'(<img [^>]*?) class="[^"]*"', r'\1', body)
    body = body.replace('<img ', '<img loading="lazy" decoding="async" ')
    # Links between pieces stay on this site; other site links go to native.works.
    def link(m):
        target = m.group(1).strip('/')
        return f'href="{target}.html"' if target in slugs else f'href="{SITE}/{target}"'
    body = re.sub(r'href="/([^"]*)"', link, body)
    body = body.replace('target="_blank"', 'target="_blank" rel="noopener"')
    return body.strip()


def sections(body):
    """Each h2 becomes a stop in the left-hand list; give each an id."""
    found, used = [], set()

    def name(m):
        attrs, text = m.group(1), m.group(2)
        # No section numbering on this site: drop a leading "I." or "3." from headings.
        text = re.sub(r'^\s*(?:[IVXLC]+|\d+)\.\s+', '', text)
        label = re.sub(r'<[^>]+>', '', text).strip()
        sid = re.search(r'id="([^"]+)"', attrs)
        sid = sid.group(1) if sid else re.sub(r'[^a-z0-9]+', '-', label.lower()).strip('-')
        while sid in used:
            sid += '-2'
        used.add(sid)
        found.append((sid, html.unescape(label)))
        return f'<h2 id="{sid}">{text}</h2>'

    body = re.sub(r'<h2([^>]*)>(.*?)</h2>', name, body, flags=re.S)
    return body, found


def banner(dom):
    m = re.search(r'<img src="([^"]+)"[^>]*class="banner-img"', dom)
    if not m:
        return ''
    src = m.group(1)
    if not src.startswith('http') or 'native.works' in src:
        src = local(src)
    return f'<img class="article-banner" src="{src}" alt="" decoding="async">'


def page(t, body, secs, ban):
    items = '\n'.join(f'          <li><a href="#{sid}">{html.escape(label)}</a></li>' for sid, label in secs)
    nav = (f'''        <nav class="article-nav" aria-label="Sections">
          <a class="article-top" href="#top">{t["title"]}</a>
        <ul>
{items}
        </ul>
        </nav>''' if secs else f'''        <nav class="article-nav" aria-label="Sections">
          <a class="article-top" href="#top">{t["title"]}</a>
        </nav>''')
    return f'''<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <!-- The text the site's reader shows at /writing/{t["slug"]}; a visit here goes there. -->
  <script>if (/^https?:$/.test(location.protocol)) location.replace('/writing/{t["slug"]}');</script>
  <title>{t["title"]} — Native</title>
  <link rel="icon" href="/favicon.ico" sizes="any">
  <link rel="icon" type="image/png" href="/assets/brand/favicon-32.png" sizes="32x32">
  <link rel="apple-touch-icon" href="/assets/brand/apple-touch-icon.png">
  <link rel="stylesheet" href="../styles.css?v={CSS_VERSION}">
</head>
<body class="scrolling article-page">
  <nav class="nav">
    <a href="/">Home</a>
    <a href="/writing" aria-current="page">Writing</a>
  </nav>

  <!-- Generated by tools/build_writing.py from native.works/{t["slug"]}. -->
  <main class="article" id="top">
    <header class="article-head">
      <a class="case-back" href="/writing">All writing</a>
      <h1>{t["title"]}</h1>
      <p class="article-dek">{t["dek"]}</p>
      <p class="article-meta">{t["date"]} · {t["byline"]}</p>
    </header>

    <div class="article-grid">
{nav}

      <div class="article-body">
        {ban}
{body}
      </div>
    </div>
  </main>
  <script src="../article.js?v=1"></script>
</body>
</html>
'''


def main():
    pieces = tiles()
    slugs = {t['slug'] for t in pieces}
    for t in pieces:
        dom = fetch(t['slug'])
        body, secs = sections(clean(body_of(dom), slugs))
        (ROOT / 'articles' / f'{t["slug"]}.html').write_text(page(t, body, secs, banner(dom)))
        print(f'articles/{t["slug"]}.html', len(secs), 'sections')
    # The tiles on writing.html open these pages.
    w = (ROOT / 'writing.html').read_text()
    w = re.sub(rf'href="{re.escape(SITE)}/([a-z0-9-]+)"', lambda m: f'href="articles/{m.group(1)}.html"' if m.group(1) in slugs else m.group(0), w)
    (ROOT / 'writing.html').write_text(w)


if __name__ == '__main__':
    main()
