/**
 * layout.js - Huafeng Tout à 1000 FCFA
 * Structure commune : Navbar JAUNE #FFC531, Footer JAUNE #FFC531,
 * Accents ROUGE #C8101E dominants, petits border-radius, sans bordures visibles.
 */

(function () {
  'use strict';

  function getCurrentPage() {
    var path = window.location.pathname;
    var filename = path.substring(path.lastIndexOf('/') + 1);
    if (!filename || filename === 'index.html') return 'accueil';
    if (filename === 'rayons.html' || filename === 'rayon.html' || filename === 'produit.html') return 'rayons';
    if (filename === 'arrivages.html') return 'arrivages';
    if (filename === 'acces.html') return 'acces';
    if (filename === 'faq.html') return 'faq';
    if (filename === 'panier.html') return 'panier';
    if (filename === 'tests.html') return 'tests';
    return '';
  }

  function getCartItemCount() {
    if (window.HuafengCart) {
      var cart = window.HuafengCart.loadCart();
      return window.HuafengCart.getTotalCount(cart);
    }
    return 0;
  }

  function renderLayout() {
    var activePage = getCurrentPage();
    var cartCount = getCartItemCount();

    // 1. Bandeau supérieur ROUGE
    var topBannerHtml = '' +
      '<div class="demo-banner" role="banner">' +
        '<span class="demo-banner-badge">Démonstration</span>' +
        '<span>Site non officiel pour Huafeng Akwa (Douche, Douala) — Prix unique garanti : 1 000 FCFA</span>' +
      '</div>';

    // 2. En-tête du site JAUNE avec Logo Propre
    var headerHtml = '' +
      '<header class="site-header" role="banner">' +
        '<div class="container">' +
          '<div class="header-inner">' +
            '<a href="index.html" class="brand-link" aria-label="Huafeng Tout à 1000 FCFA - Accueil">' +
              '<img src="assets/logo.png" alt="Logo Huafeng Tout à 1000 FCFA" class="brand-logo" onerror="this.style.display=\'none\'">' +
              '<div class="brand-text">' +
                '<span class="brand-name">HUAFENG</span>' +
                '<span class="brand-tagline">TOUT À 1000 FCFA</span>' +
              '</div>' +
            '</a>' +

            '<nav class="header-nav" aria-label="Navigation principale">' +
              '<a href="index.html" class="nav-link ' + (activePage === 'accueil' ? 'active' : '') + '">Accueil</a>' +
              '<a href="rayons.html" class="nav-link ' + (activePage === 'rayons' ? 'active' : '') + '">Les Rayons</a>' +
              '<a href="arrivages.html" class="nav-link ' + (activePage === 'arrivages' ? 'active' : '') + '">Nouveautés</a>' +
              '<a href="acces.html" class="nav-link ' + (activePage === 'acces' ? 'active' : '') + '">Nous trouver</a>' +
              '<a href="faq.html" class="nav-link ' + (activePage === 'faq' ? 'active' : '') + '">Aide & FAQ</a>' +
            '</nav>' +

            '<div class="header-actions">' +
              '<a href="https://wa.me/237691855151" class="btn-whatsapp-header" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp direct">' +
                '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.664-.699c.971.53 1.77.813 2.796.813h.005c3.179 0 5.767-2.586 5.768-5.766 0-3.18-2.588-5.766-5.773-5.766zm3.364 8.167c-.14.394-.813.729-1.127.776-.307.045-.694.077-2.222-.555-1.956-.807-3.21-2.8-3.308-2.93-.097-.13-1.026-1.365-1.026-2.602 0-1.238.647-1.848.877-2.096.23-.247.502-.309.67-.309.167 0 .334.002.48.01.154.007.362-.058.566.432.21.503.714 1.745.777 1.872.063.128.105.277.021.444-.084.167-.126.27-.25.418-.126.148-.264.331-.377.444-.125.126-.256.262-.11.512.146.251.65 1.073 1.393 1.735.957.852 1.764 1.116 2.015 1.241.251.126.398.105.545-.063.146-.167.627-.732.795-.983.167-.251.334-.209.564-.126.23.084 1.463.69 1.714.816.251.125.418.188.48.293.063.104.063.606-.077 1.001zM12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2 22l4.98-1.306A9.957 9.957 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2z"/></svg>' +
                '<span>WhatsApp</span>' +
              '</a>' +

              '<a href="panier.html" class="btn-header-cart" aria-label="Voir le panier de commande">' +
                '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>' +
                '<span class="cart-badge layout-cart-count" id="header-cart-count">' + cartCount + '</span>' +
              '</a>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</header>';

    // 3. Pied de page JAUNE
    var footerHtml = '' +
      '<footer class="site-footer" role="contentinfo">' +
        '<div class="container">' +
          '<div class="footer-grid">' +
            '<div class="footer-brand">' +
              '<div class="brand-link">' +
                '<img src="assets/logo.png" alt="Logo Huafeng Tout à 1000 FCFA" class="footer-logo" onerror="this.style.display=\'none\'">' +
                '<div class="brand-text">' +
                  '<span class="brand-name">HUAFENG</span>' +
                  '<span class="brand-tagline">TOUT À 1000 FCFA</span>' +
                '</div>' +
              '</div>' +
              '<p>Grand magasin discount d\'articles du quotidien à Akwa, Douche, Douala. Prix unique et transparent de 1 000 FCFA par article.</p>' +
              '<p><strong>Magasin physique :</strong> Akwa, Douche, Douala, Cameroun.</p>' +
            '</div>' +

            '<div>' +
              '<h3 class="footer-heading">Rayons du Magasin</h3>' +
              '<ul class="footer-links">' +
                '<li><a href="rayon.html?r=cuisine">Cuisine & Art de la table</a></li>' +
                '<li><a href="rayon.html?r=maison">Maison & Décoration</a></li>' +
                '<li><a href="rayon.html?r=electronique">Petit Électronique & Accessoires</a></li>' +
                '<li><a href="rayon.html?r=beaute">Beauté, Soins & Hygiène</a></li>' +
              '</ul>' +
            '</div>' +

            '<div>' +
              '<h3 class="footer-heading">Navigation Rapide</h3>' +
              '<ul class="footer-links">' +
                '<li><a href="arrivages.html">Nouveautés & Arrivages</a></li>' +
                '<li><a href="acces.html">Plan d\'accès au magasin</a></li>' +
                '<li><a href="faq.html">Foire Aux Questions</a></li>' +
                '<li><a href="panier.html">Panier de commande</a></li>' +
                '<li><a href="credits.html">Visuels du catalogue</a></li>' +
              '</ul>' +
            '</div>' +

            '<div>' +
              '<h3 class="footer-heading">Contact & Réseaux</h3>' +
              '<ul class="footer-links">' +
                '<li><a href="https://wa.me/237691855151" target="_blank" rel="noopener noreferrer">WhatsApp : +237 6 91 85 51 51</a></li>' +
                '<li><a href="https://web.facebook.com/profile.php?id=61595524619153" target="_blank" rel="noopener noreferrer">Suivre Huafeng sur Facebook</a></li>' +
                '<li><span>Horaires et moyens de paiement : contactez-nous pour confirmation.</span></li>' +
              '</ul>' +
            '</div>' +
          '</div>' +

          '<div class="footer-bottom">' +
            '<div>' +
              '© 2026 Huafeng Tout à 1000 FCFA — Site de démonstration front-end non officiel.' +
            '</div>' +
            '<div>' +
              'Horaires et conditions d’achat à confirmer auprès du magasin.' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</footer>';

    // 4. Barre de navigation mobile fixe en bas
    var mobileNavHtml = '' +
      '<nav class="mobile-nav-bar" aria-label="Navigation mobile">' +
        '<a href="index.html" class="mobile-nav-item ' + (activePage === 'accueil' ? 'active' : '') + '">' +
          '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>' +
          '<span>Accueil</span>' +
        '</a>' +
        '<a href="rayons.html" class="mobile-nav-item ' + (activePage === 'rayons' ? 'active' : '') + '">' +
          '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>' +
          '<span>Rayons</span>' +
        '</a>' +
        '<a href="arrivages.html" class="mobile-nav-item ' + (activePage === 'arrivages' ? 'active' : '') + '">' +
          '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>' +
          '<span>Arrivages</span>' +
        '</a>' +
        '<a href="acces.html" class="mobile-nav-item ' + (activePage === 'acces' ? 'active' : '') + '">' +
          '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path><circle cx="12" cy="10" r="3"></circle></svg>' +
          '<span>Accès</span>' +
        '</a>' +
        '<a href="panier.html" class="mobile-nav-item ' + (activePage === 'panier' ? 'active' : '') + '">' +
          '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>' +
          '<span class="mobile-nav-badge layout-cart-count" id="mobile-cart-count">' + cartCount + '</span>' +
          '<span>Panier</span>' +
        '</a>' +
      '</nav>';

    // 5. Bouton WhatsApp flottant
    var floatingWaHtml = '' +
      '<a href="https://wa.me/237691855151" class="floating-whatsapp" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp direct (+237 6 91 85 51 51)">' +
        '<svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.664-.699c.971.53 1.77.813 2.796.813h.005c3.179 0 5.767-2.586 5.768-5.766 0-3.18-2.588-5.766-5.773-5.766zm3.364 8.167c-.14.394-.813.729-1.127.776-.307.045-.694.077-2.222-.555-1.956-.807-3.21-2.8-3.308-2.93-.097-.13-1.026-1.365-1.026-2.602 0-1.238.647-1.848.877-2.096.23-.247.502-.309.67-.309.167 0 .334.002.48.01.154.007.362-.058.566.432.21.503.714 1.745.777 1.872.063.128.105.277.021.444-.084.167-.126.27-.25.418-.126.148-.264.331-.377.444-.125.126-.256.262-.11.512.146.251.65 1.073 1.393 1.735.957.852 1.764 1.116 2.015 1.241.251.126.398.105.545-.063.146-.167.627-.732.795-.983.167-.251.334-.209.564-.126.23.084 1.463.69 1.714.816.251.125.418.188.48.293.063.104.063.606-.077 1.001zM12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2 22l4.98-1.306A9.957 9.957 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2z"/></svg>' +
      '</a>';

    // 6. Toast global
    var toastHtml = '' +
      '<div id="cart-toast" class="cart-toast" role="status" aria-live="polite" aria-atomic="true">' +
        '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#25D366" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>' +
        '<span id="cart-toast-msg">Ajouté au panier</span>' +
      '</div>';

    var topPlaceholder = document.getElementById('layout-header');
    if (topPlaceholder) {
      topPlaceholder.innerHTML = topBannerHtml + headerHtml;
    } else {
      var headerWrapper = document.createElement('div');
      headerWrapper.id = 'layout-header';
      headerWrapper.innerHTML = topBannerHtml + headerHtml;
      document.body.insertBefore(headerWrapper, document.body.firstChild);
    }

    var footerPlaceholder = document.getElementById('layout-footer');
    if (footerPlaceholder) {
      footerPlaceholder.innerHTML = footerHtml;
    } else {
      var footerWrapper = document.createElement('div');
      footerWrapper.id = 'layout-footer';
      footerWrapper.innerHTML = footerHtml;
      document.body.appendChild(footerWrapper);
    }

    var globalElements = document.createElement('div');
    globalElements.id = 'layout-globals';
    globalElements.innerHTML = mobileNavHtml + floatingWaHtml + toastHtml;
    document.body.appendChild(globalElements);
  }

  function updateCartCounters() {
    var count = getCartItemCount();
    var targets = document.querySelectorAll('.layout-cart-count');
    targets.forEach(function (el) {
      el.textContent = count;
      el.classList.remove('bounce');
      void el.offsetWidth;
      el.classList.add('bounce');
    });
  }

  function showCartToast(message) {
    var toast = document.getElementById('cart-toast');
    var msgEl = document.getElementById('cart-toast-msg');
    if (!toast) return;
    if (message && msgEl) {
      msgEl.textContent = message;
    }
    toast.classList.add('show');
    clearTimeout(toast._timer);
    toast._timer = setTimeout(function () {
      toast.classList.remove('show');
    }, 2400);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', renderLayout);
  } else {
    renderLayout();
  }

  window.addEventListener('huafeng:cart-updated', function () {
    updateCartCounters();
  });

  window.HuafengLayout = {
    updateCartCounters: updateCartCounters,
    showCartToast: showCartToast
  };
})();
