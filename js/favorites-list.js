(function () {
  var user = VkusnoAuth.requireAuth('login.html');
  if (!user) return;

  VkusnoNav.renderBottomNav('bottom-nav', 'favorites');

  var countEl = document.getElementById('count-subtitle');
  var listEl = document.getElementById('favorites-list');
  var searchFieldEl = document.getElementById('favorites-search-field');
  var searchInput = document.getElementById('favorites-search');
  var query = '';

  function render() {
    var all = VkusnoData.listFavoriteRecipes(user.email);
    searchFieldEl.hidden = all.length === 0;

    var recipes = query
      ? all.filter(function (r) { return r.title.toLowerCase().indexOf(query) !== -1; })
      : all;

    countEl.textContent = all.length + ' сақталған рецепт';
    listEl.innerHTML = '';

    if (all.length === 0) {
      var empty = document.createElement('p');
      empty.className = 'empty-note';
      empty.textContent = VkusnoI18n.t('empty.favorites');
      listEl.appendChild(empty);
      return;
    }

    if (recipes.length === 0) {
      var noMatch = document.createElement('p');
      noMatch.className = 'empty-note';
      noMatch.textContent = VkusnoI18n.t('empty.search');
      listEl.appendChild(noMatch);
      return;
    }

    var wrap = document.createElement('div');
    wrap.className = 'users-list recipe-grid';

    recipes.forEach(function (recipe) {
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

      var favBtn = document.createElement('button');
      favBtn.type = 'button';
      favBtn.className = 'fav-overlay-btn';
      favBtn.textContent = '♥';
      favBtn.style.color = '#e85d2c';
      favBtn.title = VkusnoI18n.t('btn.removeFavorite');
      favBtn.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        VkusnoData.toggleFavorite(recipe.id);
        render();
      });
      thumbWrap.appendChild(favBtn);

      card.appendChild(row);
      wrap.appendChild(card);
    });

    listEl.appendChild(wrap);
  }

  searchInput.addEventListener('input', function () {
    query = searchInput.value.trim().toLowerCase();
    render();
  });

  render();
})();
