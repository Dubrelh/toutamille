/**
 * data.js - Huafeng Tout à 1000 FCFA
 * Données réelles des rayons et des produits (strictement 1 000 FCFA)
 * Compatible Navigateur standard (sans module ES) et Node.js (CommonJS)
 */

(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.HuafengData = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var RAYONS = [
    {
      id: 'cuisine',
      nom: 'Cuisine & Art de la table',
      description: 'Casseroles inox, ustensiles silicone, boîtes en verre et accessoires de table durables.',
      image: 'assets/rayon-cuisine.webp'
    },
    {
      id: 'maison',
      nom: 'Maison & Décoration',
      description: 'Vases céramiques, luminaires tactiles et diffuseurs d\'ambiance minimalistes.',
      image: 'assets/rayon-maison.webp'
    },
    {
      id: 'electronique',
      nom: 'Petit Électronique & Accessoires',
      description: 'Câbles de charge rapide blindés, écouteurs ergonomiques et connectique essentielle.',
      image: 'assets/rayon-electronique.webp'
    },
    {
      id: 'beaute',
      nom: 'Beauté, Soins & Hygiène',
      description: 'Flacons doseurs, miroirs éclairés LED et organisateurs cosmétiques pratiques.',
      image: 'assets/rayon-beaute.webp'
    }
  ];

  var PRODUCTS = [
    // --- Rayon Cuisine ---
    {
      id: 'casserole-inox-16',
      nom: 'Casserole inox fond induction 16cm',
      rayon: 'cuisine',
      prix: 1000,
      image: 'assets/prod-casserole-inox.webp',
      nouveau: false
    },
    {
      id: 'spatules-silicone-3',
      nom: 'Lot de 3 spatules silicone anti-rayure',
      rayon: 'cuisine',
      prix: 1000,
      image: 'assets/prod-spatules-silicone.webp',
      nouveau: true
    },
    {
      id: 'boite-verre-800',
      nom: 'Boîte hermétique en verre borosilicate 800ml',
      rayon: 'cuisine',
      prix: 1000,
      image: 'assets/prod-boite-verre.webp',
      nouveau: false
    },
    {
      id: 'poele-antiadhesive-20',
      nom: 'Poêle antiadhésive compacte 20cm',
      rayon: 'cuisine',
      prix: 1000,
      image: 'assets/prod-poele-20cm.webp',
      nouveau: true
    },
    {
      id: 'couteau-chef-etui',
      nom: 'Couteau de chef avec étui de sécurité',
      rayon: 'cuisine',
      prix: 1000,
      image: 'assets/prod-couteau-chef.webp',
      nouveau: false
    },
    {
      id: 'verres-eau-4',
      nom: 'Set de 4 verres à eau striés',
      rayon: 'cuisine',
      prix: 1000,
      image: 'assets/prod-verres-eau.webp',
      nouveau: true
    },
    {
      id: 'marmite-vapeur-inox',
      nom: 'Marmite vapeur compacte inox',
      rayon: 'cuisine',
      prix: 1000,
      image: 'assets/prod-marmite-vapeur.webp',
      nouveau: true
    },
    {
      id: 'boite-lunch-double',
      nom: 'Boîte à lunch isotherme double compartiment',
      rayon: 'cuisine',
      prix: 1000,
      image: 'assets/prod-boite-lunch.webp',
      nouveau: true
    },
    {
      id: 'bouteille-isotherme-500',
      nom: 'Bouteille isotherme inox 500ml',
      rayon: 'cuisine',
      prix: 1000,
      image: 'assets/prod-bouteille-isotherme.webp',
      nouveau: true
    },

    // --- Rayon Maison ---
    {
      id: 'vase-soliflore-rose',
      nom: 'Vase soliflore céramique matte',
      rayon: 'maison',
      prix: 1000,
      image: 'assets/prod-vase-soliflore.webp',
      nouveau: false
    },
    {
      id: 'lampe-chevet-tactile',
      nom: 'Lampe de chevet LED tactile bois',
      rayon: 'maison',
      prix: 1000,
      image: 'assets/prod-lampe-bois.webp',
      nouveau: true
    },
    {
      id: 'diffuseur-huiles-min',
      nom: 'Diffuseur d\'huiles essentielles minimaliste',
      rayon: 'maison',
      prix: 1000,
      image: 'assets/prod-diffuseur-huiles.webp',
      nouveau: true
    },

    // --- Rayon Électronique ---
    {
      id: 'ecouteurs-filaires-ergo',
      nom: 'Écouteurs filaires ergonomiques',
      rayon: 'electronique',
      prix: 1000,
      image: 'assets/prod-ecouteurs-filaires.webp',
      nouveau: false
    },
    {
      id: 'cable-charge-65w',
      nom: 'Câble charge rapide 65W blindé nylon',
      rayon: 'electronique',
      prix: 1000,
      image: 'assets/prod-cable-65w.webp',
      nouveau: true
    },

    // --- Rayon Beauté ---
    {
      id: 'distributeur-pompe-300',
      nom: 'Distributeur cosmétique pompe 300ml',
      rayon: 'beaute',
      prix: 1000,
      image: 'assets/prod-distributeur-pompe.webp',
      nouveau: false
    },
    {
      id: 'miroir-cosmetique-led',
      nom: 'Miroir cosmétique éclairé LED',
      rayon: 'beaute',
      prix: 1000,
      image: 'assets/prod-miroir-led.webp',
      nouveau: true
    },
    {
      id: 'rangement-maquillage-rotatif',
      nom: 'Rangement maquillage acrylique rotatif',
      rayon: 'beaute',
      prix: 1000,
      image: 'assets/prod-rangement-maquillage.webp',
      nouveau: true
    }
  ];

  /**
   * Normalisation de texte insensible à la casse et aux accents
   */
  function normalizeText(text) {
    if (!text || typeof text !== 'string') return '';
    return text
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .trim();
  }

  function getAllProducts() {
    return PRODUCTS.slice();
  }

  function getRayons() {
    return RAYONS.slice();
  }

  function getRayonById(id) {
    if (!id) return null;
    var norm = String(id).toLowerCase().trim();
    for (var i = 0; i < RAYONS.length; i++) {
      if (RAYONS[i].id === norm) return RAYONS[i];
    }
    return null;
  }

  function getProductById(id) {
    if (!id) return null;
    for (var i = 0; i < PRODUCTS.length; i++) {
      if (PRODUCTS[i].id === id) return PRODUCTS[i];
    }
    return null;
  }

  function getProductsByRayon(rayonId) {
    if (!rayonId) return [];
    var norm = String(rayonId).toLowerCase().trim();
    return PRODUCTS.filter(function (p) {
      return p.rayon === norm;
    });
  }

  function getNewProducts() {
    return PRODUCTS.filter(function (p) {
      return p.nouveau === true;
    });
  }

  function getRayonCount(rayonId) {
    return getProductsByRayon(rayonId).length;
  }

  function getNewCount() {
    return getNewProducts().length;
  }

  /**
   * Filtrage combiné : rayon, texte de recherche (insensible accents/casse), nouveautés
   */
  function filterProducts(criteria) {
    criteria = criteria || {};
    var rayon = criteria.rayon ? String(criteria.rayon).toLowerCase().trim() : '';
    var search = criteria.search ? normalizeText(criteria.search) : '';
    var onlyNew = Boolean(criteria.onlyNew);

    return PRODUCTS.filter(function (p) {
      if (rayon && p.rayon !== rayon) {
        return false;
      }
      if (onlyNew && !p.nouveau) {
        return false;
      }
      if (search) {
        var nomNorm = normalizeText(p.nom);
        var rayonNorm = normalizeText(p.rayon);
        if (nomNorm.indexOf(search) === -1 && rayonNorm.indexOf(search) === -1) {
          return false;
        }
      }
      return true;
    });
  }

  return {
    RAYONS: RAYONS,
    PRODUCTS: PRODUCTS,
    normalizeText: normalizeText,
    getAllProducts: getAllProducts,
    getRayons: getRayons,
    getRayonById: getRayonById,
    getProductById: getProductById,
    getProductsByRayon: getProductsByRayon,
    getNewProducts: getNewProducts,
    getRayonCount: getRayonCount,
    getNewCount: getNewCount,
    filterProducts: filterProducts
  };
});
