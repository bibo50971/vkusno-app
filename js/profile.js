(function () {
  var user = VkusnoAuth.requireAuth('login.html');
  if (!user) return;

  VkusnoNav.renderBottomNav('bottom-nav', 'profile');

  document.getElementById('profile-name').textContent = user.name;
  document.getElementById('profile-email').textContent = user.email;

  if (user.role === 'admin') {
    document.getElementById('role-badge').hidden = false;
    document.getElementById('admin-link').hidden = false;
  }

  var myRecipes = VkusnoData.listMyRecipes(user.email);
  var myCommentsCount = VkusnoData.listAllComments().filter(function (c) { return c.authorEmail === user.email; }).length;
  document.getElementById('stat-recipes').textContent = String(myRecipes.length);
  document.getElementById('stat-comments').textContent = String(myCommentsCount);
  document.getElementById('stat-favorites').textContent = String(VkusnoData.listFavoriteRecipes(user.email).length);

  var unread = VkusnoData.countUnreadMessagesFor(user.email);
  if (unread > 0) {
    var badge = document.getElementById('unread-badge');
    badge.hidden = false;
    badge.textContent = String(unread);
  }

  document.getElementById('logout-btn').addEventListener('click', function () {
    VkusnoAuth.logout();
    window.location.href = 'login.html';
  });

  var pushRow = document.getElementById('menu-push');
  if (pushRow) {
    var activatePush = function () {
      if (!VkusnoPush.supported()) {
        VkusnoUI.showToast('warning', VkusnoI18n.t('push.unsupported'));
        return;
      }
      if (VkusnoPush.permission() === 'granted') {
        VkusnoUI.showToast('success', VkusnoI18n.t('push.alreadyOn'));
        return;
      }
      VkusnoPush.requestPermission().then(function (result) {
        if (result === 'granted') {
          VkusnoUI.showToast('success', VkusnoI18n.t('push.granted'));
        } else if (result === 'unsupported') {
          VkusnoUI.showToast('warning', VkusnoI18n.t('push.unsupported'));
        } else {
          VkusnoUI.showToast('warning', VkusnoI18n.t('push.denied'));
        }
      });
    };
    pushRow.addEventListener('click', activatePush);
    pushRow.addEventListener('keydown', function (event) {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        activatePush();
      }
    });
  }

  var languageRow = document.getElementById('menu-language');
  if (languageRow) {
    languageRow.addEventListener('click', function () {
      VkusnoI18n.openPicker().then(function (lang) {
        if (!lang) return;
        VkusnoI18n.setLang(lang);
        VkusnoUI.showToast('success', VkusnoI18n.t('lang.changed'));
        setTimeout(function () {
          window.location.reload();
        }, 500);
      });
    });
    languageRow.addEventListener('keydown', function (event) {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        languageRow.click();
      }
    });
  }
})();
