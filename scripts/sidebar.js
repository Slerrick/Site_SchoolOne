(() => {
  const toggle = document.querySelector('.alumni-toggle');
  const panel = document.querySelector('.alumni-panel');
  const scrim = document.querySelector('.alumni-scrim');
  const close = document.querySelector('.alumni-close');
  if (!toggle || !panel || !scrim || !close) return;
  const setOpen = (open) => {
    panel.classList.toggle('is-open', open);
    panel.setAttribute('aria-hidden', String(!open));
    toggle.setAttribute('aria-expanded', String(open));
    scrim.hidden = !open;
    document.body.classList.toggle('menu-open', open);
    if (open) close.focus(); else toggle.focus();
  };
  toggle.addEventListener('click', () => setOpen(true));
  close.addEventListener('click', () => setOpen(false));
  scrim.addEventListener('click', () => setOpen(false));
  panel.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setOpen(false)));
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape' && panel.classList.contains('is-open')) setOpen(false); });
})();
