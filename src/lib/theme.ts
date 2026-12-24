const sessionKey = 'volum-theme';
const rememberedKey = 'volum-remembered-theme';
const root = document.documentElement;

for (const button of document.querySelectorAll<HTMLButtonElement>('.theme-switch')) {
  button.addEventListener('click', () => {
    const current = root.dataset.theme ?? '1';
    const next = current === '1' ? '2' : current === '2' ? '3' : '1';
    root.dataset.theme = next;

    try {
      sessionStorage.setItem(sessionKey, next);
    } catch {
      // Theme switching still works on this page.
    }

    try {
      if (localStorage.getItem(rememberedKey) !== null) {
        localStorage.setItem(rememberedKey, next);
      }
    } catch {
      // The browser can block persistent storage.
    }
  });
}

const settings = document.querySelector<HTMLElement>('[data-theme-settings]');
const remember = settings?.querySelector<HTMLInputElement>('input');
const status = settings?.querySelector<HTMLElement>('[role="status"]');

if (settings && remember && status) {
  settings.hidden = false;
  try {
    remember.checked = localStorage.getItem(rememberedKey) !== null;
  } catch {
    remember.disabled = true;
    status.textContent = 'Your browser has blocked persistent storage.';
  }

  remember.addEventListener('change', () => {
    try {
      if (remember.checked) {
        localStorage.setItem(rememberedKey, root.dataset.theme ?? '1');
        status.textContent = 'This browser will remember your color scheme.';
      } else {
        localStorage.removeItem(rememberedKey);
        status.textContent = 'Your saved color scheme was removed.';
      }
    } catch {
      remember.checked = !remember.checked;
      status.textContent = 'Your browser could not update this preference.';
    }
  });
}
