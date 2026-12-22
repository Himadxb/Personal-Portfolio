// Runs before first paint so the page never flashes the wrong theme.
// Choices: 'system' (follow the OS), 'light' or 'dark'. Shared by every page on the site.
(() => {
  const system = matchMedia('(prefers-color-scheme: dark)');
  const KEY = 'portfolio-theme';
  let choice = 'system';
  try { choice = localStorage.getItem(KEY) || 'system'; } catch {}

  const isDark = () => choice === 'dark' || (choice === 'system' && system.matches);
  const apply = () => {
    const dark = isDark();
    const root = document.documentElement;
    root.classList.toggle('dark', dark);
    root.dataset.themeChoice = choice;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#111315' : '#fafaf9');
    const button = document.querySelector('#mode');
    if (button) {
      button.textContent = dark ? 'Light theme' : 'Dark theme';
      button.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
    }
    window.dispatchEvent(new Event('portfolio-theme'));
  };

  window.getPortfolioTheme = () => choice;
  window.setPortfolioTheme = next => {
    choice = next;
    try { next === 'system' ? localStorage.removeItem(KEY) : localStorage.setItem(KEY, next); } catch {}
    apply();
  };
  window.togglePortfolioTheme = () => window.setPortfolioTheme(isDark() ? 'light' : 'dark');

  system.addEventListener('change', apply);
  window.addEventListener('storage', e => {
    if (e.key === KEY) { choice = e.newValue || 'system'; apply(); }
  });
  document.addEventListener('DOMContentLoaded', () => {
    document.querySelector('#mode')?.addEventListener('click', window.togglePortfolioTheme);
    apply();
  });
  apply();
})();
