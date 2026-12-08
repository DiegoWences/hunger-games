/* El narrador: lee la narración con la voz elegida y cada personaje de los diálogos con otra.
   Orden de preferencia: Azure (servidor local) → voces de Claude (claude.ai) → voz del navegador */
import { $ } from '../util.js';
import { hue } from '../ui.js';
import { S } from '../state.js';
import { genero } from '../gender.js';
import { azSpeak, azStop } from './azure.js';
import { navVoices, fillVoices, narrador } from './selector.js';
import { lang, t, lista } from '../i18n.js';
import { CLAUDE_VOICES, CLAUDE_VOZ_DEFECTO, VOCES } from '../constants/voices.js';

/* presentación del narrador entre dos intervenciones */
const reply = (prev, quien) => t('andSays', quien);
/* presentación de todo el diálogo de una vez: "Ana dice:", "Ana dice y Luis responde:",
   "Habla Ana, le responde Luis y después Ana otra vez:" (o lo mismo en inglés) */
function turnos(dialogo) {
  const q = dialogo.map(l => l.quien);
  if (q.length === 1) return t('says', q[0]);
  if (q.length === 2) return q[0] === q[1] ? t('says', q[0]) : t('saysReplies', q[0], q[1]);
  return t('speaksThen', q[0], q[1], lista(q.slice(2).map((n, i) => q.indexOf(n) < i + 2 ? t('again', n) : n)));
}

export function stopVoice() {
  azStop();
  try { S.tts && S.tts.stop(); } catch (e) {}
  try { window.speechSynthesis && speechSynthesis.cancel(); } catch (e) {}
}

/* voz de Azure de cada personaje de un diálogo: siempre de su mismo género, nunca la del narrador
   (salvo que sea la única de ese género) y, mientras queden, distinta para cada personaje del mismo género.
   Cada personaje tiene "su" voz preferida según su nombre, así suele sonar igual en todos sus diálogos */
export function vocesAzure(dialogo, narr) {
  const vo = {};
  for (const { quien } of dialogo) if (!vo[quien]) {
    const g = genero(quien) || (hue(quien) % 2 ? 'chica' : 'chico');
    const mismas = S.az.filter(v => v.gender === g).map(v => v.name);
    const pool = mismas.filter(v => v !== narr).length ? mismas.filter(v => v !== narr)
      : mismas.length ? mismas : VOCES[lang()][g];
    const start = hue(quien) % pool.length, orden = pool.map((_, k) => pool[(start + k) % pool.length]);
    const usadas = Object.values(vo);
    vo[quien] = orden.find(v => !usadas.includes(v)) || orden[0];
  }
  return vo;
}

/* con Azure cada línea va con su voz fija, así que el narrador puede presentar a cada uno justo antes de hablar */
function sayAzure(text, dialogo) {
  const narr = S.az.some(v => v.name === narrador()) ? narrador() : $('voiceSel').value || S.az[0].name;
  const vo = vocesAzure(dialogo, narr);
  const lines = [{ text: dialogo.length ? `${text} ${t('says', dialogo[0].quien)}` : text, voice: narr }];
  dialogo.forEach((l, i) => {
    if (i > 0) lines.push({ text: reply(dialogo[i - 1].quien, l.quien), voice: narr });
    lines.push({ text: l.dice, voice: vo[l.quien] });
  });
  return azSpeak(lines);
}

/* el narrador presenta a quien habla y después habla el personaje con su propia voz.
   Una línea corta suelta ("Y Ana dice:") se lee con la voz de otro idioma, así que todas las presentaciones
   van pegadas a la narración y después los personajes hablan seguidos, cada uno con su voz */
function sayClaude(text, dialogo) {
  const IDIOMA = VOCES[lang()].idioma;
  const narr = CLAUDE_VOICES.includes(narrador()) ? narrador() : CLAUDE_VOZ_DEFECTO, others = CLAUDE_VOICES.filter(v => v !== narr);
  const lines = [{ text: dialogo.length ? `${text} ${turnos(dialogo)}` : text, voice: narr, language: IDIOMA }];
  /* cada personaje tiene "su" voz, pero dentro de una conversación nunca se repite entre dos personajes */
  const vo = {};
  for (const { quien } of dialogo) if (!vo[quien]) {
    const taken = Object.values(vo), start = hue(quien) % others.length;
    vo[quien] = others.map((_, k) => others[(start + k) % others.length]).find(v => !taken.includes(v)) || others[start];
  }
  dialogo.forEach(l => lines.push({ text: l.dice, voice: vo[l.quien], language: IDIOMA }));
  return S.tts.speak(lines, { language: IDIOMA }).then(() => true, e => { if (e && e.code === 'not_granted') { S.tts = null; fillVoices(); } return false; });
}

function sayBrowser(text, dialogo) {
  if (dialogo.length) text += ' ' + dialogo.map((l, i) => `${i ? reply(dialogo[i - 1].quien, l.quien) : t('says', l.quien)} ${l.dice}`).join(' ');
  if (!window.speechSynthesis) return Promise.resolve(false);
  return new Promise(res => {
    try {
      const V = VOCES[lang()], u = new SpeechSynthesisUtterance(text); u.lang = V.idioma;
      const vs = navVoices(), v = vs.find(x => x.name === narrador()) || vs.find(x => V.navegadorDefecto.test(x.lang)) || vs[0];
      if (v) { u.voice = v; u.lang = v.lang; }
      u.onend = () => res(true); u.onerror = () => res(false); speechSynthesis.speak(u);
    } catch (e) { res(false); }
  });
}

/* devuelve true si ha hablado de verdad */
export async function say(text, dialogo = [], force = false) {
  if (!S.opts.voice && !force) return false;
  if (S.az) { const r = await sayAzure(text, dialogo); if (r !== null) return r; }
  if (S.tts) return sayClaude(text, dialogo);
  return sayBrowser(text, dialogo);
}
