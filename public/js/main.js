/* Punto de entrada: conecta la IA, los botones de opciones, la preparación y los controles de la partida */
import { $ } from './util.js';
import { S, saveOpts } from './state.js';
import { conectar } from './ai.js';
import { audio } from './audio/sfx.js';
import { bgMusic, startFinale, stopFinale } from './audio/music.js';
import { fillVoices } from './voice/selector.js';
import { say, stopVoice } from './voice/narrator.js';
import { iniciarPreparacion, renderSetup } from './setup.js';
import { empezar, salir, render, next, prev } from './game/play.js';
import { BG_PHASES } from './constants/audio.js';
import { FRASE_PRUEBA } from './constants/voices.js';

conectar();

/* ---------- opciones: voz, cañón, modo automático y música ---------- */
const OPCIONES = [['voice', 'voiceBtn', 'Voz'], ['boom', 'boomBtn', 'Cañón'], ['auto', 'autoBtn', 'Auto'], ['music', 'musicBtn', 'Música']];
function syncOpts() {
  for (const [k, id, l] of OPCIONES) { $(id).textContent = `${l}: ${S.opts[k] ? 'sí' : 'no'}`; $(id).setAttribute('aria-pressed', String(S.opts[k])); }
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
$('voiceSel').onchange = () => { S.opts.narrator = $('voiceSel').value; syncOpts(); };
$('voiceTest').onclick = () => { audio(); S.opts.narrator = $('voiceSel').value; stopVoice(); say(FRASE_PRUEBA, [], true); };
try { speechSynthesis.onvoiceschanged = () => { if (!S.tts && !S.az) fillVoices(); }; } catch (e) {}

syncOpts();
fillVoices();

/* ---------- preparación y partida ---------- */
iniciarPreparacion();

$('startBtn').onclick = () => {
  audio();
  if (S.names.length < 2) { $('setupErr').textContent = 'Hacen falta al menos 2 participantes.'; return; }
  $('setupErr').textContent = '';
  $('vSetup').hidden = true; $('vPlay').hidden = false;
  empezar(S.names, $('daysSel').value, $('toneSel').value);
};
$('quitBtn').onclick = () => { salir(); $('vPlay').hidden = true; $('vSetup').hidden = false; renderSetup(); };

$('nextBtn').onclick = () => { audio(); next(); };
$('prevBtn').onclick = () => { audio(); prev(); };
document.addEventListener('keydown', e => {
  if ($('vPlay').hidden || /INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)) return;
  audio();
  if (['ArrowRight', ' ', 'Enter', 'PageDown'].includes(e.key)) { e.preventDefault(); next(); }
  if (['ArrowLeft', 'PageUp'].includes(e.key)) { e.preventDefault(); prev(); }
});
$('fsBtn').onclick = () => {
  try { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen().catch(() => {}); } catch (e) {}
};
