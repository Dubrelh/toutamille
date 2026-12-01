/**
 * layout.js - Huafeng Tout à 1000 FCFA
 * Structure commune e-commerce :
 * - Bandeau démo rouge + Navbar JAUNE #FFC531 + Sous-barre navigation ROUGE #C8101E
 * - Logos officiels WhatsApp et Facebook dans l'en-tête, la sidebar et le footer JAUNE
 * - Recherche en direct, favoris, compteur panier et navigation mobile
 */

(function () {
  'use strict';

  var WA_SVG = '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5L2 22l5.156-1.344c1.469.797 3.141 1.25 4.875 1.25 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.797 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.172.109-1.891-.125-.438-.141-1-.328-1.719-.641-3.016-1.297-4.984-4.328-5.141-4.531-.141-.203-1.234-1.641-1.234-3.125 0-1.484.781-2.219 1.063-2.516.281-.297.609-.375.813-.375.203 0 .406 0 .578.016.188.016.438-.078.688.531.25.609.859 2.094.938 2.25.078.156.125.344.031.547-.094.203-.141.328-.297.5-.141.172-.313.391-.438.516-.141.141-.297.297-.125.594.172.297.766 1.266 1.656 2.047 1.141 1.016 2.094 1.328 2.391 1.484.297.141.469.125.641-.078.172-.203.75-.875.953-1.172.203-.297.391-.25.672-.141.281.094 1.75.828 2.047.969.297.156.5.219.578.344.078.125.078.734-.172 1.438z"/></svg>';

  var FB_SVG = '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"/></svg>';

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
    if (filename === 'tombola.html' || filename === 'promotion.html') return 'promotion';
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
        '<span>Site non officiel — Huafeng Akwa, Douche, Douala • Tout à 1 000 FCFA</span>' +
      '</div>';

    // 2. En-tête du site JAUNE + Barre de navigation ROUGE desktop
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

            '<div class="header-search-wrap">' +
              '<form class="header-search" id="header-search-form" role="search">' +
                '<input id="header-search-input" type="search" autocomplete="off" placeholder="Rechercher un article (casserole, câble, vase...)" aria-label="Rechercher un article">' +
                '<button type="submit" class="header-search-btn" aria-label="Lancer la recherche">' +
                  '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><path d="m20 20-4-4"></path></svg>' +
                '</button>' +
              '</form>' +
              '<div id="header-search-results" class="header-search-results" role="listbox" aria-label="Suggestions de produits"></div>' +
            '</div>' +

            '<div class="header-actions">' +
              '<a href="https://wa.me/237691855151" class="header-social-link header-social-wa" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp Huafeng">' +
                WA_SVG +
              '</a>' +
              '<a href="https://web.facebook.com/profile.php?id=61595524619153" class="header-social-link header-social-fb" target="_blank" rel="noopener noreferrer" aria-label="Page Facebook Huafeng">' +
                FB_SVG +
              '</a>' +
              '<button type="button" class="header-icon-btn header-favorites-btn" id="header-favorites" aria-label="Voir les favoris">' +
                '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z"></path></svg>' +
                '<span class="header-favorite-count" id="favorite-count">0</span>' +
              '</button>' +
              '<a href="panier.html" class="btn-header-cart" aria-label="Voir le panier de commande">' +
                '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>' +
                '<span class="cart-badge layout-cart-count" id="header-cart-count">' + cartCount + '</span>' +
              '</a>' +
              '<button type="button" class="header-icon-btn hamburger-btn" id="menu-toggle" aria-label="Ouvrir le menu" aria-expanded="false" aria-controls="site-sidebar">' +
                '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"></path></svg>' +
              '</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<nav class="header-subnav" aria-label="Navigation principale">' +
          '<div class="container header-subnav-inner">' +
            '<a href="index.html" class="subnav-link ' + (activePage === 'accueil' ? 'active' : '') + '">Accueil</a>' +
            '<a href="rayons.html" class="subnav-link ' + (activePage === 'rayons' ? 'active' : '') + '">Tous les rayons</a>' +
            '<a href="arrivages.html" class="subnav-link ' + (activePage === 'arrivages' ? 'active' : '') + '">Nouveautés</a>' +
            '<a href="promotion.html" class="subnav-link ' + (activePage === 'promotion' ? 'active' : '') + '">Promotion Moto</a>' +
            '<a href="acces.html" class="subnav-link ' + (activePage === 'acces' ? 'active' : '') + '">Nous trouver</a>' +
            '<a href="faq.html" class="subnav-link ' + (activePage === 'faq' ? 'active' : '') + '">Aide &amp; FAQ</a>' +
            '<a href="panier.html" class="subnav-link ' + (activePage === 'panier' ? 'active' : '') + '">Mon panier</a>' +
          '</div>' +
        '</nav>' +
      '</header>';

    // 3. Pied de page JAUNE avec logos WhatsApp et Facebook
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
              '<p>Magasin discount d\'articles du quotidien à Akwa, Douche, Douala. Prix unique transparent de 1 000 FCFA par article.</p>' +
              '<div class="footer-social-badges">' +
                '<a href="https://wa.me/237691855151" class="social-pill social-pill-wa" target="_blank" rel="noopener noreferrer">' +
                  WA_SVG + '<span>WhatsApp</span>' +
                '</a>' +
                '<a href="https://web.facebook.com/profile.php?id=61595524619153" class="social-pill social-pill-fb" target="_blank" rel="noopener noreferrer">' +
                  FB_SVG + '<span>Facebook</span>' +
                '</a>' +
              '</div>' +
            '</div>' +

            '<div>' +
              '<h3 class="footer-heading">Rayons du Magasin</h3>' +
              '<ul class="footer-links">' +
                '<li><a href="rayon.html?r=cuisine">Cuisine &amp; Art de la table</a></li>' +
                '<li><a href="rayon.html?r=maison">Maison &amp; Décoration</a></li>' +
                '<li><a href="rayon.html?r=electronique">Petit Électronique</a></li>' +
                '<li><a href="rayon.html?r=beaute">Beauté, Soins &amp; Hygiène</a></li>' +
              '</ul>' +
            '</div>' +

            '<div>' +
              '<h3 class="footer-heading">Navigation Rapide</h3>' +
              '<ul class="footer-links">' +
                '<li><a href="arrivages.html">Nouveautés &amp; Arrivages</a></li>' +
                '<li><a href="promotion.html">Promotion Moto</a></li>' +
                '<li><a href="acces.html">Plan d\'accès &amp; Carte</a></li>' +
                '<li><a href="faq.html">Foire Aux Questions</a></li>' +
                '<li><a href="panier.html">Panier de commande</a></li>' +
                '<li><a href="tests.html">Tests navigateur</a></li>' +
                '<li><a href="credits.html">Visuels du catalogue</a></li>' +
              '</ul>' +
            '</div>' +

            '<div>' +
              '<h3 class="footer-heading">Contact &amp; Réseaux</h3>' +
              '<ul class="footer-links">' +
                '<li><a href="https://wa.me/237691855151" target="_blank" rel="noopener noreferrer">' + WA_SVG + '<span>+237 6 91 85 51 51</span></a></li>' +
                '<li><a href="https://web.facebook.com/profile.php?id=61595524619153" target="_blank" rel="noopener noreferrer">' + FB_SVG + '<span>Page Facebook (11 K abonnés)</span></a></li>' +
                '<li><span>Akwa, Carrefour Douche, Douala</span></li>' +
                '<li><span>Horaires &amp; paiement : [À confirmer]</span></li>' +
              '</ul>' +
            '</div>' +
          '</div>' +

          '<div class="footer-bottom">' +
            '<div>© 2026 Huafeng Tout à 1000 FCFA — Site de démonstration front-end non officiel.</div>' +
            '<div>Version de démonstration : aucune commande n\'est transmise.</div>' +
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
          '<span>Nouveautés</span>' +
        '</a>' +
        '<a href="promotion.html" class="mobile-nav-item ' + (activePage === 'promotion' ? 'active' : '') + '">' +
          '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M20 12v8H4v-8M2 7h20v5H2zM12 7v13M12 7H7.5A2.5 2.5 0 1 1 12 4.5V7zm0 0h4.5A2.5 2.5 0 1 0 12 4.5V7z"></path></svg>' +
          '<span>Promo</span>' +
        '</a>' +
        '<a href="panier.html" class="mobile-nav-item ' + (activePage === 'panier' ? 'active' : '') + '">' +
          '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>' +
          '<span class="mobile-nav-badge layout-cart-count" id="mobile-cart-count">' + cartCount + '</span>' +
          '<span>Panier</span>' +
        '</a>' +
      '</nav>';

    // 5. Toast global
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
    globalElements.innerHTML = '' +
      '<div class="sidebar-backdrop" id="sidebar-backdrop" hidden></div>' +
      '<aside class="site-sidebar" id="site-sidebar" aria-label="Menu du site" aria-hidden="true" inert>' +
        '<div class="sidebar-brand">' +
          '<a href="index.html" aria-label="Huafeng - Accueil"><img src="assets/logo.png" alt="Logo Huafeng"><span><strong>HUAFENG</strong><small>TOUT À 1000 FCFA</small></span></a>' +
          '<button type="button" class="sidebar-close" id="sidebar-close" aria-label="Fermer le menu">×</button>' +
        '</div>' +
        '<p class="sidebar-caption">Explorer le magasin</p>' +
        '<nav>' +
          '<a class="sidebar-home-link" href="index.html">Accueil</a>' +
          '<details class="sidebar-menu-group" open>' +
            '<summary>Découvrir le magasin</summary>' +
            '<div class="sidebar-submenu"><div>' +
              '<a href="rayons.html">Tous les rayons</a>' +
              '<a href="arrivages.html">Nouveautés</a>' +
              '<a href="promotion.html">Promotion Moto</a>' +
            '</div></div>' +
          '</details>' +
          '<details class="sidebar-menu-group">' +
            '<summary>Mes achats</summary>' +
            '<div class="sidebar-submenu"><div>' +
              '<a href="rayons.html?favoris=1">Mes favoris</a>' +
              '<a href="panier.html">Mon panier</a>' +
            '</div></div>' +
          '</details>' +
          '<details class="sidebar-menu-group">' +
            '<summary>Informations pratiques</summary>' +
            '<div class="sidebar-submenu"><div>' +
              '<a href="acces.html">Plan d’accès &amp; Google Maps</a>' +
              '<a href="faq.html">Aide &amp; FAQ</a>' +
            '</div></div>' +
          '</details>' +
        '</nav>' +
        '<a class="sidebar-promo-card" href="promotion.html" aria-label="Découvrir la promotion moto : un ticket virtuel par tranche de 5 000 FCFA d’achats">' +
          '<span class="sidebar-promo-eyebrow">OPÉRATION SPÉCIALE · DÉMO</span>' +
          '<img src="assets/motopromo.png" alt="" loading="lazy" onerror="this.onerror=null; this.src=\'assets/placeholder.svg\';">' +
          '<span class="sidebar-promo-copy"><strong>La promotion moto</strong><small>1 ticket virtuel par tranche de 5 000 FCFA d’achats.</small></span>' +
          '<span class="sidebar-promo-cta">Découvrir <span aria-hidden="true">→</span></span>' +
        '</a>' +
        '<div class="sidebar-social-stack">' +
          '<a class="sidebar-social-btn sidebar-whatsapp" href="https://wa.me/237691855151" target="_blank" rel="noopener noreferrer">' + WA_SVG + '<span>WhatsApp (+237 6 91 85 51 51)</span></a>' +
          '<a class="sidebar-social-btn sidebar-facebook" href="https://web.facebook.com/profile.php?id=61595524619153" target="_blank" rel="noopener noreferrer">' + FB_SVG + '<span>Facebook (11 K abonnés)</span></a>' +
        '</div>' +
      '</aside>' + mobileNavHtml + toastHtml;
    document.body.appendChild(globalElements);

    initSidebar();
    initHeaderSearch();
    updateFavoriteCount();
    initReveal();
  }

  function initSidebar() {
    var toggle = document.getElementById('menu-toggle');
    var sidebar = document.getElementById('site-sidebar');
    var backdrop = document.getElementById('sidebar-backdrop');
    var closeButton = document.getElementById('sidebar-close');
    if (!toggle || !sidebar || !backdrop || !closeButton) return;

    sidebar.querySelectorAll('.sidebar-menu-group').forEach(function (group) {
      var summary = group.querySelector('summary');
      var submenu = group.querySelector('.sidebar-submenu');
      if (!summary) return;

      summary.setAttribute('aria-expanded', group.open ? 'true' : 'false');
      summary.addEventListener('click', function (event) {
        event.preventDefault();

        var closeTimer = Number(group.getAttribute('data-close-timer'));
        if (closeTimer) window.clearTimeout(closeTimer);
        group.removeAttribute('data-close-timer');

        if (group.open && !group.classList.contains('closing')) {
          summary.setAttribute('aria-expanded', 'false');
          if (submenu) submenu.inert = true;
          group.classList.add('closing');
          var closeDelay = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 340;
          group.setAttribute('data-close-timer', String(window.setTimeout(function () {
            group.open = false;
            group.classList.remove('closing');
            group.removeAttribute('data-close-timer');
          }, closeDelay)));
          return;
        }

        group.classList.remove('closing');
        group.open = true;
        if (submenu) submenu.inert = false;
        summary.setAttribute('aria-expanded', 'true');
      });
    });

    function closeSidebar() {
      sidebar.classList.remove('open');
      sidebar.setAttribute('aria-hidden', 'true');
      sidebar.setAttribute('inert', '');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Ouvrir le menu');
      backdrop.hidden = true;
      document.body.classList.remove('sidebar-open');
      toggle.focus();
    }

    function openSidebar() {
      sidebar.classList.add('open');
      sidebar.removeAttribute('inert');
      sidebar.setAttribute('aria-hidden', 'false');
      toggle.setAttribute('aria-expanded', 'true');
      toggle.setAttribute('aria-label', 'Fermer le menu');
      backdrop.hidden = false;
      document.body.classList.add('sidebar-open');
      closeButton.focus();
    }

    toggle.addEventListener('click', function () {
      if (sidebar.classList.contains('open')) closeSidebar();
      else openSidebar();
    });
    closeButton.addEventListener('click', closeSidebar);
    backdrop.addEventListener('click', closeSidebar);
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && sidebar.classList.contains('open')) closeSidebar();
      if (event.key === 'Tab' && sidebar.classList.contains('open')) {
        var focusable = sidebar.querySelectorAll('a, button, summary');
        if (event.shiftKey && document.activeElement === focusable[0]) {
          event.preventDefault();
          focusable[focusable.length - 1].focus();
        } else if (!event.shiftKey && document.activeElement === focusable[focusable.length - 1]) {
          event.preventDefault();
          focusable[0].focus();
        }
      }
    });
  }

  function initReveal() {
    var targets = document.querySelectorAll('.home-section, .category-card, .raffle-banner, .steps-grid article, .location-map-card');
    if (!targets.length) return;
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    targets.forEach(function (target) {
      var rect = target.getBoundingClientRect();
      if (rect.top > window.innerHeight * 0.95) {
        target.classList.add('reveal-ready');
      }
    });
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    targets.forEach(function (target) {
      if (target.classList.contains('reveal-ready')) {
        observer.observe(target);
      }
    });
  }

  function getFavorites() {
    try {
      var stored = JSON.parse(localStorage.getItem('huafeng_favorites') || '[]');
      return Array.isArray(stored) ? stored : [];
    } catch (e) {
      return [];
    }
  }

  function updateFavoriteCount() {
    var count = getFavorites().length;
    var el = document.getElementById('favorite-count');
    if (el) el.textContent = count;
  }

  function initHeaderSearch() {
    var input = document.getElementById('header-search-input');
    var form = document.getElementById('header-search-form');
    var results = document.getElementById('header-search-results');
    if (!input || !form || !results || !window.HuafengData) return;

    function renderSuggestions(query) {
      var term = query.trim();
      if (!term) {
        results.className = 'header-search-results';
        results.innerHTML = '';
        return;
      }
      var matches = HuafengData.filterProducts({ search: term }).slice(0, 6);
      if (!matches.length) {
        results.innerHTML = '<div class="header-search-empty">Aucun article trouvé. Essayez « câble », « cuisine » ou « beauté ».</div>';
        results.className = 'header-search-results open';
        return;
      }
      results.innerHTML = matches.map(function (product) {
        return '<a href="produit.html?id=' + encodeURIComponent(product.id) + '" role="option">' +
          '<img src="' + product.image + '" alt="" loading="lazy">' +
          '<span><strong>' + product.nom + '</strong><small>' + (product.ref ? product.ref + ' • ' : '') + '1 000 FCFA</small></span></a>';
      }).join('');
      results.className = 'header-search-results open';
    }

    input.addEventListener('input', function () {
      renderSuggestions(input.value);
    });
    input.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') {
        results.className = 'header-search-results';
        results.innerHTML = '';
      }
    });
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      window.location.href = 'rayons.html?q=' + encodeURIComponent(input.value.trim());
    });
    document.addEventListener('click', function (event) {
      if (!event.target.closest('.header-search-wrap')) {
        results.className = 'header-search-results';
        results.innerHTML = '';
      }
    });

    var favButton = document.getElementById('header-favorites');
    if (favButton) {
      favButton.addEventListener('click', function () {
        window.location.href = 'rayons.html?favoris=1';
      });
    }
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
    WA_SVG: WA_SVG,
    FB_SVG: FB_SVG,
    updateCartCounters: updateCartCounters,
    showCartToast: showCartToast
  };
})();
