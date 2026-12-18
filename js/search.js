(function () {
  VkusnoNav.renderBottomNav('bottom-nav', 'search');

  var currentUser = VkusnoAuth.getCurrentUser();
  var input = document.getElementById('search-input');
  var tabsEl = document.getElementById('category-tabs');
  var ingredientTabsEl = document.getElementById('ingredient-tabs');
  var quickFilterEl = document.getElementById('quick-filter-row');
  var seasonTabsEl = document.getElementById('season-tabs');
  var sortSelect = document.getElementById('sort-select');
  var activeFiltersRow = document.getElementById('active-filters-row');
  var suggestionsEl = document.getElementById('search-suggestions');
  var countEl = document.getElementById('results-count');
  var resultsEl = document.getElementById('search-results');

  var categories = ['Барлығы', 'Таңғы ас', 'Түскі ас', 'Кешкі ас', 'Нан-тоқаш'];
  var activeCategory = 'Барлығы';
  var activeIngredients = [];
  var MAX_TIME_LIMIT = 100;
  var maxMinutes = MAX_TIME_LIMIT;

  var seasons = ['', 'winter', 'spring', 'summer', 'autumn'];
  var activeSeason = '';

  var urlParams = new URLSearchParams(window.location.search);
  var initialCategory = urlParams.get('category');
  if (initialCategory && categories.indexOf(initialCategory) !== -1) {
    activeCategory = initialCategory;
  }
  var initialSeason = urlParams.get('season');
  if (initialSeason && seasons.indexOf(initialSeason) !== -1) {
    activeSeason = initialSeason;
  }

  function seasonLabel(s) {
    return s ? VkusnoI18n.t('season.' + s) : VkusnoI18n.t('home.categoryAll');
  }

  function renderSeasonTabs() {
    seasonTabsEl.innerHTML = '';
    seasons.forEach(function (s) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'tab-btn' + (s === activeSeason ? ' active' : '');
      btn.textContent = seasonLabel(s);
      btn.addEventListener('click', function () {
        activeSeason = s;
        renderSeasonTabs();
        renderResults();
      });
      seasonTabsEl.appendChild(btn);
    });
  }

  function renderTabs() {
    tabsEl.innerHTML = '';
    categories.forEach(function (cat) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'tab-btn' + (cat === activeCategory ? ' active' : '');
      btn.textContent = cat;
      btn.addEventListener('click', function () {
        activeCategory = cat;
        renderTabs();
        renderResults();
      });
      tabsEl.appendChild(btn);
    });
  }

  function renderIngredientTabs() {
    ingredientTabsEl.innerHTML = '';
    var popular = VkusnoData.listPopularIngredients(8);
    if (popular.length === 0) return;

    var allBtn = document.createElement('button');
    allBtn.type = 'button';
    allBtn.className = 'tab-btn' + (activeIngredients.length === 0 ? ' active' : '');
    allBtn.textContent = 'Ингредиент: барлығы';
    allBtn.addEventListener('click', function () {
      activeIngredients = [];
      renderIngredientTabs();
      renderResults();
    });
    ingredientTabsEl.appendChild(allBtn);

    popular.forEach(function (name) {
      var key = name.toLowerCase();
      var btn = document.createElement('button');
      btn.type = 'button';
      var isActive = activeIngredients.indexOf(key) !== -1;
      btn.className = 'tab-btn' + (isActive ? ' active' : '');
      btn.textContent = name;
      btn.addEventListener('click', function () {
        if (isActive) {
          activeIngredients = activeIngredients.filter(function (k) { return k !== key; });
        } else {
          activeIngredients.push(key);
        }
        renderIngredientTabs();
        renderResults();
      });
      ingredientTabsEl.appendChild(btn);
    });
  }

  var sortOrder = 'newest';

  function renderSuggestions() {
    var query = input.value.trim().toLowerCase();
    if (!query) {
      suggestionsEl.hidden = true;
      suggestionsEl.innerHTML = '';
      return;
    }
    var matches = VkusnoData.listRecipes()
      .filter(function (r) { return r.title.toLowerCase().indexOf(query) !== -1; })
      .slice(0, 5);
    if (matches.length === 0) {
      suggestionsEl.hidden = true;
      suggestionsEl.innerHTML = '';
      return;
    }
    suggestionsEl.innerHTML = '';
    matches.forEach(function (r) {
      var item = document.createElement('button');
      item.type = 'button';
      item.className = 'search-suggestion-item';
      item.textContent = r.title;
      item.addEventListener('mousedown', function (e) {
        e.preventDefault();
        input.value = r.title;
        suggestionsEl.hidden = true;
        renderResults();
      });
      suggestionsEl.appendChild(item);
    });
    suggestionsEl.hidden = false;
  }

  function renderActiveFilters() {
    activeFiltersRow.innerHTML = '';
    var chips = [];
    if (activeCategory !== 'Барлығы') {
      chips.push({ label: activeCategory, clear: function () { activeCategory = 'Барлығы'; renderTabs(); } });
    }
    activeIngredients.forEach(function (ing) {
      chips.push({
        label: ing,
        clear: function () {
          activeIngredients = activeIngredients.filter(function (k) { return k !== ing; });
          renderIngredientTabs();
        },
      });
    });
    if (activeSeason) {
      chips.push({ label: seasonLabel(activeSeason), clear: function () { activeSeason = ''; renderSeasonTabs(); } });
    }
    if (maxMinutes < MAX_TIME_LIMIT) {
      chips.push({ label: '≤ ' + maxMinutes + ' мин', clear: function () { maxMinutes = MAX_TIME_LIMIT; renderQuickFilter(); } });
    }
    chips.forEach(function (chip) {
      var el = document.createElement('button');
      el.type = 'button';
      el.className = 'active-filter-chip';
      el.innerHTML = chip.label + ' <span class="x">×</span>';
      el.addEventListener('click', function () {
        chip.clear();
        renderResults();
      });
      activeFiltersRow.appendChild(el);
    });
  }

  function renderQuickFilter() {
    quickFilterEl.innerHTML = '';

    var row = document.createElement('div');
    row.className = 'time-slider-row';

    var slider = document.createElement('input');
    slider.type = 'range';
    slider.min = '5';
    slider.max = String(MAX_TIME_LIMIT);
    slider.step = '5';
    slider.value = String(maxMinutes);
    slider.className = 'time-slider';

    var valueLabel = document.createElement('span');
    valueLabel.className = 'time-slider-value';
    valueLabel.textContent = maxMinutes >= MAX_TIME_LIMIT ? 'Кез келген уақыт' : '≤ ' + maxMinutes + ' мин';

    slider.addEventListener('input', function () {
      maxMinutes = Number(slider.value);
      valueLabel.textContent = maxMinutes >= MAX_TIME_LIMIT ? 'Кез келген уақыт' : '≤ ' + maxMinutes + ' мин';
      renderResults();
    });

    row.appendChild(slider);
    row.appendChild(valueLabel);
    quickFilterEl.appendChild(row);
  }

  function renderResults() {
    var query = input.value.trim().toLowerCase();
    var all = VkusnoData.listRecipes();

    var filtered = all.filter(function (r) {
      var description = (r.description || '').toLowerCase();
      var matchesQuery = !query || r.title.toLowerCase().indexOf(query) !== -1 || description.indexOf(query) !== -1;
      var matchesCategory = activeCategory === 'Барлығы' || r.category === activeCategory;
      var matchesIngredient = activeIngredients.length === 0 || activeIngredients.some(function (ing) {
        return description.indexOf(ing) !== -1;
      });
      var minutes = VkusnoData.parseTimeMinutes(r.time);
      var matchesQuick = maxMinutes >= MAX_TIME_LIMIT || (minutes !== null && minutes <= maxMinutes);
      var matchesSeason = !activeSeason || r.season === activeSeason;
      return matchesQuery && matchesCategory && matchesIngredient && matchesQuick && matchesSeason;
    });

    if (sortOrder === 'rating') {
      filtered.sort(function (a, b) {
        return VkusnoData.getRatingSummary(b).average - VkusnoData.getRatingSummary(a).average;
      });
    } else if (sortOrder === 'fastest') {
      filtered.sort(function (a, b) {
        var ma = VkusnoData.parseTimeMinutes(a.time);
        var mb = VkusnoData.parseTimeMinutes(b.time);
        if (ma === null) return 1;
        if (mb === null) return -1;
        return ma - mb;
      });
    } else {
      filtered.sort(function (a, b) { return (b.createdAt || 0) - (a.createdAt || 0); });
    }

    countEl.textContent = filtered.length + ' рецепт табылды';
    renderActiveFilters();
    resultsEl.innerHTML = '';

    if (filtered.length === 0) {
      var emptyWrap = document.createElement('div');
      emptyWrap.className = 'empty-state';

      var emptyIcon = document.createElement('div');
      emptyIcon.className = 'empty-state-icon';
      emptyIcon.textContent = '🔍';
      emptyWrap.appendChild(emptyIcon);

      var empty = document.createElement('p');
      empty.className = 'empty-note';
      empty.textContent = VkusnoI18n.t('empty.search');
      emptyWrap.appendChild(empty);

      var hasActiveFilters = query || activeCategory !== 'Барлығы' || activeIngredients.length > 0 || maxMinutes < MAX_TIME_LIMIT || activeSeason;
      if (hasActiveFilters) {
        var clearBtn = document.createElement('button');
        clearBtn.type = 'button';
        clearBtn.className = 'btn btn-outline';
        clearBtn.textContent = VkusnoI18n.t('btn.clearFilters');
        clearBtn.addEventListener('click', function () {
          input.value = '';
          activeCategory = 'Барлығы';
          activeIngredients = [];
          maxMinutes = MAX_TIME_LIMIT;
          activeSeason = '';
          renderTabs();
          renderIngredientTabs();
          renderQuickFilter();
          renderSeasonTabs();
          renderResults();
        });
        emptyWrap.appendChild(clearBtn);
      }

      resultsEl.appendChild(emptyWrap);
      return;
    }

    var wrap = document.createElement('div');
    wrap.className = 'users-list recipe-grid';

    filtered.forEach(function (recipe) {
      var card = document.createElement('div');
      card.className = 'recipe-card';

      var row = document.createElement('div');
      row.className = 'recipe-card-row';

      var thumbWrap = document.createElement('div');
      thumbWrap.className = 'recipe-thumb-wrap';
      if (recipe.image) {
        var thumb = document.createElement('img');
        thumb.className = 'recipe-thumb';
        thumb.src = recipe.image;
        thumb.alt = recipe.title;
        thumbWrap.appendChild(thumb);
      } else {
        thumbWrap.classList.add('placeholder');
        thumbWrap.textContent = '🍲';
      }
      row.appendChild(thumbWrap);

      var summary = VkusnoData.getRatingSummary(recipe);
      if (summary.count > 0) {
        var ratingBadge = document.createElement('span');
        ratingBadge.className = 'rating-badge';
        ratingBadge.innerHTML = '⭐ ' + summary.average.toFixed(1);
        thumbWrap.appendChild(ratingBadge);
      }

      var info = document.createElement('div');
      info.className = 'recipe-info';

      var link = document.createElement('a');
      link.href = 'recipe-detail.html?id=' + encodeURIComponent(recipe.id);
      link.className = 'recipe-title';
      link.style.textDecoration = 'none';
      link.textContent = recipe.title;
      info.appendChild(link);

      var metaRow = document.createElement('div');
      metaRow.className = 'recipe-meta-row';
      var timePill = document.createElement('span');
      timePill.className = 'meta-pill';
      timePill.textContent = '⏱ ' + recipe.time;
      metaRow.appendChild(timePill);
      var difficultyPill = document.createElement('span');
      difficultyPill.className = 'meta-pill meta-pill-muted';
      difficultyPill.textContent = VkusnoI18n.t('difficulty.' + VkusnoData.getDifficulty(recipe));
      metaRow.appendChild(difficultyPill);
      var categoryPill = document.createElement('span');
      categoryPill.className = 'meta-pill meta-pill-muted';
      categoryPill.textContent = recipe.category;
      metaRow.appendChild(categoryPill);
      if (recipe.season) {
        var seasonPill = document.createElement('span');
        seasonPill.className = 'meta-pill meta-pill-muted';
        seasonPill.textContent = VkusnoI18n.t('season.' + recipe.season);
        metaRow.appendChild(seasonPill);
      }
      info.appendChild(metaRow);

      row.appendChild(info);

      if (currentUser) {
        var favBtn = document.createElement('button');
        favBtn.type = 'button';
        favBtn.className = 'fav-overlay-btn';
        favBtn.textContent = VkusnoData.isFavorite(recipe.id) ? '♥' : '♡';
        favBtn.style.color = VkusnoData.isFavorite(recipe.id) ? '#e85d2c' : '';
        favBtn.addEventListener('click', function (e) {
          e.preventDefault();
          e.stopPropagation();
          VkusnoData.toggleFavorite(recipe.id);
          renderResults();
        });
        thumbWrap.appendChild(favBtn);
      }

      card.appendChild(row);
      wrap.appendChild(card);
    });

    resultsEl.appendChild(wrap);
  }

  input.addEventListener('input', function () {
    renderResults();
    renderSuggestions();
  });
  input.addEventListener('blur', function () {
    suggestionsEl.hidden = true;
  });
  input.addEventListener('focus', renderSuggestions);
  sortSelect.addEventListener('change', function () {
    sortOrder = sortSelect.value;
    renderResults();
  });
  renderTabs();
  renderIngredientTabs();
  renderQuickFilter();
  renderSeasonTabs();
  renderResults();
})();
