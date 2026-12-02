---
eleventyExcludeFromCollections: true
title: Songs
---

## Songs 

{% for song in collections.songs reversed %}
  <a href="{{ song.url }}">{{ song.data.title }}</a>
{% endfor %}
