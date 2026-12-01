/**
 * cart.js - Huafeng Tout à 1000 FCFA
 * Logique pure du panier : ajout, suppression, modification de quantité,
 * totaux et persistance multi-canaux avec horodatage (localStorage, sessionStorage, window.name).
 * Compatible Node.js et navigateurs (http:// ou file://).
 */

(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.HuafengCart = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var STORAGE_KEY = 'huafeng_cart_v1';
  var PRICE_PER_ITEM = 1000;
  var inMemoryFallback = [];

  function cloneCart(cart) {
    if (!Array.isArray(cart)) return [];
    return cart.map(function (item) {
      return {
        productId: String(item.productId),
        quantity: parseInt(item.quantity, 10) || 0
      };
    });
  }

  function productExists(productId, productsData) {
    if (!productsData) return true;
    var list = Array.isArray(productsData)
      ? productsData
      : (typeof productsData.getAllProducts === 'function' ? productsData.getAllProducts() : []);
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === productId) return true;
    }
    return false;
  }

  function getItemQuantity(cart, productId) {
    if (!Array.isArray(cart) || !productId) return 0;
    var targetId = String(productId);
    for (var i = 0; i < cart.length; i++) {
      if (cart[i] && String(cart[i].productId) === targetId) {
        var q = parseInt(cart[i].quantity, 10);
        return isNaN(q) || q < 0 ? 0 : q;
      }
    }
    return 0;
  }

  function addItem(cart, productId, quantity, productsData) {
    var list = cloneCart(cart);
    var qty = parseInt(quantity !== undefined ? quantity : 1, 10);
    if (isNaN(qty) || qty <= 0 || !productId) {
      return list;
    }
    var targetId = String(productId);

    if (productsData && !productExists(targetId, productsData)) {
      return list;
    }

    var found = false;
    for (var i = 0; i < list.length; i++) {
      if (list[i].productId === targetId) {
        list[i].quantity += qty;
        found = true;
        break;
      }
    }

    if (!found) {
      list.push({
        productId: targetId,
        quantity: qty
      });
    }

    return list;
  }

  function removeItem(cart, productId) {
    if (!Array.isArray(cart) || !productId) return [];
    var targetId = String(productId);
    return cart.filter(function (item) {
      return item && String(item.productId) !== targetId;
    });
  }

  function updateQuantity(cart, productId, newQty) {
    if (!Array.isArray(cart) || !productId) return [];
    var qty = parseInt(newQty, 10);
    var targetId = String(productId);

    if (isNaN(qty) || qty <= 0) {
      return removeItem(cart, targetId);
    }

    var list = cloneCart(cart);
    var found = false;
    for (var i = 0; i < list.length; i++) {
      if (list[i].productId === targetId) {
        list[i].quantity = qty;
        found = true;
        break;
      }
    }

    if (!found) {
      list.push({ productId: targetId, quantity: qty });
    }

    return list;
  }

  function getTotalCount(cart) {
    if (!Array.isArray(cart)) return 0;
    return cart.reduce(function (sum, item) {
      if (!item) return sum;
      var q = parseInt(item.quantity, 10);
      return sum + (isNaN(q) || q < 0 ? 0 : q);
    }, 0);
  }

  function getTotalPrice(cart, productsData) {
    if (!Array.isArray(cart)) return 0;
    return cart.reduce(function (sum, item) {
      if (!item) return sum;
      var q = parseInt(item.quantity, 10);
      if (isNaN(q) || q <= 0) return sum;

      var unitPrice = PRICE_PER_ITEM;
      if (productsData) {
        var p = typeof productsData.getProductById === 'function'
          ? productsData.getProductById(item.productId)
          : null;
        if (p && typeof p.prix === 'number') {
          unitPrice = p.prix;
        }
      }
      return sum + (q * unitPrice);
    }, 0);
  }

  function clearCart() {
    return [];
  }

  function formatPrice(amount) {
    var val = parseInt(amount, 10);
    if (isNaN(val) || val < 0) val = 0;
    var str = val.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    return str + ' FCFA';
  }

  function sanitizeArray(arr, productsData) {
    if (!Array.isArray(arr)) return [];
    var sanitized = [];
    for (var i = 0; i < arr.length; i++) {
      var it = arr[i];
      if (it && typeof it === 'object' && it.productId) {
        var pid = String(it.productId);
        var q = parseInt(it.quantity, 10);
        if (!isNaN(q) && q > 0) {
          if (!productsData || productExists(pid, productsData)) {
            sanitized.push({
              productId: pid,
              quantity: q
            });
          }
        }
      }
    }
    return sanitized;
  }

  function parsePayload(raw, productsData) {
    if (!raw || typeof raw !== 'string') return null;
    try {
      var parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return {
          ts: 0,
          items: sanitizeArray(parsed, productsData)
        };
      }
      if (parsed && typeof parsed === 'object' && Array.isArray(parsed.items)) {
        return {
          ts: Number(parsed.ts) || 0,
          items: sanitizeArray(parsed.items, productsData)
        };
      }
      return { ts: 0, items: [] };
    } catch (e) {
      return null;
    }
  }

  function loadCart(key, storageEngine, productsData) {
    var storageKey = key || STORAGE_KEY;

    if (storageEngine) {
      try {
        var rawCustom = storageEngine.getItem(storageKey);
        if (!rawCustom) return [];
        var customPayload = parsePayload(rawCustom, productsData);
        return customPayload ? customPayload.items : [];
      } catch (e) {
        return [];
      }
    }

    var candidates = [];

    // 1. localStorage
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        var lsPayload = parsePayload(window.localStorage.getItem(storageKey), productsData);
        if (lsPayload) candidates.push(lsPayload);
      }
    } catch (e1) {}

    // 2. sessionStorage
    try {
      if (typeof window !== 'undefined' && window.sessionStorage) {
        var ssPayload = parsePayload(window.sessionStorage.getItem(storageKey), productsData);
        if (ssPayload) candidates.push(ssPayload);
      }
    } catch (e2) {}

    // 3. window.name (partagé entre pages locales en file://)
    try {
      if (typeof window !== 'undefined' && window.name && window.name.indexOf('HF_CART:') === 0) {
        var wnPayload = parsePayload(window.name.substring(8), productsData);
        if (wnPayload) candidates.push(wnPayload);
      }
    } catch (e3) {}

    if (candidates.length === 0) {
      return inMemoryFallback.slice();
    }

    // Choisir le candidat le plus récent (et à timestamp égal, celui qui a des articles)
    var best = candidates[0];
    for (var i = 1; i < candidates.length; i++) {
      var c = candidates[i];
      if (c.ts > best.ts || (c.ts === best.ts && c.items.length > best.items.length)) {
        best = c;
      }
    }

    inMemoryFallback = best.items.slice();
    return best.items;
  }

  function saveCart(cart, key, storageEngine) {
    var storageKey = key || STORAGE_KEY;
    var sanitized = Array.isArray(cart) ? cart.map(function (it) {
      return {
        productId: String(it.productId),
        quantity: Math.max(1, parseInt(it.quantity, 10) || 1)
      };
    }) : [];

    inMemoryFallback = sanitized.slice();

    if (storageEngine) {
      try {
        storageEngine.setItem(storageKey, JSON.stringify(sanitized));
        return true;
      } catch (e) {
        return false;
      }
    }

    var envelope = JSON.stringify({
      ts: Date.now(),
      items: sanitized
    });

    var savedAny = false;

    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.setItem(storageKey, envelope);
        savedAny = true;
      }
    } catch (e1) {}

    try {
      if (typeof window !== 'undefined' && window.sessionStorage) {
        window.sessionStorage.setItem(storageKey, envelope);
        savedAny = true;
      }
    } catch (e2) {}

    try {
      if (typeof window !== 'undefined') {
        window.name = 'HF_CART:' + envelope;
        savedAny = true;
      }
    } catch (e3) {}

    return savedAny || true;
  }

  return {
    STORAGE_KEY: STORAGE_KEY,
    PRICE_PER_ITEM: PRICE_PER_ITEM,
    addItem: addItem,
    removeItem: removeItem,
    updateQuantity: updateQuantity,
    getItemQuantity: getItemQuantity,
    getTotalCount: getTotalCount,
    getTotalPrice: getTotalPrice,
    clearCart: clearCart,
    formatPrice: formatPrice,
    loadCart: loadCart,
    saveCart: saveCart
  };
});
