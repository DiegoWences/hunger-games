/* Generación del texto: con la IA (prompts.js) o, si no hay, con las plantillas locales; todo en el idioma de la partida (g.lang) */
import { shuffle, pick, parseJSON } from '../util.js';
import { S } from '../state.js';
import { sinIA, hayIA, pedirIA } from '../ai.js';
import { CAREER } from '../constants/districts.js';
import { ART } from '../constants/illustrations.js';
import { T_LIVE, T_KILL, D_LIVE, D_WEAPON, T_TALK, CHARLAS, LOCAL } from '../constants/templates.js';

/* ---------- introducción ---------- */
function localIntro(g) {
  const T = LOCAL[g.lang];
  return { titulo: T.introTitulo, texto: T.intro(g, S.names.length), arena: g.arenaLocal };
}
export async function genIntro(g) {
  if (hayIA()) {
    try {
      const j = parseJSON(await pedirIA('intro', g));
      if (j && j.texto) return { titulo: String(j.titulo || ''), texto: String(j.texto), arena: String(j.arena || g.arenaLocal) };
    } catch (e) {}
  }
  return localIntro(g);
}

/* ---------- días ---------- */
/* limpia la respuesta de la IA: solo caen los que tocan, nadie habla después de caer, y todo caído tiene su evento */
function fixDay(data, p, lang) {
  const ev = (Array.isArray(data.eventos) ? data.eventos : []).filter(e => e && e.texto).map(e => ({
    texto: String(e.texto), caidos: (Array.isArray(e.caidos) ? e.caidos : []).filter(n => p.victims.includes(n)),
    tipo: ART[e.tipo] && e.tipo !== 'arena' ? e.tipo : undefined, capitolio: !!e.capitolio,
    dialogo: (Array.isArray(e.dialogo) ? e.dialogo : []).filter(l => l && p.alive.includes(l.quien) && l.dice)
      .slice(0, 4).map(l => ({ quien: l.quien, dice: String(l.dice).slice(0, 200) }))
  }));
  const gone = new Set();
  for (const e of ev) { e.dialogo = e.dialogo.filter(l => !gone.has(l.quien)); e.caidos.forEach(c => gone.add(c)); }
  const covered = new Set(ev.flatMap(e => e.caidos));
  for (const v of p.victims) if (!covered.has(v)) ev.push({ texto: LOCAL[lang].perdido(v), caidos: [v] });
  return { titulo: String(data.titulo || ''), eventos: ev, resumen: String(data.resumen || '') };
}

function localDay(g, i) {
  const L = g.lang, T = LOCAL[L], p = g.plan[i], ev = [], survivors = p.alive.filter(n => !p.victims.includes(n)), D = n => g.district[n], used = (g.usedLive ||= new Set()), today = new Set();
  const fill = (t, a, b) => t.replaceAll('{A}', a).replaceAll('{B}', b || pick(survivors.filter(x => x !== a)) || T.nadie);
  for (const n of shuffle(survivors).slice(0, Math.min(4, survivors.length)))
    { const own = !used.has(n) && !today.has(D(n)) && Math.random() < 0.6; if (own) { used.add(n); today.add(D(n)); } ev.push({ texto: fill(own ? D_LIVE[L][D(n)] : pick(T_LIVE[L]), n), caidos: [] }); }
  if (survivors.length >= 2 && Math.random() < 0.6) {
    const [a, b] = shuffle(survivors), [la, lb] = pick(CHARLAS[L]);
    ev.splice(Math.floor(Math.random() * (ev.length + 1)), 0, { texto: fill(pick(T_TALK[L]), a, b), caidos: [], dialogo: [{ quien: a, dice: la }, { quien: b, dice: lb }] });
  }
  /* intervención del Capitolio: amenaza, 1-2 caídos por ella y 1-2 que se salvan, todo seguido */
  let rest = p.victims;
  if (p.capitol) {
    const c = p.capitol, dying = shuffle(p.victims).slice(0, Math.min(2, p.victims.length)), saved = shuffle(survivors).slice(0, Math.min(2, survivors.length));
    rest = p.victims.filter(v => !dying.includes(v));
    const block = [{ texto: c.intro, caidos: [], tipo: c.tipo, capitolio: true },
      ...shuffle([...dying.map(v => ({ texto: c.kill.replaceAll('{A}', v), caidos: [v], tipo: c.tipo, capitolio: true })),
                  ...saved.map((s, k) => ({ texto: c.save[k % c.save.length].replaceAll('{A}', s), caidos: [], tipo: c.tipo, capitolio: true }))])];
    ev.splice(Math.floor(Math.random() * (ev.length + 1)), 0, ...block);
  }
  for (const v of rest) {
    const b = pick(survivors), r = Math.random();
    const texto = !b ? fill(pick(T_KILL[L]), v)
      : CAREER.has(D(v)) && CAREER.has(D(b)) && r < 0.6 ? T.traicion(b, v)
      : D(v) === D(b) && r < 0.6 ? T.promesa(b, v, D(v))
      : r < 0.5 ? T.arma(b, D(b), v, D_WEAPON[L][D(b)]) : fill(pick(T_KILL[L]), v, b);
    ev.splice(Math.floor(Math.random() * (ev.length + 1)), 0, { texto, caidos: [v] });
  }
  if (i === g.plan.length - 1) ev.push({ texto: T.ultimo(g.winner, D(g.winner)), caidos: [] });
  return { titulo: p.capitol ? p.capitol.nombre : p.victims.length ? T.tituloCaidos : T.tituloCalma, eventos: ev, resumen: '' };
}
async function genDay(g, i) {
  if (hayIA()) {
    try {
      const day = fixDay(parseJSON(await pedirIA('dia', g, i)), g.plan[i], g.lang);
      if (day.eventos.length) { g.summary = ((g.summary || '') + ' ' + LOCAL[g.lang].dia(i + 1) + day.resumen).trim().slice(-1500); return day; }
    } catch (e) {
      if (e && e.code === 'not_granted') sinIA();
    }
  }
  return localDay(g, i);
}
/* pide el día i (en cadena tras el anterior, para que la IA tenga el resumen) si no estaba pedido ya */
export function ensure(g, i) {
  if (i >= g.plan.length || g.days[i]) return;
  const prev = i > 0 ? g.days[i - 1] : g.introP;
  g.days[i] = prev.then(() => genDay(g, i)).then(d => { d.capitolio = g.plan[i].capitol ? g.plan[i].capitol.nombre : ''; return (g.ready[i] = d); });
}
