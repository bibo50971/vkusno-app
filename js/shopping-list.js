(function () {
  var user = VkusnoAuth.requireAuth('login.html');
  if (!user) return;

  VkusnoNav.renderBottomNav('bottom-nav', 'home');

  var subtitleEl = document.getElementById('shopping-subtitle');
  var actionsEl = document.getElementById('shopping-actions');
  var listEl = document.getElementById('shopping-list');

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function renderActions(items) {
    actionsEl.innerHTML = '';
    if (items.length === 0) return;

    var clearCheckedBtn = el('button', 'btn-sm', VkusnoI18n.t('btn.clearChecked'));
    clearCheckedBtn.type = 'button';
    clearCheckedBtn.addEventListener('click', function () {
      VkusnoData.clearCheckedShoppingItems();
      render();
    });
    actionsEl.appendChild(clearCheckedBtn);

    var clearAllBtn = el('button', 'btn-sm danger', VkusnoI18n.t('btn.clearAll'));
    clearAllBtn.type = 'button';
    clearAllBtn.addEventListener('click', function () {
      VkusnoUI.confirmModal({
        title: VkusnoI18n.t('shopping.clearListTitle'),
        body: VkusnoI18n.t('shopping.clearListBody'),
        confirmLabel: VkusnoI18n.t('btn.clear'),
        danger: true,
      }).then(function (confirmed) {
        if (!confirmed) return;
        VkusnoData.clearShoppingList();
        render();
      });
    });
    actionsEl.appendChild(clearAllBtn);
  }

  function render() {
    var items = VkusnoData.listShoppingItems();
    var checkedCount = items.filter(function (it) { return it.checked; }).length;
    subtitleEl.textContent = items.length === 0
      ? ''
      : checkedCount + '/' + items.length + VkusnoI18n.t('shopping.collectedSuffix');

    renderActions(items);
    listEl.innerHTML = '';

    if (items.length === 0) {
      listEl.appendChild(el('p', 'empty-note', VkusnoI18n.t('empty.shoppingList')));
      return;
    }

    var groups = {};
    var order = [];
    items.forEach(function (item) {
      if (!groups[item.recipeId]) {
        groups[item.recipeId] = { title: item.recipeTitle, items: [] };
        order.push(item.recipeId);
      }
      groups[item.recipeId].items.push(item);
    });

    order.forEach(function (recipeId) {
      var group = groups[recipeId];
      var card = el('div', 'card');
      card.appendChild(el('h3', null, group.title));

      group.items.forEach(function (item) {
        var row = el('label');
        row.style.display = 'flex';
        row.style.alignItems = 'center';
        row.style.gap = '8px';
        row.style.padding = '6px 0';

        var checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = item.checked;
        checkbox.addEventListener('change', function () {
          VkusnoData.toggleShoppingItem(item.id);
          render();
        });
        row.appendChild(checkbox);

        var text = el('span', null, item.text);
        text.style.flex = '1';
        if (item.checked) {
          text.style.textDecoration = 'line-through';
          text.style.color = 'var(--muted)';
        }
        row.appendChild(text);

        var removeBtn = el('button', 'btn-sm', '✕');
        removeBtn.type = 'button';
        removeBtn.addEventListener('click', function (event) {
          event.preventDefault();
          VkusnoData.removeShoppingItem(item.id);
          render();
        });
        row.appendChild(removeBtn);

        card.appendChild(row);
      });

      listEl.appendChild(card);
    });
  }

  render();
})();
