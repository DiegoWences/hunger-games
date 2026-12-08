/* Piezas de HTML reutilizables: avatares e ilustraciones */
import { ART, TIPO_RE } from './constants/illustrations.js';
import { t } from './i18n.js';

export const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const hue = n => { let h = 0; for (const c of n) h = (h * 31 + c.charCodeAt(0)) % 360; return h; };
const initials = n => n.trim().split(/\s+/).slice(0, 2).map(w => w[0]).join('').toUpperCase();
export const av = (n, cls = '', dist = 0) => `<span class="av ${cls}" style="background:hsl(${hue(n)} 75% 62%)" title="${esc(n)}${dist ? ' · ' + t('district', dist) : ''}">${esc(initials(n))}${dist ? `<i class="dn">${dist}</i>` : ''}</span>`;

export function art(e) {
  const t = e.tipo || (TIPO_RE.find(([, re]) => re.test(e.texto)) || ['arena'])[0];
  return `<svg class="art" viewBox="0 0 120 120" aria-hidden="true">${ART[t].replace(/<(path|circle|ellipse|rect)\b/g, '$& pathLength="1"')}</svg>`;
}
