(function () {
  VkusnoAuth.redirectIfAuthed();
  VkusnoNav.renderBottomNav('bottom-nav', null);

  var form = document.getElementById('login-form');
  var errorEl = document.getElementById('error');
  var submitBtn = document.getElementById('submit-btn');

  form.addEventListener('submit', async function (event) {
    event.preventDefault();
    errorEl.textContent = '';
    submitBtn.disabled = true;
    var originalLabel = submitBtn.textContent;
    submitBtn.textContent = VkusnoI18n.t('loading.login');

    var email = document.getElementById('email').value;
    var password = document.getElementById('password').value;

    var result = await VkusnoAuth.loginUser({ email: email, password: password });

    submitBtn.disabled = false;
    submitBtn.textContent = originalLabel;

    if (!result.ok) {
      errorEl.textContent = result.error;
      var isBanned = result.code === 'banned';
      VkusnoUI.showToast(isBanned ? 'warning' : 'error', isBanned ? VkusnoI18n.t('toast.accountBannedTitle') : VkusnoI18n.t('toast.loginFailed'), result.error);
      return;
    }

    VkusnoUI.showToast('success', VkusnoI18n.t('toast.welcomeBack'));
    setTimeout(function () {
      window.location.href = VkusnoAuth.homeRoute(result.user);
    }, 500);
  });
})();
