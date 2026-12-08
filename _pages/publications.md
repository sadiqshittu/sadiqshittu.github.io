---
layout: archive
title: "Publications"
permalink: /publications/
author_profile: true
---

{% if site.author.googlescholar %}
  <p>You can also find my publications on <a href="{{ site.author.googlescholar }}">Google Scholar</a>.</p>
{% endif %}

{% assign publications = site.publications | sort: 'date' | reverse %}
{% for post in publications %}
  {% assign title_prefix = post.title | slice: 0, 18 %}
  {% if title_prefix == 'Paper Title Number' %}
    {% continue %}
  {% endif %}
  {% include archive-single.html %}
{% endfor %}
