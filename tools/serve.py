"""Serve the site locally the way Netlify does (see _redirects): /about,
/contact, /writing and /writing/<name> open grid.html, which shows the page the path
names; everything else is served as it is.

usage: python3 tools/serve.py [port]   (default 5240)
"""
import http.server
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PAGES = re.compile(r'^/$|^/(about|writing|contact)(/[^/]+)?/?$')


class Site(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT, **kwargs)

    def translate_path(self, path):
        if PAGES.match(path.split('?', 1)[0].split('#', 1)[0]):
            return os.path.join(ROOT, 'grid.html')
        return super().translate_path(path)


if __name__ == '__main__':
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 5240
    print(f'http://localhost:{port}/')
    http.server.ThreadingHTTPServer(('', port), Site).serve_forever()
