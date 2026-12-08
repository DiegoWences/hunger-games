/* Selector "Voz del narrador" de la preparación: Azure, voces de Claude o voces del navegador en el idioma de la página */
import { $ } from '../util.js';
import { esc } from '../ui.js';
import { S, saveOpts } from '../state.js';
import { lang, t } from '../i18n.js';
import { CLAUDE_VOICES, VOCES } from '../constants/voices.js';

/* la voz elegida se guarda por idioma: cambiar a inglés y volver no pierde la elección en español */
const clave = () => lang() === 'es' ? 'narrator' : 'narrator_' + lang();
export const narrador = () => S.opts[clave()];
export function setNarrador(v) { S.opts[clave()] = v; saveOpts(); }

export const navVoices = () => { try { return speechSynthesis.getVoices().filter(x => VOCES[lang()].navegador.test(x.lang)); } catch (e) { return []; } };

export function fillVoices() {
  const sel = $('voiceSel'), { az, tts } = S, V = VOCES[lang()];
  const list = az ? az.map(v => [v.name, `${v.label} (${t(v.gender === 'chica' ? 'womanTag' : 'manTag')})`]) : tts ? CLAUDE_VOICES.map(v => [v, v[0].toUpperCase() + v.slice(1)])
    : navVoices().map(v => [v.name, `${v.name.replace(/^Microsoft |Google /, '').replace(/ - .*$/, '')} (${v.lang})`]);
  sel.innerHTML = list.length ? list.map(([v, l]) => `<option value="${esc(v)}">${esc(l)}</option>`).join('') : `<option value="">${esc(t('systemVoice'))}</option>`;
  if (list.some(([v]) => v === narrador())) sel.value = narrador();
  else if (az) sel.value = (az.find(v => v.name === V.narrador) || az[0]).name;
  else if (!tts) { const d = navVoices().find(x => V.navegadorDefecto.test(x.lang)); if (d) sel.value = d.name; }
}
