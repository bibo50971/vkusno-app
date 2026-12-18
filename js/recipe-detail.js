(function () {
  VkusnoNav.renderBottomNav('bottom-nav', 'home');

  var params = new URLSearchParams(window.location.search);
  var recipeId = params.get('id');
  var contentEl = document.getElementById('recipe-content');
  var currentUser = VkusnoAuth.getCurrentUser();

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function parseDescription(description) {
    return VkusnoData.parseRecipeText(description);
  }

  function renderComments(container) {
    container.innerHTML = '';

    var includeBlocked = !!(currentUser && currentUser.role === 'admin');
    var comments = VkusnoData.listComments(recipeId, { includeBlocked: includeBlocked });

    if (comments.length === 0) {
      container.appendChild(el('p', 'empty-note', VkusnoI18n.t('empty.comments')));
    }

    comments.forEach(function (comment) {
      var item = el('div', 'comment-item');

      var head = el('div', 'comment-head');
      head.appendChild(el('span', 'comment-author', comment.authorName));
      head.appendChild(el('span', 'comment-time', new Date(comment.createdAt).toLocaleString('kk-KZ')));
      if (comment.blocked) {
        head.appendChild(el('span', 'blocked-tag', VkusnoI18n.t('admin.label.blocked')));
      }
      item.appendChild(head);

      item.appendChild(el('p', 'comment-text', comment.text));

      var canModerate = currentUser && currentUser.role === 'admin';
      var canDelete = currentUser && (currentUser.role === 'admin' || currentUser.email === comment.authorEmail);

      if (canModerate || canDelete) {
        var actions = el('div', 'comment-actions');

        if (canModerate) {
          var blockBtn = el('button', 'btn-sm', comment.blocked ? VkusnoI18n.t('btn.unblock') : VkusnoI18n.t('btn.block'));
          blockBtn.type = 'button';
          blockBtn.addEventListener('click', function () {
            VkusnoData.setCommentBlocked(comment.id, !comment.blocked);
            renderComments(container);
          });
          actions.appendChild(blockBtn);
        }

        if (canDelete) {
          var delBtn = el('button', 'btn-sm danger', VkusnoI18n.t('btn.delete'));
          delBtn.type = 'button';
          delBtn.addEventListener('click', function () {
            VkusnoUI.confirmModal({
              title: VkusnoI18n.t('admin.modal.deleteCommentTitle'),
              body: VkusnoI18n.t('admin.modal.deleteCommentBody'),
              confirmLabel: VkusnoI18n.t('btn.delete'),
              danger: true,
            }).then(function (confirmed) {
              if (!confirmed) return;
              VkusnoData.deleteComment(comment.id);
              VkusnoUI.showToast('success', VkusnoI18n.t('admin.toast.commentDeleted'));
              renderComments(container);
            });
          });
          actions.appendChild(delBtn);
        }

        item.appendChild(actions);
      }

      container.appendChild(item);
    });
  }

  function render() {
    var recipe = VkusnoData.getRecipe(recipeId);

    contentEl.innerHTML = '';

    if (!recipe) {
      contentEl.appendChild(el('p', 'empty-note', VkusnoI18n.t('recipe.notFound')));
      var back = el('a', 'btn btn-outline', VkusnoI18n.t('btn.back'));
      back.href = 'recipes.html';
      contentEl.appendChild(back);
      return;
    }

    var isOwner = currentUser && currentUser.email === recipe.authorEmail;
    var isAdmin = currentUser && currentUser.role === 'admin';

    if (recipe.status === 'pending' && !isOwner && !isAdmin) {
      contentEl.appendChild(el('p', 'empty-note', VkusnoI18n.t('recipe.pendingForbidden')));
      var backLink0 = el('a', 'btn btn-outline', VkusnoI18n.t('btn.back'));
      backLink0.href = 'recipes.html';
      contentEl.appendChild(backLink0);
      return;
    }

    if (recipe.status === 'pending') {
      var pendingNote = el('p', 'subtitle');
      var pendingTag = el('span', 'pending-tag', VkusnoI18n.t('recipe.pendingTag'));
      pendingNote.appendChild(pendingTag);
      pendingNote.appendChild(document.createTextNode(VkusnoI18n.t('recipe.pendingNotice')));
      contentEl.appendChild(pendingNote);
    }

    var parsed = parseDescription(recipe.description || '');

    var gridWrap = el('div', 'recipe-detail-grid');
    var left = el('div', 'recipe-detail-left');
    var right = el('div', 'recipe-detail-right');
    gridWrap.appendChild(left);
    gridWrap.appendChild(right);

    // ---- LEFT: hero image + ingredients ----
    var summaryForBadge = VkusnoData.getRatingSummary(recipe);
    if (recipe.image) {
      var heroWrap = el('div', 'recipe-hero-wrap');
      var hero = document.createElement('img');
      hero.className = 'recipe-hero';
      hero.src = recipe.image;
      hero.alt = recipe.title;
      heroWrap.appendChild(hero);

      if (summaryForBadge.count > 0) {
        var heroBadge = el('span', 'rating-badge rating-badge-lg');
        heroBadge.innerHTML = '⭐ ' + summaryForBadge.average.toFixed(1);
        heroWrap.appendChild(heroBadge);
      }

      if (currentUser) {
        var heroFavBtn = el('button', 'fav-overlay-btn', VkusnoData.isFavorite(recipe.id) ? '♥' : '♡');
        heroFavBtn.type = 'button';
        heroFavBtn.title = VkusnoI18n.t('favorite.toggleTitle');
        heroFavBtn.style.color = VkusnoData.isFavorite(recipe.id) ? '#e85d2c' : '';
        heroFavBtn.addEventListener('click', function () {
          VkusnoData.toggleFavorite(recipe.id);
          render();
        });
        heroWrap.appendChild(heroFavBtn);
      }

      if (recipe.status !== 'pending') {
        var cookPill = el('a', 'watch-video-pill', '▷ ' + VkusnoI18n.t('btn.cookStart'));
        cookPill.href = 'cooking-mode.html?id=' + encodeURIComponent(recipe.id);
        heroWrap.appendChild(cookPill);
      }

      left.appendChild(heroWrap);
    }

    var statsRow = el('div', 'recipe-stats-row');
    var timeStat = el('div', 'recipe-stat');
    timeStat.innerHTML = '<span class="recipe-stat-icon">⏱</span><span class="recipe-stat-value">' + recipe.time + '</span><span class="recipe-stat-label">' + VkusnoI18n.t('label.time') + '</span>';
    statsRow.appendChild(timeStat);
    var difficultyStat = el('div', 'recipe-stat');
    difficultyStat.innerHTML = '<span class="recipe-stat-icon">📊</span><span class="recipe-stat-value">' + VkusnoI18n.t('difficulty.' + VkusnoData.getDifficulty(recipe)) + '</span><span class="recipe-stat-label">' + VkusnoI18n.t('label.difficulty') + '</span>';
    statsRow.appendChild(difficultyStat);
    var categoryStat = el('div', 'recipe-stat');
    categoryStat.innerHTML = '<span class="recipe-stat-icon">🍽️</span><span class="recipe-stat-value">' + recipe.category + '</span><span class="recipe-stat-label">' + VkusnoI18n.t('label.category') + '</span>';
    statsRow.appendChild(categoryStat);
    var ratingStat = el('div', 'recipe-stat');
    ratingStat.innerHTML = '<span class="recipe-stat-icon">⭐</span><span class="recipe-stat-value">' + (summaryForBadge.count > 0 ? summaryForBadge.average.toFixed(1) : '—') + '</span><span class="recipe-stat-label">' + summaryForBadge.count + ' ' + VkusnoI18n.t('label.ratingsCount') + '</span>';
    statsRow.appendChild(ratingStat);
    left.appendChild(statsRow);

    if (parsed.ingredients.length > 0) {
      var ingDetails = el('details', 'detail-accordion card');
      ingDetails.open = true;
      var ingSummary = el('summary');
      ingSummary.appendChild(el('h3', null, VkusnoI18n.t('section.ingredients')));
      ingSummary.appendChild(el('span', 'detail-accordion-chevron', '›'));
      ingDetails.appendChild(ingSummary);

      var ingList = el('ul', 'ingredients-list ingredients-checklist');
      parsed.ingredients.forEach(function (ing, idx) {
        var item = el('li');
        var checkboxId = 'ing-check-' + idx;
        var checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.id = checkboxId;
        checkbox.className = 'ingredient-checkbox';
        var label = document.createElement('label');
        label.setAttribute('for', checkboxId);
        label.textContent = ing;
        checkbox.addEventListener('change', function () {
          label.classList.toggle('checked', checkbox.checked);
        });
        item.appendChild(checkbox);
        item.appendChild(label);
        ingList.appendChild(item);
      });
      ingDetails.appendChild(ingList);

      if (currentUser) {
        var addToListBtn = el('button', 'btn btn-outline', VkusnoI18n.t('btn.addToShopping'));
        addToListBtn.type = 'button';
        addToListBtn.style.marginTop = '10px';
        addToListBtn.addEventListener('click', function () {
          var result = VkusnoData.addRecipeToShoppingList(recipe.id);
          if (!result.ok) {
            VkusnoUI.showToast('error', VkusnoI18n.t('toast.notAdded'), result.error);
            return;
          }
          VkusnoUI.showToast('success', result.added > 0 ? VkusnoI18n.t('toast.addedSuccess') : VkusnoI18n.t('shopping.alreadyThere'), VkusnoI18n.tf('shopping.addedToastBody', { added: result.added }));
        });
        ingDetails.appendChild(addToListBtn);
      }

      left.appendChild(ingDetails);
    }

    // ---- RIGHT: title, meta, rating, actions, description, steps, moderation, comments ----
    right.appendChild(el('h1', null, recipe.title));

    var meta = el('p', 'subtitle');
    meta.appendChild(document.createTextNode(recipe.category + ' · ' + recipe.time + VkusnoI18n.t('label.authorSuffix')));
    if (recipe.authorEmail) {
      var authorLink = document.createElement('a');
      authorLink.href = 'author.html?email=' + encodeURIComponent(recipe.authorEmail);
      authorLink.textContent = recipe.authorName;
      meta.appendChild(authorLink);
    } else {
      meta.appendChild(document.createTextNode(recipe.authorName));
    }
    right.appendChild(meta);

    var ratingRowWrap = el('div', 'rating-actions-row');
    var ratingBox = el('div', 'rating-row');
    var summary = VkusnoData.getRatingSummary(recipe);
    var myRating = currentUser && recipe.ratings ? recipe.ratings[currentUser.email] : 0;
    VkusnoStars.render(ratingBox, {
      average: summary.average,
      count: summary.count,
      value: myRating,
      readonly: !currentUser,
      onRate: function (value) {
        VkusnoData.rateRecipe(recipe.id, value);
        render();
      },
    });
    ratingRowWrap.appendChild(ratingBox);

    if (currentUser && !recipe.image) {
      var favBtn = el('button', 'btn-sm', VkusnoData.isFavorite(recipe.id) ? '♥' : '♡');
      favBtn.type = 'button';
      favBtn.title = VkusnoI18n.t('favorite.toggleTitle');
      favBtn.style.marginLeft = 'auto';
      favBtn.style.color = VkusnoData.isFavorite(recipe.id) ? '#e85d2c' : '';
      favBtn.addEventListener('click', function () {
        VkusnoData.toggleFavorite(recipe.id);
        render();
      });
      ratingRowWrap.appendChild(favBtn);
    }
    right.appendChild(ratingRowWrap);

    if (recipe.status !== 'pending' && !recipe.image) {
      var cookBtn = el('a', 'btn btn-primary', VkusnoI18n.t('btn.cookStart'));
      cookBtn.href = 'cooking-mode.html?id=' + encodeURIComponent(recipe.id);
      right.appendChild(cookBtn);
    }

    if (parsed.intro) {
      right.appendChild(el('p', null, parsed.intro));
    } else if (parsed.ingredients.length === 0 && parsed.steps.length === 0) {
      var descCard = el('div', 'card');
      var descText = el('p', null, recipe.description);
      descText.style.whiteSpace = 'pre-line';
      descCard.appendChild(descText);
      right.appendChild(descCard);
    }

    if (parsed.steps.length > 0) {
      var stepsDetails = el('details', 'detail-accordion card');
      stepsDetails.open = true;
      var stepsSummary = el('summary');
      stepsSummary.appendChild(el('h3', null, VkusnoI18n.t('section.steps')));
      stepsSummary.appendChild(el('span', 'detail-accordion-chevron', '›'));
      stepsDetails.appendChild(stepsSummary);

      var stepsList = el('ol', 'steps-list');
      parsed.steps.forEach(function (s) {
        stepsList.appendChild(el('li', null, s));
      });
      stepsDetails.appendChild(stepsList);
      right.appendChild(stepsDetails);
    }

    if (recipe.status === 'pending' && isAdmin) {
      var modRow = el('div');
      modRow.style.display = 'flex';
      modRow.style.gap = '10px';

      var approveBtn = el('button', 'btn btn-primary', VkusnoI18n.t('btn.approve'));
      approveBtn.type = 'button';
      approveBtn.addEventListener('click', function () {
        VkusnoData.approveRecipe(recipe.id);
        render();
      });

      var rejectBtn = el('button', 'btn btn-danger-outline', VkusnoI18n.t('btn.reject'));
      rejectBtn.type = 'button';
      rejectBtn.addEventListener('click', function () {
        VkusnoData.rejectRecipe(recipe.id);
        window.location.href = 'admin.html';
      });

      modRow.appendChild(approveBtn);
      modRow.appendChild(rejectBtn);
      right.appendChild(modRow);
    }

    var canDeleteRecipe = isOwner || isAdmin;
    if (canDeleteRecipe) {
      var delRecipeBtn = el('button', 'btn btn-danger-outline', VkusnoI18n.t('btn.deleteRecipe'));
      delRecipeBtn.type = 'button';
      delRecipeBtn.addEventListener('click', function () {
        VkusnoUI.confirmModal({
          title: VkusnoI18n.t('admin.modal.deleteRecipeTitle'),
          body: VkusnoI18n.t('admin.modal.rejectBody1') + recipe.title + VkusnoI18n.t('admin.modal.deleteRecipeBody2'),
          confirmLabel: VkusnoI18n.t('btn.delete'),
          danger: true,
        }).then(function (confirmed) {
          if (!confirmed) return;
          VkusnoData.deleteRecipe(recipe.id);
          VkusnoUI.showToast('success', VkusnoI18n.t('admin.toast.recipeDeleted'));
          setTimeout(function () {
            window.location.href = 'recipes.html';
          }, 600);
        });
      });
      right.appendChild(delRecipeBtn);
    }

    right.appendChild(el('p', 'section-title', VkusnoI18n.t('section.comments')));

    var commentsBox = el('div', 'menu-card');
    commentsBox.style.padding = '4px 14px';
    right.appendChild(commentsBox);
    renderComments(commentsBox);

    if (currentUser) {
      var form = el('form');
      form.style.display = 'contents';
      var textarea = document.createElement('textarea');
      textarea.placeholder = VkusnoI18n.t('comment.placeholder');
      textarea.setAttribute('aria-label', VkusnoI18n.t('comment.ariaLabel'));
      textarea.required = true;

      var errorEl = el('p', 'error-text');
      var submitBtn = el('button', 'btn btn-primary', VkusnoI18n.t('btn.submitComment'));
      submitBtn.type = 'submit';

      form.appendChild(textarea);
      form.appendChild(errorEl);
      form.appendChild(submitBtn);

      form.addEventListener('submit', function (event) {
        event.preventDefault();
        var result = VkusnoData.addComment(recipeId, textarea.value);
        if (!result.ok) {
          errorEl.textContent = result.error;

          if (result.code === 'profanity') {
            textarea.value = '';
            if (result.banned) {
              VkusnoUI.showToast('error', VkusnoI18n.t('toast.profanityBannedTitle'), VkusnoI18n.t('toast.profanityBannedBody'));
              setTimeout(function () {
                window.location.href = 'login.html';
              }, 1500);
            } else {
              VkusnoUI.showToast('warning', VkusnoI18n.t('toast.profanityTitle'), VkusnoI18n.tf('toast.profanityWarningBody', { warnings: result.warnings, limit: result.banLimit }));
            }
          }
          return;
        }
        textarea.value = '';
        errorEl.textContent = '';
        VkusnoUI.showToast('success', VkusnoI18n.t('toast.commentAdded'));
        renderComments(commentsBox);
      });

      right.appendChild(form);
    } else {
      var loginNote = el('p', 'link-row');
      var loginLink = document.createElement('a');
      loginLink.href = 'login.html';
      loginLink.textContent = VkusnoI18n.t('btn.login');
      loginNote.appendChild(document.createTextNode(VkusnoI18n.t('comment.loginPrompt')));
      loginNote.appendChild(loginLink);
      right.appendChild(loginNote);
    }

    contentEl.appendChild(gridWrap);

    var backLink = el('a', 'btn btn-outline', VkusnoI18n.t('btn.back'));
    backLink.href = 'recipes.html';
    contentEl.appendChild(backLink);
  }

  render();
})();
