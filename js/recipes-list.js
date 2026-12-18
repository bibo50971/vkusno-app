(function () {
  VkusnoNav.renderBottomNav('bottom-nav', 'home');

  var currentUser = VkusnoAuth.getCurrentUser();
  var listEl = document.getElementById('recipes-list');
  var params = new URLSearchParams(window.location.search);
  var mineOnly = params.get('mine') === '1';

  if (mineOnly) {
    document.getElementById('page-title').textContent = VkusnoI18n.t('heading.myRecipes');
    document.getElementById('page-subtitle').hidden = false;
  }

  var greetingHi = document.getElementById('home-greeting-hi');
  var homeAvatar = document.getElementById('home-avatar');
  if (greetingHi) {
    greetingHi.textContent = currentUser
      ? VkusnoI18n.tf('home.greetingHi', { name: currentUser.name })
      : VkusnoI18n.t('home.greetingHiGuest');
  }
  if (homeAvatar && !currentUser) {
    homeAvatar.setAttribute('href', 'login.html');
  }

  var seasonHeroEmoji = { winter: '❄️', spring: '🌱', summer: '☀️', autumn: '🍂' };
  var heroEl = document.getElementById('season-hero');
  if (heroEl) {
    var season = document.documentElement.getAttribute('data-season') || 'summer';
    document.getElementById('season-hero-emoji').textContent = seasonHeroEmoji[season] || '☀️';
    document.getElementById('season-hero-title').textContent = VkusnoI18n.t('season.hero.' + season + '.title');
    document.getElementById('season-hero-subtitle').textContent = VkusnoI18n.t('season.hero.' + season + '.subtitle');
  }

  var categoryRowEl = document.getElementById('home-category-row');
  if (categoryRowEl) {
    var homeCategories = ['Таңғы ас', 'Түскі ас', 'Кешкі ас', 'Нан-тоқаш'];
    var homeCategoryIcons = { 'Таңғы ас': '🍳', 'Түскі ас': '🍲', 'Кешкі ас': '🍽️', 'Нан-тоқаш': '🥖' };
    homeCategories.forEach(function (cat) {
      var pill = document.createElement('a');
      pill.className = 'home-category-pill';
      pill.href = 'search.html?category=' + encodeURIComponent(cat);
      pill.innerHTML = '<span>' + homeCategoryIcons[cat] + '</span><span>' + cat + '</span>';
      categoryRowEl.appendChild(pill);
    });
  }

  function render() {
    var recipes;
    if (mineOnly) {
      if (!currentUser) {
        window.location.href = 'login.html';
        return;
      }
      recipes = VkusnoData.listMyRecipes(currentUser.email);
    } else {
      // Жалпы тізім: бекітілген барлық рецепттер + өзіңіздің әлі тексеруде тұрған рецепттеріңіз
      var approved = VkusnoData.listRecipes();
      if (currentUser) {
        var ownPending = VkusnoData.listMyRecipes(currentUser.email).filter(function (r) {
          return r.status === 'pending';
        });
        recipes = ownPending.concat(approved).sort(function (a, b) { return b.createdAt - a.createdAt; });
      } else {
        recipes = approved;
      }
    }

    listEl.innerHTML = '';

    if (recipes.length === 0) {
      var empty = document.createElement('p');
      empty.className = 'empty-note';
      empty.textContent = mineOnly ? VkusnoI18n.t('empty.myRecipes') : VkusnoI18n.t('empty.recipes');
      listEl.appendChild(empty);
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

      var titleRow = document.createElement('div');
      var link = document.createElement('a');
      link.href = 'recipe-detail.html?id=' + encodeURIComponent(recipe.id);
      link.className = 'recipe-title';
      link.style.textDecoration = 'none';
      link.textContent = recipe.title;
      titleRow.appendChild(link);
      if (recipe.status === 'pending') {
        var tag = document.createElement('span');
        tag.className = 'pending-tag';
        tag.style.marginLeft = '6px';
        tag.textContent = VkusnoI18n.t('recipe.pendingTag');
        titleRow.appendChild(tag);
      }
      info.appendChild(titleRow);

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

      var author = document.createElement('p');
      author.className = 'recipe-author';
      author.appendChild(document.createTextNode(VkusnoI18n.t('label.authorPrefix')));
      if (recipe.authorEmail) {
        var authorLink = document.createElement('a');
        authorLink.href = 'author.html?email=' + encodeURIComponent(recipe.authorEmail);
        authorLink.textContent = recipe.authorName;
        author.appendChild(authorLink);
      } else {
        author.appendChild(document.createTextNode(recipe.authorName));
      }
      info.appendChild(author);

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
          render();
        });
        thumbWrap.appendChild(favBtn);
      }

      var canDelete = currentUser && (currentUser.role === 'admin' || currentUser.email === recipe.authorEmail);
      if (canDelete) {
        var delBtn = document.createElement('button');
        delBtn.type = 'button';
        delBtn.className = 'btn-sm danger';
        delBtn.textContent = 'Жою';
        delBtn.addEventListener('click', function () {
          VkusnoData.deleteRecipe(recipe.id);
          render();
        });
        row.appendChild(delBtn);
      }

      card.appendChild(row);
      wrap.appendChild(card);
    });

    listEl.appendChild(wrap);
  }

  render();
})();
