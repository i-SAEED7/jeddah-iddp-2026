(() => {
  const dialog = document.getElementById('booth-sheet');
  document.querySelectorAll('button[data-booth],button[data-service]').forEach(pin => {
    pin.disabled = false;
    pin.addEventListener('click', () => {
      const record = document.getElementById(pin.dataset.service || `booth-${pin.dataset.booth}`);
      dialog.querySelector('h2').textContent = record.querySelector('h3').textContent;
      dialog.querySelector('.sheet-content').replaceChildren(...[...record.querySelectorAll('p')].map(p => p.cloneNode(true)));
      dialog.showModal();
      dialog.addEventListener('close', () => pin.focus(), {once:true});
    });
  });
  const plan = document.getElementById('map-plan');
  const surface = plan.closest('.map-surface'), viewport = plan.closest('.map-scroll');
  const full = document.getElementById('zoom-full'), initialZoom = 1.25;
  const minus = document.getElementById('zoom-minus'), plus = document.getElementById('zoom-plus');
  const reset = document.getElementById('zoom-reset'), status = document.getElementById('zoom-status');
  let zoom = initialZoom, priorScroll;
  function change(next) {
    zoom = Math.min(2, Math.max(1, next));
    plan.style.setProperty('--map-scale', zoom);
    minus.disabled = zoom === 1;
    plus.disabled = zoom === 2;
    status.textContent = `${Math.round(zoom * 100)}٪`;
    viewport.scrollLeft = (viewport.scrollWidth - viewport.clientWidth) / 2;
  }
  function setOverview(active) {
    if (active) priorScroll = [viewport.scrollLeft, viewport.scrollTop];
    surface.classList.toggle('is-overview', active);
    document.body.classList.toggle('map-overview', active);
    document.querySelectorAll('.map-header,.reading').forEach(el => { el.inert = active; });
    full.setAttribute('aria-pressed', String(active));
    full.title = active ? 'الخروج من ملء الشاشة' : 'ملء الشاشة';
    if (active) {
      minus.disabled = plus.disabled = reset.disabled = true;
      status.textContent = 'المخطط كاملًا';
    } else {
      reset.disabled = false;
      change(zoom);
    }
    viewport.scrollTo(...(active ? [0, 0] : priorScroll));
    full.focus({preventScroll:true});
  }
  full.addEventListener('click', () => setOverview(!surface.classList.contains('is-overview')));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !dialog.open && surface.classList.contains('is-overview')) {
      e.preventDefault();
      setOverview(false);
    }
  });
  plus.addEventListener('click', () => change(zoom + .25));
  minus.addEventListener('click', () => change(zoom - .25));
  reset.addEventListener('click', () => change(initialZoom));
  change(initialZoom);
})();
