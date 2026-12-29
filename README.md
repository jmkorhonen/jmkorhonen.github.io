# jmkorhonen.github.io (Quartz)

The site is written in the Obsidian vault folder `WWW/` and built with [Quartz](https://quartz.jzhao.xyz/).

## Publishing

```
python scripts/publish.py --dry-run   # what would change
python scripts/publish.py             # mirror vault WWW/ into content/
npx quartz build --serve              # preview at http://localhost:8080
git add -A && git commit -m "..." && git push
```

GitHub Actions (`.github/workflows/deploy.yml`) builds, runs `scripts/postbuild.py` and
`scripts/check_urls.py`, and deploys.

## Folders

- `content/` – copy of vault `WWW/` (do not edit here; edit in the vault)
- `models/` – interactive models (self-contained HTML), served unchanged at `/models/<name>/`; put every model the site uses that isn't published elsewhere here
- `legacy/` – old images and files served unchanged; `legacy/redirects.yml` sends retired addresses somewhere useful
- `legacy-urls.txt` – every address the old Jekyll site served; the build fails if any stops answering
- `plugins/jmk-folder-page` – folder listings with descriptions and one-line tags
- `quartz/static/jmk-explorer.js`, `quartz/styles/custom.scss`, `quartz.ts` – site styling and explorer order

## Old addresses

Each page lists its old addresses in `redirect_from`. `postbuild.py` writes a redirect page for each,
as both `x.html` and `x/index.html`, because GitHub Pages does not add or drop trailing slashes.
