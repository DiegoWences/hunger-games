/* Música: fondo en bucle (intro → cosecha) y música final con el carrusel de caídos a su ritmo */
import { S } from '../state.js';
import { audio, getMaster } from './sfx.js';
import { BG_FILE, BG_VOL, FINALE_FILE, FINALE_VOL, FINALE_CHORDS } from '../constants/audio.js';

let finale = null, bg = null;
export const hayFinal = () => !!finale;

/* fundido de volumen. Siempre termina (y llama a done) en 2 s como mucho: en iPhone/iPad el volumen
   no se puede cambiar desde la página, y sin esto la música de fondo nunca se paraba */
function fadeTo(el, vol, done) {
  clearInterval(el._fade);
  let ticks = 0;
  const end = () => { clearInterval(el._fade); try { el.volume = vol; } catch (e) {} if (done) done(); };
  el._fade = setInterval(() => {
    const before = el.volume, step = (vol - before) / 6;
    if (Math.abs(vol - before) < 0.01 || ++ticks > 20) return end();
    try { el.volume = Math.min(1, Math.max(0, before + (Math.abs(step) < 0.005 ? Math.sign(step) * 0.005 : step))); } catch (e) {}
    if (el.volume === before) end();   // volumen de solo lectura: no hay fundido posible
  }, 100);
}

export function bgMusic(on) {
  if (on && S.opts.music) {
    if (!bg) { bg = new Audio(BG_FILE); bg.loop = true; bg.volume = 0; bg.play().catch(() => {}); fadeTo(bg, BG_VOL); }
  } else if (bg) { const el = bg; bg = null; fadeTo(el, 0, () => el.pause()); }
}

export function stopFinale() { if (finale) { try { finale.stop(); } catch (e) {} finale = null; } }

/* el mp3 final; si no se puede reproducir, la pieza generada */
export function startFinale() {
  stopFinale(); if (!S.opts.music) { timeMemo(); return; }
  const el = new Audio(FINALE_FILE); el.volume = FINALE_VOL;
  const me = finale = { stop() { el.pause(); }, elapsed: () => el.currentTime, dur: () => el.duration };
  el.addEventListener('playing', () => { if (finale === me) timeMemo(); }, { once: true });
  el.play().catch(() => { if (finale === me) synthFinale(); });
  timeMemo();
}

/* carrusel de caídos al ritmo de la música: uno entra, se queda y sale antes del siguiente.
   El primero a los 2 s, cada ~6,5 s; si son muchos se aprietan para pasar todos antes de que acabe.
   El último se queda en pantalla. */
export function timeMemo() {
  const spans = [...document.querySelectorAll('.memo-list > span')], n = spans.length; if (!n) return;
  let first = 1, gap = 3, now = 0;
  if (finale) {
    const total = finale.dur() || 30;
    first = 2; now = finale.elapsed();
    gap = n > 1 ? Math.min(6.5, Math.max(1, total - 4 - first) / (n - 1)) : 0;
  }
  /* el que sale y el que entra se cruzan a la vez, sin hueco vacío */
  const t = Math.min(0.8, gap * 0.4).toFixed(2), at = i => (first + i * gap - now).toFixed(2);
  spans.forEach((s, i) => {
    s.style.animation = 'none'; void s.offsetWidth;
    s.style.animation = `enter ${t}s ease ${at(i)}s both` + (i < n - 1 ? `, leave ${t}s ease ${at(i + 1)}s forwards` : '');
  });
}

function synthFinale() {
  const a = audio(); if (!a) return;
  const out = a.createGain(), t0 = a.currentTime + 0.1, dur = 3.4, nodes = [], chords = FINALE_CHORDS;
  out.connect(getMaster()); out.gain.setValueAtTime(0.0001, t0); out.gain.exponentialRampToValueAtTime(0.33, t0 + 3);
  const midi = m => 440 * 2 ** ((m - 69) / 12);
  chords.forEach((c, i) => {
    const s = t0 + i * dur, last = i === chords.length - 1, len = last ? dur * 2 : dur;
    c.forEach((m, j) => {
      const o = a.createOscillator(), f = a.createBiquadFilter(), g = a.createGain();
      o.type = j === 0 ? 'triangle' : 'sawtooth'; o.frequency.value = midi(m); o.detune.value = (j % 2 ? 6 : -6);
      f.type = 'lowpass'; f.frequency.setValueAtTime(500, s); f.frequency.linearRampToValueAtTime(1300, s + len * 0.6);
      g.gain.setValueAtTime(0.0001, s); g.gain.exponentialRampToValueAtTime(j === 0 ? 0.14 : 0.055, s + 1);
      g.gain.exponentialRampToValueAtTime(0.0001, s + len + 0.8);
      o.connect(f).connect(g).connect(out); o.start(s); o.stop(s + len + 0.9); nodes.push(o);
    });
    const d = a.createOscillator(), dg = a.createGain();
    d.frequency.setValueAtTime(70, s); d.frequency.exponentialRampToValueAtTime(40, s + 0.5);
    dg.gain.setValueAtTime(0.0001, s); dg.gain.exponentialRampToValueAtTime(0.5, s + 0.02); dg.gain.exponentialRampToValueAtTime(0.0001, s + 1.4);
    d.connect(dg).connect(out); d.start(s); d.stop(s + 1.5); nodes.push(d);
  });
  finale = { stop() {
    const n = a.currentTime;
    out.gain.cancelScheduledValues(n); out.gain.setValueAtTime(Math.max(out.gain.value, 0.0001), n); out.gain.exponentialRampToValueAtTime(0.0001, n + 1);
    nodes.forEach(o => { try { o.stop(n + 1.1); } catch (e) {} });
  }, elapsed: () => Math.max(0, a.currentTime - t0), dur: () => (chords.length + 1) * dur };
  timeMemo();
}
