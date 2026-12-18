(function () {
  VkusnoNav.renderBottomNav('bottom-nav', null);

  var currentUser = VkusnoAuth.getCurrentUser();

  var FAQ = [
    { qKey: 'faq.q1', aKey: 'faq.a1' },
    { qKey: 'faq.q2', aKey: 'faq.a2' },
    { qKey: 'faq.q3', aKey: 'faq.a3' },
    { qKey: 'faq.q4', aKey: 'faq.a4' },
  ];

  var faqListEl = document.getElementById('faq-list');
  FAQ.forEach(function (item) {
    var q = document.createElement('p');
    q.style.fontWeight = '700';
    q.style.marginBottom = '2px';
    q.textContent = '❓ ' + VkusnoI18n.t(item.qKey);
    var a = document.createElement('p');
    a.className = 'subtitle';
    a.style.marginBottom = '14px';
    a.textContent = VkusnoI18n.t(item.aKey);
    faqListEl.appendChild(q);
    faqListEl.appendChild(a);
  });

  if (currentUser) {
    document.getElementById('name').value = currentUser.name;
    document.getElementById('email').value = currentUser.email;
  }

  var form = document.getElementById('support-form');
  var errorEl = document.getElementById('error');
  var submitBtn = document.getElementById('submit-btn');

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    errorEl.textContent = '';

    var result = VkusnoData.submitSupportTicket({
      name: document.getElementById('name').value,
      email: document.getElementById('email').value,
      category: document.getElementById('category').value,
      message: document.getElementById('message').value,
    });

    if (!result.ok) {
      errorEl.textContent = result.error;
      VkusnoUI.showToast('error', VkusnoI18n.t('support.notSent'), result.error);
      return;
    }

    document.getElementById('message').value = '';
    VkusnoUI.showToast('success', VkusnoI18n.t('support.sentTitle'), VkusnoI18n.t('support.sentBody'));
    submitBtn.disabled = true;
    submitBtn.textContent = VkusnoI18n.t('support.sentBtn');
  });
})();
