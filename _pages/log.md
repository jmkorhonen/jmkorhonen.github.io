---
title: Log
description: "My logbook: news, websites and other things I have found interesting, by date."
layout: archive
permalink: /log/
author_profile: false
toc: true
toc_index: true
toc_years: true
toc_label: "Years"
date: 2025-11-14
last_update: 2026-12-16 Wed
published: true
---
My logbook: news, websites, and other things I've found interesting for one reason or another. Newest first.

{% include base_path %}
{% assign logs = site.log | sort: 'date' | reverse %}
{% assign written_year = 'None' %}
{% for post in logs %}
{% assign year = post.date | date: '%Y' %}
{% if year != written_year %}
<h2 id="{{ year | slugify }}" class="archive__subtitle">{{ year }}</h2>
{% assign written_year = year %}
{% endif %}
{% include archive-single.html %}
{% endfor %}
