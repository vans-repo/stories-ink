// Progressive enhancement for every <form data-ajax>: inline validation errors,
// a "Sending…" state and an on-page confirmation, without leaving the page.
type Result = { ok: boolean; message: string; errors?: Record<string, string>; ref?: string };

declare global {
  interface Window { turnstile?: { reset: (el?: Element) => void } }
}

function clearErrors(form: HTMLFormElement) {
  form.querySelectorAll('[data-error-for]').forEach((el) => { el.textContent = ''; el.classList.add('hidden'); });
  form.querySelectorAll('[aria-invalid]').forEach((el) => el.removeAttribute('aria-invalid'));
}

function showErrors(form: HTMLFormElement, errors: Record<string, string>) {
  let first: HTMLElement | null = null;
  for (const [name, msg] of Object.entries(errors)) {
    const input = form.querySelector<HTMLElement>(`[name="${name}"]`);
    const slot = form.querySelector<HTMLElement>(`[data-error-for="${name}"]`);
    if (input) { input.setAttribute('aria-invalid', 'true'); first ??= input; }
    if (slot) { slot.textContent = msg; slot.classList.remove('hidden'); }
  }
  first?.focus();
}

document.querySelectorAll<HTMLFormElement>('form[data-ajax]').forEach((form) => {
  const shell = form.parentElement!;
  const status = form.querySelector<HTMLElement>('[data-status]')!;
  const button = form.querySelector<HTMLButtonElement>('button[type=submit]')!;
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearErrors(form);
    status.classList.add('hidden');
    button.disabled = true;
    button.textContent = 'Sending…';
    let result: Result;
    try {
      const res = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      result = await res.json();
    } catch {
      result = { ok: false, message: 'We couldn’t reach the server. Please check your connection and try again.' };
    }
    button.disabled = false;
    button.textContent = button.dataset.label ?? 'Send';
    if (result.ok) {
      const success = shell.querySelector<HTMLElement>('[data-success]')!;
      success.querySelector('[data-success-message]')!.textContent = result.message + (result.ref ? ` Your reference is ${result.ref}.` : '');
      form.hidden = true;
      success.hidden = false;
      success.focus();
      window.dispatchEvent(new CustomEvent('si:track', { detail: { name: `form_${form.dataset.form ?? 'submit'}` } }));
    } else {
      status.textContent = result.message;
      status.classList.remove('hidden');
      if (result.errors) showErrors(form, result.errors);
      window.turnstile?.reset();
    }
  });
});

export {};
