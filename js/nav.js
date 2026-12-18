(function (global) {
  var ICON_PATHS = {
    home: '<path d="M2.75 10.5417L11 3.66667L19.25 10.5417M4.58333 9.16667V18.3333H17.4167V9.16667" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
    search: '<path d="M10.0833 16.0417C13.374 16.0417 16.0417 13.374 16.0417 10.0833C16.0417 6.79264 13.374 4.125 10.0833 4.125C6.79264 4.125 4.125 6.79264 4.125 10.0833C4.125 13.374 6.79264 16.0417 10.0833 16.0417Z" stroke="currentColor" stroke-width="1.8"/><path d="M18.3333 18.3333L14.2083 14.2083" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
    favorites: '<path d="M11 18.3333C11 18.3333 4.125 14.1167 2.29167 9.99167C1.1 7.24167 2.75 4.58333 5.68333 4.58333C7.51667 4.58333 8.8 5.59167 9.625 6.78333C10.45 5.59167 11.7333 4.58333 13.5667 4.58333C16.5 4.58333 18.15 7.24167 16.9583 9.99167C15.125 14.1167 11 18.3333 11 18.3333Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
    profile: '<path d="M11 10.5417C12.7719 10.5417 14.2083 9.10525 14.2083 7.33333C14.2083 5.56142 12.7719 4.125 11 4.125C9.22809 4.125 7.79167 5.56142 7.79167 7.33333C7.79167 9.10525 9.22809 10.5417 11 10.5417Z" stroke="currentColor" stroke-width="1.8"/><path d="M4.125 18.3333C5.5 14.6667 8.70833 13.2917 11 13.2917C13.2917 13.2917 16.5 14.6667 17.875 18.3333" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
  };

  function iconSvg(key) {
    return '<svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">' + ICON_PATHS[key] + '</svg>';
  }

  function tr(key, fallback) {
    return global.VkusnoI18n ? global.VkusnoI18n.t(key) : fallback;
  }

  function renderBottomNav(containerId, activeTab) {
    var el = document.getElementById(containerId);

    var items = [
      { key: 'home', label: tr('nav.home', 'Басты бет'), icon: 'home', href: 'recipes.html' },
      { key: 'search', label: tr('nav.search', 'Іздеу'), icon: 'search', href: 'search.html' },
      { key: 'favorites', label: tr('nav.favorites', 'Таңдаулылар'), icon: 'favorites', href: 'favorites.html' },
      { key: 'shopping', label: tr('nav.shopping', 'Сатып алу тізімі'), shortLabel: tr('nav.shopping.short', 'Тізім'), emoji: '🛒', href: 'shopping-list.html' },
      { key: 'planner', label: tr('nav.planner', 'Апта мәзірі'), shortLabel: tr('nav.planner.short', 'Апта'), emoji: '📅', href: 'meal-planner.html' },
      { key: 'profile', label: tr('nav.profile', 'Профиль'), icon: 'profile', href: 'profile.html' },
    ];

    if (el) {
      el.innerHTML = items
        .map(function (item) {
          var isActive = item.key === activeTab;
          var cls = 'nav-item' + (isActive ? ' active' : '');
          var tag = item.href ? 'a' : 'span';
          var hrefAttr = item.href ? ' href="' + item.href + '"' : '';
          var iconHtml = item.emoji
            ? '<span class="nav-item-emoji">' + item.emoji + '</span>'
            : iconSvg(item.icon);
          return (
            '<' + tag + ' class="' + cls + '"' + hrefAttr + '>' +
            iconHtml +
            '<span>' + (item.shortLabel || item.label) + '</span>' +
            '</' + tag + '>'
          );
        })
        .join('');
    }

    var topLinks = document.getElementById('topnav-links');
    if (topLinks) {
      topLinks.innerHTML = items
        .filter(function (item) { return item.key !== 'profile'; })
        .map(function (item) {
          var isActive = item.key === activeTab;
          return (
            '<a class="topnav-link' + (isActive ? ' active' : '') + '" href="' + item.href + '">' +
            item.label +
            '</a>'
          );
        })
        .join('');
    }
  }

  global.VkusnoNav = { renderBottomNav: renderBottomNav };
})(window);
