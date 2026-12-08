/* Selector "Voz del narrador" de la preparación: Azure, voces de Claude o voces en español del navegador */
import { $ } from '../util.js';
import { esc } from '../ui.js';
import { S } from '../state.js';
import { azName } from './azure.js';
import { CLAUDE_VOICES, AZ_CHICO, AZ_CHICA, AZ_NARRADOR } from '../constants/voices.js';

export const esVoices = () => { try { return speechSynthesis.getVoices().filter(x => /^es/i.test(x.lang)); } catch (e) { return []; } };

export function fillVoices() {
  const sel = $('voiceSel'), { az, tts, opts } = S;
  const list = az ? az.map(v => [v.name, `${v.label} (${v.gender === 'chica' ? 'mujer' : 'hombre'})`]) : tts ? CLAUDE_VOICES.map(v => [v, v[0].toUpperCase() + v.slice(1)])
    : esVoices().map(v => [v.name, `${v.name.replace(/^Microsoft |Google /, '').replace(/ - .*$/, '')} (${v.lang})`]);
  sel.innerHTML = list.length ? list.map(([v, l]) => `<option value="${esc(v)}">${esc(l)}</option>`).join('') : '<option value="">La voz del sistema</option>';
  if (list.some(([v]) => v === opts.narrator)) sel.value = opts.narrator;
  else if (az) sel.value = (az.find(v => v.name === AZ_NARRADOR) || az[0]).name;
  else if (!tts) { const es = esVoices().find(x => /^es(-|_)ES/i.test(x.lang)); if (es) sel.value = es.name; }
  $('voiceNote').textContent = az ? `Voces de Azure. En los diálogos los hombres hablan con ${azName(AZ_CHICO[0])} y las mujeres con ${azName(AZ_CHICA[0])}.` : tts ? 'Voces de Claude. Los personajes de los diálogos hablan con las otras.' : list.length ? 'Voces en español de este navegador.' : 'Este navegador no tiene voces en español instaladas.';
}
