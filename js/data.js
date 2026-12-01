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
    },
    {
      id: 'rangement',
      nom: 'Rangement & Organisation',
      description: 'Boîtes, organiseurs et accessoires pratiques pour garder la maison bien ordonnée.',
      image: 'assets/rayon-maison.webp'
    },
    {
      id: 'accessoires',
      nom: 'Accessoires du quotidien',
      description: 'Petits accessoires utiles pour la maison, les déplacements et les appareils mobiles.',
      image: 'assets/rayon-electronique.webp'
    }
  ];

  var PRODUCTS = [
    // --- Rayon Cuisine ---
    {
      id: 'casserole-inox-16',
      ref: 'HF-CUI-01',
      nom: 'Casserole inox fond induction 16cm',
      rayon: 'cuisine',
      prix: 1000,
      image: 'assets/prod-casserole-inox.webp',
      nouveau: false,
      phare: true,
      description: 'Casserole compacte en acier inoxydable 16 cm avec manche ergonomique, compatible tous feux dont induction.'
    },
    {
      id: 'spatules-silicone-3',
      ref: 'HF-CUI-02',
      nom: 'Lot de 3 spatules silicone anti-rayure',
      rayon: 'cuisine',
      prix: 1000,
      image: 'assets/prod-spatules-silicone.webp',
      nouveau: true,
      phare: false,
      description: 'Ensemble de 3 spatules souples en silicone résistant à la chaleur, idéal pour préserver vos poêles.'
    },
    {
      id: 'boite-verre-800',
      ref: 'HF-CUI-03',
      nom: 'Boîte hermétique en verre borosilicate 800ml',
      rayon: 'cuisine',
      prix: 1000,
      image: 'assets/prod-boite-verre.webp',
      nouveau: false,
      phare: true,
      description: 'Contenant alimentaire transparent en verre résistant avec couvercle à joint hermétique 800 ml.'
    },
    {
      id: 'poele-antiadhesive-20',
      ref: 'HF-CUI-04',
      nom: 'Poêle antiadhésive compacte 20cm',
      rayon: 'cuisine',
      prix: 1000,
      image: 'assets/prod-poele-20cm.webp',
      nouveau: true,
      phare: true,
      description: 'Poêle polyvalente de 20 cm avec revêtement antiadhésif facile à nettoyer pour la cuisine quotidienne.'
    },
    {
      id: 'couteau-chef-etui',
      ref: 'HF-CUI-05',
      nom: 'Couteau de chef avec étui de sécurité',
      rayon: 'cuisine',
      prix: 1000,
      image: 'assets/prod-couteau-chef.webp',
      nouveau: false,
      phare: false,
      description: 'Lame de cuisine polyvalente avec manche antidérapant et étui de protection pour le rangement.'
    },
    {
      id: 'verres-eau-4',
      ref: 'HF-CUI-06',
      nom: 'Set de 4 verres à eau striés',
      rayon: 'cuisine',
      prix: 1000,
      image: 'assets/prod-verres-eau.webp',
      nouveau: true,
      phare: false,
      description: 'Lot de 4 verres à eau au design strié moderne pour la table et le service quotidien.'
    },
    {
      id: 'marmite-vapeur-inox',
      ref: 'HF-CUI-07',
      nom: 'Marmite vapeur compacte inox',
      rayon: 'cuisine',
      prix: 1000,
      image: 'assets/prod-marmite-vapeur.webp',
      nouveau: true,
      phare: true,
      description: 'Marmite en inox avec panier vapeur intégré et couvercle, format pratique pour les cuissons saines.'
    },
    {
      id: 'boite-lunch-double',
      ref: 'HF-CUI-08',
      nom: 'Boîte à lunch isotherme double compartiment',
      rayon: 'cuisine',
      prix: 1000,
      image: 'assets/prod-boite-lunch.webp',
      nouveau: true,
      phare: false,
      description: 'Lunch box à deux compartiments séparés avec fermeture sûre pour transporter vos repas.'
    },
    {
      id: 'bouteille-isotherme-500',
      ref: 'HF-CUI-09',
      nom: 'Bouteille isotherme inox 500ml',
      rayon: 'cuisine',
      prix: 1000,
      image: 'assets/prod-bouteille-isotherme.webp',
      nouveau: true,
      phare: true,
      description: 'Gourde isotherme double paroi en acier inoxydable 500 ml avec bouchon étanche.'
    },
    {
      id: 'passoire-pliable-cuisine',
      ref: 'HF-CUI-10',
      nom: 'Passoire pliable pour fruits et légumes',
      rayon: 'cuisine',
      prix: 1000,
      image: 'assets/prod-spatules-silicone.webp',
      nouveau: true,
      phare: false,
      description: 'Accessoire de cuisine compact inspiré des ustensiles pliables, pratique pour rincer fruits et légumes.'
    },

    // --- Rayon Maison ---
    {
      id: 'vase-soliflore-rose',
      ref: 'HF-MAI-01',
      nom: 'Vase soliflore céramique matte',
      rayon: 'maison',
      prix: 1000,
      image: 'assets/prod-vase-soliflore.webp',
      nouveau: false,
      phare: true,
      description: 'Vase décoratif en céramique finition mate pour apporter une touche épurée à votre intérieur.'
    },
    {
      id: 'lampe-chevet-tactile',
      ref: 'HF-MAI-02',
      nom: 'Lampe de chevet LED tactile bois',
      rayon: 'maison',
      prix: 1000,
      image: 'assets/prod-lampe-bois.webp',
      nouveau: true,
      phare: true,
      description: 'Lampe d\'appoint LED avec base effet bois et commande tactile, lumière douce pour chambre ou bureau.'
    },
    {
      id: 'diffuseur-huiles-min',
      ref: 'HF-MAI-03',
      nom: 'Diffuseur d\'huiles essentielles minimaliste',
      rayon: 'maison',
      prix: 1000,
      image: 'assets/prod-diffuseur-huiles.webp',
      nouveau: true,
      phare: false,
      description: 'Diffuseur d\'ambiance compact et silencieux pour parfumer agréablement votre salon ou chambre.'
    },
    {
      id: 'veilleuse-led-ambiance',
      ref: 'HF-MAI-04',
      nom: 'Lampe d’ambiance LED compacte',
      rayon: 'maison',
      prix: 1000,
      image: 'assets/prod-lampe-bois.webp',
      nouveau: true,
      phare: false,
      description: 'Lampe d’appoint compacte pour créer un éclairage doux dans une chambre ou un espace de travail.'
    },

    // --- Rayon Électronique ---
    {
      id: 'ecouteurs-filaires-ergo',
      ref: 'HF-ELE-01',
      nom: 'Écouteurs filaires ergonomiques',
      rayon: 'electronique',
      prix: 1000,
      image: 'assets/prod-ecouteurs-filaires.webp',
      nouveau: false,
      phare: true,
      description: 'Écouteurs intra-auriculaires légers avec microphone intégré pour appels et musique.'
    },
    {
      id: 'cable-charge-65w',
      ref: 'HF-ELE-02',
      nom: 'Câble charge rapide 65W blindé nylon',
      rayon: 'electronique',
      prix: 1000,
      image: 'assets/prod-cable-65w.webp',
      nouveau: true,
      phare: true,
      description: 'Câble renforcé en nylon tressé conçu pour la charge rapide et une grande résistance à la flexion.'
    },
    {
      id: 'adaptateur-charge-usb',
      ref: 'HF-ELE-03',
      nom: 'Adaptateur de charge USB compact',
      rayon: 'electronique',
      prix: 1000,
      image: 'assets/prod-cable-65w.webp',
      nouveau: true,
      phare: false,
      description: 'Accessoire de charge compact présenté comme article de démonstration du rayon électronique.'
    },

    // --- Rayon Beauté ---
    {
      id: 'distributeur-pompe-300',
      ref: 'HF-BEA-01',
      nom: 'Distributeur cosmétique pompe 300ml',
      rayon: 'beaute',
      prix: 1000,
      image: 'assets/prod-distributeur-pompe.webp',
      nouveau: false,
      phare: false,
      description: 'Flacon rechargeable 300 ml avec pompe doseuse pratique pour savon liquide, lotion ou gel douche.'
    },
    {
      id: 'miroir-cosmetique-led',
      ref: 'HF-BEA-02',
      nom: 'Miroir cosmétique éclairé LED',
      rayon: 'beaute',
      prix: 1000,
      image: 'assets/prod-miroir-led.webp',
      nouveau: true,
      phare: true,
      description: 'Miroir de table avec anneau lumineux LED intégré et socle de rangement pour accessoires.'
    },
    {
      id: 'rangement-maquillage-rotatif',
      ref: 'HF-BEA-03',
      nom: 'Rangement maquillage acrylique rotatif',
      rayon: 'beaute',
      prix: 1000,
      image: 'assets/prod-rangement-maquillage.webp',
      nouveau: true,
      phare: false,
      description: 'Organisateur rotatif transparent multi-niveaux pour pinceaux, flacons et produits de soin.'
    },
    {
      id: 'bandeau-soin-visage',
      ref: 'HF-BEA-04',
      nom: 'Bandeau doux pour soin du visage',
      rayon: 'beaute',
      prix: 1000,
      image: 'assets/prod-miroir-led.webp',
      nouveau: true,
      phare: false,
      description: 'Accessoire de toilette doux pour maintenir les cheveux pendant les soins du visage.'
    },

    // --- Rayon Rangement & Organisation ---
    {
      id: 'organisateur-maquillage-compact',
      ref: 'HF-RAN-01',
      nom: 'Organisateur compact pour maquillage',
      rayon: 'rangement',
      prix: 1000,
      image: 'assets/prod-rangement-maquillage.webp',
      nouveau: true,
      phare: true,
      description: 'Organisateur transparent pour ranger et garder à portée de main les accessoires de beauté.'
    },
    {
      id: 'boite-rangement-repas',
      ref: 'HF-RAN-02',
      nom: 'Boîte de rangement compartimentée',
      rayon: 'rangement',
      prix: 1000,
      image: 'assets/prod-boite-lunch.webp',
      nouveau: true,
      phare: false,
      description: 'Boîte compacte à compartiments pour organiser de petits objets ou préparer un repas.'
    },
    {
      id: 'boite-rangement-transparente',
      ref: 'HF-RAN-03',
      nom: 'Boîte transparente avec couvercle',
      rayon: 'rangement',
      prix: 1000,
      image: 'assets/prod-boite-verre.webp',
      nouveau: false,
      phare: false,
      description: 'Contenant transparent à couvercle pour ranger ou conserver de petits articles du quotidien.'
    },

    // --- Rayon Accessoires du quotidien ---
    {
      id: 'cable-usb-renforce',
      ref: 'HF-ACC-01',
      nom: 'Câble USB renforcé pour téléphone',
      rayon: 'accessoires',
      prix: 1000,
      image: 'assets/prod-cable-65w.webp',
      nouveau: true,
      phare: true,
      description: 'Câble tressé de démonstration pour recharger et connecter un téléphone compatible.'
    },
    {
      id: 'ecouteurs-micro-compact',
      ref: 'HF-ACC-02',
      nom: 'Écouteurs filaires avec microphone',
      rayon: 'accessoires',
      prix: 1000,
      image: 'assets/prod-ecouteurs-filaires.webp',
      nouveau: true,
      phare: false,
      description: 'Écouteurs filaires avec microphone intégré pour les appels et l’écoute au quotidien.'
    },
    {
      id: 'accessoire-charge-compact',
      ref: 'HF-ACC-03',
      nom: 'Accessoire compact de charge mobile',
      rayon: 'accessoires',
      prix: 1000,
      image: 'assets/prod-cable-65w.webp',
      nouveau: false,
      phare: false,
      description: 'Petit accessoire de charge mobile illustratif pour enrichir le catalogue de démonstration.'
    }
  ];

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

  function getFeaturedProducts() {
    return PRODUCTS.filter(function (p) {
      return p.phare === true;
    });
  }

  function getRayonCount(rayonId) {
    return getProductsByRayon(rayonId).length;
  }

  function getNewCount() {
    return getNewProducts().length;
  }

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
        var refNorm = normalizeText(p.ref || '');
        if (nomNorm.indexOf(search) === -1 && rayonNorm.indexOf(search) === -1 && refNorm.indexOf(search) === -1) {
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
    getFeaturedProducts: getFeaturedProducts,
    getRayonCount: getRayonCount,
    getNewCount: getNewCount,
    filterProducts: filterProducts
  };
});
