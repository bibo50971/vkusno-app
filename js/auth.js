(function (global) {
  var USERS_KEY = 'vkusno_users';
  var SESSION_KEY = 'vkusno_session';
  var ADMIN_EMAIL = 'bibo50971@gmail.com';

  function readUsers() {
    try {
      return JSON.parse(localStorage.getItem(USERS_KEY)) || {};
    } catch (e) {
      return {};
    }
  }

  function writeUsers(users) {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }

  async function hashPassword(password) {
    var data = new TextEncoder().encode(password);
    if (global.crypto && global.crypto.subtle) {
      try {
        var digest = await global.crypto.subtle.digest('SHA-256', data);
        return Array.from(new Uint8Array(digest))
          .map(function (b) { return b.toString(16).padStart(2, '0'); })
          .join('');
      } catch (e) {
        // fall through to the non-crypto fallback below
      }
    }
    var hash = 0;
    for (var i = 0; i < password.length; i++) {
      hash = (hash * 31 + password.charCodeAt(i)) >>> 0;
    }
    return 'fallback_' + hash.toString(16);
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function getSessionEmail() {
    return localStorage.getItem(SESSION_KEY);
  }

  function setSessionEmail(email) {
    localStorage.setItem(SESSION_KEY, email);
  }

  function clearSession() {
    localStorage.removeItem(SESSION_KEY);
  }

  function toPublicUser(u) {
    return { name: u.name, email: u.email, role: u.role || 'user', banned: !!u.banned, warnings: u.warnings || 0 };
  }

  function getCurrentUser() {
    var email = getSessionEmail();
    if (!email) return null;
    var users = readUsers();
    var user = users[email];
    if (!user) return null;
    return toPublicUser(user);
  }

  function isAdmin() {
    var user = getCurrentUser();
    return !!user && user.role === 'admin';
  }

  async function registerUser(input) {
    var name = (input.name || '').trim();
    var email = (input.email || '').trim().toLowerCase();
    var password = input.password || '';

    if (!name) return { ok: false, error: VkusnoI18n.t('error.enterName') };
    if (!isValidEmail(email)) return { ok: false, error: VkusnoI18n.t('error.validEmail') };
    if (password.length < 6) return { ok: false, error: VkusnoI18n.t('error.passwordTooShort'), code: 'password_too_short' };

    var users = readUsers();
    if (users[email]) return { ok: false, error: VkusnoI18n.t('error.emailTaken') };

    var passwordHash = await hashPassword(password);
    users[email] = {
      name: name,
      email: email,
      passwordHash: passwordHash,
      role: email === ADMIN_EMAIL ? 'admin' : 'user',
      banned: false,
    };
    writeUsers(users);
    setSessionEmail(email);

    return { ok: true, user: toPublicUser(users[email]) };
  }

  async function loginUser(input) {
    var email = (input.email || '').trim().toLowerCase();
    var password = input.password || '';

    if (!isValidEmail(email) || !password) {
      return { ok: false, error: VkusnoI18n.t('error.enterEmailPassword') };
    }

    var users = readUsers();
    var user = users[email];
    if (!user) return { ok: false, error: VkusnoI18n.t('error.accountNotFound') };

    var passwordHash = await hashPassword(password);
    if (passwordHash !== user.passwordHash) {
      return { ok: false, error: VkusnoI18n.t('error.wrongPassword') };
    }

    if (user.banned) {
      return { ok: false, error: VkusnoI18n.t('error.accountBanned'), code: 'banned' };
    }

    setSessionEmail(email);
    return { ok: true, user: toPublicUser(user) };
  }

  async function resetPassword(input) {
    var email = (input.email || '').trim().toLowerCase();
    var newPassword = input.newPassword || '';

    if (!isValidEmail(email)) return { ok: false, error: 'Дұрыс email енгізіңіз' };
    if (newPassword.length < 6) return { ok: false, error: 'Құпиясөз кемінде 6 таңбадан тұруы керек' };

    var users = readUsers();
    var record = users[email];
    if (!record) return { ok: false, error: 'Бұл email-мен аккаунт табылмады' };

    record.passwordHash = await hashPassword(newPassword);
    writeUsers(users);

    return { ok: true };
  }

  async function changePassword(input) {
    var current = getCurrentUser();
    if (!current) return { ok: false, error: 'Алдымен аккаунтқа кіріңіз' };

    var currentPassword = input.currentPassword || '';
    var newPassword = input.newPassword || '';

    if (!currentPassword) return { ok: false, error: VkusnoI18n.t('error.enterCurrentPassword') };
    if (newPassword.length < 6) return { ok: false, error: VkusnoI18n.t('error.passwordTooShort'), code: 'password_too_short' };

    var users = readUsers();
    var record = users[current.email];
    if (!record) return { ok: false, error: 'Аккаунт табылмады' };

    var currentHash = await hashPassword(currentPassword);
    if (currentHash !== record.passwordHash) {
      return { ok: false, error: VkusnoI18n.t('error.wrongCurrentPassword'), code: 'wrong_current_password' };
    }

    record.passwordHash = await hashPassword(newPassword);
    writeUsers(users);
    return { ok: true };
  }

  function deleteOwnAccount() {
    var current = getCurrentUser();
    if (!current) return { ok: false, error: 'Алдымен аккаунтқа кіріңіз' };

    var users = readUsers();
    delete users[current.email];
    writeUsers(users);
    clearSession();
    return { ok: true };
  }

  function updateProfile(input) {
    var current = getCurrentUser();
    if (!current) return { ok: false, error: 'Алдымен аккаунтқа кіріңіз' };

    var name = (input.name || '').trim();
    var email = (input.email || '').trim().toLowerCase();
    if (!name) return { ok: false, error: 'Атыңызды енгізіңіз' };
    if (!isValidEmail(email)) return { ok: false, error: 'Дұрыс email енгізіңіз' };

    var users = readUsers();
    var oldEmail = current.email;
    var record = users[oldEmail];
    if (!record) return { ok: false, error: 'Аккаунт табылмады' };

    if (email !== oldEmail && users[email]) {
      return { ok: false, error: 'Бұл email басқа аккаунтта қолданылып тұр' };
    }

    delete users[oldEmail];
    record.name = name;
    record.email = email;
    users[email] = record;
    writeUsers(users);
    setSessionEmail(email);

    return { ok: true, user: toPublicUser(record) };
  }

  function logout() {
    clearSession();
  }

  function listUsers() {
    var users = readUsers();
    return Object.keys(users).map(function (email) {
      return toPublicUser(users[email]);
    });
  }

  function getUser(email) {
    var users = readUsers();
    var u = users[email];
    return u ? toPublicUser(u) : null;
  }

  function setUserRole(email, role) {
    var current = getCurrentUser();
    if (!current || current.role !== 'admin') return { ok: false, error: 'Тек admin рөлі бар пайдаланушы ғана өзгерте алады' };

    var users = readUsers();
    var record = users[email];
    if (!record) return { ok: false, error: 'Пайдаланушы табылмады' };

    record.role = role === 'admin' ? 'admin' : 'user';
    writeUsers(users);
    return { ok: true };
  }

  function setUserBanned(email, banned) {
    var current = getCurrentUser();
    if (!current || current.role !== 'admin') return { ok: false, error: 'Тек admin бұғаттай алады' };
    if (current.email === email) return { ok: false, error: 'Өзіңізді бұғаттай алмайсыз' };

    var users = readUsers();
    var record = users[email];
    if (!record) return { ok: false, error: 'Пайдаланушы табылмады' };

    record.banned = !!banned;
    writeUsers(users);
    return { ok: true };
  }

  var BAN_AFTER_WARNINGS = 3;

  // System-triggered warning (e.g. automatic profanity filter) — unlike
  // setUserBanned, this is not gated behind an admin session, since it is
  // a consequence of the acting user's own content, not an admin action.
  function addWarning(email) {
    var users = readUsers();
    var record = users[email];
    if (!record) return { warnings: 0, banned: false };

    record.warnings = (record.warnings || 0) + 1;
    var justBanned = false;
    if (record.warnings >= BAN_AFTER_WARNINGS && !record.banned) {
      record.banned = true;
      justBanned = true;
    }
    writeUsers(users);

    if (justBanned && getSessionEmail() === email) {
      clearSession();
    }

    return { warnings: record.warnings, banned: record.banned, justBanned: justBanned };
  }

  function deleteUserAccount(email) {
    var current = getCurrentUser();
    if (!current || current.role !== 'admin') return { ok: false, error: 'Тек admin рөлі бар пайдаланушы ғана жоя алады' };
    if (current.email === email) return { ok: false, error: 'Өз аккаунтыңызды осы жерден жоя алмайсыз' };

    var users = readUsers();
    if (!users[email]) return { ok: false, error: 'Пайдаланушы табылмады' };

    delete users[email];
    writeUsers(users);
    return { ok: true };
  }

  function requireAuth(redirectTo) {
    var user = getCurrentUser();
    if (!user) {
      window.location.href = redirectTo || 'login.html';
      return null;
    }
    return user;
  }

  function requireAdmin(redirectTo) {
    var user = getCurrentUser();
    if (!user) {
      window.location.href = 'login.html';
      return null;
    }
    if (user.role !== 'admin') {
      window.location.href = redirectTo || 'profile.html';
      return null;
    }
    return user;
  }

  function homeRoute(user) {
    user = user || getCurrentUser();
    return user && user.role === 'admin' ? 'admin.html' : 'profile.html';
  }

  function redirectIfAuthed(redirectTo) {
    var user = getCurrentUser();
    if (user) {
      window.location.href = redirectTo || homeRoute(user);
      return true;
    }
    return false;
  }

  function enforceAdminEmail() {
    var users = readUsers();
    var changed = false;
    Object.keys(users).forEach(function (email) {
      var shouldBeAdmin = email === ADMIN_EMAIL;
      var record = users[email];
      if (shouldBeAdmin && record.role !== 'admin') {
        record.role = 'admin';
        changed = true;
      } else if (!shouldBeAdmin && record.role === 'admin') {
        record.role = 'user';
        changed = true;
      }
    });
    if (changed) writeUsers(users);
  }

  global.VkusnoAuth = {
    registerUser: registerUser,
    loginUser: loginUser,
    resetPassword: resetPassword,
    changePassword: changePassword,
    deleteOwnAccount: deleteOwnAccount,
    updateProfile: updateProfile,
    logout: logout,
    getCurrentUser: getCurrentUser,
    getUser: getUser,
    isAdmin: isAdmin,
    listUsers: listUsers,
    setUserRole: setUserRole,
    setUserBanned: setUserBanned,
    addWarning: addWarning,
    BAN_AFTER_WARNINGS: BAN_AFTER_WARNINGS,
    deleteUserAccount: deleteUserAccount,
    requireAuth: requireAuth,
    requireAdmin: requireAdmin,
    redirectIfAuthed: redirectIfAuthed,
    homeRoute: homeRoute,
    isValidEmail: isValidEmail,
  };

  enforceAdminEmail();
})(window);
