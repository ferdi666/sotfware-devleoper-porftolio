---
eleventyExcludeFromCollections: true
title: blogs
---

## blogs

{% for blog in collections.blogs reversed %}
  <a href="{{ blog.url }}">{{ blog.data.title }}</a>
{% endfor %}
