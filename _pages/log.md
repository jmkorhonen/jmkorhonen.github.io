---
title: Log
description: "My logbook: news, websites and other things I have found interesting, by date."
layout: single
author_profile: false
toc: true
collection: log
permalink: /log/
author_profile: true
toc: false
date: 2025-11-14
last_update: 2025-11-14 Fri 14:01
modified:
published: true
---
My logbook: news, websites, and other things I've found interesting for one reason or another.

{% include base_path %}
{% assign written_year = 'None' %}
{% assign written_month = 'None' %}
{% assign logs = site.log | sort: 'date' | reverse %}
{% for post in logs %}
	{% assign year = post.date | date: '%Y' %}
	{% assign month = post.date | date: '%B' %}
	{% if year != written_year %}
# {{ year }}
		{% assign written_year = year %}
	{% endif %}
	{% if month != written_month %}
## {{ month }}
		{% assign written_month = month %}
	{% endif %}
	{% include archive-log.html %}
{% endfor %}