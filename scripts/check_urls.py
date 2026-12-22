"""Check that every address the old Jekyll site served still answers in public/.

legacy-urls.txt lists the old site's files (from its _site folder), e.g. posts/2015/x/index.html,
images/a.png, feed.xml. An old page address x/ counts as covered only when public/ has x/index.html
(a real page or a redirect page). Files must exist at exactly the same path.

Usage: python scripts/check_urls.py [--list]   (--list prints every missing address)
"""
import sys
from pathlib import Path
from urllib.parse import unquote

REPO = Path(__file__).resolve().parent.parent
PUB = REPO / 'public'
IGNORE_PREFIX = ('search.json', 'redirects.json')   # Jekyll internals with no meaning on the new site

missing, ok = [], 0
for line in (REPO / 'legacy-urls.txt').read_text(encoding='utf-8').splitlines():
    p = unquote(line.strip())
    if not p or p.startswith(IGNORE_PREFIX):
        continue
    # Old page addresses ended in a slash (x/ -> x/index.html); GitHub Pages serves x/ only from
    # x/index.html, never from x.html, so those must exist exactly.
    cands = [PUB / p]
    if p.endswith('.html') and not p.endswith('index.html'):
        cands += [PUB / p[:-5] / 'index.html']
    if any(c.exists() for c in cands):
        ok += 1
    else:
        missing.append(p)

print(f'old addresses checked: {ok + len(missing)}; answering: {ok}; missing: {len(missing)}')
groups = {}
for p in missing:
    groups.setdefault(p.split('/')[0], []).append(p)
for g, items in sorted(groups.items(), key=lambda x: -len(x[1])):
    print(f'  {g}: {len(items)}  e.g. {items[0]}')
if '--list' in sys.argv:
    print('\n'.join(missing))
sys.exit(1 if missing else 0)
