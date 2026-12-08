/* Pantalla de preparación: lista de tributos y número de días */
import { $ } from './util.js';
import { esc, av } from './ui.js';
import { S, saveNames, saveGenders } from './state.js';
import { genero, setGenero } from './gender.js';
import { t } from './i18n.js';
import { autoDays, minutosPartida, MIN_DIAS, MAX_DIAS } from './game/plan.js';

const MAX_TRIBUTOS = 48, MAX_NOMBRE = 30;
const GENEROS = [['chico', 'man'], ['chica', 'woman']];

/* desplegable de género de cada tributo; si el nombre no lo deja claro, empieza en "¿Hombre o mujer?" */
function generoSel(n, i) {
  const g = genero(n);
  return `<select data-g="${i}" aria-label="${esc(t('genderOf', n))}">` + (g ? '' : `<option value="" selected>${t('manOrWoman')}</option>`) +
    GENEROS.map(([v, l]) => `<option value="${v}"${g === v ? ' selected' : ''}>${t(l)}</option>`).join('') + '</select>';
}

export function renderSetup() {
  const names = S.names;
  $('roster').innerHTML = names.map((n, i) => `<div class="trib">${av(n)}<div class="who"><b title="${esc(n)}">${esc(n)}</b>${generoSel(n, i)}</div><button data-i="${i}" aria-label="${esc(t('remove', n))}">✕</button></div>`).join('');
  $('emptyMsg').hidden = names.length > 0;
  $('count').textContent = names.length ? `(${names.length})` : '';
  const sel = $('daysSel'), prev = sel.value;
  const auto = autoDays(names.length);
  const dur = d => t('daysDur', d, minutosPartida(d));
  sel.innerHTML = `<option value="auto">${t('auto', dur(auto))}</option>` +
    Array.from({ length: MAX_DIAS - MIN_DIAS + 1 }, (_, i) => i + MIN_DIAS).map(d => `<option value="${d}">${dur(d)}</option>`).join('');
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
  $('roster').onclick = e => {
    const b = e.target.closest('button[data-i]'); if (!b) return;
    const [n] = S.names.splice(+b.dataset.i, 1);
    delete S.genders[n]; saveGenders(); saveNames(); renderSetup();
  };
  $('roster').onchange = e => {
    const s = e.target.closest('select[data-g]'); if (!s) return;
    setGenero(S.names[+s.dataset.g], s.value);
    s.querySelector('option[value=""]')?.remove();
  };
  $('clearBtn').onclick = () => { S.names = []; S.genders = {}; saveGenders(); saveNames(); renderSetup(); };
  renderSetup();
}
