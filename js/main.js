/* Hygolet 2027 - interacciones de demostracion (solo visual, sin backend) */
document.addEventListener('DOMContentLoaded', function () {

  /* Stepper de cantidad: [data-qty] contiene [data-qty-minus], [data-qty-plus] y [data-qty-value] */
  document.querySelectorAll('[data-qty]').forEach(function (box) {
    var value = box.querySelector('[data-qty-value]');
    var min = parseInt(box.dataset.min || '1', 10);
    var max = parseInt(box.dataset.max || '99', 10);
    var minus = box.querySelector('[data-qty-minus]');
    var plus = box.querySelector('[data-qty-plus]');

    function render(n) {
      value.textContent = n;
      if (minus) minus.disabled = n <= min;
      if (plus) plus.disabled = n >= max;
    }

    render(parseInt(value.textContent, 10) || min);
    if (minus) minus.addEventListener('click', function () { render(Math.max(min, parseInt(value.textContent, 10) - 1)); });
    if (plus) plus.addEventListener('click', function () { render(Math.min(max, parseInt(value.textContent, 10) + 1)); });
  });

  /* Toast "agregado al carrito": [data-add-to-cart] muestra #toastCarrito */
  var toastEl = document.getElementById('toastCarrito');
  if (toastEl) {
    var toast = bootstrap.Toast.getOrCreateInstance(toastEl, { delay: 6000 });
    document.querySelectorAll('[data-add-to-cart]').forEach(function (btn) {
      btn.addEventListener('click', function () { toast.show(); });
    });
    if (toastEl.dataset.autoshow === 'true') toast.show();
  }

  /* Validacion visual de formularios de Bootstrap (sin enviar) */
  document.querySelectorAll('form.needs-validation').forEach(function (form) {
    form.addEventListener('submit', function (event) {
      if (!form.checkValidity()) {
        event.preventDefault();
        event.stopPropagation();
      } else if (form.dataset.demoNext) {
        event.preventDefault();
        window.location.href = form.dataset.demoNext;
      }
      form.classList.add('was-validated');
    });
  });

  /* Quitar linea de carrito (maqueta) */
  document.querySelectorAll('[data-remove-item]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.closest('.cart-item');
      if (item) item.classList.add('d-none');
    });
  });

  /* Copiar texto: [data-copy="texto"] */
  document.querySelectorAll('[data-copy]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (navigator.clipboard) navigator.clipboard.writeText(btn.dataset.copy);
      var original = btn.innerHTML;
      btn.innerHTML = '<i class="bi bi-check2 me-1"></i>Copiado';
      setTimeout(function () { btn.innerHTML = original; }, 1800);
    });
  });

  /* Barras de chips deslizables: scroll nativo con el dedo + arrastre con mouse (pruebas en escritorio) */
  document.querySelectorAll('.chip-scroll').forEach(function (row) {
    var down = false, moved = false, startX = 0, startLeft = 0;
    row.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'touch') return; /* el dedo usa el scroll nativo */
      down = true; moved = false; startX = e.clientX; startLeft = row.scrollLeft;
    });
    row.addEventListener('pointermove', function (e) {
      if (!down) return;
      var dx = e.clientX - startX;
      if (Math.abs(dx) > 4) moved = true;
      row.scrollLeft = startLeft - dx;
    });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (ev) {
      row.addEventListener(ev, function () { down = false; });
    });
    row.addEventListener('click', function (e) {
      if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; }
    }, true);
    row.querySelectorAll('a').forEach(function (a) { a.setAttribute('draggable', 'false'); });
  });

  /* Boton "+ Agregar" de las cards: cada clic suma una pieza y actualiza el badge del carrito */
  function bumpHeaderCart() {
    document.querySelectorAll('a[aria-label="Ver carrito"]').forEach(function (link) {
      var badge = link.querySelector('.badge');
      if (!badge) {
        badge = document.createElement('span');
        badge.className = 'position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger text-white small';
        badge.textContent = '0';
        link.appendChild(badge);
      }
      var n = parseInt(badge.childNodes[0].textContent, 10) || 0;
      badge.childNodes[0].textContent = n + 1;
    });
  }

  document.querySelectorAll('[data-card-add]').forEach(function (btn) {
    var count = 0;
    var label = btn.querySelector('[data-card-label]');
    btn.addEventListener('click', function () {
      count += 1;
      btn.classList.add('is-added');
      label.textContent = 'En carrito · ' + count;
      bumpHeaderCart();
    });
  });

  /* Menu de orden: actualiza la etiqueta de la pildora */
  document.querySelectorAll('[data-sort-option]').forEach(function (opt) {
    opt.addEventListener('click', function (e) {
      e.preventDefault();
      var menu = opt.closest('.dropdown');
      menu.querySelector('[data-sort-label]').textContent = opt.textContent;
      menu.querySelectorAll('.dropdown-item').forEach(function (i) { i.classList.remove('active'); });
      opt.classList.add('active');
    });
  });

  /* Formularios de demostracion que muestran un mensaje de exito en lugar de enviar */
  document.querySelectorAll('form[data-demo-success]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.checkValidity()) return;
      form.classList.add('d-none');
      var ok = document.getElementById(form.dataset.demoSuccess);
      if (ok) { ok.classList.remove('d-none'); ok.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
    });
  });

  /* Selector de moneda del pie de pagina: solo actualiza la etiqueta (maqueta) */
  document.querySelectorAll('[data-currency-option]').forEach(function (opt) {
    opt.addEventListener('click', function (e) {
      e.preventDefault();
      var dd = opt.closest('.dropdown');
      dd.querySelector('[data-currency-label]').textContent = opt.textContent;
      dd.querySelectorAll('.dropdown-item').forEach(function (i) { i.classList.remove('active'); });
      opt.classList.add('active');
    });
  });

  /* Rastreo (maqueta): muestra el folio escrito en el titulo */
  document.querySelectorAll('[data-track-form]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var input = form.querySelector('input');
      if (!input.value.trim()) { input.focus(); return; }
      document.querySelectorAll('[data-track-folio]').forEach(function (el) { el.textContent = input.value.trim(); });
    });
  });

  /* Marcas: filtro por linea y busqueda por nombre (maqueta, sin backend) */
  var brandGrid = document.querySelector('[data-brand-grid]');
  if (brandGrid) {
    var line = 'todas', query = '';
    var cards = brandGrid.querySelectorAll('[data-brand]');
    var empty = document.querySelector('[data-brand-empty]');
    var apply = function () {
      var visible = 0;
      cards.forEach(function (c) {
        var ok = (line === 'todas' || c.dataset.lines.split(' ').indexOf(line) > -1) && c.dataset.name.indexOf(query) > -1;
        c.classList.toggle('d-none', !ok);
        if (ok) visible += 1;
      });
      if (empty) empty.classList.toggle('d-none', visible > 0);
    };
    document.querySelectorAll('[data-brand-filter]').forEach(function (chip) {
      chip.addEventListener('click', function () {
        line = chip.dataset.brandFilter;
        document.querySelectorAll('[data-brand-filter]').forEach(function (c) {
          var on = c === chip;
          c.classList.toggle('chip--active', on);
          c.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
        apply();
      });
    });
    var search = document.querySelector('[data-brand-search]');
    if (search) search.addEventListener('input', function () { query = search.value.trim().toLowerCase(); apply(); });
  }
});
