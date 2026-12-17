const STORAGE_KEY = 'dm-theme';
const root = document.documentElement;
const themeToggles = document.querySelectorAll('.theme-toggle');
const themeColor = document.querySelector('meta[name="theme-color"]');

const isDark = () => root.dataset.theme === 'dark';

function applyTheme(dark) {
  if (dark) root.dataset.theme = 'dark';
  else delete root.dataset.theme;

  themeToggles.forEach((button) => button.setAttribute('aria-pressed', String(dark)));
  themeColor?.setAttribute('content', dark ? '#161616' : '#ffffff');
}

function saveTheme(dark) {
  // Storage can throw in private browsing; the toggle should still work for this page view.
  try {
    localStorage.setItem(STORAGE_KEY, dark ? 'dark' : 'light');
  } catch {}
}

// The home page list stays a plain <ul> so every project is in the HTML for search engines
// and readers without JS; the button only hides the older ones.
function toggleMore(button) {
  const open = button.getAttribute('aria-expanded') !== 'true';
  const list = document.getElementById(button.getAttribute('aria-controls'));
  if (!list) return;

  list.querySelectorAll('[data-extra]').forEach((item) => { item.hidden = !open; });
  button.setAttribute('aria-expanded', String(open));
  button.querySelector('.more-label').textContent = open ? 'Show less' : 'Show more';
}

document.addEventListener('click', (event) => {
  const themeButton = event.target.closest('.theme-toggle');
  if (themeButton) {
    const dark = !isDark();
    applyTheme(dark);
    saveTheme(dark);
    return;
  }

  const moreButton = event.target.closest('.more-toggle');
  if (moreButton) toggleMore(moreButton);
});

window.addEventListener('storage', (event) => {
  if (event.key !== STORAGE_KEY || !event.newValue) return;
  applyTheme(event.newValue === 'dark');
});

applyTheme(isDark());
