/**
 * tests/cart.test.js - Tests unitaires Node.js
 * Exécutable via la commande : node --test
 */

const { test, describe } = require('node:test');
const assert = require('node:assert/strict');

const HuafengData = require('../js/data.js');
const HuafengCart = require('../js/cart.js');

// Mock simple de localStorage en mémoire
function createMockStorage(initialData) {
  const store = new Map();
  if (initialData) {
    for (const [k, v] of Object.entries(initialData)) {
      store.set(k, String(v));
    }
  }
  return {
    getItem: (key) => (store.has(key) ? store.get(key) : null),
    setItem: (key, value) => {
      store.set(key, String(value));
    },
    removeItem: (key) => {
      store.delete(key);
    },
    clear: () => {
      store.clear();
    }
  };
}

describe('HuafengCart - Logique du panier', () => {
  test('Ajout d\'un produit valide dans un panier vide', () => {
    const initialCart = [];
    const updated = HuafengCart.addItem(initialCart, 'casserole-inox-16', 1, HuafengData);

    assert.equal(updated.length, 1);
    assert.equal(updated[0].productId, 'casserole-inox-16');
    assert.equal(updated[0].quantity, 1);
    assert.equal(HuafengCart.getTotalCount(updated), 1);
    assert.equal(HuafengCart.getTotalPrice(updated, HuafengData), 1000);
  });

  test('Ajout multiple du même produit cumule les quantités', () => {
    let cart = [];
    cart = HuafengCart.addItem(cart, 'casserole-inox-16', 2, HuafengData);
    cart = HuafengCart.addItem(cart, 'casserole-inox-16', 3, HuafengData);

    assert.equal(cart.length, 1);
    assert.equal(cart[0].quantity, 5);
    assert.equal(HuafengCart.getItemQuantity(cart, 'casserole-inox-16'), 5);
    assert.equal(HuafengCart.getTotalCount(cart), 5);
    assert.equal(HuafengCart.getTotalPrice(cart, HuafengData), 5000);
  });

  test('Ajout d\'une quantité nulle ou négative est rejeté', () => {
    const initialCart = [{ productId: 'casserole-inox-16', quantity: 2 }];

    const withZero = HuafengCart.addItem(initialCart, 'casserole-inox-16', 0, HuafengData);
    assert.equal(withZero[0].quantity, 2);

    const withNeg = HuafengCart.addItem(initialCart, 'casserole-inox-16', -3, HuafengData);
    assert.equal(withNeg[0].quantity, 2);

    const withInvalidStr = HuafengCart.addItem(initialCart, 'casserole-inox-16', 'abc', HuafengData);
    assert.equal(withInvalidStr[0].quantity, 2);
  });

  test('Tentative d\'ajout d\'un produit inconnu est ignorée', () => {
    const initialCart = [];
    const updated = HuafengCart.addItem(initialCart, 'produit-fantome-999', 1, HuafengData);

    assert.equal(updated.length, 0);
    assert.equal(HuafengCart.getTotalCount(updated), 0);
  });

  test('Mise à jour de la quantité', () => {
    let cart = [{ productId: 'casserole-inox-16', quantity: 2 }];

    cart = HuafengCart.updateQuantity(cart, 'casserole-inox-16', 7);
    assert.equal(HuafengCart.getItemQuantity(cart, 'casserole-inox-16'), 7);
    assert.equal(HuafengCart.getTotalCount(cart), 7);
    assert.equal(HuafengCart.getTotalPrice(cart, HuafengData), 7000);

    // Si la quantité passe à 0 ou négatif, l'article est retiré
    cart = HuafengCart.updateQuantity(cart, 'casserole-inox-16', 0);
    assert.equal(cart.length, 0);
    assert.equal(HuafengCart.getItemQuantity(cart, 'casserole-inox-16'), 0);
  });

  test('Suppression d\'un produit du panier', () => {
    let cart = [
      { productId: 'casserole-inox-16', quantity: 2 },
      { productId: 'cable-charge-65w', quantity: 1 }
    ];

    cart = HuafengCart.removeItem(cart, 'casserole-inox-16');
    assert.equal(cart.length, 1);
    assert.equal(cart[0].productId, 'cable-charge-65w');
    assert.equal(HuafengCart.getItemQuantity(cart, 'casserole-inox-16'), 0);
    assert.equal(HuafengCart.getTotalCount(cart), 1);
  });

  test('Vider entièrement le panier', () => {
    const cart = [
      { productId: 'casserole-inox-16', quantity: 2 },
      { productId: 'cable-charge-65w', quantity: 3 }
    ];

    const empty = HuafengCart.clearCart(cart);
    assert.deepEqual(empty, []);
    assert.equal(HuafengCart.getTotalCount(empty), 0);
    assert.equal(HuafengCart.getTotalPrice(empty, HuafengData), 0);
  });

  test('Formatage du prix en FCFA avec espace de milliers', () => {
    assert.equal(HuafengCart.formatPrice(1000), '1 000 FCFA');
    assert.equal(HuafengCart.formatPrice(25000), '25 000 FCFA');
    assert.equal(HuafengCart.formatPrice(0), '0 FCFA');
  });

  test('Gestion du stockage corrompu sans planter', () => {
    // 1. JSON invalide (syntax error)
    const brokenJsonStorage = createMockStorage({
      huafeng_cart_v1: '{ malformed json :: [}}'
    });
    const loadedBroken = HuafengCart.loadCart('huafeng_cart_v1', brokenJsonStorage, HuafengData);
    assert.deepEqual(loadedBroken, []);

    // 2. JSON valide mais pas un tableau
    const nonArrayStorage = createMockStorage({
      huafeng_cart_v1: JSON.stringify({ item: 'foo', quantity: 10 })
    });
    const loadedNonArray = HuafengCart.loadCart('huafeng_cart_v1', nonArrayStorage, HuafengData);
    assert.deepEqual(loadedNonArray, []);

    // 3. Tableau avec des entrées corrompues (quantités négatives, produits inexistants)
    const messyStorage = createMockStorage({
      huafeng_cart_v1: JSON.stringify([
        null,
        { productId: 'casserole-inox-16', quantity: -5 },
        { productId: 'produit-introuvable', quantity: 2 },
        { productId: 'cable-charge-65w', quantity: 3 }
      ])
    });
    const loadedCleaned = HuafengCart.loadCart('huafeng_cart_v1', messyStorage, HuafengData);
    assert.equal(loadedCleaned.length, 1);
    assert.equal(loadedCleaned[0].productId, 'cable-charge-65w');
    assert.equal(loadedCleaned[0].quantity, 3);
  });

  test('Sauvegarde et rechargement réussis via storage', () => {
    const storage = createMockStorage();
    const cart = [
      { productId: 'casserole-inox-16', quantity: 2 },
      { productId: 'lampe-chevet-tactile', quantity: 1 }
    ];

    const saved = HuafengCart.saveCart(cart, 'huafeng_cart_v1', storage);
    assert.equal(saved, true);

    const reloaded = HuafengCart.loadCart('huafeng_cart_v1', storage, HuafengData);
    assert.equal(reloaded.length, 2);
    assert.equal(reloaded[0].productId, 'casserole-inox-16');
    assert.equal(reloaded[0].quantity, 2);
    assert.equal(reloaded[1].productId, 'lampe-chevet-tactile');
    assert.equal(reloaded[1].quantity, 1);
  });
});

