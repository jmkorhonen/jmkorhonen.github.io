---
title: Notes Index
description: "Index to my public notes and notebooks: summaries of research articles and books, and other notes by year."
date: 2025-11-14
layout: single
author_profile: false
toc: true
toc_index: true
collection: notes
permalink: /notes/
published: true
last_update: 2025-11-17 Mon 12:40
modified:
---
This page serves as an index to my public notes and notebooks.

You may also be interested in 
- my [regular logs](https://jmkorhonen.github.io/log/), or
- longer [essays and other posts](https://jmkorhonen.github.io/essays/)
## Summaries
Short or long summaries of research articles, books, &c. 

{% include base_path %}
{% assign summaries = site.notes | sort: 'date' | reverse | where_exp: "p", "p.tags contains 'Summaries'" %}
{% for post in summaries %}
{% include archive-single.html %}
{% endfor %}
## All notes, by year
Newest first.

{% include base_path %}
{% assign written_year = 'None' %}
{% assign notes = site.notes | sort: 'date' | reverse %}
{% for post in notes %}
  {% assign year = post.date | date: '%Y' %}
  {% if year != written_year %}
### {{ year }}
    {% assign written_year = year %}
  {% endif %}
  {% include archive-single.html %}
{% endfor %}