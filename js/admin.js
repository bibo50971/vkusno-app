(function () {
  var admin = VkusnoAuth.requireAdmin('profile.html');
  if (!admin) return;

  VkusnoNav.renderBottomNav('bottom-nav', 'profile');

  // ---------- Tabs ----------
  var tabButtons = document.querySelectorAll('.tab-btn');
  var panels = document.querySelectorAll('.tab-panel');
  tabButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      tabButtons.forEach(function (b) { b.classList.remove('active'); });
      panels.forEach(function (p) { p.classList.remove('active'); });
      btn.classList.add('active');
      document.getElementById('panel-' + btn.dataset.tab).classList.add('active');
    });
  });

  // ---------- Users ----------
  var usersListEl = document.getElementById('users-list');

  function renderUsers() {
    var users = VkusnoAuth.listUsers();
    usersListEl.innerHTML = '';

    users.forEach(function (user) {
      var row = document.createElement('div');
      row.className = 'user-row' + (user.banned ? ' is-banned' : '');

      var info = document.createElement('div');
      info.className = 'user-info';

      var nameEl = document.createElement('p');
      nameEl.className = 'user-name';

      var nameText = document.createElement('span');
      nameText.textContent = user.name;
      nameEl.appendChild(nameText);

      var pill = document.createElement('span');
      pill.className = 'role-pill';
      pill.textContent = user.role === 'admin' ? 'ADMIN' : 'USER';
      nameEl.appendChild(pill);

      if (user.banned) {
        var banPill = document.createElement('span');
        banPill.className = 'blocked-tag';
        banPill.textContent = VkusnoI18n.t('admin.label.banned');
        nameEl.appendChild(banPill);
      }

      if (user.warnings > 0) {
        var warnPill = document.createElement('span');
        warnPill.className = 'pending-tag';
        warnPill.title = VkusnoI18n.t('admin.label.warningsTitle');
        warnPill.textContent = '⚠ ' + user.warnings + '/' + VkusnoAuth.BAN_AFTER_WARNINGS;
        nameEl.appendChild(warnPill);
      }

      var emailEl = document.createElement('p');
      emailEl.className = 'user-email';
      emailEl.textContent = user.email;

      info.appendChild(nameEl);
      info.appendChild(emailEl);
      row.appendChild(info);

      var actions = document.createElement('div');
      actions.className = 'user-actions';

      var isSelf = user.email === admin.email;

      if (!isSelf) {
        var roleBtn = document.createElement('button');
        roleBtn.type = 'button';
        roleBtn.className = 'btn-sm';
        roleBtn.textContent = user.role === 'admin' ? VkusnoI18n.t('admin.btn.removeAdmin') : VkusnoI18n.t('admin.btn.makeAdmin');
        roleBtn.addEventListener('click', function () {
          VkusnoAuth.setUserRole(user.email, user.role === 'admin' ? 'user' : 'admin');
          renderUsers();
        });
        actions.appendChild(roleBtn);

        var banBtn = document.createElement('button');
        banBtn.type = 'button';
        banBtn.className = 'btn-sm' + (user.banned ? '' : ' danger');
        banBtn.textContent = user.banned ? VkusnoI18n.t('admin.btn.unban') : VkusnoI18n.t('admin.btn.banUser');
        banBtn.addEventListener('click', function () {
          if (user.banned) {
            VkusnoAuth.setUserBanned(user.email, false);
            VkusnoUI.showToast('success', VkusnoI18n.t('admin.toast.banRemoved'));
            renderUsers();
            return;
          }
          VkusnoUI.confirmModal({
            title: VkusnoI18n.t('admin.modal.banTitle'),
            body: user.name + ' (' + user.email + ')' + VkusnoI18n.t('admin.modal.banBody'),
            confirmLabel: VkusnoI18n.t('admin.btn.banUser'),
            danger: true,
          }).then(function (confirmed) {
            if (!confirmed) return;
            VkusnoAuth.setUserBanned(user.email, true);
            VkusnoUI.showToast('warning', VkusnoI18n.t('admin.toast.userBanned'));
            renderUsers();
          });
        });
        actions.appendChild(banBtn);

        var deleteBtn = document.createElement('button');
        deleteBtn.type = 'button';
        deleteBtn.className = 'btn-sm danger';
        deleteBtn.textContent = VkusnoI18n.t('btn.delete');
        deleteBtn.addEventListener('click', function () {
          VkusnoUI.confirmModal({
            title: VkusnoI18n.t('admin.modal.deleteAccTitle'),
            body: user.name + ' (' + user.email + ')' + VkusnoI18n.t('admin.modal.deleteAccBody'),
            confirmLabel: VkusnoI18n.t('btn.delete'),
            danger: true,
          }).then(function (confirmed) {
            if (!confirmed) return;
            VkusnoAuth.deleteUserAccount(user.email);
            VkusnoUI.showToast('success', VkusnoI18n.t('admin.toast.accountDeleted'));
            renderUsers();
            populateMessageRecipients();
          });
        });
        actions.appendChild(deleteBtn);
      } else {
        var youLabel = document.createElement('span');
        youLabel.className = 'role-pill';
        youLabel.textContent = VkusnoI18n.t('admin.label.you');
        actions.appendChild(youLabel);
      }

      row.appendChild(actions);
      usersListEl.appendChild(row);
    });
  }

  // ---------- Pending recipes (moderation) ----------
  var pendingListEl = document.getElementById('admin-pending-list');

  function renderPending() {
    var recipes = VkusnoData.listPendingRecipes();
    pendingListEl.innerHTML = '';

    if (recipes.length === 0) {
      var empty = document.createElement('p');
      empty.className = 'empty-note';
      empty.textContent = VkusnoI18n.t('empty.pending');
      pendingListEl.appendChild(empty);
      return;
    }

    var wrap = document.createElement('div');
    wrap.className = 'users-list';

    recipes.forEach(function (recipe) {
      var row = document.createElement('div');
      row.className = 'user-row';

      var info = document.createElement('div');
      info.className = 'user-info';
      info.appendChild(makeP('user-name', recipe.title));
      info.appendChild(makeP('user-email', recipe.category + ' · ' + recipe.time + ' · ' + recipe.authorName));
      info.appendChild(makeP('user-email', recipe.description));
      row.appendChild(info);

      var actions = document.createElement('div');
      actions.className = 'user-actions';

      var approveBtn = document.createElement('button');
      approveBtn.type = 'button';
      approveBtn.className = 'btn-sm primary';
      approveBtn.textContent = VkusnoI18n.t('btn.approve');
      approveBtn.addEventListener('click', function () {
        VkusnoData.approveRecipe(recipe.id);
        VkusnoUI.showToast('success', '«' + recipe.title + VkusnoI18n.t('admin.toast.recipeApprovedSuffix'));
        renderPending();
        renderRecipes();
      });
      actions.appendChild(approveBtn);

      var rejectBtn = document.createElement('button');
      rejectBtn.type = 'button';
      rejectBtn.className = 'btn-sm danger';
      rejectBtn.textContent = VkusnoI18n.t('btn.reject');
      rejectBtn.addEventListener('click', function () {
        VkusnoUI.confirmModal({
          title: VkusnoI18n.t('admin.modal.rejectTitle'),
          body: VkusnoI18n.t('admin.modal.rejectBody1') + recipe.title + VkusnoI18n.t('admin.modal.rejectBody2'),
          confirmLabel: VkusnoI18n.t('btn.reject'),
          danger: true,
        }).then(function (confirmed) {
          if (!confirmed) return;
          VkusnoData.rejectRecipe(recipe.id);
          VkusnoUI.showToast('warning', VkusnoI18n.t('admin.toast.recipeRejected'));
          renderPending();
        });
      });
      actions.appendChild(rejectBtn);

      row.appendChild(actions);
      wrap.appendChild(row);
    });

    pendingListEl.appendChild(wrap);
  }

  function makeP(className, text) {
    var p = document.createElement('p');
    p.className = className;
    p.textContent = text;
    return p;
  }

  // ---------- All approved recipes ----------
  var recipesListEl = document.getElementById('admin-recipes-list');

  function renderRecipes() {
    var recipes = VkusnoData.listRecipes({ includeAll: true }).filter(function (r) { return r.status === 'approved'; });
    recipesListEl.innerHTML = '';

    if (recipes.length === 0) {
      var empty = document.createElement('p');
      empty.className = 'empty-note';
      empty.textContent = VkusnoI18n.t('empty.approvedRecipes');
      recipesListEl.appendChild(empty);
      return;
    }

    var wrap = document.createElement('div');
    wrap.className = 'users-list';

    recipes.forEach(function (recipe) {
      var row = document.createElement('div');
      row.className = 'user-row';

      var info = document.createElement('div');
      info.className = 'user-info';
      info.appendChild(makeP('user-name', recipe.title));
      info.appendChild(makeP('user-email', recipe.category + ' · ' + recipe.time + ' · ' + recipe.authorName));
      row.appendChild(info);

      var actions = document.createElement('div');
      actions.className = 'user-actions';

      var viewLink = document.createElement('a');
      viewLink.href = 'recipe-detail.html?id=' + encodeURIComponent(recipe.id);
      viewLink.className = 'btn-sm';
      viewLink.style.textAlign = 'center';
      viewLink.style.textDecoration = 'none';
      viewLink.textContent = VkusnoI18n.t('btn.open');
      actions.appendChild(viewLink);

      var delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'btn-sm danger';
      delBtn.textContent = VkusnoI18n.t('btn.delete');
      delBtn.addEventListener('click', function () {
        VkusnoUI.confirmModal({
          title: VkusnoI18n.t('admin.modal.deleteRecipeTitle'),
          body: VkusnoI18n.t('admin.modal.rejectBody1') + recipe.title + VkusnoI18n.t('admin.modal.deleteRecipeBody2'),
          confirmLabel: VkusnoI18n.t('btn.delete'),
          danger: true,
        }).then(function (confirmed) {
          if (!confirmed) return;
          VkusnoData.deleteRecipe(recipe.id);
          VkusnoUI.showToast('success', VkusnoI18n.t('admin.toast.recipeDeleted'));
          renderRecipes();
        });
      });
      actions.appendChild(delBtn);

      row.appendChild(actions);
      wrap.appendChild(row);
    });

    recipesListEl.appendChild(wrap);
  }

  // ---------- Comments ----------
  var commentsListEl = document.getElementById('admin-comments-list');

  function renderComments() {
    var comments = VkusnoData.listAllComments();
    commentsListEl.innerHTML = '';

    if (comments.length === 0) {
      var empty = document.createElement('p');
      empty.className = 'empty-note';
      empty.textContent = VkusnoI18n.t('empty.comments');
      commentsListEl.appendChild(empty);
      return;
    }

    var wrap = document.createElement('div');
    wrap.className = 'users-list';

    comments.forEach(function (comment) {
      var recipe = VkusnoData.getRecipe(comment.recipeId);
      var row = document.createElement('div');
      row.className = 'user-row';

      var info = document.createElement('div');
      info.className = 'user-info';

      var nameEl = document.createElement('p');
      nameEl.className = 'user-name';
      var authorSpan = document.createElement('span');
      authorSpan.textContent = comment.authorName;
      nameEl.appendChild(authorSpan);
      if (comment.blocked) {
        var tag = document.createElement('span');
        tag.className = 'blocked-tag';
        tag.textContent = VkusnoI18n.t('admin.label.blocked');
        nameEl.appendChild(tag);
      }
      info.appendChild(nameEl);

      info.appendChild(makeP('user-email', comment.text));
      info.appendChild(makeP('user-email', VkusnoI18n.t('admin.label.recipePrefix') + (recipe ? recipe.title : VkusnoI18n.t('admin.label.deletedRecipe'))));

      row.appendChild(info);

      var actions = document.createElement('div');
      actions.className = 'user-actions';

      var blockBtn = document.createElement('button');
      blockBtn.type = 'button';
      blockBtn.className = 'btn-sm';
      blockBtn.textContent = comment.blocked ? VkusnoI18n.t('btn.unblock') : VkusnoI18n.t('btn.block');
      blockBtn.addEventListener('click', function () {
        VkusnoData.setCommentBlocked(comment.id, !comment.blocked);
        renderComments();
      });
      actions.appendChild(blockBtn);

      var delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'btn-sm danger';
      delBtn.textContent = VkusnoI18n.t('btn.delete');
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
          renderComments();
        });
      });
      actions.appendChild(delBtn);

      row.appendChild(actions);
      wrap.appendChild(row);
    });

    commentsListEl.appendChild(wrap);
  }

  // ---------- Send personal message ----------
  var messageToSelect = document.getElementById('message-to');
  var messageForm = document.getElementById('message-form');
  var messageErrorEl = document.getElementById('message-error');
  var messageSuccessEl = document.getElementById('message-success');

  function populateMessageRecipients() {
    var users = VkusnoAuth.listUsers().filter(function (u) { return u.email !== admin.email; });
    messageToSelect.innerHTML = '';
    users.forEach(function (u) {
      var opt = document.createElement('option');
      opt.value = u.email;
      opt.textContent = u.name + ' (' + u.email + ')';
      messageToSelect.appendChild(opt);
    });
  }

  messageForm.addEventListener('submit', function (event) {
    event.preventDefault();
    messageErrorEl.textContent = '';
    messageSuccessEl.textContent = '';

    var result = VkusnoData.sendMessage(messageToSelect.value, document.getElementById('message-text').value);
    if (!result.ok) {
      messageErrorEl.textContent = result.error;
      VkusnoUI.showToast('error', VkusnoI18n.t('admin.toast.messageFailed'), result.error);
      return;
    }

    document.getElementById('message-text').value = '';
    messageSuccessEl.textContent = VkusnoI18n.t('admin.toast.messageSent');
    VkusnoUI.showToast('success', VkusnoI18n.t('admin.toast.messageSent'));
  });

  // ---------- Support tickets ----------
  var supportListEl = document.getElementById('admin-support-list');

  function renderSupport() {
    var tickets = VkusnoData.listSupportTickets();
    supportListEl.innerHTML = '';

    if (tickets.length === 0) {
      var empty = document.createElement('p');
      empty.className = 'empty-note';
      empty.textContent = VkusnoI18n.t('empty.supportTickets');
      supportListEl.appendChild(empty);
      return;
    }

    var wrap = document.createElement('div');
    wrap.className = 'users-list';

    tickets.forEach(function (ticket) {
      var row = document.createElement('div');
      row.className = 'user-row';

      var info = document.createElement('div');
      info.className = 'user-info';

      var nameEl = document.createElement('p');
      nameEl.className = 'user-name';
      var nameText = document.createElement('span');
      nameText.textContent = ticket.name + ' (' + ticket.category + ')';
      nameEl.appendChild(nameText);
      if (ticket.status === 'resolved') {
        var pill = document.createElement('span');
        pill.className = 'role-pill';
        pill.textContent = VkusnoI18n.t('admin.label.resolved');
        nameEl.appendChild(pill);
      }
      info.appendChild(nameEl);

      info.appendChild(makeP('user-email', ticket.email));
      info.appendChild(makeP('user-email', ticket.message));
      info.appendChild(makeP('user-email', new Date(ticket.createdAt).toLocaleString('kk-KZ')));

      row.appendChild(info);

      var actions = document.createElement('div');
      actions.className = 'user-actions';

      if (ticket.status !== 'resolved') {
        var resolveBtn = document.createElement('button');
        resolveBtn.type = 'button';
        resolveBtn.className = 'btn-sm primary';
        resolveBtn.textContent = VkusnoI18n.t('admin.btn.resolveTicket');
        resolveBtn.addEventListener('click', function () {
          VkusnoData.setSupportTicketStatus(ticket.id, 'resolved');
          VkusnoUI.showToast('success', VkusnoI18n.t('admin.toast.ticketResolved'));
          renderSupport();
        });
        actions.appendChild(resolveBtn);
      }

      row.appendChild(actions);
      wrap.appendChild(row);
    });

    supportListEl.appendChild(wrap);
  }

  renderUsers();
  renderPending();
  renderRecipes();
  renderComments();
  populateMessageRecipients();
  renderSupport();
})();
