import { FEM, MASC } from './constants/names.js';
import { S, saveGenders } from './state.js';

/* 'chica', 'chico' o '' según el nombre de pila (ver constants/names.js) */
export function generoPorNombre(n) {
  const w = String(n).trim().split(/\s+/)[0].toLowerCase(), plain = w.normalize('NFD').replace(/[̀-ͯ]/g, '');
  if (FEM.has(w) || FEM.has(plain)) return 'chica';
  if (MASC.has(plain)) return 'chico';
  if (/a$/.test(plain)) return 'chica';
  if (/[oe]$|[bcdfgjklmnrstvxz]$/.test(plain)) return 'chico';
  return '';
}

/* el elegido en la preparación manda; si no se ha elegido, el deducido del nombre */
export const genero = n => S.genders[n] || generoPorNombre(n);

/* guarda la elección; si coincide con lo deducido del nombre no hace falta guardarla */
export function setGenero(n, g) {
  if (!g || g === generoPorNombre(n)) delete S.genders[n];
  else S.genders[n] = g;
  saveGenders();
}
