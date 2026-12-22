"""Copy the site's pages from the Obsidian vault into content/.

Usage: python scripts/publish.py [--vault PATH] [--dry-run]
  --vault    folder holding the site's Markdown (default: C:/Users/jmkor/jmkorhonen_obsidian/WWW)
  --dry-run  only report what would change

content/ becomes an exact mirror of the vault folder: new and changed files are copied,
files that no longer exist in the vault are removed. Obsidian's own folders (.obsidian, .trash)
are skipped. Nothing is committed or pushed; do that after checking the build.
"""
import argparse, filecmp, shutil, sys
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
ap = argparse.ArgumentParser()
ap.add_argument('--vault', default='C:/Users/jmkor/jmkorhonen_obsidian/WWW')
ap.add_argument('--dry-run', action='store_true')
a = ap.parse_args()

src, dst = Path(a.vault), REPO / 'content'
if not (src / 'index.md').exists():
    sys.exit(f'{src} does not look like the site folder (no index.md)')
SKIP = {'.obsidian', '.trash', '.git'}


def files(root):
    return {p.relative_to(root).as_posix(): p for p in root.rglob('*')
            if p.is_file() and not SKIP & set(p.relative_to(root).parts)}


s, d = files(src), files(dst) if dst.exists() else {}
new = sorted(set(s) - set(d))
gone = sorted(set(d) - set(s))
changed = sorted(k for k in set(s) & set(d) if not filecmp.cmp(s[k], d[k], shallow=False))

for label, items in (('new', new), ('changed', changed), ('removed', gone)):
    print(f'{label}: {len(items)}')
    for k in items[:20]:
        print('   ', k)
    if len(items) > 20:
        print(f'    ... and {len(items) - 20} more')

if a.dry_run:
    sys.exit(0)
for k in new + changed:
    (dst / k).parent.mkdir(parents=True, exist_ok=True)
    shutil.copy2(s[k], dst / k)
for k in gone:
    (dst / k).unlink()
for p in sorted(dst.rglob('*'), reverse=True):
    if p.is_dir() and not any(p.iterdir()):
        p.rmdir()
print('content/ updated')
