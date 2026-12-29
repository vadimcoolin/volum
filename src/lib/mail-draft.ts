export const spamTrapName = 'website';

export function hasFilledSpamTrap(form: HTMLFormElement) {
  const trap = form.elements.namedItem(spamTrapName);
  return trap instanceof HTMLInputElement && Boolean(trap.value.trim());
}

export function createMailDraftOpener() {
  let previousDraft = '';
  let previousOpenedAt = -Infinity;

  return (recipient: string, subject: string, body: string) => {
    const normalizedBody = body.replace(/\r\n?|\n/g, '\r\n');
    const draft = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(normalizedBody)}`;
    const now = performance.now();
    if (draft === previousDraft && now - previousOpenedAt < 2000) return;

    previousDraft = draft;
    previousOpenedAt = now;
    window.location.assign(draft);
  };
}
