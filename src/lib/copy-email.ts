import { contactEmail } from './contact';

function legacyCopy(): boolean {
  const field = document.createElement('textarea');
  field.value = contactEmail;
  field.readOnly = true;
  field.style.cssText = 'position:fixed;opacity:0;pointer-events:none';
  document.body.appendChild(field);
  field.select();
  try {
    return document.execCommand('copy');
  } catch {
    return false;
  } finally {
    field.remove();
  }
}

for (const button of document.querySelectorAll<HTMLButtonElement>('[data-copy-email]')) {
  const label = button.querySelector<HTMLElement>('[data-copy-label]');
  if (!label) continue;

  const initialLabel = label.textContent;
  let timer: ReturnType<typeof setTimeout>;
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(contactEmail);
    } catch {
      if (!legacyCopy()) return;
      button.focus({ preventScroll: true });
    }

    label.textContent = label.dataset.copiedText ?? 'copied';
    clearTimeout(timer);
    timer = setTimeout(() => {
      label.textContent = initialLabel;
    }, 1600);
  });
}
