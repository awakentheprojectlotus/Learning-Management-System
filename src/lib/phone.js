export function digitsOf(value) {
  return String(value || '').replace(/\D/g, '');
}

export function isValidPhone(value) {
  const raw = String(value || '').trim();
  if (!raw) return true;
  if (!/^[+\d\s().-]+$/.test(raw)) return false;
  const digits = digitsOf(raw);
  return digits.length >= 6 && digits.length <= 15;
}

export function telHref(value) {
  const digits = String(value || '').replace(/[^\d+]/g, '');
  return `tel:${digits}`;
}

export async function copyText(value) {
  const text = String(value || '');
  if (!text) return false;
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    /* fall through */
  }
  const area = document.createElement('textarea');
  area.value = text;
  area.setAttribute('readonly', '');
  area.style.position = 'fixed';
  area.style.opacity = '0';
  document.body.appendChild(area);
  area.select();
  let ok = false;
  try {
    ok = document.execCommand('copy');
  } catch {
    ok = false;
  }
  area.remove();
  return ok;
}
