/* Contexto de audio compartido y efecto del cañonazo (sintetizado, sin archivos) */
import { S } from '../state.js';

let ac = null, master = null;

/* crea o reanuda el AudioContext; hay que llamarlo tras un gesto del usuario */
export function audio() {
  try {
    if (!ac) { ac = new (window.AudioContext || window.webkitAudioContext)(); master = ac.createDynamicsCompressor(); master.connect(ac.destination); }
    if (ac.state === 'suspended') ac.resume();
  } catch (e) {}
  return ac;
}
export const getMaster = () => master;

export function boom(delay) {
  const a = audio(); if (!a || !S.opts.boom) return;
  const t = a.currentTime + delay, len = Math.floor(a.sampleRate * 2.4), buf = a.createBuffer(1, len, a.sampleRate), d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3);
  const src = a.createBufferSource(); src.buffer = buf;
  const lp = a.createBiquadFilter(); lp.type = 'lowpass';
  lp.frequency.setValueAtTime(1000, t); lp.frequency.exponentialRampToValueAtTime(110, t + 1.6);
  const g = a.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(1.4, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + 2.4);
  src.connect(lp).connect(g).connect(master); src.start(t);
  const o = a.createOscillator(), og = a.createGain();
  o.frequency.setValueAtTime(120, t); o.frequency.exponentialRampToValueAtTime(32, t + 0.6);
  og.gain.setValueAtTime(0.0001, t); og.gain.exponentialRampToValueAtTime(1.2, t + 0.01); og.gain.exponentialRampToValueAtTime(0.0001, t + 0.9);
  o.connect(og).connect(master); o.start(t); o.stop(t + 1);
}
