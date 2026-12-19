(function () {
  var user = VkusnoAuth.requireAuth('login.html');
  if (!user) return;

  VkusnoNav.renderBottomNav('bottom-nav', 'home');

  var form = document.getElementById('add-recipe-form');
  var errorEl = document.getElementById('error');
  var submitBtn = document.getElementById('submit-btn');
  var cancelLink = document.getElementById('cancel-link');
  var descriptionEl = document.getElementById('description');
  var videoInput = document.getElementById('video');
  var videoFilenameEl = document.getElementById('video-filename');
  var chaptersField = document.getElementById('video-chapters-field');
  var videoPreview = document.getElementById('video-preview');
  var chapterRowsEl = document.getElementById('chapter-rows');
  var videoFieldUnlocked = document.getElementById('video-field-unlocked');
  var videoFieldLocked = document.getElementById('video-field-locked');

  var isPremiumUser = VkusnoData.isPremium(user.email);
  if (videoFieldUnlocked) videoFieldUnlocked.hidden = !isPremiumUser;
  if (videoFieldLocked) videoFieldLocked.hidden = isPremiumUser;

  var chapterDefaults = [];
  var builtForStepCount = 0;

  function formatTime(sec) {
    if (!isFinite(sec) || sec < 0) sec = 0;
    var m = Math.floor(sec / 60);
    var s = Math.floor(sec % 60);
    return m + ':' + (s < 10 ? '0' : '') + s;
  }

  function parseTimeInput(str) {
    str = (str || '').trim();
    if (!str) return NaN;
    if (str.indexOf(':') === -1) return parseFloat(str);
    var parts = str.split(':');
    var s = parseFloat(parts.pop());
    var m = parseFloat(parts.pop() || '0');
    if (isNaN(s) || isNaN(m)) return NaN;
    return m * 60 + s;
  }

  function countSteps() {
    var steps = VkusnoData.parseRecipeText(descriptionEl.value || '').steps;
    return steps.length > 0 ? steps.length : 1;
  }

  function buildChapterRows(stepCount, duration) {
    chapterRowsEl.innerHTML = '';
    chapterDefaults = [];
    builtForStepCount = stepCount;
    for (var i = 0; i < stepCount; i++) {
      var defaultSec = Math.round((duration / stepCount) * i);
      chapterDefaults.push(defaultSec);

      var row = document.createElement('div');
      row.className = 'chapter-row';

      var label = document.createElement('span');
      label.className = 'chapter-row-label';
      label.textContent = VkusnoI18n.t('label.step') + ' ' + (i + 1);
      row.appendChild(label);

      var input = document.createElement('input');
      input.type = 'text';
      input.className = 'chapter-time-input';
      input.dataset.index = String(i);
      input.value = formatTime(defaultSec);
      row.appendChild(input);

      var captureBtn = document.createElement('button');
      captureBtn.type = 'button';
      captureBtn.className = 'btn btn-sm btn-outline';
      captureBtn.textContent = '⏱ ' + VkusnoI18n.t('btn.captureMoment');
      captureBtn.addEventListener('click', function () {
        input.value = formatTime(videoPreview.currentTime);
      });
      row.appendChild(captureBtn);

      chapterRowsEl.appendChild(row);
    }
  }

  function collectChapters() {
    var inputs = chapterRowsEl.querySelectorAll('.chapter-time-input');
    var values = [];
    inputs.forEach(function (input, i) {
      var sec = parseTimeInput(input.value);
      values.push(isNaN(sec) ? chapterDefaults[i] : sec);
    });
    return values;
  }

  videoInput.addEventListener('change', function () {
    var file = videoInput.files[0];
    if (!file) {
      videoFilenameEl.textContent = '';
      chaptersField.hidden = true;
      return;
    }
    videoFilenameEl.textContent = file.name;
    videoPreview.src = URL.createObjectURL(file);
    chaptersField.hidden = false;
    videoPreview.addEventListener('loadedmetadata', function onMeta() {
      videoPreview.removeEventListener('loadedmetadata', onMeta);
      buildChapterRows(countSteps(), videoPreview.duration);
    });
  });

  descriptionEl.addEventListener('input', function () {
    if (!videoInput.files[0] || !videoPreview.duration || !isFinite(videoPreview.duration)) return;
    var stepCount = countSteps();
    if (stepCount !== builtForStepCount) {
      buildChapterRows(stepCount, videoPreview.duration);
    }
  });

  cancelLink.addEventListener('click', function (event) {
    var hasContent = document.getElementById('title').value.trim() || descriptionEl.value.trim();
    if (!hasContent) return;

    event.preventDefault();
    VkusnoUI.confirmModal({
      title: VkusnoI18n.t('modal.cancelTitle'),
      body: VkusnoI18n.t('modal.cancelBody'),
      confirmLabel: VkusnoI18n.t('btn.cancel'),
      danger: true,
    }).then(function (confirmed) {
      if (confirmed) window.location.href = 'recipes.html';
    });
  });

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    errorEl.textContent = '';

    var videoFile = (isPremiumUser && videoInput.files[0]) || null;
    var videoChapters = (videoFile && chapterRowsEl.children.length > 0) ? collectChapters() : null;

    function submit() {
      return new Promise(function (resolve) {
        var result = VkusnoData.addRecipe({
          title: document.getElementById('title').value,
          time: document.getElementById('time').value,
          category: document.getElementById('category').value,
          season: document.getElementById('season').value,
          description: descriptionEl.value,
          videoChapters: videoChapters,
        });
        if (!result.ok || !videoFile) {
          setTimeout(function () { resolve(result); }, 400);
          return;
        }
        VkusnoData.saveRecipeVideoBlob(result.recipe.id, videoFile).then(function () {
          VkusnoData.setRecipeHasVideo(result.recipe.id, true);
          result.recipe.hasVideo = true;
          resolve(result);
        }, function () {
          // video failed to save (e.g. IndexedDB unavailable/quota) — recipe itself still saved fine
          resolve(result);
        });
      });
    }

    VkusnoUI.withLoading(submitBtn, VkusnoI18n.t('loading.submitting'), submit).then(function (result) {
      if (!result.ok) {
        errorEl.textContent = result.error;
        VkusnoUI.showToast('error', VkusnoI18n.t('toast.genericErrorTitle'), result.error);
        return;
      }

      VkusnoUI.showToast('success', VkusnoI18n.t('toast.recipeAddedTitle'), VkusnoI18n.t('toast.recipeAddedBody'));
      setTimeout(function () {
        window.location.href = 'recipe-detail.html?id=' + encodeURIComponent(result.recipe.id);
      }, 900);
    });
  });
})();
