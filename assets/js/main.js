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

const MAIL_APP_WAIT = 1000;
const TOAST_DURATION = 2000;
const TOAST_FADE = 300;

const toast = document.createElement('p');
toast.className = 'toast';
toast.setAttribute('role', 'status');
toast.setAttribute('aria-live', 'polite');
document.body.append(toast);

let toastTimer;
let toastClearTimer;

function showToast(message) {
  clearTimeout(toastTimer);
  clearTimeout(toastClearTimer);
  toast.textContent = message;
  toast.classList.add('is-visible');

  toastTimer = setTimeout(() => {
    toast.classList.remove('is-visible');
    // Emptying the region after the fade lets a repeat "Copied!" be announced again.
    toastClearTimer = setTimeout(() => { toast.textContent = ''; }, TOAST_FADE);
  }, TOAST_DURATION);
}

function copyEmail(link) {
  const address = new URL(link.href).pathname;

  // Clipboard access needs the user's click, so the copy starts here and not after the wait.
  const copied = navigator.clipboard
    ? navigator.clipboard.writeText(address).then(() => true, () => false)
    : Promise.resolve(false);

  // Phones show their own mail app picker, so a pill on top of it would only get in the way.
  if (matchMedia('(pointer: coarse)').matches) return;

  // Browsers can't tell us whether a mail handler exists, so this is a heuristic:
  // if the page loses focus or is hidden right after the click, a mail app most likely opened.
  let mailAppOpened = false;
  const onLeave = () => { mailAppOpened = true; };
  window.addEventListener('blur', onLeave, { once: true });
  document.addEventListener('visibilitychange', onLeave, { once: true });

  setTimeout(async () => {
    window.removeEventListener('blur', onLeave);
    document.removeEventListener('visibilitychange', onLeave);
    if (mailAppOpened) return;
    showToast(await copied ? 'Copied!' : address);
  }, MAIL_APP_WAIT);
}

document.addEventListener('click', (event) => {
  const themeButton = event.target.closest('.theme-toggle');
  if (themeButton) {
    const dark = !isDark();
    applyTheme(dark);
    saveTheme(dark);
    return;
  }

  const emailLink = event.target.closest('a[href^="mailto:"]');
  if (emailLink) {
    copyEmail(emailLink);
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
