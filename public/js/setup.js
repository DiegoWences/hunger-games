/* Pantalla de preparación: lista de tributos y número de días */
import { $ } from './util.js';
import { esc, av } from './ui.js';
import { S, saveNames } from './state.js';
import { autoDays } from './game/plan.js';

const MAX_TRIBUTOS = 48, MAX_NOMBRE = 30;

export function renderSetup() {
  const names = S.names;
  $('roster').innerHTML = names.map((n, i) => `<div class="trib">${av(n)}<b title="${esc(n)}">${esc(n)}</b><button data-i="${i}" aria-label="Quitar ${esc(n)}">✕</button></div>`).join('');
  $('emptyMsg').hidden = names.length > 0;
  $('count').textContent = names.length ? `(${names.length})` : '';
  const sel = $('daysSel'), prev = sel.value;
  const auto = autoDays(names.length);
  sel.innerHTML = `<option value="auto">Automático (${auto})</option>` +
    Array.from({ length: 10 }, (_, i) => i + 3).map(d => `<option value="${d}">${d} días</option>`).join('');
  if ([...sel.options].some(o => o.value === prev)) sel.value = prev;
}

function addNames(raw) {
  for (let n of raw.split(/[,\n;]+/)) {
    n = n.trim().replace(/\s+/g, ' ').slice(0, MAX_NOMBRE);
    if (n && !S.names.some(x => x.toLowerCase() === n.toLowerCase()) && S.names.length < MAX_TRIBUTOS) S.names.push(n);
  }
  saveNames(); renderSetup();
}

export function iniciarPreparacion() {
  $('addBtn').onclick = () => { addNames($('nameIn').value); $('nameIn').value = ''; $('nameIn').focus(); };
  $('nameIn').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); $('addBtn').click(); } });
  $('roster').onclick = e => { const b = e.target.closest('button[data-i]'); if (b) { S.names.splice(+b.dataset.i, 1); saveNames(); renderSetup(); } };
  $('clearBtn').onclick = () => { S.names = []; saveNames(); renderSetup(); };
  renderSetup();
}
