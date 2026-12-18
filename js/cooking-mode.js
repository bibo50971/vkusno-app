(function () {
  var params = new URLSearchParams(window.location.search);
  var recipeId = params.get('id');
  var contentEl = document.getElementById('cooking-content');
  var titleEl = document.getElementById('step-title');
  var backLink = document.getElementById('back-link');
  var currentUser = VkusnoAuth.getCurrentUser();

  var recipe = VkusnoData.getRecipe(recipeId);

  if (!recipe) {
    contentEl.innerHTML = '';
    var p = document.createElement('p');
    p.className = 'empty-note';
    p.textContent = VkusnoI18n.t('recipe.notFound');
    contentEl.appendChild(p);
    return;
  }

  backLink.href = 'recipe-detail.html?id=' + encodeURIComponent(recipe.id);

  function parseSteps(description) {
    var steps = VkusnoData.parseRecipeText(description).steps;
    return steps.length > 0 ? steps : [description.trim()];
  }

  var steps = parseSteps(recipe.description || '');
  var total = steps.length;
  var current = 0;

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function videoQuery() {
    var lang = VkusnoI18n.getLang();
    var suffix = lang === 'ru' ? ' рецепт приготовление видео'
      : lang === 'en' ? ' recipe cooking tutorial'
      : ' рецепт дайындау видео';
    return recipe.title + suffix;
  }

  var videoEl = null;
  var videoRangeLabel = null;
  var userVideoUrl = null;
  var userVideoRequested = false;
  var userVideoFailed = false;

  function formatTime(sec) {
    if (!isFinite(sec) || sec < 0) sec = 0;
    var m = Math.floor(sec / 60);
    var s = Math.floor(sec % 60);
    return m + ':' + (s < 10 ? '0' : '') + s;
  }

  function segmentRange() {
    if (recipe.videoChapters && recipe.videoChapters.length === total) {
      var chapStart = recipe.videoChapters[current];
      var chapEnd = (current + 1 < total) ? recipe.videoChapters[current + 1] : videoEl.duration;
      return { start: chapStart, end: Math.min(chapEnd, videoEl.duration) };
    }
    var segment = videoEl.duration / total;
    return { start: segment * current, end: Math.min(segment * (current + 1), videoEl.duration) };
  }

  function updateVideoRangeLabel() {
    if (!videoRangeLabel || !videoEl || !isFinite(videoEl.duration) || videoEl.duration <= 0) return;
    var r = segmentRange();
    videoRangeLabel.textContent = VkusnoI18n.tf('cooking.videoRange', { start: formatTime(r.start), end: formatTime(r.end) });
  }

  function seekVideoToStep() {
    if (!videoEl || !isFinite(videoEl.duration) || videoEl.duration <= 0) return;
    videoEl.currentTime = segmentRange().start;
    updateVideoRangeLabel();
  }

  function appendNativeVideo(container, src) {
    if (!videoEl) {
      videoEl = document.createElement('video');
      videoEl.className = 'cooking-video-native';
      videoEl.src = src;
      videoEl.controls = true;
      videoEl.preload = 'metadata';
      videoEl.addEventListener('loadedmetadata', seekVideoToStep);
    }
    container.appendChild(videoEl);
    videoRangeLabel = el('p', 'cooking-video-caption', VkusnoI18n.t('cooking.videoLoading'));
    container.appendChild(videoRangeLabel);
    if (videoEl.readyState >= 1) {
      seekVideoToStep();
    }
  }

  function appendVideo(container) {
    if (recipe.video) {
      appendNativeVideo(container, recipe.video);
      return;
    }

    if (recipe.hasVideo && !userVideoFailed) {
      if (userVideoUrl) {
        appendNativeVideo(container, userVideoUrl);
        return;
      }
      container.appendChild(el('p', 'cooking-video-caption', VkusnoI18n.t('cooking.videoLoading')));
      if (!userVideoRequested) {
        userVideoRequested = true;
        VkusnoData.getRecipeVideoBlob(recipe.id).then(function (blob) {
          if (!blob) { userVideoFailed = true; renderStep(); return; }
          userVideoUrl = URL.createObjectURL(blob);
          renderStep();
        }, function () {
          userVideoFailed = true;
          renderStep();
        });
      }
      return;
    }

    var card = document.createElement('a');
    card.className = 'cooking-video-card';
    card.href = 'https://www.youtube.com/results?search_query=' + encodeURIComponent(videoQuery());
    card.target = '_blank';
    card.rel = 'noopener';

    var icon = el('span', 'cooking-video-icon', '▶');
    card.appendChild(icon);

    var textWrap = el('div', 'cooking-video-text');
    textWrap.appendChild(el('span', 'cooking-video-title', VkusnoI18n.t('cooking.videoCardTitle')));
    textWrap.appendChild(el('span', 'cooking-video-subtitle', recipe.title));
    card.appendChild(textWrap);

    container.appendChild(card);
    container.appendChild(el('p', 'cooking-video-caption', VkusnoI18n.t('cooking.videoCaption')));
  }

  function renderStep() {
    titleEl.textContent = VkusnoI18n.tf('cooking.stepTitle', { current: current + 1, total: total });
    contentEl.innerHTML = '';

    appendVideo(contentEl);

    contentEl.appendChild(el('p', 'cooking-step-label', VkusnoI18n.tf('cooking.stepLabel', { current: current + 1 })));
    contentEl.appendChild(el('p', 'cooking-step-text', steps[current]));

    var dots = el('div', 'cooking-dots');
    for (var i = 0; i < total; i++) {
      dots.appendChild(el('span', 'cooking-dot' + (i === current ? ' active' : '')));
    }
    contentEl.appendChild(dots);

    var navRow = el('div', 'cooking-nav-row');

    var prevBtn = el('button', 'btn btn-outline', VkusnoI18n.t('btn.prevStep'));
    prevBtn.type = 'button';
    prevBtn.disabled = current === 0;
    prevBtn.addEventListener('click', function () {
      if (current > 0) {
        current -= 1;
        renderStep();
      }
    });
    navRow.appendChild(prevBtn);

    var isLast = current === total - 1;
    var nextBtn = el('button', 'btn btn-primary', isLast ? VkusnoI18n.t('btn.stepDone') : VkusnoI18n.t('btn.nextStep'));
    nextBtn.type = 'button';
    nextBtn.addEventListener('click', function () {
      if (isLast) {
        renderDone();
      } else {
        current += 1;
        renderStep();
      }
    });
    navRow.appendChild(nextBtn);

    contentEl.appendChild(navRow);
  }

  function renderDone() {
    titleEl.textContent = VkusnoI18n.t('cooking.resultTitle');
    contentEl.innerHTML = '';

    contentEl.appendChild(el('div', 'cooking-done-icon', '✓'));
    var heading = el('h1', null, VkusnoI18n.t('cooking.dishReady'));
    heading.style.textAlign = 'center';
    contentEl.appendChild(heading);
    var sub = el('p', 'empty-note', recipe.title);
    contentEl.appendChild(sub);

    if (currentUser) {
      var ratingBox = el('div', 'rating-row');
      ratingBox.style.justifyContent = 'center';
      ratingBox.style.margin = '16px 0';
      var myRating = recipe.ratings ? recipe.ratings[currentUser.email] : 0;
      VkusnoStars.render(ratingBox, {
        value: myRating,
        onRate: function (value) {
          VkusnoData.rateRecipe(recipe.id, value);
          renderDone();
        },
      });
      contentEl.appendChild(ratingBox);

      var form = document.createElement('form');
      var textarea = document.createElement('textarea');
      textarea.placeholder = VkusnoI18n.t('placeholder.reviewText');
      textarea.setAttribute('aria-label', VkusnoI18n.t('aria.reviewText'));

      var errorEl = el('p', 'error-text');
      var submitBtn = el('button', 'btn btn-primary', VkusnoI18n.t('btn.submitReview'));
      submitBtn.type = 'submit';

      form.appendChild(textarea);
      form.appendChild(errorEl);
      form.appendChild(submitBtn);

      form.addEventListener('submit', function (event) {
        event.preventDefault();
        if (!textarea.value.trim()) {
          window.location.href = 'recipe-detail.html?id=' + encodeURIComponent(recipe.id);
          return;
        }
        var result = VkusnoData.addComment(recipe.id, textarea.value);
        if (!result.ok) {
          errorEl.textContent = result.error;
          if (result.code === 'profanity') {
            if (result.banned) {
              VkusnoUI.showToast('error', VkusnoI18n.t('toast.profanityBannedTitle'), VkusnoI18n.t('toast.profanityBannedBody'));
              setTimeout(function () { window.location.href = 'login.html'; }, 1500);
            } else {
              VkusnoUI.showToast('warning', VkusnoI18n.t('toast.profanityTitle'), VkusnoI18n.tf('toast.profanityWarningBody', { warnings: result.warnings, limit: result.banLimit }));
            }
          }
          return;
        }
        window.location.href = 'recipe-detail.html?id=' + encodeURIComponent(recipe.id);
      });

      contentEl.appendChild(form);
    } else {
      var loginNote = el('p', 'link-row');
      var loginLink = document.createElement('a');
      loginLink.href = 'login.html';
      loginLink.textContent = VkusnoI18n.t('link.loginAction');
      loginNote.appendChild(document.createTextNode(VkusnoI18n.t('link.loginForRating')));
      loginNote.appendChild(loginLink);
      contentEl.appendChild(loginNote);
    }

    var backBtn = el('a', 'btn btn-outline', VkusnoI18n.t('btn.backToRecipe'));
    backBtn.href = 'recipe-detail.html?id=' + encodeURIComponent(recipe.id);
    backBtn.style.marginTop = '12px';
    contentEl.appendChild(backBtn);
  }

  renderStep();
})();
