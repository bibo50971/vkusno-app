(function () {
  VkusnoAuth.redirectIfAuthed();
  VkusnoNav.renderBottomNav('bottom-nav', null);

  var form = document.getElementById('register-form');
  var errorEl = document.getElementById('error');
  var submitBtn = document.getElementById('submit-btn');

  form.addEventListener('submit', async function (event) {
    event.preventDefault();
    errorEl.textContent = '';
    submitBtn.disabled = true;
    var originalLabel = submitBtn.textContent;
    submitBtn.textContent = VkusnoI18n.t('loading.register');

    var name = document.getElementById('name').value;
    var email = document.getElementById('email').value;
    var password = document.getElementById('password').value;

    var result = await VkusnoAuth.registerUser({ name: name, email: email, password: password });

    submitBtn.disabled = false;
    submitBtn.textContent = originalLabel;

    if (!result.ok) {
      errorEl.textContent = result.error;
      var isWarning = result.code === 'password_too_short';
      VkusnoUI.showToast(isWarning ? 'warning' : 'error', isWarning ? VkusnoI18n.t('toast.passwordTooShortTitle') : VkusnoI18n.t('toast.registerFailed'), result.error);
      return;
    }

    VkusnoUI.showToast('success', VkusnoI18n.tf('toast.welcomeNew', { name: name }), VkusnoI18n.t('toast.accountCreated'));
    setTimeout(function () {
      window.location.href = VkusnoAuth.homeRoute(result.user);
    }, 700);
  });
})();
