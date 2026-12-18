(function () {
  VkusnoNav.renderBottomNav('bottom-nav', 'home');

  var params = new URLSearchParams(window.location.search);
  var email = params.get('email');
  var contentEl = document.getElementById('author-content');

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function render() {
    contentEl.innerHTML = '';

    var author = email ? VkusnoAuth.getUser(email) : null;
    if (!author) {
      contentEl.appendChild(el('p', 'empty-note', VkusnoI18n.t('author.notFound')));
      var back0 = el('a', 'btn btn-outline', VkusnoI18n.t('btn.back'));
      back0.href = 'recipes.html';
      contentEl.appendChild(back0);
      return;
    }

    var head = el('div', 'profile-head');
    head.appendChild(el('div', 'avatar', '🧑‍🍳'));
    var nameBlock = el('div');
    nameBlock.appendChild(el('p', 'profile-name', author.name));
    nameBlock.appendChild(el('p', 'profile-email', author.email));
    head.appendChild(nameBlock);
    contentEl.appendChild(head);

    if (author.role === 'admin') {
      contentEl.appendChild(el('span', 'role-badge', '🛡️ Admin'));
    }

    var recipes = VkusnoData.listMyRecipes(author.email).filter(function (r) { return r.status === 'approved'; });

    contentEl.appendChild(el('p', 'section-title', VkusnoI18n.tf('author.publishedCount', { count: recipes.length })));

    if (recipes.length === 0) {
      contentEl.appendChild(el('p', 'empty-note', VkusnoI18n.t('empty.authorRecipes')));
    } else {
      var wrap = el('div', 'users-list recipe-grid');
      recipes.forEach(function (recipe) {
        var card = el('div', 'recipe-card');
        var row = el('div', 'recipe-card-row');

        if (recipe.image) {
          var thumb = document.createElement('img');
          thumb.className = 'recipe-thumb';
          thumb.src = recipe.image;
          thumb.alt = recipe.title;
          row.appendChild(thumb);
        }

        var info = el('div', 'recipe-info');
        var link = el('a', 'recipe-title', recipe.title);
        link.href = 'recipe-detail.html?id=' + encodeURIComponent(recipe.id);
        link.style.textDecoration = 'none';
        info.appendChild(link);

        info.appendChild(el('p', 'recipe-meta', recipe.category + ' · ' + recipe.time));

        var ratingBox = el('div', 'rating-row');
        ratingBox.style.marginTop = '4px';
        var summary = VkusnoData.getRatingSummary(recipe);
        VkusnoStars.render(ratingBox, { average: summary.average, count: summary.count, readonly: true });
        info.appendChild(ratingBox);

        row.appendChild(info);
        card.appendChild(row);
        wrap.appendChild(card);
      });
      contentEl.appendChild(wrap);
    }

    var back = el('a', 'btn btn-outline', VkusnoI18n.t('btn.back'));
    back.href = 'recipes.html';
    back.style.marginTop = '12px';
    contentEl.appendChild(back);
  }

  render();
})();
