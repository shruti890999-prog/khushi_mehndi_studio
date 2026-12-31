/**
 * Khushi Mehndi Studio — User Authentication, Route Protection & Profile Menu
 * Uses Firebase Authentication + Cloud Firestore (no passwords in localStorage).
 */

(function () {
  'use strict';

  const PUBLIC_PAGES = ['login.html', 'login', 'admin-login.html', 'admin-login'];
  const AUTH_ONLY_PAGES = ['account.html', 'account', 'admin.html', 'admin'];
  const ADMIN_PAGES = ['admin.html', 'admin'];
  const GUEST_MODE_KEY = 'kms_guest_mode';
  let currentUser = null;
  let currentProfile = null;
  let authHasAdminClaim = false;
  let authIsAdmin = false;
  let authReadyResolve = null;
  const authReadyPromise = new Promise((resolve) => {
    authReadyResolve = resolve;
  });
  let authResolved = false;

  function isGuestMode() {
    try {
      return sessionStorage.getItem(GUEST_MODE_KEY) === 'true';
    } catch (e) {
      return false;
    }
  }

  function setGuestMode(enabled) {
    try {
      if (enabled) {
        sessionStorage.setItem(GUEST_MODE_KEY, 'true');
      } else {
        sessionStorage.removeItem(GUEST_MODE_KEY);
      }
    } catch (e) {}
  }

  function getCurrentPageName() {
    const clean = (location.pathname || '').split('/').pop() || 'index.html';
    return clean.toLowerCase();
  }

  function isPublicPage() {
    const page = getCurrentPageName();
    return PUBLIC_PAGES.includes(page) || document.body?.dataset?.publicPage === 'true';
  }

  function isAuthOnlyPage() {
    const page = getCurrentPageName();
    return AUTH_ONLY_PAGES.includes(page);
  }

  function isAdminPage() {
    const page = getCurrentPageName();
    return ADMIN_PAGES.includes(page);
  }

  function getVerificationActionUrl(targetPage = 'login.html') {
    if (location.protocol === 'http:' || location.protocol === 'https:') {
      return `${location.origin}/${targetPage.replace(/^\//, '')}`;
    }
    return '';
  }

  function getSafeNextUrl() {
    try {
      const params = new URLSearchParams(location.search);
      const next = params.get('next');
      if (!next) return 'index.html';
      // Only allow same-origin relative paths (prevent open redirects)
      if (next.startsWith('http://') || next.startsWith('https://') || next.startsWith('//') || next.includes(':')) {
        return 'index.html';
      }
      if (next.toLowerCase().includes('login')) return 'index.html';
      return next.startsWith('/') ? next.slice(1) : next;
    } catch (e) {
      return 'index.html';
    }
  }

  function redirectToLogin(reason = '') {
    const page = getCurrentPageName();
    if (isAdminPage()) {
      location.replace('admin-login.html');
      return;
    }
    const current = page + (location.search || '') + (location.hash || '');
    const params = [];
    if (reason) params.push(`reason=${encodeURIComponent(reason)}`);
    if (current && !PUBLIC_PAGES.includes(page)) {
      params.push(`next=${encodeURIComponent(current)}`);
    }
    const qs = params.length ? `?${params.join('&')}` : '';
    location.replace(`login.html${qs}`);
  }

  function showAuthLoader() {
    if (document.getElementById('kmsAuthLoader')) return;
    const loader = document.createElement('div');
    loader.id = 'kmsAuthLoader';
    loader.className = 'kms-auth-loader';
    loader.innerHTML = `
      <div class="kms-auth-loader-card">
        <img src="images/logo.png" alt="Khushi Mehndi Studio" class="kms-auth-loader-logo">
        <div class="kms-auth-spinner"></div>
        <p>Checking secure session...</p>
      </div>
    `;
    (document.body || document.documentElement).appendChild(loader);
  }

  function hideAuthLoader() {
    document.documentElement.classList.remove('kms-auth-pending');
    const loader = document.getElementById('kmsAuthLoader');
    if (loader) loader.remove();
  }

  function friendlyAuthError(err) {
    const code = err?.code || '';
    switch (code) {
      case 'auth/invalid-email':
        return 'Please enter a valid email address.';
      case 'auth/user-disabled':
        return 'This account has been disabled. Please contact Khushi Mehndi Studio.';
      case 'auth/user-not-found':
      case 'auth/wrong-password':
      case 'auth/invalid-credential':
        return 'Invalid email address or password. Please check and try again.';
      case 'auth/email-already-in-use':
        return 'An account with this email address already exists. Please log in instead.';
      case 'auth/weak-password':
        return 'Password must be at least 6 characters long.';
      case 'auth/too-many-requests':
        return 'Too many failed attempts. Please wait a few minutes and try again.';
      case 'auth/network-request-failed':
        return 'Network error. Please check your internet connection and try again.';
      case 'auth/operation-not-allowed':
        return 'Email/Password sign-in is disabled. Enable it in Firebase Console > Authentication > Sign-in method.';
      case 'auth/configuration-not-found':
        return 'Firebase Authentication is not set up in this project. Open Firebase Console > Authentication > Get started.';
      case 'auth/invalid-api-key':
      case 'auth/api-key-not-valid':
        return 'Invalid Firebase API key. Please double-check the Web App config in Firebase Console.';
      case 'auth/unauthorized-domain':
      case 'auth/unauthorized-continue-uri':
      case 'auth/invalid-continue-uri':
        return 'This domain is not authorized in Firebase. Add it under Authentication > Settings > Authorized domains.';
      case 'auth/app-not-authorized':
        return 'This web app is not authorized to use Firebase Authentication.';
      case 'auth/missing-password':
        return 'Please enter your password.';
      case 'auth/missing-email':
        return 'Please enter your email address.';
      default:
        return err?.message || 'Authentication failed. Please try again.';
    }
  }

  function getConfigErrorMessage(actionLabel = 'Authentication') {
    const diag = window.FirebaseDB && typeof window.FirebaseDB.getDiagnostics === 'function'
      ? window.FirebaseDB.getDiagnostics()
      : null;
    if (!diag) {
      return `${actionLabel} error: Firebase configuration is missing.`;
    }
    switch (diag.status) {
      case 'sdk_missing':
        return `${actionLabel} could not connect. Please check your internet connection and refresh the page.`;
      case 'file_protocol':
        return `${actionLabel} cannot run when opened directly via file://. Run Start-Local-Server.bat (opens http://localhost:5500) or VS Code Live Server, or open your live Vercel URL.`;
      case 'missing_env_vars':
        return `${actionLabel} is not connected yet (${diag.detail}).`;
      case 'placeholder_config':
        return `${actionLabel} is not connected yet. Please add your Firebase Web App config in js/firebase-db.js or Vercel Environment Variables.`;
      case 'api_unavailable':
      case 'api_error':
        return `${actionLabel} could not load configuration (${diag.detail}).`;
      case 'init_error':
        return `${actionLabel} initialization error: ${diag.detail}.`;
      default:
        return `${actionLabel} is not connected yet.`;
    }
  }

  async function refreshAdminClaim(user, forceRefresh = false) {
    if (!user || typeof user.getIdTokenResult !== 'function') {
      authHasAdminClaim = false;
      authIsAdmin = false;
      return false;
    }
    try {
      const tokenResult = await user.getIdTokenResult(forceRefresh);
      authHasAdminClaim = Boolean(tokenResult?.claims?.admin === true);
      // Admin dashboard requires BOTH custom claim { admin: true } AND verified email
      authIsAdmin = Boolean(authHasAdminClaim && user.emailVerified === true);
    } catch (e) {
      authHasAdminClaim = false;
      authIsAdmin = false;
    }
    return authIsAdmin;
  }

  async function sendVerificationEmail(userOverride = null, targetPage = 'login.html') {
    if (!window.FirebaseDB) throw new Error('Database module missing.');
    const configured = await window.FirebaseDB.ensureReady();
    if (!configured) {
      throw new Error(getConfigErrorMessage('Verification email'));
    }
    const user = userOverride || window.FirebaseDB.getAuth().currentUser;
    if (!user) {
      throw new Error('Please sign in first to send a verification email.');
    }
    const continueUrl = getVerificationActionUrl(targetPage);
    try {
      if (continueUrl) {
        try {
          await user.sendEmailVerification({ url: continueUrl, handleCodeInApp: false });
          return true;
        } catch (actionErr) {
          // Fallback without actionCodeSettings if domain isn't added yet
          if (actionErr?.code === 'auth/unauthorized-continue-uri' || actionErr?.code === 'auth/invalid-continue-uri') {
            await user.sendEmailVerification();
            return true;
          }
          throw actionErr;
        }
      }
      await user.sendEmailVerification();
      return true;
    } catch (err) {
      throw new Error(friendlyAuthError(err));
    }
  }

  async function reloadUser() {
    if (!window.FirebaseDB || !window.FirebaseDB.isConfigured()) return null;
    const auth = window.FirebaseDB.getAuth();
    const user = auth?.currentUser;
    if (!user) return null;
    await user.reload();
    currentUser = auth.currentUser;
    await refreshAdminClaim(currentUser, true);
    await loadUserProfileSafe(currentUser);
    updateHeaderProfileUI();
    return currentUser;
  }

  async function loadUserProfileSafe(user) {
    if (!user || !window.FirebaseDB) {
      currentProfile = null;
      return null;
    }
    try {
      currentProfile = await window.FirebaseDB.getUserProfile(user.uid);
    } catch (e) {
      console.warn('[Auth] Could not load Firestore profile:', e);
      currentProfile = {
        uid: user.uid,
        fullName: user.displayName || '',
        email: user.email || '',
        phone: '',
        createdAt: user.metadata?.creationTime
          ? new Date(user.metadata.creationTime).toISOString()
          : new Date().toISOString()
      };
    }
    return currentProfile;
  }

  // ── Header Profile Dropdown Injection ──────────────────────────
  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function closeProfileDropdown() {
    document.querySelectorAll('.profile-dropdown-wrap.open').forEach(el => {
      el.classList.remove('open');
      const btn = el.querySelector('.profile-dropdown-toggle');
      if (btn) btn.setAttribute('aria-expanded', 'false');
    });
  }

  function updateHeaderProfileUI() {
    const navActionsList = document.querySelectorAll('.nav-actions');
    if (!navActionsList.length) return;

    navActionsList.forEach(navActions => {
      // Skip admin page header if it has no standard nav buttons
      if (getCurrentPageName() === 'admin.html') return;

      // Remove existing wrapper so re-renders stay idempotent
      let existingWrap = navActions.querySelector('.profile-dropdown-wrap');
      if (existingWrap) existingWrap.remove();

      // Find any existing plain account.html icon link inside .nav-actions
      const existingAccountLink = navActions.querySelector('a[href="account.html"]');
      if (existingAccountLink) existingAccountLink.remove();

      const wrap = document.createElement('div');
      wrap.className = 'profile-dropdown-wrap';

      if (currentUser) {
        const displayName = escapeHtml(currentProfile?.fullName || currentUser.displayName || 'My Account');
        const email = escapeHtml(currentUser.email || '');
        wrap.innerHTML = `
          <button type="button" class="nav-icon-btn profile-dropdown-toggle" title="My Account" aria-label="Account menu" aria-expanded="false">
            👤
          </button>
          <div class="profile-dropdown-menu" role="menu">
            <div class="profile-dropdown-header">
              <div class="profile-dropdown-name">${displayName}</div>
              <div class="profile-dropdown-email">${email}</div>
            </div>
            <a href="account.html?tab=profile" class="profile-dropdown-item" role="menuitem">
              <span>👤</span> My Profile
            </a>
            <a href="account.html?tab=orders" class="profile-dropdown-item" role="menuitem">
              <span>📦</span> My Orders
            </a>
            ${authIsAdmin ? `
              <a href="admin.html" class="profile-dropdown-item" role="menuitem">
                <span>⚙️</span> Admin Panel
              </a>
            ` : ''}
            <button type="button" class="profile-dropdown-item profile-dropdown-logout" role="menuitem">
              <span>🚪</span> Logout
            </button>
          </div>
        `;
        const toggleBtn = wrap.querySelector('.profile-dropdown-toggle');
        toggleBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          const willOpen = !wrap.classList.contains('open');
          closeProfileDropdown();
          wrap.classList.toggle('open', willOpen);
          toggleBtn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
        });
        wrap.querySelector('.profile-dropdown-logout').addEventListener('click', (e) => {
          e.preventDefault();
          logout();
        });
      } else {
        const guest = isGuestMode();
        wrap.innerHTML = `
          <button type="button" class="nav-icon-btn profile-dropdown-toggle" title="${guest ? 'Guest Account — Login / Register' : 'Login / Register'}" aria-label="Account menu" aria-expanded="false">
            👤
          </button>
          <div class="profile-dropdown-menu" role="menu">
            <div class="profile-dropdown-header">
              <div class="profile-dropdown-name">${guest ? 'Guest Visitor' : 'Welcome'}</div>
              <div class="profile-dropdown-email">${guest ? 'Browsing without an account' : 'Sign in to access your account'}</div>
            </div>
            <a href="login.html" class="profile-dropdown-item" role="menuitem" style="font-weight:700;color:var(--maroon);">
              <span>🔑</span> Login / Register
            </a>
            <a href="login.html?reason=account&next=${encodeURIComponent('account.html?tab=profile')}" class="profile-dropdown-item" role="menuitem">
              <span>👤</span> My Profile
            </a>
            <a href="login.html?reason=account&next=${encodeURIComponent('account.html?tab=orders')}" class="profile-dropdown-item" role="menuitem">
              <span>📦</span> My Orders
            </a>
          </div>
        `;
        const toggleBtn = wrap.querySelector('.profile-dropdown-toggle');
        toggleBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          const willOpen = !wrap.classList.contains('open');
          closeProfileDropdown();
          wrap.classList.toggle('open', willOpen);
          toggleBtn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
        });
      }

      // Insert before Cart button or hamburger so existing layout stays intact
      const cartBtn = navActions.querySelector('#cartBtn, button[onclick*="openCart"]');
      const hamburger = navActions.querySelector('.hamburger');
      if (cartBtn) {
        navActions.insertBefore(wrap, cartBtn);
      } else if (hamburger) {
        navActions.insertBefore(wrap, hamburger);
      } else {
        navActions.appendChild(wrap);
      }
    });

    // Update mobile nav logout link if logged in
    document.querySelectorAll('.mobile-nav').forEach(mob => {
      let existingMobAuth = mob.querySelector('.kms-mobile-auth-links');
      if (existingMobAuth) existingMobAuth.remove();

      const existingMobAcc = mob.querySelector('a[href="account.html"]');
      if (currentUser && existingMobAcc) {
        const container = document.createElement('div');
        container.className = 'kms-mobile-auth-links';
        container.innerHTML = `
          <a href="account.html?tab=profile" class="nav-link">👤 My Profile</a>
          <a href="account.html?tab=orders" class="nav-link">📦 My Orders</a>
          <button type="button" class="nav-link kms-mobile-logout-btn" style="width:100%;text-align:left;color:var(--maroon);">🚪 Logout</button>
        `;
        container.querySelector('.kms-mobile-logout-btn').addEventListener('click', () => logout());
        existingMobAcc.replaceWith(container);
      } else if (!currentUser && existingMobAcc) {
        const container = document.createElement('div');
        container.className = 'kms-mobile-auth-links';
        container.innerHTML = `
          <a href="login.html" class="nav-link" style="font-weight:700;color:var(--maroon);">🔑 Login / Register</a>
          <a href="login.html?reason=account&next=${encodeURIComponent('account.html?tab=profile')}" class="nav-link">👤 My Profile</a>
          <a href="login.html?reason=account&next=${encodeURIComponent('account.html?tab=orders')}" class="nav-link">📦 My Orders</a>
        `;
        existingMobAcc.replaceWith(container);
      }
    });
  }

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.profile-dropdown-wrap')) {
      closeProfileDropdown();
    }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeProfileDropdown();
  });

  // ── Core Auth Operations ──────────────────────────────────────
  async function adminLogin(email, password) {
    if (!window.FirebaseDB) throw new Error('Database module missing.');
    const configured = await window.FirebaseDB.ensureReady();
    if (!configured) {
      throw new Error(getConfigErrorMessage('Login'));
    }
    const cleanEmail = String(email || '').trim().toLowerCase();
    if (!cleanEmail || !password) {
      throw new Error('Please enter both Admin Email and Password.');
    }

    let user = null;
    try {
      const cred = await window.FirebaseDB.getAuth().signInWithEmailAndPassword(cleanEmail, password);
      user = cred.user;
    } catch (err) {
      throw new Error(friendlyAuthError(err));
    }

    await user.reload();
    currentUser = window.FirebaseDB.getAuth().currentUser;
    setGuestMode(false);
    await refreshAdminClaim(currentUser, true);

    // 1. Verify secure backend custom claim { admin: true } FIRST
    //    (Never send admin verification emails or open verify UI for normal customer accounts)
    if (!authHasAdminClaim) {
      await window.FirebaseDB.getAuth().signOut();
      currentUser = null;
      currentProfile = null;
      authHasAdminClaim = false;
      authIsAdmin = false;
      throw new Error(
        'Access denied. This account does not have the authorized admin role claim. Run scripts/set-admin-claim.js via Firebase Admin SDK (see FIREBASE_SETUP.md).'
      );
    }

    // 2. Authorized admin claim present — now enforce email verification
    if (!currentUser.emailVerified) {
      let emailSent = false;
      let emailError = '';
      try {
        await sendVerificationEmail(currentUser, 'admin-login.html');
        emailSent = true;
      } catch (vErr) {
        emailError = vErr.message;
      }
      return {
        status: 'unverified',
        user: currentUser,
        hasAdminClaim: true,
        emailSent,
        emailError
      };
    }

    await loadUserProfileSafe(currentUser);
    return { status: 'authorized', user: currentUser };
  }

  async function login(email, password) {
    if (!window.FirebaseDB) throw new Error('Database module missing.');
    const configured = await window.FirebaseDB.ensureReady();
    if (!configured) {
      throw new Error(getConfigErrorMessage('Login'));
    }
    const cleanEmail = String(email || '').trim().toLowerCase();
    if (!cleanEmail || !password) {
      throw new Error('Please enter both Email Address and Password.');
    }
    try {
      const cred = await window.FirebaseDB.getAuth().signInWithEmailAndPassword(cleanEmail, password);
      setGuestMode(false);
      await cred.user.reload();
      currentUser = window.FirebaseDB.getAuth().currentUser;
      await refreshAdminClaim(currentUser, true);
      await loadUserProfileSafe(currentUser);
      return currentUser;
    } catch (err) {
      throw new Error(friendlyAuthError(err));
    }
  }

  async function register({ fullName, email, password, confirmPassword, phone }) {
    const cleanName = String(fullName || '').trim();
    const cleanEmail = String(email || '').trim().toLowerCase();
    const cleanPhone = String(phone || '').trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneDigits = cleanPhone.replace(/\D/g, '');

    if (!cleanName || cleanName.length < 2) {
      throw new Error('Please enter your full name (at least 2 characters).');
    }
    if (!cleanEmail || !emailRegex.test(cleanEmail)) {
      throw new Error('Please enter a valid email address.');
    }
    if (!cleanPhone || phoneDigits.length < 10 || phoneDigits.length > 15) {
      throw new Error('Please enter a valid mobile number (10–15 digits).');
    }
    if (!password || password.length < 6) {
      throw new Error('Password must be at least 6 characters long.');
    }
    if (password !== confirmPassword) {
      throw new Error('Password and Confirm Password do not match.');
    }

    if (!window.FirebaseDB) throw new Error('Database module missing.');
    const configured = await window.FirebaseDB.ensureReady();
    if (!configured) {
      throw new Error(getConfigErrorMessage('Registration'));
    }

    try {
      const auth = window.FirebaseDB.getAuth();
      const cred = await auth.createUserWithEmailAndPassword(cleanEmail, password);
      const user = cred.user;

      if (typeof user.updateProfile === 'function') {
        await user.updateProfile({ displayName: cleanName });
      }

      // Save user profile in Firestore (standard user role only — never grants admin)
      let profileSaved = false;
      let profileError = '';
      try {
        await window.FirebaseDB.saveUserProfile(user.uid, {
          fullName: cleanName,
          email: cleanEmail,
          phone: cleanPhone,
          createdAt: new Date().toISOString()
        });
        profileSaved = true;
      } catch (profErr) {
        profileError = profErr?.message || 'Could not save profile to Firestore.';
        console.warn('[Auth] Firestore profile save failed after signup:', profErr);
      }

      // Send verification email automatically after registration
      let verificationSent = false;
      try {
        await sendVerificationEmail(user, 'login.html');
        verificationSent = true;
      } catch (verErr) {
        console.warn('[Auth] Could not send verification email automatically:', verErr);
      }

      // Sign out after registration so the user logs in explicitly as requested
      await auth.signOut();
      currentUser = null;
      currentProfile = null;
      authHasAdminClaim = false;
      authIsAdmin = false;

      return { email: cleanEmail, fullName: cleanName, verificationSent, profileSaved, profileError };
    } catch (err) {
      // If Firestore profile write failed after Auth account creation, keep user informed
      throw new Error(friendlyAuthError(err));
    }
  }

  async function sendPasswordReset(email) {
    if (!window.FirebaseDB) throw new Error('Database module missing.');
    const configured = await window.FirebaseDB.ensureReady();
    if (!configured) {
      throw new Error(getConfigErrorMessage('Password reset'));
    }
    const cleanEmail = String(email || '').trim().toLowerCase();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(cleanEmail)) {
      throw new Error('Please enter a valid registered email address.');
    }
    try {
      await window.FirebaseDB.getAuth().sendPasswordResetEmail(cleanEmail);
      return true;
    } catch (err) {
      throw new Error(friendlyAuthError(err));
    }
  }

  async function updateProfile({ fullName, phone }) {
    if (!currentUser) throw new Error('You must be logged in to update your profile.');
    const cleanName = String(fullName || '').trim();
    const cleanPhone = String(phone || '').trim();
    const phoneDigits = cleanPhone.replace(/\D/g, '');

    if (!cleanName || cleanName.length < 2) {
      throw new Error('Full name must be at least 2 characters.');
    }
    if (phoneDigits.length < 10 || phoneDigits.length > 15) {
      throw new Error('Please enter a valid mobile number (10–15 digits).');
    }

    const updated = await window.FirebaseDB.updateUserProfile(currentUser.uid, {
      fullName: cleanName,
      phone: cleanPhone
    });
    currentProfile = updated;
    updateHeaderProfileUI();
    return updated;
  }

  function continueAsGuest(targetUrl = '') {
    setGuestMode(true);
    const dest = targetUrl || getSafeNextUrl();
    // Never redirect a guest into account/admin pages
    const lower = String(dest).toLowerCase();
    const safeDest = (lower.includes('account') || lower.includes('admin')) ? 'index.html' : dest;
    location.replace(safeDest);
  }

  async function logout(redirectTo = 'login.html') {
    try {
      // Clear guest mode and any cached user-specific last order summary from shared devices
      setGuestMode(false);
      localStorage.removeItem('mehndi_last_order');
    } catch (e) {}

    if (window.FirebaseDB && window.FirebaseDB.isConfigured()) {
      try {
        await window.FirebaseDB.getAuth().signOut();
      } catch (err) {
        console.error('[Auth] Logout error:', err);
      }
    }
    currentUser = null;
    currentProfile = null;
    authHasAdminClaim = false;
    authIsAdmin = false;
    location.replace(redirectTo || 'login.html');
  }

  // ── Bootstrap & Page Guard ────────────────────────────────────
  async function bootstrapAuth() {
    if (!isPublicPage()) {
      showAuthLoader();
    }

    const configured = window.FirebaseDB ? await window.FirebaseDB.ensureReady() : false;

    if (!configured) {
      currentUser = null;
      currentProfile = null;
      authIsAdmin = false;

      // Protected account/admin pages ALWAYS require real authentication
      if (isAuthOnlyPage()) {
        redirectToLogin('account');
        return;
      }

      // Allow visitors in guest mode to browse shopping pages freely
      if (!isPublicPage() && !isGuestMode()) {
        redirectToLogin();
        return;
      }

      hideAuthLoader();
      updateHeaderProfileUI();
      if (!authResolved) {
        authResolved = true;
        authReadyResolve({ configured: false, user: null, profile: null, isAdmin: false, isGuest: isGuestMode() });
      }
      window.dispatchEvent(new CustomEvent('kms_auth_ready', {
        detail: { configured: false, user: null, profile: null, isAdmin: false, isGuest: isGuestMode() }
      }));
      return;
    }

    const auth = window.FirebaseDB.getAuth();
    auth.onAuthStateChanged(async (user) => {
      currentUser = user;

      if (!user) {
        currentProfile = null;
        authIsAdmin = false;

        // Strictly block guest access to profile, order history, and admin pages
        if (isAuthOnlyPage()) {
          redirectToLogin('account');
          return;
        }

        // If neither logged in nor guest, show Login Page first
        if (!isPublicPage() && !isGuestMode()) {
          redirectToLogin();
          return;
        }

        hideAuthLoader();
        updateHeaderProfileUI();
      } else {
        setGuestMode(false);
        await refreshAdminClaim(user, false);
        await loadUserProfileSafe(user);
        hideAuthLoader();
        updateHeaderProfileUI();
      }

      if (!authResolved) {
        authResolved = true;
        authReadyResolve({
          configured: true,
          user: currentUser,
          profile: currentProfile,
          hasAdminClaim: authHasAdminClaim,
          isAdmin: authIsAdmin,
          emailVerified: Boolean(currentUser?.emailVerified),
          isGuest: !currentUser && isGuestMode()
        });
      }

      window.dispatchEvent(new CustomEvent('kms_auth_ready', {
        detail: {
          configured: true,
          user: currentUser,
          profile: currentProfile,
          hasAdminClaim: authHasAdminClaim,
          isAdmin: authIsAdmin,
          emailVerified: Boolean(currentUser?.emailVerified),
          isGuest: !currentUser && isGuestMode()
        }
      }));
    });
  }

  // Expose API
  window.KhushiAuth = {
    ready: () => authReadyPromise,
    isConfigured: () => Boolean(window.FirebaseDB && window.FirebaseDB.isConfigured()),
    isGuest: () => !currentUser && isGuestMode(),
    getCurrentUser: () => currentUser,
    getUserProfile: () => currentProfile,
    hasAdminClaim: () => authHasAdminClaim,
    isAdmin: () => authIsAdmin,
    getSafeNextUrl: getSafeNextUrl,
    continueAsGuest: continueAsGuest,
    login: login,
    adminLogin: adminLogin,
    register: register,
    sendPasswordReset: sendPasswordReset,
    sendVerificationEmail: sendVerificationEmail,
    reloadUser: reloadUser,
    updateProfile: updateProfile,
    logout: logout,
    refreshHeader: updateHeaderProfileUI
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrapAuth);
  } else {
    bootstrapAuth();
  }
})();
