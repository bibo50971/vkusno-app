(function () {
  VkusnoAuth.redirectIfAuthed('profile.html');
  VkusnoNav.renderBottomNav('bottom-nav', null);

  var form = document.getElementById('forgot-form');
  var errorEl = document.getElementById('error');
  var submitBtn = document.getElementById('submit-btn');

  form.addEventListener('submit', async function (event) {
    event.preventDefault();
    errorEl.textContent = '';

    var email = document.getElementById('email').value;
    var newPassword = document.getElementById('new-password').value;
    var confirmPassword = document.getElementById('confirm-password').value;

    if (newPassword !== confirmPassword) {
      errorEl.textContent = 'Құпиясөздер сәйкес келмейді';
      VkusnoUI.showToast('error', 'Сәйкес келмейді', 'Екі құпиясөз де бірдей болуы керек.');
      return;
    }

    submitBtn.disabled = true;
    var originalLabel = submitBtn.textContent;
    submitBtn.textContent = 'Орнатылуда…';

    var result = await VkusnoAuth.resetPassword({ email: email, newPassword: newPassword });

    submitBtn.disabled = false;
    submitBtn.textContent = originalLabel;

    if (!result.ok) {
      errorEl.textContent = result.error;
      VkusnoUI.showToast('error', 'Орнатылмады', result.error);
      return;
    }

    VkusnoUI.showToast('success', 'Құпиясөз орнатылды!', 'Енді жаңа құпиясөзбен кіре аласыз.');
    setTimeout(function () {
      window.location.href = 'login.html';
    }, 900);
  });
})();
