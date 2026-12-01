document.addEventListener('DOMContentLoaded', function () {
  var productCarouselEl = document.getElementById('carouselProducto');
  if (productCarouselEl) {
    var productCarousel = new bootstrap.Carousel(productCarouselEl, {
      touch: true,
      interval: false
    });

    var slides = productCarouselEl.querySelectorAll('.carousel-inner .carousel-item');
    var thumbContainer = document.getElementById('carouselProductoThumbnails');
    if (thumbContainer) {
      if (slides.length < 2) {
        thumbContainer.style.display = 'none';
      } else {
        thumbContainer.innerHTML = '';
        slides.forEach(function (slide, idx) {
          var img = slide.querySelector('img');
          var thumb = document.createElement('img');
          thumb.src = img ? img.src : '';
          thumb.className = 'thumb' + (idx === 0 ? ' active' : '');
          thumb.dataset.bsTarget = '#carouselProducto';
          thumb.dataset.bsSlideTo = idx;
          thumb.alt = 'Imagen ' + (idx + 1);
          thumbContainer.appendChild(thumb);
        });

        var thumbnails = thumbContainer.querySelectorAll('.thumb');
        thumbnails.forEach(function (thumb, idx) {
          thumb.addEventListener('click', function () {
            productCarousel.to(idx);
          });
        });

        productCarouselEl.addEventListener('slide.bs.carousel', function (e) {
          thumbnails.forEach(function (thumb) {
            thumb.classList.remove('active');
          });

          if (thumbnails[e.to]) {
            thumbnails[e.to].classList.add('active');
          }
        });
      }
    }
  }

  var promotionsCarouselEl = document.getElementById('carouselPromociones');
  if (promotionsCarouselEl) {
    /* Cambio automatico cada 6 s; se pausa al pasar el mouse o enfocar. Sin autoplay si el usuario prefiere menos movimiento. */
    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    new bootstrap.Carousel(promotionsCarouselEl, {
      touch: true,
      interval: reduceMotion ? false : 6000,
      ride: reduceMotion ? false : 'carousel',
      pause: 'hover'
    });

    var promotionDots = promotionsCarouselEl.querySelectorAll('.carousel-indicators button');
    promotionsCarouselEl.addEventListener('slide.bs.carousel', function (e) {
      promotionDots.forEach(function (dot, idx) {
        var isActive = idx === e.to;
        dot.classList.toggle('active', isActive);
        dot.setAttribute('aria-current', isActive ? 'true' : 'false');
      });
    });
  }
});
