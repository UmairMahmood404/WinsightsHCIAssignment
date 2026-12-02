(() => {
  const storageKey = 'winsights-theme';
  const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
  const root = document.documentElement;
  const themeColor = document.querySelector('meta[name="theme-color"]');
  let manualTheme;
  let toggle;

  function readTheme() {
    try {
      const saved = localStorage.getItem(storageKey);
      manualTheme = saved === 'dark' || saved === 'light' ? saved : null;
    } catch {
      // Keep the current choice if storage is unavailable.
    }
  }

  function applyTheme() {
    const theme = manualTheme ?? (systemTheme.matches ? 'dark' : 'light');
    root.dataset.theme = theme;
    themeColor.content = theme === 'dark' ? '#1B1E23' : '#FFF6EB';
    if (toggle) toggle.setAttribute('aria-checked', String(theme === 'dark'));
  }

  readTheme();
  applyTheme();

  systemTheme.addEventListener('change', applyTheme);
  window.addEventListener('storage', (event) => {
    if (event.key === storageKey || event.key === null) {
      readTheme();
      applyTheme();
    }
  });
  window.addEventListener('pageshow', () => {
    readTheme();
    applyTheme();
  });

  document.addEventListener('DOMContentLoaded', () => {
    toggle = document.querySelector('.theme-toggle');
    if (!toggle) return;
    applyTheme();
    toggle.hidden = false;
    toggle.addEventListener('click', () => {
      manualTheme = root.dataset.theme === 'dark' ? 'light' : 'dark';
      try {
        localStorage.setItem(storageKey, manualTheme);
      } catch {
        // The switch still works for this page.
      }
      applyTheme();
    });
  });
})();
