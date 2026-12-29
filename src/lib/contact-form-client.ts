import { contactFieldNames, validateContact, type ContactDetails, type ContactErrors } from './contact-form';
import { createMailDraftOpener, hasFilledSpamTrap } from './mail-draft';

const form = document.querySelector<HTMLFormElement>('[data-contact-form]');
const status = form?.querySelector<HTMLElement>('[data-form-status]');
const fields = form?.querySelector<HTMLFieldSetElement>('fieldset');
const submit = form?.querySelector<HTMLButtonElement>('button[type="submit"]');

if (form && status && fields && submit) {
  let confirmationTimer: number | undefined;
  const openMailDraft = createMailDraftOpener();

  function setSubmitState(button: HTMLButtonElement, state: 'idle' | 'pending' | 'sent') {
    if (state === 'idle') button.removeAttribute('data-submit-state');
    else button.dataset.submitState = state;
    for (const label of button.querySelectorAll<HTMLElement>('[data-button-label]')) {
      label.setAttribute('aria-hidden', String(label.dataset.buttonLabel !== state));
    }
  }

  function restoreSubmitButton(button: HTMLButtonElement) {
    window.clearTimeout(confirmationTimer);
    setSubmitState(button, 'idle');
    button.disabled = false;
  }

  const controls = contactFieldNames.map(name => ({
    name,
    input: form.elements.namedItem(name) as HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement,
    error: form.querySelector<HTMLElement>(`[data-field-error="${name}"]`)!,
  }));

  function readDetails(): ContactDetails {
    return Object.fromEntries(controls.map(({ name, input }) => [name, input.value.trim()])) as ContactDetails;
  }

  function fieldErrors(details: ContactDetails): ContactErrors {
    const errors = validateContact(details);
    if (controls.some(({ name, input }) => name === 'email' && input.validity.typeMismatch)) {
      errors.email = 'Enter an email address in the format name@example.com.';
    }
    return errors;
  }

  function showError(control: typeof controls[number], message = '') {
    control.error.textContent = message;
    control.error.hidden = !message;
    if (message) control.input.setAttribute('aria-invalid', 'true');
    else control.input.removeAttribute('aria-invalid');
  }

  for (const control of controls) {
    if (control.input.required) {
      control.input.addEventListener('blur', () => {
        if (control.input.value || control.input.hasAttribute('aria-invalid')) {
          showError(control, fieldErrors(readDetails())[control.name]);
        }
      });
    }
    control.input.addEventListener('input', () => {
      if (control.input.hasAttribute('aria-invalid')) {
        showError(control, fieldErrors(readDetails())[control.name]);
      }
      status.textContent = '';
      if (submit.dataset.submitState === 'sent') restoreSubmitButton(submit);
    });
  }

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (submit.disabled) return;
    status.textContent = '';

    const recipient = form.dataset.email!;
    if (hasFilledSpamTrap(form)) {
      status.textContent = 'The draft could not be opened. Please email ' + recipient + ' directly.';
      return;
    }

    const details = readDetails();
    const errors = fieldErrors(details);
    for (const control of controls) showError(control, errors[control.name]);
    const firstInvalid = controls.find(control => errors[control.name]);
    if (firstInvalid) {
      status.textContent = 'Check the highlighted fields and try again.';
      firstInvalid.input.focus();
      return;
    }

    if (import.meta.env.DEV) {
      const endpoint = new URL(`${import.meta.env.BASE_URL}api/contact-test`, window.location.origin);
      if (new URLSearchParams(window.location.search).get('contact-test') === 'error') {
        endpoint.searchParams.set('result', 'error');
      }

      fields.disabled = true;
      submit.disabled = true;
      setSubmitState(submit, 'pending');
      status.textContent = 'Submitting test enquiry…';
      try {
        const response = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(details),
        });
        if (response.status === 422) {
          const result = await response.json() as { errors: ContactErrors };
          for (const control of controls) showError(control, result.errors[control.name]);
          status.textContent = 'Check the highlighted fields and try again.';
          const invalidControl = controls.find(control => result.errors[control.name]);
          fields.disabled = false;
          invalidControl?.input.focus();
        } else if (!response.ok) {
          status.textContent = 'The test enquiry could not be submitted. Your details are still here. Please try again.';
        } else {
          form.reset();
          status.textContent = 'Test enquiry received. No email was sent.';
          setSubmitState(submit, 'sent');
          confirmationTimer = window.setTimeout(() => restoreSubmitButton(submit), 3500);
        }
      } catch {
        status.textContent = 'The test enquiry could not be submitted. Your details are still here. Please try again.';
      } finally {
        fields.disabled = false;
        if (submit.dataset.submitState !== 'sent') restoreSubmitButton(submit);
      }
      return;
    }

    const subject = `Book a call — ${details.topic}`;
    const lines = [`Name: ${details.name}`, `Email: ${details.email}`];
    if (details.company) lines.push(`Company: ${details.company}`);
    lines.push(`Topic: ${details.topic}`, '', details.message);
    status.textContent = 'Review and send the draft in your email app. If it did not open, email ' + recipient + ' directly.';
    openMailDraft(recipient, subject, lines.join('\r\n'));
  });

  form.hidden = false;
}
