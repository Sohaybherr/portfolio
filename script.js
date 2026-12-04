(() => {
  const toggle = document.getElementById('themeToggle');
  const system = window.matchMedia('(prefers-color-scheme: light)');
  let preference = null;
  try { preference = localStorage.getItem('portfolio-theme'); } catch { /* Storage may be disabled. */ }
  const applyTheme = (light) => {
    document.body.classList.toggle('light', light);
    toggle.textContent = light ? 'Dark theme' : 'Light theme';
    toggle.setAttribute('aria-label', `Switch to ${light ? 'dark' : 'light'} theme`);
  };
  applyTheme(preference === 'light' || (preference !== 'dark' && system.matches));
  toggle.hidden = false;
  toggle.addEventListener('click', () => {
    const light = !document.body.classList.contains('light');
    preference = light ? 'light' : 'dark';
    applyTheme(light);
    try { localStorage.setItem('portfolio-theme', preference); } catch { /* Keep the session usable. */ }
  });
  system.addEventListener('change', (event) => { if (!preference) applyTheme(event.matches); });
  const openCase = () => {
    const target = document.getElementById(window.location.hash.slice(1));
    if (target?.tagName === 'DETAILS') target.open = true;
  };
  document.querySelectorAll('[data-open-case]').forEach((link) => {
    link.addEventListener('click', () => {
      const target = document.getElementById(link.hash.slice(1));
      if (target) target.open = true;
    });
  });
  window.addEventListener('hashchange', openCase);
  openCase();
  document.getElementById('year').textContent = new Date().getFullYear();
})();
