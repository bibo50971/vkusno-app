(function () {
  VkusnoNav.renderBottomNav('bottom-nav', null);

  VkusnoStars.render(document.getElementById('sg-stars-readonly'), {
    average: 4.5,
    count: 12,
    readonly: true,
  });

  var liveValue = 3;
  function renderLiveStars() {
    var el = document.getElementById('sg-stars-live');
    VkusnoStars.render(el, {
      value: liveValue,
      onRate: function (value) {
        liveValue = value;
        renderLiveStars();
      },
    });
  }
  renderLiveStars();

  document.getElementById('sg-toast-success').addEventListener('click', function () {
    VkusnoUI.showToast('success', 'Сәтті орындалды!', 'Бұл — success toast мысалы.');
  });

  document.getElementById('sg-toast-error').addEventListener('click', function () {
    VkusnoUI.showToast('error', 'Қате шықты', 'Бұл — error toast мысалы.');
  });

  document.getElementById('sg-toast-warning').addEventListener('click', function () {
    VkusnoUI.showToast('warning', 'Ескерту', 'Бұл — warning toast мысалы.');
  });

  document.getElementById('sg-modal-demo').addEventListener('click', function () {
    VkusnoUI.confirmModal({
      title: 'Мысал растау терезесі',
      body: 'Бұл модал нақты js/ui-states.js арқылы шақырылды.',
      confirmLabel: 'Жою',
      danger: true,
    }).then(function (confirmed) {
      VkusnoUI.showToast(confirmed ? 'success' : 'warning', confirmed ? 'Растадыңыз' : 'Бас тартылды');
    });
  });
})();
