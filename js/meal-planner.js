(function () {
  var user = VkusnoAuth.requireAuth('login.html');
  if (!user) return;

  VkusnoNav.renderBottomNav('bottom-nav', 'home');

  var daysEl = document.getElementById('meal-planner-days');
  var toShoppingBtn = document.getElementById('to-shopping-btn');
  var clearPlanBtn = document.getElementById('clear-plan-btn');

  var DAYS = [
    { key: 'mon', labelKey: 'day.mon' },
    { key: 'tue', labelKey: 'day.tue' },
    { key: 'wed', labelKey: 'day.wed' },
    { key: 'thu', labelKey: 'day.thu' },
    { key: 'fri', labelKey: 'day.fri' },
    { key: 'sat', labelKey: 'day.sat' },
    { key: 'sun', labelKey: 'day.sun' },
  ];

  var SLOTS = [
    { key: 'breakfast', emoji: '🍳', labelKey: 'mealslot.breakfast' },
    { key: 'lunch', emoji: '🍲', labelKey: 'mealslot.lunch' },
    { key: 'dinner', emoji: '🍽️', labelKey: 'mealslot.dinner' },
  ];

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function render() {
    daysEl.innerHTML = '';
    var plan = VkusnoData.getMealPlan();
    var recipes = VkusnoData.listRecipes();

    DAYS.forEach(function (day) {
      var card = el('div', 'card');
      card.style.marginBottom = '10px';

      card.appendChild(el('strong', null, VkusnoI18n.t(day.labelKey)));

      var dayPlan = plan[day.key] || {};

      SLOTS.forEach(function (slot) {
        var slotRow = el('div', 'meal-slot-row');

        var slotLabel = el('span', 'meal-slot-label', slot.emoji + ' ' + VkusnoI18n.t(slot.labelKey));
        slotRow.appendChild(slotLabel);

        var selectedId = dayPlan[slot.key] || '';
        if (selectedId) {
          var recipe = VkusnoData.getRecipe(selectedId);
          if (recipe) {
            var link = el('a', 'meal-slot-link', recipe.title);
            link.href = 'recipe-detail.html?id=' + encodeURIComponent(recipe.id);
            slotRow.appendChild(link);
          }
        }

        card.appendChild(slotRow);

        var select = document.createElement('select');
        select.className = 'meal-slot-select';

        var emptyOpt = document.createElement('option');
        emptyOpt.value = '';
        emptyOpt.textContent = VkusnoI18n.t('planner.selectRecipe');
        select.appendChild(emptyOpt);

        recipes.forEach(function (recipe) {
          var opt = document.createElement('option');
          opt.value = recipe.id;
          opt.textContent = recipe.title;
          if (recipe.id === selectedId) opt.selected = true;
          select.appendChild(opt);
        });

        select.addEventListener('change', function () {
          VkusnoData.setMealPlanDay(day.key, slot.key, select.value || null);
          render();
        });

        card.appendChild(select);
      });

      daysEl.appendChild(card);
    });
  }

  toShoppingBtn.addEventListener('click', function () {
    var result = VkusnoData.addMealPlanToShoppingList();
    if (!result.ok) {
      VkusnoUI.showToast('error', VkusnoI18n.t('toast.notAdded'), result.error);
      return;
    }
    VkusnoUI.showToast('success', VkusnoI18n.t('toast.addedSuccess'), VkusnoI18n.tf('planner.addedToast', { count: result.recipeCount, added: result.added }));
  });

  clearPlanBtn.addEventListener('click', function () {
    VkusnoUI.confirmModal({
      title: VkusnoI18n.t('heading.mealPlannerClear'),
      body: VkusnoI18n.t('planner.clearBody'),
      confirmLabel: VkusnoI18n.t('btn.clear'),
      danger: true,
    }).then(function (confirmed) {
      if (!confirmed) return;
      VkusnoData.clearMealPlan();
      render();
    });
  });

  render();
})();
