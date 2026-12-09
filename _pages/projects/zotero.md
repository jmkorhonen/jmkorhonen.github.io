---
title: Zotero plugins and extensions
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
excerpt: Plugins and extensions for Zotero 10 reference manager.
collection: projects
categories:
  - Research
tags:
  - Tools
  - JavaScript
  - Projects
last_update: 2026-12-09 Wed 15:30
modified:
---
This page contains plugins and extensions for [Zotero reference manager](https://www.zotero.org/). All are developed for Zotero 10 and are CC-BY-SA 4.0 unless otherwise noted.

## Helsingin Sanomat translator (v0.1.0)

**[Version 0.1.0](https://github.com/jmkorhonen/jmkorhonen/blob/main/zotero/Helsingin%20Sanomat.js)| Zotero 10 | Free and open-source**

This custom Zotero web translator improves how articles from the Finnish newspaper [_Helsingin Sanomat_ (hs.fi)](https://hs.fi/) are saved using the Zotero Connector browser extension.

By default, Zotero saves HS articles as generic web pages without authors. This translator automatically saves them as **Newspaper Articles**, with properly formatted author names, clean headlines, original publication dates, newspaper title and section information. Zotero's normal web snapshot functionality is preserved.

The translator works with ordinary HS news articles, including subscriber-only articles when accessible in the browser. It affects newly saved articles only; existing Zotero records are not modified.

### Installation

1. Download the [**Helsingin Sanomat.js**]([Version 0.1.0](https://github.com/jmkorhonen/jmkorhonen/blob/main/zotero/Helsingin%20Sanomat.js)) translator file.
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
