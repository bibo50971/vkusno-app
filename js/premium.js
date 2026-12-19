(function () {
  // === Developer setup ===
  // Create a free Stripe account (dashboard.stripe.com/register), stay in
  // TEST MODE, and create a Payment Link for a small test product. Set the
  // link's "After payment" redirect to this profile page with
  // ?premium=success appended, e.g.:
  //   https://bibo50971.github.io/vkusno-app/profile.html?premium=success
  // Then paste the resulting https://buy.stripe.com/test_... URL below.
  // No real money ever moves in test mode.
  var STRIPE_PAYMENT_LINK = '';

  var user = VkusnoAuth.getCurrentUser();
  if (!user) return;

  var params = new URLSearchParams(window.location.search);
  if (params.get('premium') === 'success') {
    VkusnoData.setPremium(user.email, true);
    VkusnoUI.showToast('success', VkusnoI18n.t('premium.activatedToast'));
    params.delete('premium');
    var cleanUrl = window.location.pathname + (params.toString() ? '?' + params.toString() : '');
    window.history.replaceState({}, '', cleanUrl);
  }

  var premiumBadge = document.getElementById('premium-badge');
  var upgradeCard = document.getElementById('premium-upgrade-card');
  var manageCard = document.getElementById('premium-manage-card');
  var upgradeBtn = document.getElementById('premium-upgrade-btn');
  var seasonSelect = document.getElementById('season-override-select');

  function render() {
    var premium = VkusnoData.isPremium(user.email);
    if (premiumBadge) premiumBadge.hidden = !premium;
    if (upgradeCard) upgradeCard.hidden = premium;
    if (manageCard) manageCard.hidden = !premium;
  }

  render();

  if (seasonSelect) {
    seasonSelect.value = localStorage.getItem('vkusno_season_override') || 'auto';
    seasonSelect.addEventListener('change', function () {
      localStorage.setItem('vkusno_season_override', seasonSelect.value);
      document.documentElement.setAttribute(
        'data-season',
        seasonSelect.value === 'auto' ? document.documentElement.getAttribute('data-season') : seasonSelect.value
      );
      window.location.reload();
    });
  }

  if (upgradeBtn) {
    upgradeBtn.addEventListener('click', function () {
      if (!STRIPE_PAYMENT_LINK) {
        VkusnoUI.showToast('warning', VkusnoI18n.t('premium.notConfigured'));
        return;
      }
      var url = STRIPE_PAYMENT_LINK +
        '?client_reference_id=' + encodeURIComponent(user.email) +
        '&prefilled_email=' + encodeURIComponent(user.email);
      window.location.href = url;
    });
  }
})();
