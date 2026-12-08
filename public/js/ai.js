/* Conexión con la IA y las voces: claude.ai (window.claude) o el servidor (server/). Sin ninguno, modo sin IA */
import { $ } from './util.js';
import { S } from './state.js';
import { promptIntro, promptDia } from './prompts.js';
import { t } from './i18n.js';
import { cargarVocesAzure } from './voice/azure.js';
import { fillVoices } from './voice/selector.js';

/* estado del chip: null mientras conecta, true con IA, false sin IA; se repinta al cambiar de idioma */
let estado = null;
export function pintarChip() {
  const chip = $('aiChip');
  chip.textContent = t(estado === null ? 'aiConnecting' : estado ? 'aiOn' : 'aiOff');
  chip.classList.toggle('on', !!estado);
}
function marcar(on) { estado = on; pintarChip(); }

export const hayIA = () => !!(S.sample || S.servidorIA);

/* si la IA deja de estar disponible a mitad de partida */
export function sinIA() { S.sample = null; S.servidorIA = false; marcar(false); }

/* lo que el servidor necesita para montar el prompt él mismo (server/story.js): solo datos de la partida, nunca texto libre */
const datosPartida = g => ({
  lang: g.lang, tone: g.tone, edicion: g.edicion, arena: g.arena, vasallaje: g.vasallaje, linaje: g.linaje, winner: g.winner,
  district: g.district, generos: g.generos, summary: g.summary, introArena: g.intro ? g.intro.arena : '',
  plan: g.plan.map(p => ({ day: p.day, alive: p.alive, victims: p.victims, capitol: p.capitol ? p.capitol.nombre : '' })),
});

/* texto de la IA para la introducción (kind 'intro') o para el día i (kind 'dia').
   En claude.ai el prompt se monta aquí; con el servidor, lo monta él a partir de los datos */
export async function pedirIA(kind, g, i) {
  if (S.sample) {
    const prompt = kind === 'intro' ? promptIntro(g, Object.keys(g.district).length) : promptDia(g, i);
    return (await S.sample(prompt, { modelTier: 'default' })).text;
  }
  const r = await fetch('/api/sample', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ kind, i, game: datosPartida(g) }) });
  const j = await r.json();
  if (!r.ok) throw new Error(j.error || r.status);
  return j.text;
}

export function conectar() {
  if (window.claude && claude.use) {
    claude.use('sample').then(s => { S.sample = s; marcar(!!s); }).catch(() => marcar(false));
    claude.use('tts').then(t => { S.tts = t; fillVoices(); }).catch(() => {});
  } else if (location.protocol.startsWith('http')) {
    fetch('/api/status').then(r => r.json()).then(s => {
      S.azure = !!s.azure;
      if (s.azure) cargarVocesAzure().then(ok => { if (ok) fillVoices(); });
      S.servidorIA = !!s.ai;
      marcar(!!s.ai);
    }).catch(() => marcar(false));
  } else marcar(false);
}
