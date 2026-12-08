/* Conexión con la IA y las voces: claude.ai (window.claude) o el servidor local (server/). Sin ninguno, modo sin IA */
import { $ } from './util.js';
import { S } from './state.js';
import { cargarVocesAzure } from './voice/azure.js';
import { fillVoices } from './voice/selector.js';

const chip = () => $('aiChip');
function marcar(on) { chip().textContent = on ? 'IA conectada' : 'Modo sin IA'; chip().classList.toggle('on', on); }

/* si la IA deja de estar disponible a mitad de partida */
export function sinIA() { S.sample = null; marcar(false); }

export function conectar() {
  if (window.claude && claude.use) {
    claude.use('sample').then(s => { S.sample = s; marcar(!!s); }).catch(() => marcar(false));
    claude.use('tts').then(t => { S.tts = t; fillVoices(); }).catch(() => {});
  } else if (location.protocol.startsWith('http')) {
    fetch('/api/status').then(r => r.json()).then(s => {
      if (s.azure) cargarVocesAzure().then(ok => { if (ok) fillVoices(); });
      if (!s.ai) { marcar(false); return; }
      S.sample = async prompt => {
        const r = await fetch('/api/sample', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ prompt }) });
        const j = await r.json();
        if (!r.ok) throw new Error(j.error || r.status);
        return { text: j.text };
      };
      marcar(true);
    }).catch(() => marcar(false));
  } else marcar(false);
}
