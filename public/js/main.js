/* Punto de entrada: conecta la IA, los botones de opciones, la preparación y los controles de la partida */
import { $ } from './util.js';
import { S, saveOpts } from './state.js';
import { conectar, pintarChip } from './ai.js';
import { lang, setLang, onLang, pintarTextos, t } from './i18n.js';
import { cargarVocesAzure } from './voice/azure.js';
import { audio } from './audio/sfx.js';
import { bgMusic, startFinale, stopFinale } from './audio/music.js';
import { fillVoices, setNarrador } from './voice/selector.js';
import { say, stopVoice } from './voice/narrator.js';
import { iniciarPreparacion, renderSetup } from './setup.js';
import { empezar, salir, render, next, prev } from './game/play.js';
import { BG_PHASES } from './constants/audio.js';
import { VOCES } from './constants/voices.js';

/* ---------- idioma: textos fijos ya en el idioma del navegador (o el elegido) antes de nada ---------- */
pintarTextos();
$('langSel').value = lang();
$('langSel').onchange = () => setLang($('langSel').value);
onLang(() => {
  syncOpts(); pintarChip(); renderSetup();
  /* las voces de Azure son de un idioma: se vuelven a pedir */
  if (S.azure) { S.az = null; cargarVocesAzure().then(fillVoices); }
  fillVoices();
});

conectar();

/* ---------- opciones: voz, cañón, modo automático y música ---------- */
const OPCIONES = [['voice', 'voiceBtn', 'optVoice'], ['boom', 'boomBtn', 'optBoom'], ['auto', 'autoBtn', 'optAuto'], ['music', 'musicBtn', 'optMusic']];
function syncOpts() {
  for (const [k, id, l] of OPCIONES) { $(id).textContent = `${t(l)}: ${t(S.opts[k] ? 'yes' : 'no')}`; $(id).setAttribute('aria-pressed', String(S.opts[k])); }
  saveOpts();
}
for (const [k, id] of OPCIONES) {
  $(id).onclick = () => {
    const { opts, game } = S;
    opts[k] = !opts[k]; syncOpts(); audio();
    if (k === 'voice' && !opts.voice) stopVoice();
    if (k === 'music') { if (!opts.music) stopFinale(); else if (game && game.phase === 'win') startFinale(); bgMusic(!!game && BG_PHASES.includes(game.phase)); }
    if (k === 'auto' && game) { game.lastKey = null; if (opts.auto) render(); else S.annTok++; }
  };
}

/* ---------- voz del narrador ---------- */
$('voiceSel').onchange = () => setNarrador($('voiceSel').value);
$('voiceTest').onclick = () => { audio(); setNarrador($('voiceSel').value); stopVoice(); say(VOCES[lang()].prueba, [], true); };
try { speechSynthesis.onvoiceschanged = () => { if (!S.tts && !S.az) fillVoices(); }; } catch (e) {}

syncOpts();
fillVoices();

/* ---------- preparación y partida ---------- */
iniciarPreparacion();

$('startBtn').onclick = () => {
  audio();
  if (S.names.length < 2) { $('setupErr').textContent = t('needTwo'); return; }
  $('setupErr').textContent = '';
  $('vSetup').hidden = true; $('vPlay').hidden = false;
  /* la partida se juega entera en un idioma: el selector se bloquea hasta volver a la preparación */
  $('langSel').disabled = true; $('langSel').title = t('langInGame');
  empezar(S.names, $('daysSel').value, $('toneSel').value);
};
$('quitBtn').onclick = () => { salir(); $('vPlay').hidden = true; $('vSetup').hidden = false; $('langSel').disabled = false; $('langSel').title = ''; renderSetup(); };

$('nextBtn').onclick = () => { audio(); next(); };
$('prevBtn').onclick = () => { audio(); prev(); };
document.addEventListener('keydown', e => {
  if ($('vPlay').hidden || /INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)) return;
  audio();
  if (['ArrowRight', ' ', 'Enter', 'PageDown'].includes(e.key)) { e.preventDefault(); next(); }
  if (['ArrowLeft', 'PageUp'].includes(e.key)) { e.preventDefault(); prev(); }
});
