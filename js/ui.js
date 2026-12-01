/**
 * ui.js - Huafeng Tout à 1000 FCFA
 * Composants d'interface (Style Amazon / Alibaba) :
 * - Carte produit : Prix en haut, badge PHARE/NOUVEAU, favori, image/titre cliquables vers produit.html?id=...
 * - Référence produit et rayon affichés
 * - Sélecteur de quantité au-dessus, bouton Ajouter au panier en bas
 */

(function () {
  'use strict';

  var Data = window.HuafengData;
  var Cart = window.HuafengCart;
  var Layout = window.HuafengLayout;

  function createProductCard(product) {
    var card = document.createElement('article');
    card.className = 'product-card';
    card.setAttribute('data-product-id', product.id);

    var badgeHtml = '';
    if (product.phare) {
      badgeHtml = '<span class="product-card-badge badge-phare">PHARE</span>';
    } else if (product.nouveau) {
      badgeHtml = '<span class="product-card-badge">NOUVEAU</span>';
    }

    var rayonObj = Data ? Data.getRayonById(product.rayon) : null;
    var rayonName = rayonObj ? rayonObj.nom.split('&')[0].trim() : product.rayon;
    var detailUrl = 'produit.html?id=' + encodeURIComponent(product.id);
    var refLabel = product.ref ? 'Réf. ' + product.ref : '';

    card.innerHTML = '' +
      '<div class="product-card-topbar">' +
        '<span class="product-card-price">1 000 FCFA</span>' +
        '<div class="product-card-top-actions">' +
          badgeHtml +
          '<button type="button" class="favorite-btn" aria-label="Ajouter ' + escapeHtml(product.nom) + ' aux favoris" aria-pressed="false">' +
            '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z"></path></svg>' +
          '</button>' +
        '</div>' +
      '</div>' +

      '<a href="' + detailUrl + '" class="product-card-media" aria-label="Voir le détail de ' + escapeHtml(product.nom) + '">' +
        '<img src="' + escapeHtml(product.image) + '" alt="' + escapeHtml(product.nom) + '" class="product-card-img" loading="lazy" onerror="this.onerror=null; this.src=\'assets/placeholder.svg\';">' +
      '</a>' +

      '<div class="product-card-body">' +
        '<div class="product-card-meta">' +
          '<div class="product-card-submeta">' +
            '<span class="product-card-rayon">' + escapeHtml(rayonName) + '</span>' +
            (refLabel ? '<span class="product-card-ref">' + escapeHtml(refLabel) + '</span>' : '') +
          '</div>' +
          '<a href="' + detailUrl + '" class="product-card-title">' + escapeHtml(product.nom) + '</a>' +
        '</div>' +

        '<div class="product-card-actions">' +
          '<div class="qty-control" role="group" aria-label="Quantité à ajouter">' +
            '<button type="button" class="qty-btn btn-qty-minus" aria-label="Diminuer la quantité">−</button>' +
            '<span class="qty-display">1</span>' +
            '<button type="button" class="qty-btn btn-qty-plus" aria-label="Augmenter la quantité">+</button>' +
          '</div>' +

          '<button type="button" class="btn btn-card-add" aria-label="Ajouter ' + escapeHtml(product.nom) + ' au panier">' +
            '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>' +
            '<span>Ajouter au panier</span>' +
          '</button>' +
        '</div>' +
      '</div>';

    var productImage = card.querySelector('.product-card-img');
    var productMedia = card.querySelector('.product-card-media');
    if (productImage && productMedia) {
      productImage.addEventListener('load', function () {
        productMedia.classList.add('is-loaded');
      }, { once: true });
      if (productImage.complete && productImage.naturalWidth > 0) {
        productMedia.classList.add('is-loaded');
      }
    }

    attachProductCardEvents(card, product);
    return card;
  }

  function attachProductCardEvents(card, product) {
    var qtyDisplay = card.querySelector('.qty-display');
    var btnMinus = card.querySelector('.btn-qty-minus');
    var btnPlus = card.querySelector('.btn-qty-plus');
    var btnAdd = card.querySelector('.btn-card-add');
    var favoriteBtn = card.querySelector('.favorite-btn');

    var localQty = 1;

    function getFavorites() {
      try {
        var ids = JSON.parse(localStorage.getItem('huafeng_favorites') || '[]');
        return Array.isArray(ids) ? ids : [];
      } catch (e) {
        return [];
      }
    }

    function saveFavorites(ids) {
      try { localStorage.setItem('huafeng_favorites', JSON.stringify(ids)); } catch (e) {}
    }

    if (favoriteBtn) {
      var favorites = getFavorites();
      var isFavorite = favorites.indexOf(product.id) !== -1;
      favoriteBtn.classList.toggle('active', isFavorite);
      favoriteBtn.setAttribute('aria-pressed', isFavorite ? 'true' : 'false');
      favoriteBtn.addEventListener('click', function (event) {
        event.preventDefault();
        event.stopPropagation();
        var ids = getFavorites();
        var index = ids.indexOf(product.id);
        if (index === -1) ids.push(product.id);
        else ids.splice(index, 1);
        saveFavorites(ids);
        var active = ids.indexOf(product.id) !== -1;
        favoriteBtn.classList.toggle('active', active);
        favoriteBtn.setAttribute('aria-pressed', active ? 'true' : 'false');
        var count = document.getElementById('favorite-count');
        if (count) count.textContent = ids.length;
        if (Layout) Layout.showCartToast(active ? 'Produit ajouté aux favoris' : 'Produit retiré des favoris');
      });
    }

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

        btnAdd.style.backgroundColor = '#1E7E34';
        btnAdd.innerHTML = '' +
          '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>' +
          '<span>Ajouté (' + localQty + ') !</span>';

        setTimeout(function () {
          btnAdd.style.backgroundColor = '';
          btnAdd.innerHTML = '' +
            '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>' +
            '<span>Ajouter au panier</span>';
        }, 1400);

        window.dispatchEvent(new CustomEvent('huafeng:cart-updated'));

        if (Layout) {
          Layout.showCartToast('Ajouté : ' + localQty + 'x ' + product.nom + ' (1 000 F)');
        }
      });
    }
  }

  function createRayonCard(rayon, count) {
    var card = document.createElement('article');
    card.className = 'rayon-card';

    card.innerHTML = '' +
      '<div class="rayon-card-media">' +
        '<img src="' + escapeHtml(rayon.image) + '" alt="' + escapeHtml(rayon.nom) + '" class="rayon-card-img" loading="lazy" onerror="this.onerror=null; this.src=\'assets/placeholder.svg\';">' +
      '</div>' +
      '<div class="rayon-card-body">' +
        '<div class="rayon-card-header">' +
          '<h3 class="font-heading" style="font-size: 1.12rem;">' + escapeHtml(rayon.nom) + '</h3>' +
          '<span class="rayon-card-count">' + count + ' articles</span>' +
        '</div>' +
        '<p class="text-muted">' + escapeHtml(rayon.description) + '</p>' +
        '<div style="margin-top: 4px;">' +
          '<a href="rayon.html?r=' + encodeURIComponent(rayon.id) + '" class="btn btn-primary btn-sm" aria-label="Explorer le rayon ' + escapeHtml(rayon.nom) + '">' +
            '<span>Explorer ce rayon</span>' +
            '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"></path></svg>' +
          '</a>' +
        '</div>' +
      '</div>';

    return card;
  }

  function renderProductsGrid(container, productsList) {
    if (!container) return;
    container.innerHTML = '';

    if (!productsList || productsList.length === 0) {
      container.innerHTML = '' +
        '<div class="empty-state" style="grid-column: 1 / -1; background: #fff; border-radius: var(--radius-card); padding: 36px 20px; text-align: center; box-shadow: var(--shadow-card);">' +
          '<div style="width: 48px; height: 48px; border-radius: var(--radius-sm); background: var(--color-surface-subtle); display: inline-flex; align-items: center; justify-content: center; margin-bottom: 10px; color: var(--color-primary);">' +
            '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>' +
          '</div>' +
          '<h3 style="font-size: 1.15rem; margin-bottom: 6px;">Aucun article trouvé</h3>' +
          '<p class="text-muted">Aucun article ne correspond aux filtres appliqués. Essayez un autre mot-clé.</p>' +
        '</div>';
      return;
    }

    productsList.forEach(function (product) {
      var card = createProductCard(product);
      container.appendChild(card);
    });
  }

  function initBannerCarousel(wrapperId) {
    var wrapper = document.getElementById(wrapperId);
    if (!wrapper) return;

    var track = wrapper.querySelector('.carousel-track');
    var slides = wrapper.querySelectorAll('.carousel-slide');

    if (!track || slides.length === 0) return;

    var currentIndex = 0;
    var totalSlides = slides.length;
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
    }

    function nextSlide() {
      goToSlide(currentIndex + 1);
    }

    function prevSlide() {
      goToSlide(currentIndex - 1);
    }

    function startAutoPlay() {
      if (prefersReducedMotion) return;
      stopAutoPlay();
      autoPlayTimer = setInterval(nextSlide, 6000);
    }

    function stopAutoPlay() {
      if (autoPlayTimer) {
        clearInterval(autoPlayTimer);
        autoPlayTimer = null;
      }
    }

    wrapper.addEventListener('mouseenter', stopAutoPlay);
    wrapper.addEventListener('mouseleave', startAutoPlay);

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
      startAutoPlay();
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
