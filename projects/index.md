---
eleventyExcludeFromCollections: true
title: Projects
---

## Projects

{% for project in collections.projects reversed %}
  <a href="{{ project.url }}">{{ project.data.title }}</a>
{% endfor %}
