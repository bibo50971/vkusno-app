(function () {
  VkusnoNav.renderBottomNav('bottom-nav', 'home');

  var listEl = document.getElementById('top-recipes-list');

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function render() {
    var all = VkusnoData.listRecipes();
    var withSummary = all.map(function (recipe) {
      return { recipe: recipe, summary: VkusnoData.getRatingSummary(recipe) };
    }).filter(function (item) { return item.summary.count > 0; });

    withSummary.sort(function (a, b) {
      if (b.summary.average !== a.summary.average) return b.summary.average - a.summary.average;
      return b.summary.count - a.summary.count;
    });

    var top = withSummary.slice(0, 10);

    listEl.innerHTML = '';

    if (top.length === 0) {
      listEl.appendChild(el('p', 'empty-note', VkusnoI18n.t('empty.topRecipes')));
      return;
    }

    var MEDALS = ['🥇', '🥈', '🥉'];

    var podium = el('div', 'top-podium');
    var rest = el('div', 'top-rest-list');

    top.forEach(function (item, index) {
      var recipe = item.recipe;
      var isTop3 = index < 3;
      var rankNum = index + 1;

      if (isTop3) {
        var hero = el('div', 'top-hero-card rank-' + rankNum);

        var medal = el('span', 'top-medal rank-' + rankNum, MEDALS[index]);
        hero.appendChild(medal);

        if (recipe.image) {
          var heroThumb = document.createElement('img');
          heroThumb.className = 'top-hero-thumb';
          heroThumb.src = recipe.image;
          heroThumb.alt = recipe.title;
          hero.appendChild(heroThumb);
        }

        var heroInfo = el('div', 'top-hero-info');
        var heroLink = el('a', 'top-hero-title', recipe.title);
        heroLink.href = 'recipe-detail.html?id=' + encodeURIComponent(recipe.id);
        heroInfo.appendChild(heroLink);

        heroInfo.appendChild(el('p', 'top-hero-meta', recipe.category + ' · ' + recipe.time));

        var heroRating = el('div', 'rating-row');
        VkusnoStars.render(heroRating, { average: item.summary.average, count: item.summary.count, readonly: true });
        heroInfo.appendChild(heroRating);

        hero.appendChild(heroInfo);
        podium.appendChild(hero);
      } else {
        var row = el('div', 'top-rest-row');

        row.appendChild(el('span', 'top-rest-rank', String(rankNum)));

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
        VkusnoStars.render(ratingBox, { average: item.summary.average, count: item.summary.count, readonly: true });
        info.appendChild(ratingBox);

        row.appendChild(info);
        rest.appendChild(row);
      }
    });

    listEl.appendChild(podium);
    if (rest.children.length) listEl.appendChild(rest);
  }

  render();
})();
