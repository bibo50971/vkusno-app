(function () {
  var user = VkusnoAuth.requireAuth('login.html');
  if (!user) return;

  VkusnoNav.renderBottomNav('bottom-nav', 'profile');

  var listEl = document.getElementById('messages-list');
  var messages = VkusnoData.listMessagesFor(user.email);

  if (messages.length === 0) {
    var empty = document.createElement('p');
    empty.className = 'empty-note';
    empty.textContent = VkusnoI18n.t('empty.notifications');
    listEl.appendChild(empty);
  } else {
    messages.forEach(function (message) {
      var item = document.createElement('div');
      item.className = 'message-item' + (message.read ? '' : ' unread');

      var head = document.createElement('div');
      head.className = 'message-head';

      var from = document.createElement('span');
      from.className = 'message-from';
      from.textContent = '🛡️ ' + message.fromName;
      head.appendChild(from);

      var time = document.createElement('span');
      time.className = 'message-time';
      time.textContent = new Date(message.createdAt).toLocaleString('kk-KZ');
      head.appendChild(time);

      item.appendChild(head);

      var text = document.createElement('p');
      text.className = 'message-text';
      text.textContent = message.text;
      item.appendChild(text);

      listEl.appendChild(item);

      if (!message.read) {
        VkusnoData.markMessageRead(message.id);
      }
    });
  }
})();
