(function (global) {
  function render(container, opts) {
    opts = opts || {};
    container.innerHTML = '';

    var starsWrap = document.createElement('span');
    starsWrap.className = 'stars' + (opts.readonly ? ' readonly' : '');

    var filledCount = Math.round(opts.value || opts.average || 0);

    for (var i = 1; i <= 5; i++) {
      var star = document.createElement('span');
      star.className = 'star' + (i <= filledCount ? ' filled' : '');
      star.textContent = i <= filledCount ? '★' : '☆';
      if (!opts.readonly) {
        star.addEventListener('click', (function (val) {
          return function () {
            if (opts.onRate) opts.onRate(val);
          };
        })(i));
      }
      starsWrap.appendChild(star);
    }

    container.appendChild(starsWrap);

    if (opts.average !== undefined) {
      var summary = document.createElement('span');
      summary.className = 'rating-summary';
      summary.textContent = opts.count > 0 ? opts.average.toFixed(1) + ' (' + opts.count + ')' : VkusnoI18n.t('stars.noRatings');
      container.appendChild(summary);
    }
  }

  global.VkusnoStars = { render: render };
})(window);
