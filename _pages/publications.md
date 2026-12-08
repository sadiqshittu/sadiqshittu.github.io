---
layout: archive
title: "Publications"
permalink: /publications/
author_profile: true
---

{% include base_path %}
{% assign publications = site.publications | sort: 'date' | reverse %}
<ul>
{% for post in publications %}
  {% assign title_prefix = post.title | slice: 0, 18 %}
  {% if title_prefix == 'Paper Title Number' %}
    {% continue %}
  {% endif %}
  <li>
    {% if post.citation %}<strong>ACM Reference Format:</strong><br>{% endif %}
    {{ post.citation | default: post.title }}
    {% if post.link %}
      <a href="{{ post.link }}">{{ post.link }}</a>.
    {% endif %}
    {% if post.paperurl %}
      <a href="{% if post.paperurl contains '://' %}{{ post.paperurl }}{% else %}{{ base_path }}{{ post.paperurl }}{% endif %}">[PDF]</a>
    {% endif %}
  </li>
{% endfor %}
</ul>
