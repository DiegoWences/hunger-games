/* La partida: estado de cada fase (intro → arena → cosecha → días/cañonazos → ganador), pantalla y locución */
import { $ } from '../util.js';
import { esc, av, art } from '../ui.js';
import { S } from '../state.js';
import { DISTRICTS, CAREER } from '../constants/districts.js';
import { BG_PHASES } from '../constants/audio.js';
import { boom } from '../audio/sfx.js';
import { bgMusic, startFinale, stopFinale, timeMemo, hayFinal } from '../audio/music.js';
import { say, stopVoice } from '../voice/narrator.js';
import { planGame, autoDays, setupIntro, setupCapitol } from './plan.js';
import { genIntro, ensure } from './generate.js';
import { genero } from '../gender.js';

export function empezar(names, daysSel, tone) {
  const days = daysSel === 'auto' ? autoDays(names.length) : +daysSel;
  const { plan, winner } = planGame(names, days);
  /* cosecha: distrito al azar para cada tributo, nuevo en cada partida */
  const district = Object.fromEntries(names.map(n => [n, 1 + Math.floor(Math.random() * 12)]));
  /* el género de cada uno queda fijado al empezar; los prompts lo usan para concordar (él/ella) */
  const generos = Object.fromEntries(names.map(n => [n, genero(n)]));
  const g = S.game = { plan, winner, district, generos, tone, summary: '', days: [], ready: [], d: 0, e: -1, phase: 'intro', dead: new Set() };
  setupIntro(g, names); setupCapitol(g);
  g.introP = genIntro(g).then(intro => { g.intro = intro; if (S.game === g) render(); });
  ensure(g, 0);
  render();
}
export function salir() { S.annTok++; stopVoice(); stopFinale(); bgMusic(false); S.game = null; }

/* lee en voz alta (y dispara los cañonazos) de lo que hay en pantalla; en modo automático, avanza al terminar */
function announce(g) {
  const tok = ++S.annTok, day = g.ready[g.d];
  let text = '', kills = 0, dialogo = [];
  if (g.phase === 'intro') text = g.intro ? g.intro.texto : '';
  else if (g.phase === 'arena') text = g.intro.arena;
  else if (g.phase === 'reaping') text = 'Que empiecen los juegos del hambre.';
  else if (g.phase === 'win') text = `${g.winner} gana la arena.`;
  else if (g.phase === 'cannon') { const v = g.plan[g.d].victims; kills = v.length; text = v.length ? `Caídos del día ${g.d + 1}: ${v.join(', ')}.` : 'Hoy no ha caído nadie.'; }
  else if (day && g.e >= 0) { const ev = day.eventos[g.e]; text = ev.texto; dialogo = ev.dialogo || []; kills = ev.caidos.length; if (g.e === 0) text = `Día ${g.d + 1}. ${day.titulo}. ${text}`; }
  stopVoice();
  if (g.phase === 'win') { if (!hayFinal()) startFinale(); } else stopFinale();
  if (!text) return;
  if (g.phase === 'events') for (let i = 0; i < kills; i++) boom(i * 0.8);
  const wait = g.phase === 'events' && kills && S.opts.boom ? 900 + (kills - 1) * 800 : 0;
  setTimeout(() => {
    if (tok !== S.annTok || S.game !== g) return;
    /* el resumen del día y el ganador se muestran pero no se leen */
    (['events', 'intro', 'arena'].includes(g.phase) ? say(text, dialogo) : Promise.resolve(false)).then(spoken => {
      if (tok !== S.annTok || S.game !== g || !S.opts.auto || g.phase === 'win') return;
      const words = text.split(/\s+/).length + dialogo.reduce((s, l) => s + l.dice.split(/\s+/).length, 0);
      const ms = g.phase === 'reaping' ? 9000 : spoken ? 1500 : Math.max(3500, words * 380);
      setTimeout(() => { if (tok === S.annTok && S.game === g && S.opts.auto) next(); }, ms);
    });
  }, wait);
}

