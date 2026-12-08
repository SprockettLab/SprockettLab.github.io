---
layout: page
permalink: /repositories/
title: Code
description: Software and analysis pipelines from the Sprockett Lab.
nav: false
nav_order: 4
---

{% if site.data.repositories.github_repos %}

<div class="row row-cols-1 row-cols-md-2">
  {% for repo in site.data.repositories.github_repos %}
    {% include repository/repo_card.liquid repository=repo %}
  {% endfor %}
</div>
{% endif %}

More on GitHub: [SprockettLab](https://github.com/SprockettLab)
