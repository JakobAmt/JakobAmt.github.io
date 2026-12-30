// Color theme switch: blue (default) and dark (grey with red).
// Load it in <head> WITHOUT defer, so the saved theme is applied before the page is drawn.
// The colors themselves are at the top of style.css.
(() => {
  const THEMES = [
    { id: 'blue', label: 'blue' },
    { id: 'dark', label: 'dark grey and red' }
  ];
  const KEY = 'theme';
  const root = document.documentElement;

  // localStorage can be blocked (private mode), so the button must work without it
  function load() {
    try { return localStorage.getItem(KEY); } catch { return null; }
  }
  function save(id) {
    try { localStorage.setItem(KEY, id); } catch { /* theme just won't be remembered */ }
  }

  // The dark theme used to be two, 'grey' and 'red'; visitors may still have those saved
  let saved = load();
  if (saved === 'grey' || saved === 'red') saved = 'dark';
  let index = Math.max(0, THEMES.findIndex(t => t.id === saved));
  root.dataset.theme = THEMES[index].id;

  document.addEventListener('DOMContentLoaded', () => {
    const navRow = document.querySelector('.nav-table table tr');
    if (!navRow) return;

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'theme-button';

    function apply() {
      const next = THEMES[(index + 1) % THEMES.length];
      root.dataset.theme = THEMES[index].id;
      button.title = `Switch to ${next.label}`;
      button.setAttribute('aria-label', `Color theme: ${THEMES[index].label}. Switch to ${next.label}`);
      window.dispatchEvent(new Event('themechange')); // flowfield.js listens for this
    }

    button.addEventListener('click', () => {
      index = (index + 1) % THEMES.length;
      save(THEMES[index].id);
      apply();
    });

    const cell = document.createElement('td');
    cell.className = 'theme-cell';
    cell.appendChild(button);
    navRow.appendChild(cell);
    apply();
  });
})();
