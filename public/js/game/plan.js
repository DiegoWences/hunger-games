/* Preparación de una partida (en el idioma g.lang): quién cae cada día, edición, arena, parentescos e intervenciones del Capitolio */
import { shuffle, pick } from '../util.js';
import { ARENAS, QUELLS, CANON, LINAJES } from '../constants/arenas.js';
import { CAPITOL } from '../constants/capitol.js';

export const MIN_DIAS = 3;
export const MAX_DIAS = 7;
export const autoDays = n => Math.max(MIN_DIAS, Math.min(MAX_DIAS, Math.ceil(n / 2)));
/* duración aproximada de una partida: unos 10 min con 3 días y 5 min más por cada día extra */
export const minutosPartida = dias => 10 + (dias - MIN_DIAS) * 5;

export function planGame(list, days) {
  let alive = shuffle(list), remaining = list.length - 1;
  const plan = [];
  for (let d = 1; d <= days; d++) {
    const left = days - d + 1;
    let k;
    if (left === 1) k = remaining;
    else {
      const base = remaining / left * (d === 1 ? 1.6 : 1);
      k = Math.round(base * (0.5 + Math.random()));
      k = Math.max(d === 1 && remaining > 1 ? 1 : 0, Math.min(k, remaining - (left > 1 ? 1 : 0)));
    }
    const victims = shuffle(alive).slice(0, k);
    plan.push({ day: d, alive: alive.slice(), victims });
    alive = alive.filter(n => !victims.includes(n));
    remaining -= k;
  }
  return { plan, winner: alive[0] };
}

/* de vez en cuando un tributo es familia de un protagonista de la saga (si la edición cuadra por edad) */
function setupLinaje(g, names) {
  const ok = LINAJES[g.lang].filter(([a, b]) => g.edicion >= a && g.edicion <= b);
  g.linaje = ok.length && names.length && Math.random() < 0.4 ? { nombre: pick(names), rel: pick(ok)[2] } : null;
}
export function setupCapitol(g) {
  const pool = shuffle(CAPITOL[g.lang]);
  g.plan.forEach((p, i) => { if (i > 0 && pool.length && Math.random() < 0.65) p.capitol = pool.pop(); });
}
export function setupIntro(g, names) {
  do g.edicion = 10 + Math.floor(Math.random() * 90); while (CANON.includes(g.edicion));
  [g.arena, g.arenaLocal] = pick(ARENAS[g.lang]);
  g.vasallaje = g.edicion % 25 === 0 ? pick(QUELLS[g.lang]) : '';
  setupLinaje(g, names);
}
