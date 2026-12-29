"""Run after `npx quartz build`. Works on public/.

1. Copies legacy/ (old images and files) and models/ (interactive models, served at /models/) into
   public/ unchanged, so old file links keep working.
2. Writes redirect pages for every old address listed in a page's `redirect_from`, and for the
   extra addresses in legacy/redirects.yml and legacy/tag-redirects.yml (old tag pages). Each old address gets both forms, x.html and x/index.html,
   because GitHub Pages does not add or drop trailing slashes.
3. Writes static/jmk-lang.json (page slug -> en/fi) for the language switch in jmk-explorer.js.
4. Copies the RSS feed to the old feed addresses (feed.xml, notebook.xml).

Usage: python scripts/postbuild.py
"""
import html, json, re, shutil, sys
from pathlib import Path
import yaml

REPO = Path(__file__).resolve().parent.parent
PUB, CONTENT, LEGACY = REPO / 'public', REPO / 'content', REPO / 'legacy'
if not PUB.exists():
    sys.exit('public/ missing: run npx quartz build first')

# 1. legacy files, and the interactive models (models/ -> /models/)
copied = 0
MODELS = REPO / 'models'
sources = [(p, PUB / p.relative_to(LEGACY)) for p in LEGACY.rglob('*')
           if p.is_file() and not (p.parent == LEGACY and p.suffix == '.yml')]
sources += [(p, PUB / 'models' / p.relative_to(MODELS)) for p in MODELS.rglob('*') if p.is_file()]
for p, t in sources:
    if not t.exists():
        t.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(p, t)
        copied += 1

# page slugs, from Quartz's own index (filePath -> slug)
index = json.loads((PUB / 'static' / 'contentIndex.json').read_text(encoding='utf-8'))
by_path = {}
for slug, e in index.items():
    fp = (e.get('filePath') or '').replace('\\', '/')
    if fp.startswith('content/'):
        fp = fp[len('content/'):]
    by_path[fp] = slug


def url_of(slug):
    slug = slug.strip('/')
    if slug == 'index':
        return '/'
    if slug.endswith('/index'):
        return '/' + slug[:-len('index')]
    return '/' + slug


def page(target):
    t = html.escape(target, quote=True)
    return ('<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>Moved</title>'
            f'<link rel="canonical" href="{t}"><meta name="robots" content="noindex">'
            f'<meta http-equiv="refresh" content="0; url={t}">'
            f'<script>location.replace("{t}"+location.hash)</script></head>'
            f'<body>This page has moved: <a href="{t}">{t}</a></body></html>')


written, clashes = 0, []


def redirect(old, target):
    global written
    old = old.split('#')[0].strip('/')
    if not old or '/' + old == target.rstrip('/') or old == target.strip('/'):
        return
    forms = [PUB / old] if old.endswith('.html') else [PUB / f'{old}.html', PUB / old / 'index.html']
    for f in forms:
        if f.exists():
            if 'http-equiv="refresh"' not in f.read_text(encoding='utf-8', errors='ignore')[:600]:
                clashes.append(f'{f.relative_to(PUB).as_posix()} (real page kept; wanted -> {target})')
            continue
        f.parent.mkdir(parents=True, exist_ok=True)
        f.write_text(page(target), encoding='utf-8')
        written += 1


# 2. redirect_from in front matter (and each page's language, for the All/EN/FI switch)
langs = {}
for md in CONTENT.rglob('*.md'):
    text = md.read_text(encoding='utf-8').replace('\r\n', '\n')
    m = re.match(r'^---\n(.*?)\n---', text, re.S)
    if not m:
        continue
    fm = yaml.safe_load(m.group(1)) or {}
    rel = md.relative_to(CONTENT).as_posix()
    slug = by_path.get(rel)
    if not slug or fm.get('draft'):
        continue
    if str(fm.get('lang', '')).lower() in ('en', 'fi'):
        langs[slug.lower()] = str(fm['lang']).lower()
    for old in fm.get('redirect_from') or []:
        redirect(str(old), url_of(slug))

for name in ('redirects.yml', 'tag-redirects.yml'):
    extra = LEGACY / name
    if extra.exists():
        for old, target in (yaml.safe_load(extra.read_text(encoding='utf-8')) or {}).items():
            redirect(str(old), str(target))

# 3. (no trailing-slash twins for new pages: a folder next to x.html makes servers bounce
#    between /x and /x/. New addresses are slash-less; old addresses have their own redirects.)
twins = 0

(PUB / 'static' / 'jmk-lang.json').write_text(json.dumps(langs, separators=(',', ':')), encoding='utf-8')

# 4. feeds
feeds = []
rss = PUB / 'index.xml'
if rss.exists():
    for name in ('feed.xml', 'notebook.xml'):
        if not (PUB / name).exists():
            shutil.copy2(rss, PUB / name)
            feeds.append(name)

print(f'legacy files copied: {copied}')
print(f'page languages: {sum(v == "en" for v in langs.values())} en, {sum(v == "fi" for v in langs.values())} fi')
print(f'redirect pages written: {written}; trailing-slash twins: {twins}; feeds: {", ".join(feeds) or "none"}')
if clashes:
    print(f'old addresses that now hold a real page ({len(clashes)}):')
    for c in clashes[:20]:
        print('   ', c)
