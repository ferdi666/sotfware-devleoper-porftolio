---
title: Homepage
layout: base.html
links:
  - url: /projects/
    text: personal projects
  - url: /songs/
    text: favorite songs
  - url: /blogs/
    text: blogs
  - url: https://github.com/ferdi666
    text: github
---
# Sotfware Devleoper Portfolio!
---

hello im a simple man trying to make my way in the universe
tech enthusiast, 100% procastinator + homelabber ( larp larp larp sahur )
__-10x__ developer

---

{% for link in links %}
  <a href="{{ link.url }}">{{ link.text }}</a>
{% endfor %}