describe('HuafengData - Filtres et recherche de données', () => {
  test('Le catalogue de démonstration expose plusieurs rayons et un catalogue enrichi', () => {
    const rayons = HuafengData.getRayons();
    const products = HuafengData.getAllProducts();

    assert.ok(rayons.length > 4, 'Le catalogue doit proposer plus de quatre rayons');
    assert.ok(products.length > 17, 'Le catalogue doit proposer plus de dix-sept produits');
    rayons.forEach((rayon) => {
      assert.ok(HuafengData.getRayonCount(rayon.id) > 0, `Le rayon ${rayon.id} doit contenir au moins un article`);
      HuafengData.filterProducts({ rayon: rayon.id }).forEach((product) => {
        assert.equal(product.rayon, rayon.id);
      });
    });
  });

  test('Tous les produits sont au prix unique strict de 1 000 FCFA', () => {
    const all = HuafengData.getAllProducts();
    assert.ok(all.length >= 10, 'Il doit y avoir des produits réels répertoriés');
    all.forEach((p) => {
      assert.equal(p.prix, 1000, `Le produit ${p.id} doit coûter exactement 1000 FCFA`);
      assert.ok(p.id, 'Chaque produit a un id');
      assert.ok(p.nom, 'Chaque produit a un nom');
      assert.ok(p.rayon, 'Chaque produit a un rayon');
      assert.ok(p.image, 'Chaque produit a une image');
      assert.equal(typeof p.nouveau, 'boolean');
    });
  });

  test('Filtrage par rayon', () => {
    const cuisine = HuafengData.filterProducts({ rayon: 'cuisine' });
    assert.ok(cuisine.length > 0);
    cuisine.forEach((p) => assert.equal(p.rayon, 'cuisine'));

    const electronique = HuafengData.filterProducts({ rayon: 'electronique' });
    assert.ok(electronique.length > 0);
    electronique.forEach((p) => assert.equal(p.rayon, 'electronique'));
  });

  test('Filtrage des nouveautés / arrivages', () => {
    const news = HuafengData.filterProducts({ onlyNew: true });
    assert.ok(news.length > 0);
    news.forEach((p) => assert.equal(p.nouveau, true));
    assert.equal(news.length, HuafengData.getNewCount());
  });

  test('Recherche textuelle insensible aux majuscules et aux accents', () => {
    // Test accent : "poêle" vs "poele"
    const resAccent = HuafengData.filterProducts({ search: 'poele' });
    assert.ok(resAccent.some((p) => p.id === 'poele-antiadhesive-20'));

    const resWithAccent = HuafengData.filterProducts({ search: 'poêle' });
    assert.ok(resWithAccent.some((p) => p.id === 'poele-antiadhesive-20'));

    // Test majuscules : "ÉCOUTEUR" vs "ecouteurs"
    const resUpper = HuafengData.filterProducts({ search: 'ÉCOUTEURS' });
    assert.ok(resUpper.some((p) => p.id === 'ecouteurs-filaires-ergo'));

    const resLower = HuafengData.filterProducts({ search: 'ecouteurs' });
    assert.ok(resLower.some((p) => p.id === 'ecouteurs-filaires-ergo'));
  });

  test('Combinaison rayon + recherche', () => {
    const combined = HuafengData.filterProducts({
      rayon: 'cuisine',
      search: 'inox'
    });
    assert.ok(combined.length > 0);
    combined.forEach((p) => {
      assert.equal(p.rayon, 'cuisine');
      assert.ok(HuafengData.normalizeText(p.nom).includes('inox'));
    });
  });

  test('Recherche sans aucun résultat', () => {
    const empty = HuafengData.filterProducts({ search: 'produit-absolument-inexistant-xyz' });
    assert.deepEqual(empty, []);
  });
});
