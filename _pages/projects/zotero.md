---
title: Zotero plugins and extensions
description: "Plugins and extensions for the Zotero reference manager: a Helsingin Sanomat translator, DOI to URL, and Zotero File Exporter."
date: 2026-12-09 Wed 15:18
layout: archive
permalink: /zotero/
perma_id: id202612091518
redirect_from:
  - /id202612091518/
aliases:
  - id202612091518
author: Janne M. Korhonen
license: CC-BY-SA
copyright_year: 2026
author_profile: true
toc: true
published: true
excerpt: "Plugins and extensions for Zotero 10 reference manager: Helsingin Sanomat translator, DOI to URL and Zotero File Exporter."
collection: projects
categories:
  - Research
tags:
  - Tools
  - JavaScript
  - Projects
last_update: 2026-12-16 Wed 10:17
modified:
---
This page contains plugins and extensions for [Zotero reference manager](https://www.zotero.org/). All are developed for Zotero 10 and are CC-BY-SA 4.0 unless otherwise noted.

## Helsingin Sanomat translator (v0.1.0)

[Version 0.1.0](/files/zotero/Helsingin%20Sanomat.js){: download="Helsingin Sanomat.js"} | Zotero 10 | Free and open-source

This custom Zotero web translator improves how articles from the Finnish newspaper [_Helsingin Sanomat_ (hs.fi)](https://hs.fi/) are saved using the Zotero Connector browser extension.

By default, Zotero saves HS articles as generic web pages without authors. This translator automatically saves them as **Newspaper Articles**, with properly formatted author names, clean headlines, original publication dates, newspaper title and section information. Zotero's normal web snapshot functionality is preserved.

The translator works with ordinary HS news articles, including subscriber-only articles when accessible in the browser. It affects newly saved articles only; existing Zotero records are not modified.

### Installation

1. Download the [**Helsingin Sanomat.js**](/files/zotero/Helsingin%20Sanomat.js){: download="Helsingin Sanomat.js"} translator file.
2. In Zotero 10, open **Settings → Advanced → Files and Folders → Show Data Directory**.
3. Quit Zotero.
4. Copy `Helsingin Sanomat.js` into the `translators` folder inside the Zotero data directory.
5. Restart Zotero.
6. In Firefox, open **Zotero Connector → Preferences → Advanced → Reset Translators**.
7. Open an article on hs.fi and save it normally using the Zotero Connector.

The article should now appear in Zotero as a Newspaper Article, with its author and publication information populated automatically.

### Limitations

This is an experimental, independently developed translator, not an official Zotero extension. It has been tested with articles from Helsingin Sanomat and may require updates if the newspaper changes its website. Special article formats and older pages may not yet be supported.

The translator was developed in December 2026 using six sample articles and their Zotero metadata.


## DOI to URL (v0.1.1)

[Version 0.1.1](/files/zotero/zotero-doi-to-url-0.1.1-zotero10.xpi){: download="zotero-doi-to-url-0.1.1-zotero10.xpi"} | Zotero 10 plugin | Free and open-source

SHA-256: `bb68b702831fb3c66ad3a748ac177326bccd4985680991750c68517d4d5bc72f`

This plugin replaces publisher URLs in Zotero records with canonical DOI resolver URLs (`https://doi.org/...`), so that saved references point to a stable address instead of a publisher page that may change. For example, an item with

```
DOI: 10.1016/j.jclepro.2024.143659
URL: https://www.sciencedirect.com/science/article/pii/...
```

becomes

```
DOI: 10.1016/j.jclepro.2024.143659
URL: https://doi.org/10.1016/j.jclepro.2024.143659
```

The DOI field itself is never changed.

### Features

* **Batch conversion:** right-click selected items, or one or more collections, and choose **Replace URLs with DOI URLs**. Collections are processed recursively, and items found in several selected collections are handled only once.
* **Automatic conversion for new items:** items saved with the Zotero Connector get a DOI URL shortly after import. This is on by default and can be toggled under **Tools → DOI to URL**. Existing items are not continuously enforced, so a URL you later edit by hand is left alone, and records arriving through Zotero Sync are skipped.
* **Conservative rules:** if the DOI field is empty or cannot be parsed, the URL is left unchanged. Existing DOI URLs are normalised to `https://doi.org/`. URLs that are already persistent identifiers (for example Handle, ARK, URN/PURL, `urn.fi`, PubMed/PMCID, arXiv, JSTOR stable URLs, Zenodo, Perma.cc and the Internet Archive) are preserved.
* **Reports:** after a batch run, a report lists how many URLs were changed or preserved and names every entry that was skipped and why (for example an empty or invalid DOI). The **Copy Report** button copies the full report.

DOI parsing uses Zotero's own `Zotero.Utilities.cleanDOI()` routine.

### Installation

1. Download the [**.xpi file**](/files/zotero/zotero-doi-to-url-0.1.1-zotero10.xpi){: download="zotero-doi-to-url-0.1.1-zotero10.xpi"}. **In Firefox, right-click the link and choose "Save Link As…"**, because a normal click makes Firefox try to install the file as a Firefox add-on.
2. In Zotero 10, open **Tools → Plugins**.
3. Click the gear icon and select **Install Plugin From File…**
4. Select the downloaded `.xpi` file and restart Zotero if prompted.

### Limitations

This is an experimental, independently developed plugin, not affiliated with the Zotero project. It was developed with ChatGPT. Version 0.1.1 is a first development build: its rules have been tested, but it has not yet been tested extensively in the Zotero 10 desktop application. Back up your library before batch-converting large collections.

## Zotero File Exporter (v0.2.3)

[Version 0.2.3](/files/zotero/zotero-file-exporter-0.2.3-zotero10.xpi){: download="zotero-file-exporter-0.2.3-zotero10.xpi"} | Zotero 10 plugin | Free and open-source

SHA-256: `a9419324e4e00749c47b4962c3b0a1685ac2316766d26de9157b41ab16082002`

Zotero File Exporter copies the files attached to Zotero references into ordinary folders on your computer, keeping the collection structure and bibliographic metadata. It is useful when other applications need direct access to your documents, for example AI tools, local language models, document analysis software or other research workflows.

The plugin copies files without modifying the original attachments or bibliographic records in Zotero.

### Features

* Export whole collections (including subcollections) or selected items, with the collection structure preserved as folders.
* Export PDFs, EPUBs and other attachments, optionally including complete web snapshots.
* Clear filenames: when an item has several attachments, their titles are used to tell them apart.
* Incremental updates: re-exporting a collection skips unchanged files.
* Three export modes (safe copy, managed update and overwrite). In managed mode, files that have been changed outside Zotero are not overwritten.
* A progress indicator for large collections.
* A machine-readable `zotero-materialisation.json` manifest with Zotero metadata, source information, exported file paths and SHA-256 checksums.

### Installation

1. Download the [**.xpi file**](/files/zotero/zotero-file-exporter-0.2.3-zotero10.xpi){: download="zotero-file-exporter-0.2.3-zotero10.xpi"}. **In Firefox, right-click the link and choose "Save Link As…"**, because a normal click makes Firefox try to install the file as a Firefox add-on.
2. In Zotero 10, open **Tools → Plugins**.
3. Click the gear icon and select **Install Plugin From File…**
4. Select the downloaded `.xpi` file and restart Zotero if prompted.

### Usage

Right-click a collection and choose **Export collection files…**, or select individual references and choose **Export selected item files…**. Then choose the destination folder, the export mode and whether to include web snapshots. Later exports use the manifest to find existing files and update them.

### Limitations

This is an experimental, independently developed plugin, not affiliated with the Zotero project. It was developed with ChatGPT. Version 0.2.3 targets Zotero 10; it was written against the Zotero 10 API but has not yet been tested extensively in the Zotero 10 desktop application. Keep backups before large exports, particularly in overwrite mode.
