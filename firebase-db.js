/**
 * Khushi Mehndi Studio — Firebase Authentication & Cloud Firestore Integration
 * Connects User Auth, User Profiles, Customer Orders (strictly user-scoped),
 * and Contact Inquiries with Cloud Firestore.
 *
 * SETUP:
 * Option A (Recommended for Vercel): Set the 6 FIREBASE_* environment variables
 *   listed in .env.example — served automatically by /api/firebase-config.
 * Option B (Local testing): Paste your Web App firebaseConfig below.
 * Full guide: FIREBASE_SETUP.md
 */

(function () {
  'use strict';

  // ── OPTIONAL LOCAL FALLBACK CONFIG (Public Web App Identifiers Only) ──
  const inlineFirebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_PROJECT_ID.appspot.com",
    messagingSenderId: "YOUR_SENDER_ID",
    appId: "YOUR_APP_ID"
  };
  // ──────────────────────────────────────────────────────────────────────

  let app = null;
  let auth = null;
  let db = null;
  let storage = null;
  let isConfigured = false;
  let configDiagnostics = { status: 'initializing', detail: '' };
  let readyPromise = null;

  function hasValidConfig(cfg) {
    return Boolean(
      cfg &&
      typeof cfg.apiKey === 'string' &&
      cfg.apiKey.trim() !== '' &&
      cfg.apiKey !== 'YOUR_API_KEY' &&
      cfg.projectId &&
      cfg.projectId !== 'YOUR_PROJECT_ID' &&
      cfg.authDomain &&
      cfg.appId &&
      cfg.appId !== 'YOUR_APP_ID'
    );
  }

  async function resolveConfig() {
    if (hasValidConfig(window.FIREBASE_CONFIG)) {
      return window.FIREBASE_CONFIG;
    }
    if (hasValidConfig(inlineFirebaseConfig)) {
      return inlineFirebaseConfig;
    }
    // Try Vercel serverless config endpoint (only works over http/https)
    if (location.protocol === 'http:' || location.protocol === 'https:') {
      try {
        const res = await fetch('/api/firebase-config', { cache: 'no-store' });
        if (res.ok) {
          const data = await res.json();
          if (data && data.configured && hasValidConfig(data.config)) {
            configDiagnostics = { status: 'ok', source: 'vercel_api' };
            return data.config;
          }
          if (data && Array.isArray(data.missingKeys) && data.missingKeys.length > 0) {
            configDiagnostics = {
              status: 'missing_env_vars',
              detail: 'Missing Vercel env vars: ' + data.missingKeys.join(', ')
            };
            return null;
          }
        } else {
          configDiagnostics = {
            status: 'api_unavailable',
            detail: `/api/firebase-config returned HTTP ${res.status}`
          };
        }
      } catch (err) {
        configDiagnostics = {
          status: 'api_error',
          detail: err && err.message ? err.message : 'Unable to reach /api/firebase-config'
        };
      }
    } else {
      configDiagnostics = {
        status: 'file_protocol',
        detail: 'Opened via file:// — use Vercel deployment or inline firebaseConfig for local http testing.'
      };
    }
    if (configDiagnostics.status === 'initializing') {
      configDiagnostics = {
        status: 'placeholder_config',
        detail: 'inlineFirebaseConfig still uses placeholder values (YOUR_API_KEY).'
      };
    }
    return null;
  }

  async function initFirebase() {
    if (typeof firebase === 'undefined') {
      configDiagnostics = {
        status: 'sdk_missing',
        detail: 'Firebase SDK scripts failed to load. Check your internet connection or ad-blocker and refresh.'
      };
      console.warn('[Firebase] Firebase SDK not loaded on this page.');
      return false;
    }

    if (isConfigured && db && auth) {
      return true;
    }

    const config = await resolveConfig();
    if (!config) {
      console.warn(
        '[Firebase] Setup Required: Configure Vercel env vars (see .env.example) or paste firebaseConfig in js/firebase-db.js.'
      );
      return false;
    }

    try {
      app = firebase.apps.length ? firebase.app() : firebase.initializeApp(config);
      if (typeof firebase.auth === 'function') {
        auth = firebase.auth();
        // Persist login session across tabs & refreshes until explicit logout
        try {
          await auth.setPersistence(firebase.auth.Auth.Persistence.LOCAL);
        } catch (persistErr) {
          console.warn('[Firebase] Could not set auth persistence:', persistErr);
        }
      }
      if (typeof firebase.firestore === 'function') {
        db = firebase.firestore();
      }
      if (typeof firebase.storage === 'function') {
        storage = firebase.storage();
      }
      isConfigured = Boolean(db && auth);
      if (isConfigured) {
        console.log('[Firebase] Connected to Authentication & Cloud Firestore.');
      }
      return isConfigured;
    } catch (err) {
      configDiagnostics = {
        status: 'init_error',
        detail: err && err.message ? err.message : 'Firebase initialization error.'
      };
      console.error('[Firebase] Initialization error:', err);
      return false;
    }
  }

  function ensureReady() {
    if (!readyPromise) {
      readyPromise = initFirebase();
    }
    return readyPromise;
  }

  function requireCurrentUser() {
    if (!isConfigured || !auth || !db) {
      throw new Error('Firebase backend is not configured. Please complete setup (FIREBASE_SETUP.md).');
    }
    const user = auth.currentUser;
    if (!user) {
      throw new Error('You must be logged in to perform this action.');
    }
    return user;
  }

  // Defense-in-depth client guard (true enforcement is in firestore.rules & storage.rules)
  async function requireVerifiedAdmin() {
    const user = requireCurrentUser();
    const tokenResult = await user.getIdTokenResult(false);
    const hasAdminClaim = Boolean(tokenResult && tokenResult.claims && tokenResult.claims.admin === true);
    if (!hasAdminClaim || user.emailVerified !== true) {
      throw new Error('Admin authorization denied. Verified administrator role claim is required.');
    }
    return user;
  }

  async function isCurrentUserVerifiedAdmin() {
    if (!isConfigured || !auth || !auth.currentUser) return false;
    try {
      const user = auth.currentUser;
      const tokenResult = await user.getIdTokenResult(false);
      return Boolean(tokenResult && tokenResult.claims && tokenResult.claims.admin === true && user.emailVerified === true);
    } catch (e) {
      return false;
    }
  }

  function sortOrdersNewestFirst(list) {
    return list.sort((a, b) => {
      const ta = a.createdAt ? new Date(a.createdAt).getTime() : 0;
      const tb = b.createdAt ? new Date(b.createdAt).getTime() : 0;
      return tb - ta;
    });
  }

  // ── 1. User Profile Storage (users/{uid}) ───────────────────────
  async function saveUserProfile(uid, profileData) {
    const user = requireCurrentUser();
    if (user.uid !== uid) {
      throw new Error('Unauthorized profile access.');
    }
    const nowIso = new Date().toISOString();
    const payload = {
      uid: user.uid,
      fullName: String(profileData.fullName || '').trim(),
      email: String(user.email || profileData.email || '').trim().toLowerCase(),
      phone: String(profileData.phone || '').trim(),
      createdAt: profileData.createdAt || nowIso,
      updatedAt: nowIso
    };
    await db.collection('users').doc(user.uid).set(payload);
    return payload;
  }

  async function getUserProfile(uid) {
    const user = requireCurrentUser();
    if (uid && uid !== user.uid) {
      throw new Error('Unauthorized profile access.');
    }
    const snap = await db.collection('users').doc(user.uid).get();
    if (!snap.exists) {
      // Return safe minimal view from Firebase Auth if Firestore doc not created yet
      return {
        uid: user.uid,
        fullName: user.displayName || '',
        email: user.email || '',
        phone: '',
        createdAt: user.metadata && user.metadata.creationTime
          ? new Date(user.metadata.creationTime).toISOString()
          : new Date().toISOString()
      };
    }
    return snap.data();
  }

  async function updateUserProfile(uid, updates) {
    const user = requireCurrentUser();
    if (uid && uid !== user.uid) {
      throw new Error('Unauthorized profile update.');
    }
    const allowed = {
      fullName: String(updates.fullName || '').trim(),
      phone: String(updates.phone || '').trim(),
      updatedAt: new Date().toISOString()
    };
    const docRef = db.collection('users').doc(user.uid);
    const snap = await docRef.get();
    if (!snap.exists) {
      // Create doc if missing for a legacy Auth account
      return saveUserProfile(user.uid, {
        ...allowed,
        email: user.email,
        createdAt: user.metadata && user.metadata.creationTime
          ? new Date(user.metadata.creationTime).toISOString()
          : new Date().toISOString()
      });
    }
    await docRef.update(allowed);
    if (allowed.fullName && typeof user.updateProfile === 'function') {
      await user.updateProfile({ displayName: allowed.fullName });
    }
    const fresh = await docRef.get();
    return fresh.data();
  }

  // ── 2. Save Customer Order (strictly linked to auth.uid) ────────
  async function saveOrderToFirestore(orderData) {
    const user = requireCurrentUser();
    const orderId = orderData.id || ('MHD-' + Date.now().toString().slice(-6));
    const docRef = db.collection('orders').doc(orderId);
    const payload = {
      id: orderId,
      userId: user.uid,
      userEmail: user.email || '',
      customer: {
        name: String(orderData.customer?.name || user.displayName || '').trim(),
        phone: String(orderData.customer?.phone || '').trim(),
        email: String(user.email || '').trim(),
        address: String(orderData.customer?.address || '').trim()
      },
      items: Array.isArray(orderData.items) ? orderData.items : [],
      subtotal: Number(orderData.subtotal) || 0,
      shipping: Number(orderData.shipping) || 0,
      total: Number(orderData.total) || 0,
      paymentMethod: orderData.paymentMethod || 'WhatsApp Order',
      status: 'Pending Confirmation',
      createdAt: orderData.createdAt || new Date().toISOString(),
      serverTimestamp: firebase.firestore.FieldValue.serverTimestamp()
    };
    await docRef.set(payload);
    return { ...payload, id: docRef.id };
  }

  // ── 3. Fetch Only Logged-In User's Orders ───────────────────────
  async function getUserOrders(userId) {
    const user = requireCurrentUser();
    if (userId && userId !== user.uid) {
      throw new Error('Unauthorized order access.');
    }
    const snapshot = await db.collection('orders')
      .where('userId', '==', user.uid)
      .get();
    const orders = [];
    snapshot.forEach(doc => {
      orders.push({ id: doc.id, ...doc.data() });
    });
    return sortOrdersNewestFirst(orders);
  }

  function listenToUserOrders(userId, callback, onError) {
    if (!isConfigured || !db || !auth || !auth.currentUser) return null;
    if (userId && userId !== auth.currentUser.uid) {
      if (typeof onError === 'function') onError(new Error('Unauthorized order access.'));
      return null;
    }
    return db.collection('orders')
      .where('userId', '==', auth.currentUser.uid)
      .onSnapshot((snapshot) => {
        const orders = [];
        snapshot.forEach(doc => {
          orders.push({ id: doc.id, ...doc.data() });
        });
        callback(sortOrdersNewestFirst(orders));
      }, (err) => {
        console.error('[Firebase] User order listener error:', err);
        if (typeof onError === 'function') onError(err);
      });
  }

  // ── 4. Save Contact / Appointment Inquiry ───────────────────────
  async function saveInquiryToFirestore(inquiryData) {
    if (!isConfigured || !db) {
      return null;
    }
    try {
      const user = auth && auth.currentUser ? auth.currentUser : null;
      const docRef = await db.collection('inquiries').add({
        name: String(inquiryData.name || '').trim(),
        phone: String(inquiryData.phone || '').trim(),
        email: String(inquiryData.email || (user ? user.email : '') || '').trim(),
        subject: String(inquiryData.subject || '').trim(),
        message: String(inquiryData.message || '').trim(),
        userId: user ? user.uid : null,
        createdAt: new Date().toISOString(),
        serverTimestamp: firebase.firestore.FieldValue.serverTimestamp(),
        status: 'new'
      });
      return docRef.id;
    } catch (err) {
      console.error('[Firebase] Error saving inquiry to Firestore:', err);
      return null;
    }
  }

  // ── 5. Admin-Only Real-Time Listeners (Enforced by firestore.rules) ─
  function listenToOrders(callback, onError) {
    if (!isConfigured || !db || !auth || !auth.currentUser) return null;
    let unsub = null;
    isCurrentUserVerifiedAdmin().then(ok => {
      if (!ok) {
        if (typeof onError === 'function') onError(new Error('Admin role required to view all orders.'));
        return;
      }
      unsub = db.collection('orders')
        .onSnapshot((snapshot) => {
          const orders = [];
          snapshot.forEach(doc => {
            orders.push({ id: doc.id, ...doc.data() });
          });
          callback(sortOrdersNewestFirst(orders));
        }, (err) => {
          console.error('[Firebase] Admin order listener error:', err);
          if (typeof onError === 'function') onError(err);
        });
    });
    return () => { if (typeof unsub === 'function') unsub(); };
  }

  async function updateOrderStatus(orderId, newStatus) {
    const adminUser = await requireVerifiedAdmin();
    const allowed = ['Pending Confirmation', 'Placed', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];
    if (!orderId || !allowed.includes(newStatus)) {
      throw new Error('Invalid order ID or status.');
    }
    await db.collection('orders').doc(orderId).update({
      status: newStatus,
      updatedAt: new Date().toISOString(),
      updatedBy: adminUser.uid
    });
    return true;
  }

  function listenToInquiries(callback, onError) {
    if (!isConfigured || !db || !auth || !auth.currentUser) return null;
    let unsub = null;
    isCurrentUserVerifiedAdmin().then(ok => {
      if (!ok) {
        if (typeof onError === 'function') onError(new Error('Admin role required to view inquiries.'));
        return;
      }
      unsub = db.collection('inquiries')
        .onSnapshot((snapshot) => {
          const inquiries = [];
          snapshot.forEach(doc => {
            inquiries.push({ id: doc.id, ...doc.data() });
          });
          callback(sortOrdersNewestFirst(inquiries));
        }, (err) => {
          console.error('[Firebase] Inquiries listener error:', err);
          if (typeof onError === 'function') onError(err);
        });
    });
    return () => { if (typeof unsub === 'function') unsub(); };
  }

  function listenToUsers(callback, onError) {
    if (!isConfigured || !db || !auth || !auth.currentUser) return null;
    let unsub = null;
    isCurrentUserVerifiedAdmin().then(ok => {
      if (!ok) {
        if (typeof onError === 'function') onError(new Error('Admin role required to view registered users.'));
        return;
      }
      unsub = db.collection('users')
        .onSnapshot((snapshot) => {
          const users = [];
          snapshot.forEach(doc => {
            users.push({ uid: doc.id, ...doc.data() });
          });
          users.sort((a, b) => {
            const ta = a.createdAt ? new Date(a.createdAt).getTime() : 0;
            const tb = b.createdAt ? new Date(b.createdAt).getTime() : 0;
            return tb - ta;
          });
          callback(users);
        }, (err) => {
          console.error('[Firebase] Users listener error:', err);
          if (typeof onError === 'function') onError(err);
        });
    });
    return () => { if (typeof unsub === 'function') unsub(); };
  }

  async function getWebsiteSettings() {
    if (!isConfigured || !db) return null;
    try {
      const snap = await db.collection('settings').doc('website').get();
      return snap.exists ? snap.data() : null;
    } catch (err) {
      console.warn('[Firebase] Could not read website settings:', err);
      return null;
    }
  }

  async function saveWebsiteSettings(settingsData) {
    const user = await requireVerifiedAdmin();
    const payload = {
      studioName: String(settingsData.studioName || '').trim(),
      tagline: String(settingsData.tagline || '').trim(),
      phone: String(settingsData.phone || '').trim(),
      whatsapp: String(settingsData.whatsapp || '').trim(),
      email: String(settingsData.email || '').trim(),
      address: String(settingsData.address || '').trim(),
      hours: String(settingsData.hours || '').trim(),
      instagram: String(settingsData.instagram || '').trim(),
      announcement: String(settingsData.announcement || '').trim(),
      updatedAt: new Date().toISOString(),
      updatedBy: user.uid
    };
    await db.collection('settings').doc('website').set(payload, { merge: true });
    return payload;
  }

  // ── 6. Firestore Catalog CRUD (Categories, Subcategories, Products) ──
  function sortByOrder(items) {
    return [...items].sort((a, b) => {
      const oa = Number.isFinite(Number(a.order)) ? Number(a.order) : 9999;
      const ob = Number.isFinite(Number(b.order)) ? Number(b.order) : 9999;
      if (oa !== ob) return oa - ob;
      return String(a.name || '').localeCompare(String(b.name || ''));
    });
  }

  async function fetchCatalog() {
    if (!isConfigured || !db) return null;
    const [catSnap, subSnap, prodSnap] = await Promise.all([
      db.collection('categories').get(),
      db.collection('subcategories').get(),
      db.collection('products').get()
    ]);
    const categories = [];
    catSnap.forEach(doc => categories.push({ id: doc.id, ...doc.data() }));
    const subcategories = [];
    subSnap.forEach(doc => subcategories.push({ id: doc.id, ...doc.data() }));
    const products = [];
    prodSnap.forEach(doc => products.push({ sku: doc.id, ...doc.data() }));
    return {
      categories: sortByOrder(categories),
      subcategories: sortByOrder(subcategories),
      products
    };
  }

  function listenToCatalog(callback, onError) {
    if (!isConfigured || !db) return () => {};
    const state = { categories: [], subcategories: [], products: [], loadedCats: false, loadedSubs: false, loadedProds: false };
    const emit = () => {
      if (state.loadedCats && state.loadedSubs && state.loadedProds) {
        callback({
          categories: sortByOrder(state.categories),
          subcategories: sortByOrder(state.subcategories),
          products: [...state.products]
        });
      }
    };
    const u1 = db.collection('categories').onSnapshot(snap => {
      state.categories = [];
      snap.forEach(doc => state.categories.push({ id: doc.id, ...doc.data() }));
      state.loadedCats = true;
      emit();
    }, err => onError && onError(err));
    const u2 = db.collection('subcategories').onSnapshot(snap => {
      state.subcategories = [];
      snap.forEach(doc => state.subcategories.push({ id: doc.id, ...doc.data() }));
      state.loadedSubs = true;
      emit();
    }, err => onError && onError(err));
    const u3 = db.collection('products').onSnapshot(snap => {
      state.products = [];
      snap.forEach(doc => state.products.push({ sku: doc.id, ...doc.data() }));
      state.loadedProds = true;
      emit();
    }, err => onError && onError(err));
    return () => { u1(); u2(); u3(); };
  }

  async function saveCategoryToFirestore(catData) {
    await requireVerifiedAdmin();
    const id = catData.id || String(catData.name || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    if (!id) throw new Error('Category ID or name is required.');
    const payload = {
      ...catData,
      id,
      order: Number.isFinite(Number(catData.order)) ? Number(catData.order) : 99,
      updatedAt: new Date().toISOString()
    };
    await db.collection('categories').doc(id).set(payload, { merge: true });
    return payload;
  }

  async function deleteCategoryFromFirestore(categoryId) {
    await requireVerifiedAdmin();
    await db.collection('categories').doc(categoryId).delete();
    return true;
  }

  async function saveSubcategoryToFirestore(subData) {
    await requireVerifiedAdmin();
    const slug = String(subData.name || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const id = subData.id || `${subData.categoryId}__${slug}`;
    if (!subData.categoryId || !subData.name) throw new Error('Category and subcategory name are required.');
    const payload = {
      id,
      categoryId: subData.categoryId,
      name: String(subData.name).trim(),
      order: Number.isFinite(Number(subData.order)) ? Number(subData.order) : 99,
      updatedAt: new Date().toISOString()
    };
    await db.collection('subcategories').doc(id).set(payload, { merge: true });
    return payload;
  }

  async function deleteSubcategoryFromFirestore(subId) {
    await requireVerifiedAdmin();
    await db.collection('subcategories').doc(subId).delete();
    return true;
  }

  async function saveProductToFirestore(prodData) {
    await requireVerifiedAdmin();
    const sku = prodData.sku || ('SKU-' + Date.now().toString(36).toUpperCase());
    const payload = {
      ...prodData,
      sku,
      active: prodData.active !== false,
      updatedAt: new Date().toISOString()
    };
    await db.collection('products').doc(sku).set(payload, { merge: true });
    return payload;
  }

  async function deleteProductFromFirestore(sku) {
    await requireVerifiedAdmin();
    await db.collection('products').doc(sku).delete();
    return true;
  }

  async function saveSoapToFirestore(soapData) {
    await requireVerifiedAdmin();
    const sku = soapData.sku || soapData.id;
    if (!sku) throw new Error('Soap SKU/ID is required.');
    const payload = {
      ...soapData,
      sku,
      updatedAt: new Date().toISOString()
    };
    await db.collection('soaps').doc(sku).set(payload, { merge: true });
    return payload;
  }

  async function deleteSoapFromFirestore(sku) {
    await requireVerifiedAdmin();
    await db.collection('soaps').doc(sku).delete();
    return true;
  }

  async function saveBlogToFirestore(blogData) {
    await requireVerifiedAdmin();
    const id = blogData.id || ('blog-' + Date.now().toString().slice(-6));
    const payload = {
      ...blogData,
      id,
      updatedAt: new Date().toISOString()
    };
    await db.collection('blogs').doc(id).set(payload, { merge: true });
    return payload;
  }

  async function deleteBlogFromFirestore(blogId) {
    await requireVerifiedAdmin();
    await db.collection('blogs').doc(blogId).delete();
    return true;
  }

  function listenToSoaps(callback, onError) {
    if (!isConfigured || !db) return () => {};
    return db.collection('soaps').onSnapshot(snap => {
      const soaps = [];
      snap.forEach(doc => soaps.push({ sku: doc.id, id: doc.id, ...doc.data() }));
      soaps.sort((a, b) => {
        const na = parseInt(String(a.sku || '').replace(/\D/g, ''), 10);
        const nb = parseInt(String(b.sku || '').replace(/\D/g, ''), 10);
        if (Number.isFinite(na) && Number.isFinite(nb) && na !== nb) return na - nb;
        return String(a.name || '').localeCompare(String(b.name || ''));
      });
      callback(soaps);
    }, err => onError && onError(err));
  }

  async function migrateCatalogToFirestore({ categories = [], subcategories = [], products = [], soaps = [] }) {
    await requireVerifiedAdmin();
    const now = new Date().toISOString();
    // Firestore batches allow up to 500 writes each; split cleanly
    const ops = [];
    categories.forEach((cat, idx) => {
      if (!cat || !cat.id) return;
      ops.push({
        ref: db.collection('categories').doc(cat.id),
        data: { ...cat, order: Number.isFinite(Number(cat.order)) ? Number(cat.order) : idx + 1, updatedAt: now }
      });
    });
    subcategories.forEach((sub, idx) => {
      if (!sub || !sub.id) return;
      ops.push({
        ref: db.collection('subcategories').doc(sub.id),
        data: { ...sub, order: Number.isFinite(Number(sub.order)) ? Number(sub.order) : idx + 1, updatedAt: now }
      });
    });
    products.forEach((prod) => {
      if (!prod || !prod.sku) return;
      ops.push({
        ref: db.collection('products').doc(prod.sku),
        data: { ...prod, active: prod.active !== false, updatedAt: now }
      });
    });
    soaps.forEach((soap) => {
      const sku = soap && (soap.sku || soap.id);
      if (!sku) return;
      ops.push({
        ref: db.collection('soaps').doc(sku),
        data: { ...soap, sku, id: soap.id || sku, updatedAt: now }
      });
    });

    for (let i = 0; i < ops.length; i += 400) {
      const batch = db.batch();
      ops.slice(i, i + 400).forEach(op => batch.set(op.ref, op.data, { merge: true }));
      await batch.commit();
    }
    return { categories: categories.length, subcategories: subcategories.length, products: products.length, soaps: soaps.length };
  }

  async function updateAdminProfile(updates) {
    const user = await requireVerifiedAdmin();
    const allowed = {
      fullName: String(updates.fullName || '').trim(),
      phone: String(updates.phone || '').trim(),
      updatedAt: new Date().toISOString()
    };
    if (updates.photoURL !== undefined) {
      allowed.photoURL = String(updates.photoURL || '').trim();
    }
    const docRef = db.collection('users').doc(user.uid);
    const snap = await docRef.get();
    if (!snap.exists) {
      const payload = {
        uid: user.uid,
        fullName: allowed.fullName || user.displayName || 'Admin',
        email: String(user.email || '').trim().toLowerCase(),
        phone: allowed.phone || '+910000000000',
        ...(allowed.photoURL !== undefined ? { photoURL: allowed.photoURL } : {}),
        createdAt: user.metadata?.creationTime
          ? new Date(user.metadata.creationTime).toISOString()
          : new Date().toISOString(),
        updatedAt: allowed.updatedAt
      };
      await docRef.set(payload);
    } else {
      await docRef.update(allowed);
    }
    if (typeof user.updateProfile === 'function') {
      const authUpdates = {};
      if (allowed.fullName) authUpdates.displayName = allowed.fullName;
      if (allowed.photoURL !== undefined) authUpdates.photoURL = allowed.photoURL || null;
      if (Object.keys(authUpdates).length > 0) await user.updateProfile(authUpdates);
    }
    const fresh = await docRef.get();
    return fresh.data();
  }

  async function uploadAdminAvatar(file) {
    const user = await requireVerifiedAdmin();
    if (!storage) {
      throw new Error('Firebase Storage is not loaded. Enable Storage in Firebase Console.');
    }
    if (!file) throw new Error('No image file selected.');
    const allowed = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif'];
    if (!allowed.includes(file.type)) {
      throw new Error('Invalid image type. Please upload JPG, PNG, WebP, or GIF.');
    }
    if (file.size > 5 * 1024 * 1024) {
      throw new Error('Image is too large. Maximum allowed size is 5 MB.');
    }
    const ext = (file.name.split('.').pop() || 'jpg').toLowerCase().replace(/[^a-z0-9]/g, '');
    const storagePath = `admin-profiles/${user.uid}/avatar-${Date.now()}.${ext}`;
    const ref = storage.ref(storagePath);
    const snap = await ref.put(file, { contentType: file.type });
    const url = await snap.ref.getDownloadURL();
    return { url, path: storagePath };
  }

  async function changeAdminPassword(currentPassword, newPassword) {
    const user = await requireVerifiedAdmin();
    if (!currentPassword) throw new Error('Please enter your current password.');
    if (!newPassword || newPassword.length < 6) {
      throw new Error('New password must be at least 6 characters long.');
    }
    const cred = firebase.auth.EmailAuthProvider.credential(user.email, currentPassword);
    await user.reauthenticateWithCredential(cred);
    await user.updatePassword(newPassword);
    return true;
  }

  // ── 7. Firebase Storage Image Upload / Delete ───────────────────
  async function uploadProductImage(file, skuOrSlug = 'product') {
    await requireVerifiedAdmin();
    if (!storage) {
      throw new Error('Firebase Storage is not loaded. Enable Storage in Firebase Console and include firebase-storage-compat.js.');
    }
    if (!file) throw new Error('No image file selected.');
    const allowed = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif'];
    if (!allowed.includes(file.type)) {
      throw new Error('Invalid image type. Please upload JPG, PNG, WebP, or GIF.');
    }
    const maxBytes = 5 * 1024 * 1024;
    if (file.size > maxBytes) {
      throw new Error('Image is too large. Maximum allowed size is 5 MB.');
    }
    const ext = (file.name.split('.').pop() || 'jpg').toLowerCase().replace(/[^a-z0-9]/g, '');
    const safeSlug = String(skuOrSlug).toLowerCase().replace(/[^a-z0-9_-]+/g, '-');
    const storagePath = `products/${safeSlug}-${Date.now()}.${ext}`;
    const ref = storage.ref(storagePath);
    const snap = await ref.put(file, { contentType: file.type });
    const url = await snap.ref.getDownloadURL();
    return { url, path: storagePath };
  }

  async function deleteStorageImage(urlOrPath) {
    await requireVerifiedAdmin();
    if (!storage || !urlOrPath) return false;
    try {
      const ref = urlOrPath.startsWith('http')
        ? storage.refFromURL(urlOrPath)
        : storage.ref(urlOrPath);
      await ref.delete();
      return true;
    } catch (err) {
      console.warn('[Firebase] Could not delete image from Storage:', err);
      return false;
    }
  }

  // Expose to window
  window.FirebaseDB = {
    init: initFirebase,
    ensureReady: ensureReady,
    isConfigured: () => isConfigured,
    hasStorage: () => Boolean(storage),
    getDiagnostics: () => ({ ...configDiagnostics }),
    getAuth: () => auth,
    getDb: () => db,
    getStorage: () => storage,
    saveUserProfile: saveUserProfile,
    getUserProfile: getUserProfile,
    updateUserProfile: updateUserProfile,
    saveOrder: saveOrderToFirestore,
    updateOrderStatus: updateOrderStatus,
    getUserOrders: getUserOrders,
    listenToUserOrders: listenToUserOrders,
    saveInquiry: saveInquiryToFirestore,
    listenToOrders: listenToOrders,
    listenToInquiries: listenToInquiries,
    listenToUsers: listenToUsers,
    getWebsiteSettings: getWebsiteSettings,
    saveWebsiteSettings: saveWebsiteSettings,
    fetchCatalog: fetchCatalog,
    listenToCatalog: listenToCatalog,
    listenToSoaps: listenToSoaps,
    saveCategory: saveCategoryToFirestore,
    deleteCategory: deleteCategoryFromFirestore,
    saveSubcategory: saveSubcategoryToFirestore,
    deleteSubcategory: deleteSubcategoryFromFirestore,
    saveProduct: saveProductToFirestore,
    deleteProduct: deleteProductFromFirestore,
    saveSoap: saveSoapToFirestore,
    deleteSoap: deleteSoapFromFirestore,
    saveBlog: saveBlogToFirestore,
    deleteBlog: deleteBlogFromFirestore,
    migrateCatalog: migrateCatalogToFirestore,
    updateAdminProfile: updateAdminProfile,
    uploadAdminAvatar: uploadAdminAvatar,
    changeAdminPassword: changeAdminPassword,
    uploadProductImage: uploadProductImage,
    deleteStorageImage: deleteStorageImage
  };

  // Start initialization immediately
  ensureReady();
})();
