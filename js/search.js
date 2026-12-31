/* ============================================================
   KHUSHI MEHNDI STUDIO — Unified Reusable Search Engine
   Single shared search module for:
     - Home Page (scope="all"): Mehndi Products + Soaps
     - Mehndi Product Page (scope="mehndi"): Mehndi Products ONLY
     - Soap Page (scope="soap"): Soaps ONLY
     - Header Search Overlay (global)
   Reads live from window.MehndiDB (supports Admin Panel edits).
   ============================================================ */

(function () {
  'use strict';

  const NO_RESULTS_MSG = 'No products found. Please try another search.';

  function normalizeText(value) {
    return String(value ?? '')
      .toLowerCase()
      .replace(/litres?/g, 'liter')
      .replace(/\bgrams?\b/g, 'gm')
      .replace(/(\d+)\s*g\b/g, '$1 gm')
      .replace(/(\d+)\s*gm\b/g, '$1 gm')
      .replace(/(\d+)\s*kg\b/g, '$1 kg')
      .replace(/(\d+)\s*kilos?\b/g, '$1 kg')
      .replace(/(\d+)\s*ml\b/g, '$1 ml')
      .replace(/(\d+)\s*l\b/g, '$1 liter')
      .replace(/(\d+)\s*liter(s)?\b/g, '$1 liter')
      .replace(/\bpieces?\b|\bpc\b/g, 'pcs')
      .replace(/[^\w\s₹.,()&/-]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function compactText(value) {
    return normalizeText(value).replace(/\s+/g, '');
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getMehndiProducts() {
    if (window.MehndiDB && typeof window.MehndiDB.getAllVariations === 'function') {
      return window.MehndiDB.getAllVariations(false);
    }
    return (window.DEFAULT_VARIATIONS || []).filter(p => p.active !== false);
  }

  function getSoapProducts() {
    if (window.MehndiDB && typeof window.MehndiDB.getSoaps === 'function') {
      const list = window.MehndiDB.getSoaps();
      if (Array.isArray(list) && list.length > 0) return list;
    }
    return window.DEFAULT_SOAPS || [];
  }

  function buildSearchHaystack(item, isSoap) {
    const parts = [
      item.name,
      item.categoryName,
      item.categoryId,
      item.subCategory,
      item.variation,
      item.sku,
      item.badge,
      item.description,
      item.unit,
      isSoap ? 'soap handmade soap natural soap' : 'mehndi product'
    ];
    if (Array.isArray(item.benefits)) parts.push(item.benefits.join(' '));
    if (Array.isArray(item.variants)) {
      parts.push(item.variants.map(v => v.name || '').join(' '));
    }
    const raw = parts.filter(Boolean).join(' ');
    return {
      norm: normalizeText(raw),
      compact: compactText(raw)
    };
  }

  function matchesQuery(item, rawQuery, isSoap) {
    const normQuery = normalizeText(rawQuery);
    if (!normQuery) return true;

    const hay = buildSearchHaystack(item, isSoap);
    const compactQuery = normQuery.replace(/\s+/g, '');

    // Direct phrase or compact match (handles "100ml" vs "100 ml", "1kg" vs "1 kg")
    if (hay.norm.includes(normQuery) || hay.compact.includes(compactQuery)) {
      return true;
    }

    // Tokenized AND match (every search word must appear somewhere in product data)
    const tokens = normQuery.split(' ').filter(Boolean);
    return tokens.every(tok => hay.norm.includes(tok) || hay.compact.includes(tok));
  }

  function search(rawQuery, scope = 'all') {
    const q = normalizeText(rawQuery);
    const results = [];

    if (scope === 'all' || scope === 'mehndi') {
      getMehndiProducts().forEach(p => {
        if (!q || matchesQuery(p, q, false)) {
          results.push({ ...p, _isSoap: false });
        }
      });
    }

    if (scope === 'all' || scope === 'soap') {
      getSoapProducts().forEach(s => {
        if (!q || matchesQuery(s, q, true)) {
          results.push({
            ...s,
            categoryId: s.categoryId || 'soap',
            categoryName: s.categoryName || 'Handmade Soap',
            _isSoap: true
          });
        }
      });
    }

    return results;
  }

  function formatPriceLabel(item) {
    if (item.priceDisplay) return item.priceDisplay;
    if (item.priceUnavailable || item.price === null || item.price === undefined) {
      return 'Price not mentioned';
    }
    return `₹${Number(item.price).toLocaleString()}`;
  }

  function renderHomeSearchResults(query, container) {
    if (!container) return;
    const trimmed = String(query || '').trim();
    if (!trimmed) {
      container.style.display = 'none';
      container.innerHTML = '';
      return;
    }

    const found = search(trimmed, 'all');
    container.style.display = 'block';

    if (found.length === 0) {
      container.innerHTML = `
        <div class="kms-search-empty">
          <div style="font-size:2.2rem;margin-bottom:0.5rem;">🔍</div>
          <p>${NO_RESULTS_MSG}</p>
        </div>
      `;
      return;
    }

    const cardsHtml = found.map(item => {
      const isSoap = Boolean(item._isSoap);
      const fallback = isSoap ? 'images/soap-placeholder.svg' : 'images/mehndi-placeholder.svg';
      const img = item.img || (Array.isArray(item.imgs) && item.imgs[0]) || fallback;
      const priceLabel = formatPriceLabel(item);
      const sku = escapeHtml(item.sku || item.id);
      const clickHandler = isSoap
        ? `window.location.href='soap.html#${encodeURIComponent(item.id || item.sku)}'`
        : `if(typeof openProductModal==='function'){openProductModal('${sku}');}else{window.location.href='mehndiproduct.html?cat=${encodeURIComponent(item.categoryId || 'all')}';}`;

      return `
        <div class="kms-search-card" onclick="${clickHandler}" role="button" tabindex="0">
          <div class="kms-search-card-img">
            <img src="${escapeHtml(img)}" alt="${escapeHtml(item.name)}" loading="lazy" onerror="this.onerror=null;this.src='${fallback}';">
            <span class="kms-search-type-badge ${isSoap ? 'is-soap' : ''}">${isSoap ? '🧼 Soap' : '🌿 Mehndi'}</span>
            ${item.stock === 'out-of-stock' ? `<span class="badge" style="position:absolute;top:8px;right:8px;background:#7f1d1d;color:#fff;font-size:0.65rem;">OUT OF STOCK</span>` : ''}
          </div>
          <div class="kms-search-card-body">
            <div class="kms-search-card-cat">${escapeHtml(item.categoryName || (isSoap ? 'Handmade Soap' : 'Mehndi Product'))}</div>
            <div class="kms-search-card-name">${escapeHtml(item.name)}</div>
            <div class="kms-search-card-price">${escapeHtml(priceLabel)}${item.stock === 'out-of-stock' ? ' <span style="color:#dc2626;font-size:0.72rem;font-weight:700;">• Out of Stock</span>' : ''}</div>
          </div>
        </div>
      `;
    }).join('');

    container.innerHTML = `
      <div class="kms-search-results-head">
        <span>Showing <strong>${found.length}</strong> result${found.length !== 1 ? 's' : ''} for "<em>${escapeHtml(trimmed)}</em>"</span>
      </div>
      <div class="kms-search-results-grid">${cardsHtml}</div>
    `;
  }

  function applySearchForBar(bar, query) {
    const scope = bar.dataset.scope || 'all';
    const trimmed = String(query || '').trim();
    const clearBtn = bar.querySelector('.kms-search-clear');
    if (clearBtn) {
      clearBtn.style.visibility = trimmed ? 'visible' : 'hidden';
    }

    if (scope === 'mehndi') {
      if (typeof window.shopState !== 'undefined') {
        window.shopState.search = trimmed;
      }
      if (typeof window.renderShopGrid === 'function') {
        window.renderShopGrid();
      }
      return;
    }

    if (scope === 'soap') {
      window.soapSearchQuery = trimmed;
      if (typeof window.renderSoapGrid === 'function') {
        window.renderSoapGrid();
      }
      return;
    }

    // Home page ("all")
    const targetId = bar.dataset.resultsId || 'homeSearchResults';
    renderHomeSearchResults(trimmed, document.getElementById(targetId));
  }

  function clearSearchBar(inputId) {
    const input = document.getElementById(inputId);
    if (!input) return;
    input.value = '';
    const bar = input.closest('[data-kms-search]');
    if (bar) applySearchForBar(bar, '');
    input.focus();
  }

  function bindSearchBars() {
    document.querySelectorAll('[data-kms-search]').forEach(bar => {
      if (bar.dataset.bound === 'true') return;
      bar.dataset.bound = 'true';

      const input = bar.querySelector('.kms-search-input');
      const clearBtn = bar.querySelector('.kms-search-clear');
      if (!input) return;

      if (clearBtn) {
        clearBtn.style.visibility = input.value.trim() ? 'visible' : 'hidden';
        clearBtn.addEventListener('click', () => {
          input.value = '';
          applySearchForBar(bar, '');
          input.focus();
        });
      }

      input.addEventListener('input', () => {
        applySearchForBar(bar, input.value);
      });

      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          applySearchForBar(bar, input.value);
        } else if (e.key === 'Escape') {
          input.value = '';
          applySearchForBar(bar, '');
        }
      });
    });
  }

  function initHeaderOverlay() {
    const input = document.getElementById('searchInput');
    const results = document.getElementById('searchResults');
    if (!input || !results || input.dataset.kmsBound === 'true') return;
    input.dataset.kmsBound = 'true';

    const page = (location.pathname || '').split('/').pop().toLowerCase();
    const scope = page === 'soap.html' ? 'soap' : (page === 'mehndiproduct.html' ? 'mehndi' : 'all');

    const runOverlaySearch = () => {
      const q = input.value.trim();
      if (!q) { results.innerHTML = ''; return; }
      const found = search(q, scope).slice(0, 10);
      if (found.length === 0) {
        results.innerHTML = `<p style="padding:1rem;color:var(--text-light);text-align:center">${NO_RESULTS_MSG}</p>`;
        return;
      }
      results.innerHTML = found.map(item => {
        const isSoap = Boolean(item._isSoap);
        const fallback = isSoap ? 'images/soap-placeholder.svg' : 'images/mehndi-placeholder.svg';
        const img = item.img || fallback;
        const onClick = isSoap
          ? `closeSearch();window.location.href='soap.html#${encodeURIComponent(item.id || item.sku)}'`
          : `if(typeof openProductModal==='function'){openProductModal('${escapeHtml(item.sku)}');closeSearch();}else{window.location.href='mehndiproduct.html?cat=${encodeURIComponent(item.categoryId || 'all')}';}`;
        return `
          <div class="search-result-item" onclick="${onClick}">
            <img class="search-result-img" src="${escapeHtml(img)}" alt="${escapeHtml(item.name)}" onerror="this.onerror=null;this.src='${fallback}';">
            <div>
              <div class="search-result-name">${escapeHtml(item.name)}${item.stock === 'out-of-stock' ? ' <span class="badge" style="background:#7f1d1d;color:#fff;font-size:0.62rem;margin-left:0.35rem;">OUT OF STOCK</span>' : ''}</div>
              <div class="search-result-price">${escapeHtml(formatPriceLabel(item))}</div>
            </div>
          </div>
        `;
      }).join('');
    };

    input.addEventListener('input', runOverlaySearch);
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        runOverlaySearch();
      }
    });
  }

  function refreshActiveSearches() {
    document.querySelectorAll('[data-kms-search]').forEach(bar => {
      const input = bar.querySelector('.kms-search-input');
      if (input && input.value.trim()) {
        applySearchForBar(bar, input.value);
      }
    });
  }

  window.KhushiSearch = {
    NO_RESULTS_MSG,
    normalizeText,
    matchesQuery,
    search,
    bindSearchBars,
    clearSearchBar,
    refreshActiveSearches,
    initHeaderOverlay
  };

  function initAll() {
    bindSearchBars();
    initHeaderOverlay();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAll);
  } else {
    initAll();
  }

  // Re-run active search whenever Admin/Firestore updates products or soaps
  window.addEventListener('mehndi_db_updated', refreshActiveSearches);
  window.addEventListener('mehndi_soaps_updated', refreshActiveSearches);
})();
