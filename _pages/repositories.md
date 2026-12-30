---
layout: page
permalink: /repositories/
title: repositories
description: Selected public code. The rest is on my GitHub profile.
nav: true
nav_order: 4
---

<div class="row row-cols-1 row-cols-md-2">
{% for item in site.data.repositories.github_repos %}
  <div class="col mb-4">
    <a href="https://github.com/{{ item.repo }}">
      <div class="card h-100 hoverable">
        <div class="card-body">
          <h2 class="card-title h5">{{ item.repo | split: '/' | last }}</h2>
          <p class="card-text">{{ item.description }}</p>
          <p class="card-text"><small>{{ item.language }}</small></p>
        </div>
      </div>
    </a>
  </div>
{% endfor %}
</div>

{% for user in site.data.repositories.github_users %}
[See everything on GitHub](https://github.com/{{ user }})
{% endfor %}
