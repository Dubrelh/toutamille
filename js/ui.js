/**
 * ui.js - Huafeng Tout à 1000 FCFA
 * Composants d'interface (Style Amazon / Alibaba) :
 * - Carte produit : Prix en haut, image et titre cliquables vers produit.html?id=...
 * - Sélecteur de quantité au-dessus, bouton Ajouter au panier en bas
 * - Rendu immédiat des sections sans opacité bloquante
 * - Bannières et carrousels immersifs
 */

(function () {
  'use strict';

  var Data = window.HuafengData;
  var Cart = window.HuafengCart;
  var Layout = window.HuafengLayout;

  /**
   * Crée l'élément HTML complet d'une carte produit conforme :
   * - Prix en haut au-dessus de l'image
   * - Image et titre cliquables vers produit.html?id=...
   * - Sélecteur de quantité puis bouton Ajouter au panier en bas
   */
  function createProductCard(product) {
    var card = document.createElement('article');
    card.className = 'product-card';
    card.setAttribute('data-product-id', product.id);

    var badgeText = product.nouveau ? 'NOUVEAU' : 'ARRIVAGE';
    var rayonObj = Data ? Data.getRayonById(product.rayon) : null;
    var rayonName = rayonObj ? rayonObj.nom : product.rayon;
    var detailUrl = 'produit.html?id=' + encodeURIComponent(product.id);

    card.innerHTML = '' +
      '<!-- PRIX EN HAUT AU-DESSUS DE L\'IMAGE -->' +
      '<div class="product-card-topbar">' +
        '<span class="product-card-price">1 000 FCFA</span>' +
        '<span class="product-card-badge">' + badgeText + '</span>' +
      '</div>' +

      '<!-- IMAGE DU PRODUIT (CLIQUABLE VERS PRODUIT.HTML) -->' +
      '<a href="' + detailUrl + '" class="product-card-media" aria-label="Voir le détail de ' + escapeHtml(product.nom) + '">' +
        '<img src="' + escapeHtml(product.image) + '" alt="' + escapeHtml(product.nom) + '" class="product-card-img" loading="lazy" onerror="this.onerror=null; this.src=\'assets/placeholder.svg\';">' +
      '</a>' +

      '<!-- CORPS ET INFOS -->' +
      '<div class="product-card-body">' +
        '<div class="product-card-meta">' +
          '<span class="product-card-rayon">' + escapeHtml(rayonName) + '</span>' +
          '<a href="' + detailUrl + '" class="product-card-title">' + escapeHtml(product.nom) + '</a>' +
        '</div>' +

        '<!-- ACTIONS : SÉLECTEUR DE QUANTITÉ PUIS BOUTON AJOUTER EN BAS -->' +
        '<div class="product-card-actions">' +
          '<div class="qty-control" role="group" aria-label="Quantité à ajouter">' +
            '<button type="button" class="qty-btn btn-qty-minus" aria-label="Diminuer la quantité">−</button>' +
            '<span class="qty-display">1</span>' +
            '<button type="button" class="qty-btn btn-qty-plus" aria-label="Augmenter la quantité">+</button>' +
          '</div>' +

          '<button type="button" class="btn btn-card-add" aria-label="Ajouter ' + escapeHtml(product.nom) + ' au panier">' +
            '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>' +
            '<span>Ajouter au panier</span>' +
          '</button>' +
        '</div>' +
      '</div>';

    attachProductCardEvents(card, product);
    return card;
  }

  /**
   * Gestion interactive des quantités locales et de l'ajout au panier
   */
  function attachProductCardEvents(card, product) {
    var qtyDisplay = card.querySelector('.qty-display');
    var btnMinus = card.querySelector('.btn-qty-minus');
    var btnPlus = card.querySelector('.btn-qty-plus');
    var btnAdd = card.querySelector('.btn-card-add');

    var localQty = 1;

    if (btnPlus) {
      btnPlus.addEventListener('click', function (e) {
        e.stopPropagation();
        localQty++;
        qtyDisplay.textContent = localQty;
      });
    }

    if (btnMinus) {
      btnMinus.addEventListener('click', function (e) {
        e.stopPropagation();
        if (localQty > 1) {
          localQty--;
          qtyDisplay.textContent = localQty;
        }
      });
    }

    if (btnAdd) {
      btnAdd.addEventListener('click', function (e) {
        e.stopPropagation();
        var currentCart = Cart.loadCart();
        var updated = Cart.addItem(currentCart, product.id, localQty, Data);
        Cart.saveCart(updated);

        // Feedback visuel
        btnAdd.style.backgroundColor = '#1E7E34';
        btnAdd.innerHTML = '' +
          '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>' +
          '<span>Ajouté (' + localQty + ') !</span>';

        setTimeout(function () {
          btnAdd.style.backgroundColor = '';
          btnAdd.innerHTML = '' +
            '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>' +
            '<span>Ajouter au panier</span>';
        }, 1400);

        window.dispatchEvent(new CustomEvent('huafeng:cart-updated'));

        if (Layout) {
          Layout.showCartToast('Ajouté : ' + localQty + 'x ' + product.nom + ' (1 000 F)');
        }
      });
    }
  }

  /**
   * Crée l'élément HTML complet d'une carte de rayon
   */
  function createRayonCard(rayon, count) {
    var card = document.createElement('article');
    card.className = 'rayon-card';

    card.innerHTML = '' +
      '<div class="rayon-card-media">' +
        '<img src="' + escapeHtml(rayon.image) + '" alt="' + escapeHtml(rayon.nom) + '" class="rayon-card-img" loading="lazy" onerror="this.onerror=null; this.src=\'assets/placeholder.svg\';">' +
      '</div>' +
      '<div class="rayon-card-body">' +
        '<div class="rayon-card-header">' +
          '<h3 class="font-heading" style="font-size: 1.18rem;">' + escapeHtml(rayon.nom) + '</h3>' +
          '<span class="rayon-card-count">' + count + ' articles</span>' +
        '</div>' +
        '<p class="text-muted">' + escapeHtml(rayon.description) + '</p>' +
        '<div style="margin-top: 6px;">' +
          '<a href="rayon.html?r=' + encodeURIComponent(rayon.id) + '" class="btn btn-primary btn-sm" aria-label="Explorer le rayon ' + escapeHtml(rayon.nom) + '">' +
            '<span>Explorer ce rayon</span>' +
            '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"></path></svg>' +
          '</a>' +
        '</div>' +
      '</div>';

    return card;
  }

  /**
   * Rendu immédiat d'une grille de produits
   */
  function renderProductsGrid(container, productsList) {
    if (!container) return;
    container.innerHTML = '';

    if (!productsList || productsList.length === 0) {
      container.innerHTML = '' +
        '<div class="empty-state" style="grid-column: 1 / -1; background: #fff; border-radius: var(--radius-card); padding: 40px 20px; text-align: center; box-shadow: var(--shadow-card);">' +
          '<div style="width: 52px; height: 52px; border-radius: var(--radius-card); background: var(--color-surface-subtle); display: inline-flex; align-items: center; justify-content: center; margin-bottom: 12px; color: var(--color-primary);">' +
            '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>' +
          '</div>' +
          '<h3 style="font-size: 1.2rem; margin-bottom: 6px;">Aucun article trouvé</h3>' +
          '<p class="text-muted">Aucun article ne correspond aux filtres appliqués. Essayez un autre mot-clé.</p>' +
        '</div>';
      return;
    }

    productsList.forEach(function (product) {
      var card = createProductCard(product);
      container.appendChild(card);
    });
  }

  /**
   * Initialisation du carrousel de bannière pleine largeur
   */
  function initBannerCarousel(wrapperId) {
    var wrapper = document.getElementById(wrapperId);
    if (!wrapper) return;

    var track = wrapper.querySelector('.carousel-track');
    var slides = wrapper.querySelectorAll('.carousel-slide');
    var dots = wrapper.querySelectorAll('.carousel-dot');
    var btnPrev = wrapper.querySelector('.carousel-prev');
    var btnNext = wrapper.querySelector('.carousel-next');
    var btnPause = wrapper.querySelector('.carousel-pause');

    if (!track || slides.length === 0) return;

    var currentIndex = 0;
    var totalSlides = slides.length;
    var isPaused = false;
    var autoPlayTimer = null;
    var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function goToSlide(index) {
      if (index < 0) {
        currentIndex = totalSlides - 1;
      } else if (index >= totalSlides) {
        currentIndex = 0;
      } else {
        currentIndex = index;
      }

      var percentage = -(currentIndex * (100 / totalSlides));
      track.style.transform = 'translateX(' + percentage + '%)';

      dots.forEach(function (dot, i) {
        var active = i === currentIndex;
        dot.classList.toggle('active', active);
        dot.setAttribute('aria-current', active ? 'true' : 'false');
      });
    }

    function nextSlide() {
      goToSlide(currentIndex + 1);
    }

    function prevSlide() {
      goToSlide(currentIndex - 1);
    }

    function startAutoPlay() {
      if (prefersReducedMotion || isPaused) return;
      stopAutoPlay();
      autoPlayTimer = setInterval(nextSlide, 6000);
    }

    function stopAutoPlay() {
      if (autoPlayTimer) {
        clearInterval(autoPlayTimer);
        autoPlayTimer = null;
      }
    }

    function setPauseState(paused) {
      isPaused = paused;
      if (btnPause) {
        btnPause.setAttribute('aria-pressed', paused ? 'true' : 'false');
        btnPause.setAttribute('aria-label', paused ? 'Reprendre le défilement automatique' : 'Mettre en pause');
        btnPause.innerHTML = paused
          ? '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>'
          : '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect></svg>';
      }
      if (paused) stopAutoPlay();
      else startAutoPlay();
    }

    if (btnNext) {
      btnNext.addEventListener('click', function () {
        nextSlide();
        startAutoPlay();
      });
    }

    if (btnPrev) {
      btnPrev.addEventListener('click', function () {
        prevSlide();
        startAutoPlay();
      });
    }

    if (btnPause) {
      btnPause.addEventListener('click', function () {
        setPauseState(!isPaused);
      });
    }

    dots.forEach(function (dot, i) {
      dot.addEventListener('click', function () {
        goToSlide(i);
        startAutoPlay();
      });
    });

    wrapper.addEventListener('mouseenter', stopAutoPlay);
    wrapper.addEventListener('mouseleave', function () {
      if (!isPaused) startAutoPlay();
    });

    var touchStartX = 0;
    wrapper.addEventListener('touchstart', function (e) {
      stopAutoPlay();
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    wrapper.addEventListener('touchend', function (e) {
      var touchEndX = e.changedTouches[0].screenX;
      var diff = touchStartX - touchEndX;
      if (Math.abs(diff) > 40) {
        if (diff > 0) nextSlide();
        else prevSlide();
      }
      if (!isPaused) startAutoPlay();
    }, { passive: true });

    wrapper.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { prevSlide(); startAutoPlay(); }
      else if (e.key === 'ArrowRight') { nextSlide(); startAutoPlay(); }
    });

    goToSlide(0);
    startAutoPlay();
  }

  function escapeHtml(str) {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  window.HuafengUI = {
    createProductCard: createProductCard,
    createRayonCard: createRayonCard,
    renderProductsGrid: renderProductsGrid,
    initBannerCarousel: initBannerCarousel
  };
})();
