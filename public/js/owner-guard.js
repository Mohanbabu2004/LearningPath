/* =====================================================================
   LearningPath - Account Completion & Owner-Only Access Guard
   ===================================================================== */
(function (window) {
  var OWNER_EMAILS = [
    'rmohanbabu817@gmail.com',
    'mohan@example.com',
    'admin@learningpath.com'
  ];
  var OWNER_PASSCODE = '2004';

  function safeParse(key) {
    try {
      return JSON.parse(localStorage.getItem(key) || 'null');
    } catch (e) {
      return null;
    }
  }

  function getActiveUser() {
    return (
      safeParse('learningUser') ||
      safeParse('currentUser') ||
      safeParse('lastCreatedUser') ||
      null
    );
  }

  function isOwnerEmail(email) {
    return OWNER_EMAILS.indexOf(String(email || '').trim().toLowerCase()) !== -1;
  }

  function isOwnerActive() {
    try {
      if (localStorage.getItem('ownerAccessGranted') === 'true') {
        return true;
      }
      if (localStorage.getItem('accountCompleted') !== 'true') {
        return false;
      }
      var user = getActiveUser();
      if (!user) return false;
      var role = String(user.role || '').trim().toLowerCase();
      return role === 'admin' || role === 'owner' || isOwnerEmail(user.email);
    } catch (e) {
      return false;
    }
  }

  function isAccountCompleted() {
    try {
      if (isOwnerActive()) return true;
      if (localStorage.getItem('accountCompleted') !== 'true') {
        return false;
      }
      var user = getActiveUser();
      var token = localStorage.getItem('token') || localStorage.getItem('authToken');
      return Boolean((user && (user.email || user.name || user.id)) || token);
    } catch (e) {
      return false;
    }
  }

  function grantOwnerSession(ownerEmail) {
    var normalized = isOwnerEmail(ownerEmail)
      ? String(ownerEmail).trim().toLowerCase()
      : 'rmohanbabu817@gmail.com';
    var ownerObj = {
      id: 'owner_01',
      name: 'R. Mohan Babu',
      email: normalized,
      gender: 'Male',
      role: 'admin',
      coursesCount: 12,
      completedCount: 12,
      quizScore: '100/100',
      learningProgress: '100%'
    };
    localStorage.setItem('ownerAccessGranted', 'true');
    localStorage.setItem('accountCompleted', 'true');
    localStorage.setItem('learningUser', JSON.stringify(ownerObj));
    localStorage.setItem('lastCreatedUser', JSON.stringify({
      name: ownerObj.name,
      email: ownerObj.email,
      gender: ownerObj.gender
    }));
    // Obtain signed JWT in background when online so Owner-only backend endpoints authorize seamlessly
    try {
      if (typeof fetch === 'function') {
        fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: ownerObj.email, password: 'Mohan@04' })
        })
          .then(function (r) { return r.json(); })
          .then(function (d) {
            if (d && d.success && d.token) {
              localStorage.setItem('token', d.token);
            }
          })
          .catch(function () {});
      }
    } catch (e) {}
    return ownerObj;
  }

  function clearSession() {
    try {
      localStorage.removeItem('accountCompleted');
      localStorage.removeItem('ownerAccessGranted');
      localStorage.removeItem('learningUser');
      localStorage.removeItem('lastCreatedUser');
      localStorage.removeItem('currentUser');
      localStorage.removeItem('token');
      localStorage.removeItem('authToken');
      localStorage.removeItem('learningPathUser');
    } catch (e) {}
  }

  function openOwnerModal(onSuccess) {
    var existing = document.getElementById('lpOwnerVerifyOverlay');
    if (existing) existing.remove();

    var overlay = document.createElement('div');
    overlay.id = 'lpOwnerVerifyOverlay';
    overlay.style.cssText =
      'position:fixed;inset:0;z-index:100050;background:rgba(2,6,23,0.82);backdrop-filter:blur(8px);' +
      'display:flex;align-items:center;justify-content:center;padding:16px;font-family:Segoe UI,Arial,sans-serif;';

    overlay.innerHTML =
      '<div style="background:#0f172a;border:1.5px solid rgba(168,85,247,0.55);border-radius:22px;max-width:410px;width:100%;padding:28px 24px;color:#f8fafc;box-shadow:0 24px 60px rgba(0,0,0,0.65);position:relative;text-align:center;">' +
        '<button type="button" id="lpOwnerCloseBtn" aria-label="Close" style="position:absolute;top:12px;right:14px;width:32px;height:32px;border-radius:50%;border:1px solid rgba(255,255,255,0.16);background:rgba(255,255,255,0.06);color:#cbd5e1;font-size:17px;cursor:pointer;">&times;</button>' +
        '<div style="width:56px;height:56px;margin:0 auto 14px;border-radius:16px;background:linear-gradient(135deg,#9333ea,#4f46e5);display:flex;align-items:center;justify-content:center;font-size:26px;box-shadow:0 8px 24px rgba(147,51,234,0.45);">👑</div>' +
        '<h3 style="margin:0 0 6px;font-size:20px;font-weight:800;">Owner Only Access</h3>' +
        '<p style="margin:0 0 18px;font-size:13.5px;color:#94a3b8;line-height:1.5;">Enter the verified Owner Email or Owner Passcode to unlock all courses, roadmap levels, and Admin controls.</p>' +
        '<input type="text" id="lpOwnerCredentialInput" placeholder="Owner Email or Passcode" autocomplete="off" style="width:100%;padding:12px 14px;border-radius:12px;border:1.5px solid rgba(148,163,184,0.3);background:#020617;color:#ffffff;font-size:14px;outline:none;margin-bottom:10px;box-sizing:border-box;">' +
        '<div id="lpOwnerErrorText" style="min-height:18px;font-size:12.5px;color:#f87171;margin-bottom:12px;"></div>' +
        '<button type="button" id="lpOwnerUnlockBtn" style="width:100%;padding:12px 18px;border-radius:12px;border:none;background:linear-gradient(90deg,#9333ea,#6366f1,#0ea5e9);color:#ffffff;font-size:14.5px;font-weight:700;cursor:pointer;box-shadow:0 6px 20px rgba(147,51,234,0.4);">Unlock All Owner Access →</button>' +
      '</div>';

    document.body.appendChild(overlay);

    var input = document.getElementById('lpOwnerCredentialInput');
    var errEl = document.getElementById('lpOwnerErrorText');
    var unlockBtn = document.getElementById('lpOwnerUnlockBtn');
    var closeBtn = document.getElementById('lpOwnerCloseBtn');

    function close() {
      overlay.remove();
    }

    function submit() {
      var val = (input.value || '').trim();
      var lower = val.toLowerCase();
      if (isOwnerEmail(lower) || val === OWNER_PASSCODE) {
        grantOwnerSession(isOwnerEmail(lower) ? lower : 'rmohanbabu817@gmail.com');
        close();
        if (typeof onSuccess === 'function') {
          onSuccess();
        } else {
          window.location.reload();
        }
      } else {
        errEl.textContent = 'Owner only! Invalid owner email or passcode.';
        input.focus();
      }
    }

    closeBtn.addEventListener('click', close);
    overlay.addEventListener('click', function (e) {
      if (e.target === overlay) close();
    });
    unlockBtn.addEventListener('click', submit);
    input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') submit();
    });
    setTimeout(function () {
      if (input) input.focus();
    }, 50);
  }

  function enforceOwnerOnlyPage(homeUrl) {
    if (isOwnerActive()) return true;
    var redirectHome = homeUrl || '../../index.html';

    function renderLockScreen() {
      document.body.innerHTML =
        '<div style="min-height:100vh;display:flex;align-items:center;justify-content:center;padding:24px;background:linear-gradient(135deg,#070a19,#150b33);color:#f8fafc;font-family:Segoe UI,Arial,sans-serif;text-align:center;">' +
          '<div style="max-width:440px;width:100%;background:rgba(15,23,42,0.92);border:1.5px solid rgba(168,85,247,0.45);border-radius:24px;padding:34px 26px;box-shadow:0 24px 60px rgba(0,0,0,0.6);">' +
            '<div style="font-size:44px;margin-bottom:12px;">🔒</div>' +
            '<h2 style="margin:0 0 10px;font-size:22px;font-weight:800;">Owner Only Area</h2>' +
            '<p style="margin:0 0 22px;font-size:14px;color:#94a3b8;line-height:1.6;">Admin Dashboard and Owner controls open only for the verified Website Owner.</p>' +
            '<div style="display:flex;flex-direction:column;gap:10px;">' +
              '<button type="button" id="lpEnforceOwnerBtn" style="padding:12px 18px;border-radius:12px;border:none;background:linear-gradient(90deg,#9333ea,#6366f1);color:#fff;font-size:14.5px;font-weight:700;cursor:pointer;">👑 Verify Owner Access</button>' +
              '<a href="' + redirectHome + '" style="padding:11px 18px;border-radius:12px;border:1px solid rgba(255,255,255,0.2);color:#e2e8f0;text-decoration:none;font-size:14px;font-weight:600;">← Back to Home</a>' +
            '</div>' +
          '</div>' +
        '</div>';
      var btn = document.getElementById('lpEnforceOwnerBtn');
      if (btn) {
        btn.addEventListener('click', function () {
          openOwnerModal(function () {
            window.location.reload();
          });
        });
      }
    }

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', renderLockScreen);
    } else {
      renderLockScreen();
    }
    return false;
  }

  function applyDynamicUserUI() {
    var owner = isOwnerActive();
    var completed = isAccountCompleted();
    var user = getActiveUser();
    var displayName = 'Guest';
    var avatarChar = '🔒';

    if (owner) {
      displayName = (user && user.name && !/^student$/i.test(user.name)) ? user.name : 'R. Mohan Babu';
      avatarChar = '👑';
    } else if (completed && user && (user.name || user.fullName || user.email)) {
      displayName = (user.name || user.fullName || user.email.split('@')[0]).trim();
      avatarChar = displayName.charAt(0).toUpperCase();
    }

    ['topbarUserName', 'screen7UserName', 'topNavUserName'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.textContent = displayName;
    });

    ['topbarAvatar', 'screen7Avatar'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.textContent = avatarChar;
    });

    var welcomeEl = document.getElementById('userWelcomeTitle');
    if (welcomeEl) {
      welcomeEl.textContent = completed || owner ? 'Welcome, ' + displayName + '!' : 'Welcome, Learner!';
    }
  }

  window.LPAuth = {
    OWNER_EMAILS: OWNER_EMAILS,
    getActiveUser: getActiveUser,
    isOwnerEmail: isOwnerEmail,
    isOwnerActive: isOwnerActive,
    isAccountCompleted: isAccountCompleted,
    grantOwnerSession: grantOwnerSession,
    clearSession: clearSession,
    openOwnerModal: openOwnerModal,
    enforceOwnerOnlyPage: enforceOwnerOnlyPage,
    applyDynamicUserUI: applyDynamicUserUI
  };

  window.unlockOwnerMobile = function () {
    openOwnerModal(function () {
      window.location.reload();
    });
  };
})(window);