function deadUntil(g) {
  const dead = new Set();
  for (let d = 0; d < g.d; d++) g.plan[d].victims.forEach(v => dead.add(v));
  const day = g.ready[g.d];
  if (day) day.eventos.slice(0, g.e + 1).forEach(e => e.caidos.forEach(v => dead.add(v)));
  return dead;
}
export function render() {
  const g = S.game; if (!g) return;
  const day = g.ready[g.d], dead = deadUntil(g);
  bgMusic(BG_PHASES.includes(g.phase));
  document.querySelector('.dayhead').hidden = ['win', 'reaping', 'intro', 'arena'].includes(g.phase);
  $('dayNum').textContent = `Día ${g.d + 1}`;
  $('dayTitle').textContent = g.phase === 'win' ? '' : (day ? day.titulo : '');
  $('strip').innerHTML = S.names.map(n => av(n, dead.has(n) ? 'dead' : '', g.district[n])).join('');
  const log = $('log'), stage = $('stage');
  log.hidden = g.phase !== 'events';
  if (g.phase === 'intro') {
    stage.innerHTML = g.intro
      ? `<div class="intro"><small>Los ${g.edicion}.º Juegos del Hambre${g.vasallaje ? ' · Vasallaje de los Veinticinco' : ''}</small><h2>${esc(g.intro.titulo)}</h2><p>${esc(g.intro.texto)}</p></div>`
      : '<div class="now wait">El Capitolio prepara los juegos…</div>';
  } else if (g.phase === 'arena') {
    stage.innerHTML = `<div class="intro arena-desc">${art({ tipo: 'arena' })}<div><small>La arena de este año</small><p>${esc(g.intro.arena)}</p></div></div>`;
  } else if (g.phase === 'reaping') {
    const by = {};
    for (const n of S.names) (by[g.district[n]] ||= []).push(n);
    stage.innerHTML = `<div class="reap"><h2>La cosecha</h2><div class="reap-grid">${Object.keys(by).sort((a, b) => a - b).map(d =>
      `<div class="dist${CAREER.has(+d) ? ' career' : ''}"><small>Distrito ${d} · ${DISTRICTS[d][0]}</small>${by[d].map(n => `<span>${av(n)}<b title="${esc(n)}">${esc(n)}</b></span>`).join('')}</div>`).join('')}</div></div>`;
  } else if (g.phase === 'win') {
    const fallen = g.plan.flatMap((p, i) => p.victims.map(n => ({ n, d: i + 1 })));
    stage.innerHTML = `<div class="final"><div class="winner">${av(g.winner)}<div class="big">${esc(g.winner)}</div><p>Del Distrito ${g.district[g.winner]}, gana la arena tras ${g.plan.length} días. Que la suerte te acompañe en la revancha.</p></div>` +
      `<div class="memo"><h2>En memoria de los caídos</h2><div class="memo-list">${fallen.map(f =>
        `<span>${av(f.n, 'dead')}<b title="${esc(f.n)}">${esc(f.n)}</b><small>Día ${f.d}</small></span>`).join('')}</div></div></div>`;
    timeMemo();
  } else if (g.phase === 'cannon') {
    const v = g.plan[g.d].victims;
    stage.innerHTML = `<div class="now cannon" style="display:block"><div class="big">${v.length ? (v.length === 1 ? 'Un cañonazo' : v.length + ' cañonazos') : 'Silencio en la arena'}</div>` +
      (v.length ? `<div class="fallen">${v.map(n => `<span>${av(n, 'dead')}${esc(n)}</span>`).join('')}</div>` : '<p style="color:var(--mut);margin:.5em 0 0">Hoy no ha caído nadie.</p>') + '</div>';
  } else if (!day || g.e < 0) {
    log.innerHTML = '';
    stage.innerHTML = `<div class="now wait">${day ? 'Pulsa siguiente para empezar el día.' : 'La IA está escribiendo el día ' + (g.d + 1) + '…'}</div>`;
  } else {
    const ev = day.eventos;
    log.innerHTML = ev.slice(0, g.e).map(e => `<div class="${e.caidos.length ? 'kill' : ''}${e.capitolio ? ' cap' : ''}">${art(e)}<span>${esc(e.texto)}</span></div>`).join('');
    log.scrollTop = log.scrollHeight;
    const cur = ev[g.e];
    const dlg = (cur.dialogo || []).map((l, i) =>
      `<p style="animation-delay:${(0.5 + i * 0.8).toFixed(1)}s">${av(l.quien)}<span><b>${esc(l.quien)}:</b> «${esc(l.dice)}»</span></p>`).join('');
    const cap = cur.capitolio && day.capitolio;
    stage.innerHTML = `<div class="now ${cur.caidos.length ? 'kill' : ''}${cur.capitolio ? ' cap' : ''}">${art(cur)}<div class="txt">${cur.capitolio ? `<small class="cap-tag">El Capitolio interviene${cap ? ' · ' + esc(cap) : ''}</small>` : ''}<span>${esc(cur.texto)}</span>${dlg ? `<div class="dlg">${dlg}</div>` : ''}</div></div>`;
  }
  $('prevBtn').disabled = g.phase === 'intro';
  /* solo se espera a la IA en la introducción (hasta que llega) y dentro de los días; la arena y la cosecha nunca esperan */
  $('nextBtn').disabled = g.phase === 'win' || (g.phase === 'intro' ? !g.intro : (g.phase === 'events' || g.phase === 'cannon') && !day);
  $('nextBtn').textContent = g.phase === 'intro' ? 'Ver la arena' : g.phase === 'arena' ? 'Ver la cosecha' : g.phase === 'reaping' ? 'Que empiecen los juegos' : g.phase === 'cannon' ? (g.d === g.plan.length - 1 ? 'Ver ganador' : 'Siguiente día') : 'Siguiente';
  const key = `${g.phase}|${g.d}|${g.e}|${day ? 1 : 0}|${g.intro ? 1 : 0}`;
  if (key !== g.lastKey) { g.lastKey = key; announce(g); }
}
export function next() {
  const g = S.game; if (!g) return;
  if (g.phase === 'intro') { if (g.intro) { g.phase = 'arena'; render(); } return; }
  if (g.phase === 'arena') { g.phase = 'reaping'; render(); return; }
  if (g.phase === 'reaping') {
    g.phase = 'events';
    if (g.ready[0]) g.e = 0;
    else g.days[0].then(() => { if (S.game === g && g.d === 0 && g.phase === 'events' && g.e < 0) { g.e = 0; render(); } });
    ensure(g, 1); render(); return;
  }
  const day = g.ready[g.d]; if (!day || g.phase === 'win') return;
  if (g.phase === 'events') {
    if (g.e < day.eventos.length - 1) g.e++;
    else g.phase = g.d === g.plan.length - 1 ? 'win' : 'cannon';
  } else if (g.phase === 'cannon') {
    if (g.d === g.plan.length - 1) g.phase = 'win';
    else {
      g.d++; g.e = -1; g.phase = 'events';
      ensure(g, g.d);
      if (!g.ready[g.d]) { const d = g.d; g.days[d].then(() => { if (S.game === g && g.d === d && g.e < 0) { g.e = 0; render(); } }); }
      else g.e = 0;
    }
  }
  ensure(g, g.d + 1);
  render();
}
export function prev() {
  const g = S.game; if (!g) return;
  if (g.phase === 'intro') return;
  if (g.phase === 'arena') { g.phase = 'intro'; render(); return; }
  if (g.phase === 'reaping') { g.phase = 'arena'; render(); return; }
  if (g.phase === 'win') { g.phase = 'cannon'; if (g.d === g.plan.length - 1) { g.phase = 'events'; g.e = g.ready[g.d].eventos.length - 1; } }
  else if (g.phase === 'cannon') { g.phase = 'events'; g.e = g.ready[g.d].eventos.length - 1; }
  else if (g.e > 0) g.e--;
  else if (g.d > 0 && g.ready[g.d - 1]) { g.d--; g.phase = 'cannon'; }
  else if (g.d === 0) { g.phase = 'reaping'; g.e = -1; }
  render();
}
