---
layout: archive
title: "Publications"
permalink: /publications/
author_profile: true
---

{% if site.author.googlescholar %}
  <p>You can also find my publications on <a href="{{ site.author.googlescholar }}">Google Scholar</a>.</p>
{% endif %}

{% include base_path %}
{% assign publications = site.publications | sort: 'date' | reverse %}
{% assign author_name = site.author.name | escape %}
{% capture bold_author_name %}<strong>{{ author_name }}</strong>{% endcapture %}
<ul>
{% for post in publications %}
  {% assign title_prefix = post.title | slice: 0, 18 %}
  {% if title_prefix == 'Paper Title Number' %}
    {% continue %}
  {% endif %}
  <li>
    {% if post.citation and author_name != empty %}
      {{ post.citation | replace: author_name, bold_author_name }}
    {% else %}
      {{ post.citation | default: post.title }}
    {% endif %}
    {% if post.link %}
      <a href="{{ post.link }}">{{ post.link }}</a>.
    {% endif %}
    {% if post.paperurl %}
      <a href="{% if post.paperurl contains '://' %}{{ post.paperurl }}{% else %}{{ base_path }}{{ post.paperurl }}{% endif %}">[PDF]</a>
    {% endif %}
  </li>
{% endfor %}
</ul>
