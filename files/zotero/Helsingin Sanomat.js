{
  "translatorID": "5f82f152-0bc9-4c8f-a12a-dded0bd914a2",
  "label": "Helsingin Sanomat",
  "creator": "OpenAI (local research prototype)",
  "target": "^https?://(?:www\\.)?hs\\.fi/",
  "minVersion": "5.0",
  "maxVersion": "",
  "priority": 80,
  "inRepository": false,
  "translatorType": 4,
  "browserSupport": "gcsibv",
  "lastUpdated": "2026-12-09 14:49:00"
}

/*
 * Helsingin Sanomat (hs.fi) — Zotero 10 site-specific translator, prototype 0.1.0.
 * Delegates snapshots and generic metadata to Zotero's Embedded Metadata translator.
 * All site-specific extraction operates on the DOM already in the Zotero Connector.
 */

function hsNormaliseText(value) {
  return String(value || '').replace(/[\u00ad\u200b\u200c\u200d\ufeff]/g, '')
    .replace(/\s+/g, ' ').trim();
}

function hsMeta(doc, keys) {
  for (let key of keys) {
    // HS uses name= for timestamps, property= for Open Graph fields.
    for (let attrName of ['name', 'property', 'itemprop']) {
      let meta = doc.querySelector('meta[' + attrName + '="' + key + '"]');
      let value = hsNormaliseText(meta && meta.getAttribute('content'));
      if (value) return value;
    }
  }
  return '';
}

function hsFindNewsArticle(input) {
  if (!input || typeof input !== 'object') return null;
  if (Array.isArray(input)) {
    for (let node of input) {
      let found = hsFindNewsArticle(node);
      if (found) return found;
    }
    return null;
  }
  let types = Array.isArray(input['@type']) ? input['@type'] : [input['@type']];
  if (types.some(type => typeof type === 'string'
      && /(?:^|[/#])NewsArticle$/i.test(type))) return input;
  return hsFindNewsArticle(input['@graph']);
}

function hsArticleData(doc) {
  for (let script of doc.querySelectorAll('script[type="application/ld+json"]')) {
    try {
      let result = hsFindNewsArticle(JSON.parse(script.textContent || ''));
      if (result) return result;
    }
    catch (e) {
      Zotero.debug('Helsingin Sanomat: invalid JSON-LD, trying metadata fallback');
    }
  }
  return null;
}

function detectWeb(doc, url) {
  if (!/^https?:\/\/(?:www\.)?hs\.fi\//i.test(url)) return false;
  // Limit the first prototype to HS article URLs, not search or front pages.
  if (!/\/art-\d+\.html(?:[?#]|$)/i.test(url)) return false;
  let data = hsArticleData(doc);
  if (data && hsNormaliseText(data.headline)) return 'newspaperArticle';
  if (/\/art-\d+\.html(?:[?#]|$)/i.test(url)
      && hsMeta(doc, ['og:type']) === 'article'
      && doc.querySelector('h1')) return 'newspaperArticle';
  return false;
}

function hsCleanAuthorName(name) {
  name = hsNormaliseText(name).replace(/(?:\s*\/\s*|\s+)HS$/u, '').trim();
  // Avoid accidentally treating photographers, headings and site credits as authors.
  if (!name || /^(?:HS|Helsingin Sanomat|Kuva(?:t)?\s*:|Toimitus\s*:)/iu.test(name)) return '';
  return name;
}

function hsAuthors(data, doc) {
  let raw = data && data.author;
  let candidates = raw ? (Array.isArray(raw) ? raw : [raw]) : [];
  if (!candidates.length) {
    // Only article byline elements, not the page's photograph byline.
    candidates = Array.from(doc.querySelectorAll('a.article-byline'))
      .map(node => ({ '@type': 'Person', name: node.textContent }));
  }
  let result = [];
  let seen = new Set();
  for (let candidate of candidates) {
    let types = candidate && typeof candidate === 'object'
      ? (Array.isArray(candidate['@type']) ? candidate['@type'] : [candidate['@type']])
      : [];
    let organisation = types.includes('Organization');
    let rawName = typeof candidate === 'string' ? candidate : candidate && candidate.name;
    if (!rawName) continue;
    // An explicit conjunction can separate authors; commas are ambiguous.
    let names = organisation ? [rawName] : String(rawName).split(/\s+(?:ja|and|&)\s+/iu);
    for (let part of names) {
      let name = hsCleanAuthorName(part);
      if (!name || seen.has(name.toLocaleLowerCase('fi'))) continue;
      seen.add(name.toLocaleLowerCase('fi'));
      if (organisation || /^(?:STT|Reuters|AFP|AP)$/iu.test(name)) {
        result.push({ lastName: name, fieldMode: 1, creatorType: 'author' });
      }
      else if (/\s/u.test(name)) {
        result.push(ZU.cleanAuthor(name, 'author'));
      }
    }
  }
  return result;
}

function hsPublicationDate(doc, data) {
  // Prefer original publication date, never fall back to dateModified.
  let published = hsMeta(doc, ['article:published_time', 'datePublished', 'citation_date'])
    || hsNormaliseText(data && data.datePublished);
  let match = /^(\d{4}-\d{2}-\d{2})(?:T|$)/u.exec(published);
  return match ? match[1] : '';
}

function hsRefineItem(doc, url, item) {
  let data = hsArticleData(doc);
  item.itemType = 'newspaperArticle';
  let heading = hsNormaliseText(data && data.headline)
    || hsNormaliseText(doc.querySelector('h1') && doc.querySelector('h1').textContent)
    || hsMeta(doc, ['og:title'])
    || hsNormaliseText(item.title);
  if (heading) item.title = heading;
  // The generic translator sometimes derives a short title from an OG
  // heading containing a category prefix ('Politics | ...'). Remove only
  // short titles that no longer describe the clean headline.
  if (item.shortTitle && (item.shortTitle.includes('|')
      || !hsNormaliseText(item.title).toLocaleLowerCase('fi')
        .startsWith(hsNormaliseText(item.shortTitle).toLocaleLowerCase('fi')))) {
    item.shortTitle = '';
  }
  let authors = hsAuthors(data, doc);
  if (authors.length) item.creators = authors;
  let published = hsPublicationDate(doc, data);
  if (published) item.date = published;
  item.publicationTitle = 'Helsingin Sanomat';
  item.libraryCatalog = 'Helsingin Sanomat';
  item.language = 'fi';
  let section = hsMeta(doc, ['article:section'])
    || hsNormaliseText(data && data.articleSection);
  if (section) item.section = section;
  let summary = hsMeta(doc, ['description', 'og:description']);
  if (summary) item.abstractNote = summary;
  let canonical = hsMeta(doc, ['og:url']);
  if (/^https:\/\/(?:www\.)?hs\.fi\/[^\s]+$/iu.test(canonical)) item.url = canonical;
  else if (!item.url) item.url = url;
  return item;
}

async function doWeb(doc, url) {
  if (detectWeb(doc, url) !== 'newspaperArticle') return;
  let translator = Zotero.loadTranslator('web');
  translator.setTranslator('951c027d-74ac-47d4-a107-9c3069ab7b48'); // Embedded Metadata
  translator.setDocument(doc);
  translator.setHandler('itemDone', (_obj, item) => {
    hsRefineItem(doc, url, item);
    item.complete();
  });
  let embedded = await translator.getTranslatorObject();
  embedded.itemType = 'newspaperArticle';
  await embedded.doWeb(doc, url);
}
