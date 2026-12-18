(function () {
  var user = VkusnoAuth.requireAuth('login.html');
  if (!user) return;

  VkusnoNav.renderBottomNav('bottom-nav', 'profile');

  var nameInput = document.getElementById('name');
  var emailInput = document.getElementById('email');
  nameInput.value = user.name;
  emailInput.value = user.email;

  var form = document.getElementById('edit-form');
  var errorEl = document.getElementById('error');

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    errorEl.textContent = '';

    var result = VkusnoAuth.updateProfile({ name: nameInput.value, email: emailInput.value });

    if (!result.ok) {
      errorEl.textContent = result.error;
      VkusnoUI.showToast('error', 'Сақталмады', result.error);
      return;
    }

    VkusnoUI.showToast('success', 'Профиль сақталды!');
    setTimeout(function () {
      window.location.href = 'profile.html';
    }, 700);
  });

  document.getElementById('cancel-btn').addEventListener('click', function () {
    window.location.href = 'profile.html';
  });
})();
