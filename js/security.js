(function () {
  var user = VkusnoAuth.requireAuth('login.html');
  if (!user) return;

  VkusnoNav.renderBottomNav('bottom-nav', 'profile');

  var warningsStatusEl = document.getElementById('warnings-status');
  var limit = VkusnoAuth.BAN_AFTER_WARNINGS;
  if (user.warnings > 0) {
    warningsStatusEl.textContent = VkusnoI18n.tf('security.warningsLabel', { count: user.warnings, limit: limit });
    warningsStatusEl.style.color = 'var(--danger-text)';
  } else {
    warningsStatusEl.textContent = VkusnoI18n.t('security.noWarnings');
    warningsStatusEl.style.color = '#2f7a4d';
  }

  var form = document.getElementById('password-form');
  var errorEl = document.getElementById('error');
  var submitBtn = document.getElementById('submit-btn');

  form.addEventListener('submit', async function (event) {
    event.preventDefault();
    errorEl.textContent = '';

    var currentPassword = document.getElementById('current-password').value;
    var newPassword = document.getElementById('new-password').value;
    var confirmPassword = document.getElementById('confirm-password').value;

    if (newPassword !== confirmPassword) {
      errorEl.textContent = VkusnoI18n.t('error.passwordsMismatch');
      VkusnoUI.showToast('error', VkusnoI18n.t('error.passwordsMismatch'));
      return;
    }

    submitBtn.disabled = true;
    var originalLabel = submitBtn.textContent;
    submitBtn.textContent = VkusnoI18n.t('loading.submitting');

    var result = await VkusnoAuth.changePassword({ currentPassword: currentPassword, newPassword: newPassword });

    submitBtn.disabled = false;
    submitBtn.textContent = originalLabel;

    if (!result.ok) {
      errorEl.textContent = result.error;
      VkusnoUI.showToast('error', VkusnoI18n.t('toast.genericErrorTitle'), result.error);
      return;
    }

    form.reset();
    VkusnoUI.showToast('success', VkusnoI18n.t('toast.passwordChanged'));
  });

  document.getElementById('delete-account-btn').addEventListener('click', function () {
    VkusnoUI.confirmModal({
      title: VkusnoI18n.t('modal.deleteOwnAccountTitle'),
      body: VkusnoI18n.t('modal.deleteOwnAccountBody'),
      confirmLabel: VkusnoI18n.t('btn.deleteAccount'),
      danger: true,
    }).then(function (confirmed) {
      if (!confirmed) return;
      VkusnoAuth.deleteOwnAccount();
      VkusnoUI.showToast('success', VkusnoI18n.t('toast.ownAccountDeleted'));
      setTimeout(function () {
        window.location.href = 'login.html';
      }, 800);
    });
  });
})();
