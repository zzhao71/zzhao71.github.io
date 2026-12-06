<h2 id="publications">Publications</h2>

<ol class="pubs">
{% for pub in site.data.publications.main %}
<li class="pub{% unless pub.image %} no-figure{% endunless %}">
  {% if pub.image %}
  <a class="pub-figure{% if pub.image_fit == "cover" %} is-cover{% endif %}" href="{{ pub.image }}" data-zoom data-caption="{{ pub.title | escape }}" aria-label="View the figure from {{ pub.title | escape }}">
    <img src="{{ pub.thumb | default: pub.image }}" alt="" loading="lazy" decoding="async"{% if pub.image_position %} style="object-position: {{ pub.image_position }};"{% endif %}>
  </a>
  {% endif %}
  <div class="pub-body">
    <h3 class="pub-title">{% if pub.pdf %}<a href="{{ pub.pdf }}">{{ pub.title }}</a>{% else %}{{ pub.title }}{% endif %}</h3>
    <p class="pub-authors">{{ pub.authors }}</p>
    <p class="pub-venue">
      {% if pub.conference_short %}<span class="pill">{{ pub.conference_short | strip }}{% if pub.year %} {{ pub.year }}{% endif %}</span>{% endif %}
      {% if pub.conference %}<span>{{ pub.conference }}</span>{% endif %}
    </p>
    <p class="pub-links">
      {% if pub.pdf %}<a href="{{ pub.pdf }}" target="_blank" rel="noopener"><i class="fa-regular fa-file-lines" aria-hidden="true"></i>Paper</a>{% endif %}
      {% if pub.code %}<a href="{{ pub.code }}" target="_blank" rel="noopener"><i class="fa-solid fa-code" aria-hidden="true"></i>Code</a>{% endif %}
      {% if pub.page %}<a href="{{ pub.page }}" target="_blank" rel="noopener"><i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>Project page</a>{% endif %}
      {% if pub.bibtex %}<a href="{{ pub.bibtex }}" target="_blank" rel="noopener"><i class="fa-solid fa-quote-right" aria-hidden="true"></i>BibTeX</a>{% endif %}
      {% if pub.notes %}<strong class="pub-note">{{ pub.notes }}</strong>{% endif %}
      {% if pub.others %}{{ pub.others }}{% endif %}
    </p>
  </div>
</li>
{% endfor %}
</ol>
