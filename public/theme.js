(() => {
  const system = matchMedia('(prefers-color-scheme: dark)');
  let choice;
  try { choice = localStorage.getItem('portfolio-theme'); } catch {}
  const apply = () => {
    const dark = choice === 'dark' || (choice !== 'light' && system.matches);
    document.documentElement.classList.toggle('dark', dark);
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#201f1c' : '#faf8f2');
    const button = document.querySelector('#mode');
    if (button) button.textContent = dark ? 'Light mode' : 'Dark mode';
    window.dispatchEvent(new Event('portfolio-theme'));
  };
  window.togglePortfolioTheme = () => {
    choice = document.documentElement.classList.contains('dark') ? 'light' : 'dark';
    try { localStorage.setItem('portfolio-theme', choice); } catch {}
    apply();
  };
  system.addEventListener('change', apply);
  window.addEventListener('storage', e => {
    if (e.key === 'portfolio-theme') { choice = e.newValue; apply(); }
  });
  document.addEventListener('DOMContentLoaded', () => {
    document.querySelector('#mode')?.addEventListener('click', window.togglePortfolioTheme);
    apply();
  });
  apply();
})();
