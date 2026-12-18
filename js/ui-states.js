(function (global) {
  function ensureHost() {
    var host = document.getElementById('vkusno-toast-host');
    if (!host) {
      host = document.createElement('div');
      host.id = 'vkusno-toast-host';
      document.body.appendChild(host);
    }
    return host;
  }

  // ---- SUCCESS / ERROR / WARNING toast ----
  function showToast(type, title, message, duration) {
    var host = ensureHost();
    var toast = document.createElement('div');
    toast.className = 'vkusno-toast vkusno-toast-' + type;

    var icon = type === 'success' ? '✅' : type === 'warning' ? '⚠️' : '⚠️';
    var iconEl = document.createElement('span');
    iconEl.className = 'vkusno-toast-icon';
    iconEl.textContent = icon;
    toast.appendChild(iconEl);

    var textWrap = document.createElement('div');
    var titleEl = document.createElement('p');
    titleEl.className = 'vkusno-toast-title';
    titleEl.textContent = title;
    textWrap.appendChild(titleEl);
    if (message) {
      var msgEl = document.createElement('p');
      msgEl.className = 'vkusno-toast-message';
      msgEl.textContent = message;
      textWrap.appendChild(msgEl);
    }
    toast.appendChild(textWrap);

    host.appendChild(toast);
    requestAnimationFrame(function () {
      toast.classList.add('visible');
    });

    var timeout = duration || 3200;
    setTimeout(function () {
      toast.classList.remove('visible');
      setTimeout(function () {
        if (toast.parentNode) toast.parentNode.removeChild(toast);
      }, 250);
    }, timeout);

    return toast;
  }

  // ---- CONFIRMATION modal, returns Promise<boolean> ----
  function confirmModal(opts) {
    opts = opts || {};
    return new Promise(function (resolve) {
      var overlay = document.createElement('div');
      overlay.className = 'vkusno-modal-overlay';

      var modal = document.createElement('div');
      modal.className = 'vkusno-modal';

      var title = document.createElement('h3');
      title.className = 'vkusno-modal-title';
      title.textContent = opts.title || VkusnoI18n.t('modal.defaultTitle');
      modal.appendChild(title);

      if (opts.body) {
        var body = document.createElement('p');
        body.className = 'vkusno-modal-body';
        body.textContent = opts.body;
        modal.appendChild(body);
      }

      var btnRow = document.createElement('div');
      btnRow.className = 'vkusno-modal-actions';

      var cancelBtn = document.createElement('button');
      cancelBtn.type = 'button';
      cancelBtn.className = 'btn btn-outline';
      cancelBtn.textContent = opts.cancelLabel || VkusnoI18n.t('btn.cancel');
      cancelBtn.addEventListener('click', function () {
        document.body.removeChild(overlay);
        resolve(false);
      });

      var confirmBtn = document.createElement('button');
      confirmBtn.type = 'button';
      confirmBtn.className = 'btn ' + (opts.danger ? 'btn-danger-solid' : 'btn-primary');
      confirmBtn.textContent = opts.confirmLabel || VkusnoI18n.t('btn.yes');
      confirmBtn.addEventListener('click', function () {
        document.body.removeChild(overlay);
        resolve(true);
      });

      btnRow.appendChild(cancelBtn);
      btnRow.appendChild(confirmBtn);
      modal.appendChild(btnRow);

      overlay.appendChild(modal);
      overlay.addEventListener('click', function (e) {
        if (e.target === overlay) {
          document.body.removeChild(overlay);
          resolve(false);
        }
      });

      document.body.appendChild(overlay);
    });
  }

  // ---- LOADING: disable a button and show "..." label while an action runs ----
  function withLoading(button, loadingLabel, fn) {
    var originalLabel = button.textContent;
    button.disabled = true;
    button.dataset.originalLabel = originalLabel;
    button.textContent = loadingLabel || VkusnoI18n.t('loading.default');
    return Promise.resolve(fn())
      .then(function (result) {
        button.disabled = false;
        button.textContent = originalLabel;
        return result;
      })
      .catch(function (err) {
        button.disabled = false;
        button.textContent = originalLabel;
        throw err;
      });
  }

  // ---- OFFLINE: redirect away from the main site to a dedicated offline page ----
  var RETURN_KEY = 'vkusno_return_to';

  function isOfflinePage() {
    return global.location.pathname.indexOf('offline.html') !== -1;
  }

  function goToOfflinePage() {
    if (isOfflinePage()) return;
    try {
      sessionStorage.setItem(RETURN_KEY, global.location.pathname + global.location.search);
    } catch (e) {
      // ignore (e.g. storage disabled)
    }
    global.location.href = 'offline.html';
  }

  global.addEventListener('offline', goToOfflinePage);
  if (!isOfflinePage() && global.navigator && global.navigator.onLine === false) {
    goToOfflinePage();
  }

  // ---- Demo-only feature notice (for not-yet-implemented menu items) ----
  function notifyDemoUnavailable(featureName) {
    showToast('warning', featureName + VkusnoI18n.t('toast.demoUnavailableSuffix'), VkusnoI18n.t('toast.demoUnavailableBody'));
  }

  global.VkusnoUI = {
    showToast: showToast,
    confirmModal: confirmModal,
    withLoading: withLoading,
    notifyDemoUnavailable: notifyDemoUnavailable,
  };
})(window);
