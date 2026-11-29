/**
 * Design-partner form: client-side validation plus a pluggable submit provider.
 * The provider and endpoint come from config.ts (via data attributes), never hardcoded.
 */
export type Submission = Record<string, string | string[]>;
type Errors = { required: string; email: string; tools: string; other: string };

export const providers: Record<string, (data: Submission, endpoint: string) => Promise<void>> = {
  // No-op: nothing leaves the browser. Default until a real provider is configured.
  console: async (data) => {
    console.info('[apply-form] console provider: submission not sent anywhere', data);
  },
  // Formspree-style endpoints accept JSON with an Accept header and return 2xx on success.
  formspree: async (data, endpoint) => post(endpoint, data),
  // Any URL that accepts a JSON POST, e.g. your own serverless function.
  webhook: async (data, endpoint) => post(endpoint, data),
};

async function post(endpoint: string, data: Submission) {
  if (!endpoint) throw new Error('No form endpoint configured');
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error(`Form endpoint returned ${res.status}`);
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function initApplyForm(form: HTMLFormElement, msg: Errors) {
  const q = <T extends Element>(s: string) => form.querySelector<T>(s)!;
  const other = q<HTMLElement>('[data-other]');
  const otherInput = q<HTMLInputElement>('#f-other');
  const tools = [...form.querySelectorAll<HTMLInputElement>('input[name="tools"]')];
  const otherBox = tools.find((t) => t.value === 'Other');
  const submit = q<HTMLButtonElement>('[data-submit]');
  const success = q<HTMLElement>('[data-success]');
  const error = q<HTMLElement>('[data-error]');
  const result = q<HTMLElement>('[data-result]');

  otherBox?.addEventListener('change', () => {
    other.hidden = !otherBox.checked;
    if (otherBox.checked) otherInput.focus();
  });

  const setErr = (id: string, text: string, el?: HTMLElement) => {
    q<HTMLElement>(`#${id}-err`).textContent = text;
    el?.setAttribute('aria-invalid', String(Boolean(text)));
  };

  const validate = () => {
    const bad: HTMLElement[] = [];
    for (const id of ['f-name', 'f-email', 'f-company', 'f-role', 'f-volume']) {
      const el = q<HTMLInputElement>(`#${id}`);
      const v = el.value.trim();
      const text = !v ? msg.required : id === 'f-email' && !EMAIL.test(v) ? msg.email : '';
      setErr(id, text, el);
      if (text) bad.push(el);
    }
    const anyTool = tools.some((t) => t.checked);
    setErr('f-tools', anyTool ? '' : msg.tools);
    if (!anyTool) bad.push(tools[0]!);
    const needOther = Boolean(otherBox?.checked) && !otherInput.value.trim();
    setErr('f-other', needOther ? msg.other : '', otherInput);
    if (needOther) bad.push(otherInput);
    return bad;
  };

  // Re-check a field once the user has fixed it.
  form.addEventListener('input', (e) => {
    if ((e.target as HTMLElement).getAttribute('aria-invalid') === 'true') validate();
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    success.hidden = error.hidden = true;
    const bad = validate();
    if (bad.length) {
      bad[0]!.focus();
      return;
    }
    const fd = new FormData(form);
    const data: Submission = {
      name: String(fd.get('name')).trim(),
      email: String(fd.get('email')).trim(),
      company: String(fd.get('company')).trim(),
      role: String(fd.get('role')).trim(),
      tools: fd.getAll('tools').map(String),
      toolsOther: String(fd.get('toolsOther') ?? '').trim(),
      volume: String(fd.get('volume')),
      mistake: String(fd.get('mistake') ?? '').trim(),
    };
    const provider = providers[form.dataset.provider ?? 'console'] ?? providers.console!;
    submit.disabled = true;
    submit.textContent = submit.dataset.sending!;
    try {
      await provider(data, form.dataset.endpoint ?? '');
      success.hidden = false;
      form.reset();
      other.hidden = true;
    } catch (err) {
      console.error('[apply-form]', err);
      error.hidden = false;
    } finally {
      submit.disabled = false;
      submit.textContent = submit.dataset.label!;
      result.focus();
    }
  });
}
