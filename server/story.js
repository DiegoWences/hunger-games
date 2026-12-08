/* El servidor monta él mismo el prompt de la IA a partir de los datos de la partida que manda la página.
   Así /api/sample no acepta texto libre: solo se puede pedir la introducción o un día del juego, y cada dato
   se comprueba contra las listas del juego (arenas, Capitolio, parentescos…) o se recorta a un tamaño razonable.
   Los prompts son los mismos que usa la página en claude.ai (public/js/prompts.js), en español o en inglés (lang). */
import { promptIntro, promptDia, TONES } from '../public/js/prompts.js';
import { ARENAS, QUELLS, LINAJES } from '../public/js/constants/arenas.js';
import { CAPITOL } from '../public/js/constants/capitol.js';

const MAX_TRIBUTOS = 48, MAX_NOMBRE = 30, MAX_DIAS = 10, MAX_RESUMEN = 1500, MAX_ARENA = 1200;

const bad = what => Object.assign(new Error(`Datos de la partida no válidos: ${what}`), { status: 400 });
const isObj = v => !!v && typeof v === 'object' && !Array.isArray(v);
const text = (v, max) => (typeof v === 'string' ? v : '').slice(0, max);
const int = (v, min, max) => Number.isInteger(v) && v >= min && v <= max;

/* devuelve una partida limpia con solo lo que usan los prompts, o lanza un 400 */
function limpiar(d) {
  if (!isObj(d)) throw bad('partida');
  if (d.lang !== 'es' && d.lang !== 'en') throw bad('idioma');
  const lang = d.lang;
  if (!Object.hasOwn(TONES[lang], d.tone)) throw bad('tono');
  if (!int(d.edicion, 10, 99)) throw bad('edición');
  if (!ARENAS[lang].some(([a]) => a === d.arena)) throw bad('arena');
  if (d.vasallaje && !QUELLS[lang].includes(d.vasallaje)) throw bad('vasallaje');

  if (!isObj(d.district)) throw bad('distritos');
  const names = Object.keys(d.district);
  if (names.length < 2 || names.length > MAX_TRIBUTOS) throw bad('número de tributos');
  const district = {}, generos = {};
  for (const n of names) {
    if (!n.trim() || n.length > MAX_NOMBRE || !int(d.district[n], 1, 12)) throw bad('tributo');
    district[n] = d.district[n];
    const gn = isObj(d.generos) ? d.generos[n] : '';
    generos[n] = gn === 'chico' || gn === 'chica' ? gn : '';
  }
  const esTributo = n => typeof n === 'string' && Object.hasOwn(district, n);

  let linaje = null;
  if (d.linaje) {
    if (!isObj(d.linaje) || !esTributo(d.linaje.nombre) || !LINAJES[lang].some(l => l[2] === d.linaje.rel)) throw bad('parentesco');
    linaje = { nombre: d.linaje.nombre, rel: d.linaje.rel };
  }
  if (!esTributo(d.winner)) throw bad('ganador');

  if (!Array.isArray(d.plan) || !d.plan.length || d.plan.length > MAX_DIAS) throw bad('plan');
  const plan = d.plan.map(p => {
    if (!isObj(p) || !Array.isArray(p.alive) || !Array.isArray(p.victims)) throw bad('día');
    if (!p.alive.every(esTributo) || !p.victims.every(v => p.alive.includes(v))) throw bad('vivos y caídos');
    const capitol = p.capitol ? CAPITOL[lang].find(c => c.nombre === p.capitol) : null;
    if (p.capitol && !capitol) throw bad('intervención del Capitolio');
    return { day: int(p.day, 1, MAX_DIAS) ? p.day : 1, alive: [...p.alive], victims: [...p.victims], capitol };
  });

  const introArena = text(d.introArena, MAX_ARENA);
  return {
    lang, tone: d.tone, edicion: d.edicion, arena: d.arena, vasallaje: d.vasallaje || '', linaje, winner: d.winner,
    district, generos, plan, summary: text(d.summary, MAX_RESUMEN), intro: introArena ? { arena: introArena } : null,
  };
}

/* body de /api/sample: { kind: 'intro' } o { kind: 'dia', i }, más la partida en game */
export function buildPrompt(body) {
  const g = limpiar(isObj(body) ? body.game : null);
  if (body.kind === 'intro') return promptIntro(g, Object.keys(g.district).length);
  if (body.kind === 'dia' && int(body.i, 0, g.plan.length - 1)) return promptDia(g, body.i);
  throw bad('tipo de petición');
}
