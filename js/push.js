(function (global) {
  var MESSAGES_KEY = 'vkusno_messages';
  var LAST_NOTIFIED_PREFIX = 'vkusno_push_last_';

  function supported() {
    return typeof Notification !== 'undefined';
  }

  function permission() {
    return supported() ? Notification.permission : 'unsupported';
  }

  function requestPermission() {
    if (!supported()) return Promise.resolve('unsupported');
    if (Notification.permission !== 'default') return Promise.resolve(Notification.permission);
    return Notification.requestPermission();
  }

  function show(title, body) {
    if (!supported() || Notification.permission !== 'granted') return;
    try {
      new Notification(title, {
        body: body,
        icon: 'assets/icons/app-icon.svg',
        tag: 'vkusno-msg',
      });
    } catch (e) {
      // ignore — some browsers reject Notification() outside a user gesture context
    }
  }

  function checkForNewMessage() {
    if (!supported() || Notification.permission !== 'granted') return;
    if (!global.VkusnoAuth || !global.VkusnoData) return;

    var user = VkusnoAuth.getCurrentUser();
    if (!user) return;

    var messages = VkusnoData.listMessagesFor(user.email);
    var latest = messages[0];
    if (!latest) return;

    var lastNotifiedKey = LAST_NOTIFIED_PREFIX + user.email;
    if (localStorage.getItem(lastNotifiedKey) === latest.id) return;

    localStorage.setItem(lastNotifiedKey, latest.id);
    show('🛡️ ' + latest.fromName, latest.text);
  }

  window.addEventListener('storage', function (event) {
    if (event.key === MESSAGES_KEY) checkForNewMessage();
  });

  global.VkusnoPush = {
    supported: supported,
    permission: permission,
    requestPermission: requestPermission,
    show: show,
  };
})(window);
